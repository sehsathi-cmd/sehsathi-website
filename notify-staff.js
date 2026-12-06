// Add this line at the bottom of functions/index.js:
//   Object.assign(exports, require('./notify-staff'));
const { onDocumentCreated } = require('firebase-functions/v2/firestore');
const admin = require('firebase-admin');

function km(a, b, c, d) { // haversine distance in km
  const r = (x) => (x * Math.PI) / 180;
  const h = Math.sin(r(c - a) / 2) ** 2 +
    Math.cos(r(a)) * Math.cos(r(c)) * Math.sin(r(d - b) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}

exports.notifyNearbyStaff = onDocumentCreated('bookings/{id}', async (event) => {
  const db = admin.firestore();
  const b = event.data.data();
  if (typeof b.lat !== 'number' || typeof b.lng !== 'number') return;

  const cfg = await db.collection('config').doc('settings').get();
  const radius = cfg.exists && Number(cfg.get('radiusKm')) > 0 ? Number(cfg.get('radiusKm')) : 10;

  // only VERIFIED and ONLINE staff who share a location
  const snap = await db.collection('caregivers')
    .where('verified', '==', true).where('isOnline', '==', true).get();

  const near = [];
  snap.forEach((d) => {
    const s = d.data();
    if (typeof s.lat !== 'number') return;
    if (s.service && s.service !== 'any' && s.service !== b.serviceId) return;
    const dist = km(b.lat, b.lng, s.lat, s.lng);
    if (dist <= radius) near.push({ id: d.id, dist });
  });
  if (!near.length) { await event.data.ref.update({ notifiedCount: 0 }); return; }

  near.sort((x, y) => x.dist - y.dist);
  const top = near.slice(0, 50);
  const wb = db.batch();
  top.forEach((n) => wb.set(
    db.collection('caregiver_private').doc(n.id).collection('alerts').doc(event.params.id),
    { bookingId: event.params.id, serviceName: b.serviceName, address: b.address, when: b.when,
      distKm: n.dist, status: 'open', createdAt: admin.firestore.FieldValue.serverTimestamp() }));
  await wb.commit();
  await event.data.ref.update({ alertedIds: top.map((n) => n.id) });
  const privs = await db.getAll(...near.slice(0, 50).map((n) => db.collection('caregiver_private').doc(n.id)));
  const tokens = privs.map((p) => p.get('fcmToken')).filter(Boolean);
  if (!tokens.length) { await event.data.ref.update({ notifiedCount: 0 }); return; }

  const res = await admin.messaging().sendEachForMulticast({
    tokens,
    notification: {
      title: 'New booking near you',
      body: `${b.serviceName} - ${near[0].dist.toFixed(1)} km away (${b.address})`,
    },
    data: { bookingId: event.params.id },
  });
  await event.data.ref.update({ notifiedCount: res.successCount });
});

const { onCall, HttpsError } = require('firebase-functions/v2/https');
const { onDocumentUpdated } = require('firebase-functions/v2/firestore');

// Staff taps "Accept job". Only ONE staff member can win (transaction).
exports.acceptBooking = onCall(async (req) => {
  if (!req.auth) throw new HttpsError('unauthenticated', 'Login first');
  const db = admin.firestore();
  const uid = req.auth.uid;
  const id = String((req.data && req.data.bookingId) || '');
  if (!id) throw new HttpsError('invalid-argument', 'Missing booking');
  const cg = await db.collection('caregivers').doc(uid).get();
  if (!cg.exists || cg.get('verified') !== true) {
    throw new HttpsError('permission-denied', 'Your account is not verified yet');
  }
  const priv = await db.collection('caregiver_private').doc(uid).get();
  const ref = db.collection('bookings').doc(id);
  let alerted = [];
  await db.runTransaction(async (tx) => {
    const s = await tx.get(ref);
    if (!s.exists) throw new HttpsError('not-found', 'Booking not found');
    if (s.get('status') !== 'Requested' || s.get('caregiverId')) {
      throw new HttpsError('failed-precondition', 'Another staff member already took this job');
    }
    alerted = s.get('alertedIds') || [];
    tx.update(ref, { caregiverId: uid, caregiverName: cg.get('name'),
      caregiverPhone: priv.get('phone') || '', status: 'Confirmed' });
  });
  const b = db.batch();
  alerted.forEach((a) => b.set(
    db.collection('caregiver_private').doc(a).collection('alerts').doc(id),
    { status: a === uid ? 'accepted' : 'taken' }, { merge: true }));
  await b.commit();
  return { ok: true };
});

// Customer gets a push when the booking status changes.
exports.notifyCustomer = onDocumentUpdated('bookings/{id}', async (event) => {
  const a = event.data.after.data();
  const p = event.data.before.data();
  if (!a || !p || a.status === p.status) return;
  const msgs = {
    Confirmed: 'Staff assigned: ' + (a.caregiverName || ''),
    'On the way': 'Your staff is on the way',
    Started: 'Your service has started',
    Completed: 'Service completed. Thank you!',
    Cancelled: 'Your booking was cancelled',
  };
  if (!msgs[a.status]) return;
  const u = await admin.firestore().collection('users').doc(a.userId).get();
  const token = u.get('fcmToken');
  if (!token) return;
  await admin.messaging().send({ token,
    notification: { title: 'SehSathi booking update', body: msgs[a.status] } }).catch(() => {});
});
