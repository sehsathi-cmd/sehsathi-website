const SEHSATHI_WHATSAPP = "917404473184";
const OWNER_PIN = "1234";
const STORAGE_KEYS = {
  services: "sehsathi_services_v1",
  staff: "sehsathi_staff_v1",
  reviews: "sehsathi_reviews_v1",
  location: "sehsathi_location_v1"
};

const BATHINDA_LOCALITIES = [
  { id: "lal-singh-nagar", name: "Lal Singh Nagar", pin: "151001", eta: "25–40 mins" },
  { id: "model-town", name: "Model Town Phase 1–3", pin: "151001", eta: "25–40 mins" },
  { id: "civil-lines", name: "Civil Lines & Court Road", pin: "151001", eta: "25–40 mins" },
  { id: "goniana-road", name: "Goniana Road & Barnala Bypass", pin: "151001", eta: "30–45 mins" },
  { id: "aiims-dabwali", name: "AIIMS Bathinda & Dabwali Road", pin: "151005", eta: "30–45 mins" },
  { id: "paras-ram-nagar", name: "Paras Ram Nagar & Railway Station", pin: "151001", eta: "25–40 mins" },
  { id: "ajit-road", name: "Ajit Road & Power House Road", pin: "151001", eta: "25–40 mins" },
  { id: "urban-estate", name: "Urban Estate Phase 1–3", pin: "151001", eta: "30–45 mins" },
  { id: "bhagu-road", name: "Bhagu Road & Fauji Chowk", pin: "151001", eta: "30–45 mins" },
  { id: "gt-road-thermal", name: "GT Road & Thermal Colony", pin: "151001", eta: "30–45 mins" },
  { id: "bhucho-mandi", name: "Bhucho Mandi (NH-7)", pin: "151101", eta: "40–60 mins" },
  { id: "custom", name: "Other / Custom Area in Bathinda", pin: "151001", eta: "35–50 mins" }
];

const SPECIALIZATIONS = [
  { key: "nursing", title: "Home Nursing", sub: "Vitals, care & Rx visits", emoji: "🩺", color: "#EE8585" },
  { key: "physio", title: "Physiotherapy", sub: "Rehab & mobility at home", emoji: "🏃", color: "#9C7CE8" },
  { key: "gda", title: "GDA Attendant", sub: "Daily routine & updates", emoji: "🤝", color: "#1AC98E" },
  { key: "doctor", title: "Online Doctor", sub: "Assisted tele-consults", emoji: "👨‍⚕️", color: "#13314C" },
  { key: "lab", title: "Lab Sample", sub: "Home pickup + summary", emoji: "🧪", color: "#26A69A" },
  { key: "medicine", title: "Medicine & Box", sub: "Dose-sorted delivery", emoji: "💊", color: "#F59E0B" },
  { key: "escort", title: "Hospital Escort", sub: "OPD, labs & discharge", emoji: "🏥", color: "#3B82F6" },
  { key: "plans", title: "Care Combos", sub: "NRI & recovery plans", emoji: "🛡️", color: "#10B981" }
];

function createFallbackAvatar(initials, bgHex) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240">
    <rect width="240" height="240" fill="${bgHex}"/>
    <circle cx="120" cy="92" r="42" fill="rgba(255,255,255,0.28)"/>
    <path d="M52 214c8-42 36-62 68-62s60 20 68 62" fill="rgba(255,255,255,0.28)"/>
    <text x="120" y="132" text-anchor="middle" font-family="sans-serif" font-size="44" font-weight="700" fill="#ffffff">${initials}</text>
  </svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

const DEFAULT_STAFF = [
  {
    "id": "stf-physio-1",
    "name": "Dr. Manpreet Gill (PT)",
    "role": "Home Physiotherapist",
    "qual": "BPT • 4+ Yrs Ortho & Neuro Rehab",
    "spec": "physio",
    "rating": "★ 4.9 (115+ sessions)",
    "zone": "Civil Lines, Ajit Rd & Urban Estate",
    "bio": "Post-stroke & knee/back pain rehab, fall-prevention home safety check & 10-min family exercise training.",
    "photo": "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=500&q=80"
  },
  {
    "id": "stf-gda-1",
    "name": "Harjinder Kaur",
    "role": "Certified Female GDA",
    "qual": "GDA Certified • Elderly & Post-Op Care",
    "spec": "gda",
    "rating": "★ 4.8 (210+ shifts)",
    "zone": "All Bathinda Sectors",
    "bio": "Structured daily care routine, hygiene, mobility, feeding support & 3x daily WhatsApp family updates.",
    "photo": ""
  },
  {
    "id": "stf-escort-1",
    "name": "Gurpreet Singh",
    "role": "Hospital  Escort",
    "qual": "Patient Escort & Diagnostic Specialist",
    "spec": "escort",
    "rating": "4.9 (150 visit",
    "zone": "AIIMS Bathinda, Goniana Rd & City pragma park hospital",
    "bio": "OPD queue support, lab sample pickup, discharge paperwork & 7-day dose-sorted medicine box delivery.",
    "photo": ""
  },
  {
    "id": "stf-1796474690300",
    "name": "Vivek Yadav",
    "role": "Nursing Officer",
    "qual": "Bsc Nursing & 2 year experience",
    "spec": "nursing",
    "rating": "★ 4.9 (New)",
    "zone": "Bathinda",
    "bio": "IV Cannulation, IV Infusion, Injections & Medication Administration.
Wound Dressing, Bed Sore Care, Catheter & Ryle's Tube Care.
Vital Monitoring, Oxygen Therapy, Tracheostomy & Post-operative Care.",
    "photo": "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22240%22%20height%3D%22240%22%20viewBox%3D%220%200%20240%20240%22%3E%0A%20%20%20%20%20%20%20%20%3Crect%20width%3D%22240%22%20height%3D%22240%22%20fill%3D%22%231AC98E%22%2F%3E%0A%20%20%20%20%20%20%20%20%3Ccircle%20cx%3D%22120%22%20cy%3D%2292%22%20r%3D%2242%22%20fill%3D%22rgba(255%2C255%2C255%2C0.28)%22%2F%3E%0A%20%20%20%20%20%20%20%20%3Cpath%20d%3D%22M52%20214c8-42%2036-62%2068-62s60%2020%2068%2062%22%20fill%3D%22rgba(255%2C255%2C255%2C0.28)%22%2F%3E%0A%20%20%20%20%20%20%20%20%3Ctext%20x%3D%22120%22%20y%3D%22132%22%20text-anchor%3D%22middle%22%20font-family%3D%22sans-serif%22%20font-size%3D%2244%22%20font-weight%3D%22700%22%20fill%3D%22%23ffffff%22%3EVY%3C%2Ftext%3E%0A%20%20%20%20%20%20%3C%2Fsvg%3E"
  },
  {
    "id": "stf-1796474985714",
    "name": "Dr Mandeep Kumar",
    "role": "Physiotherapist",
    "qual": "bpt",
    "spec": "physio",
    "rating": "★ 4.9 (50+ visits)",
    "zone": "Bathinda City",
    "bio": "Pain Management, Joint Mobilization & Therapeutic Exercises.
Post-operative Rehabilitation, Stroke Rehabilitation & Neurological Physiotherapy.
Mobility Training, Gait Training, Muscle Strengthening & Elderly Rehabilitation.",
    "photo": "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22240%22%20height%3D%22240%22%20viewBox%3D%220%200%20240%20240%22%3E%0A%20%20%20%20%20%20%20%20%3Crect%20width%3D%22240%22%20height%3D%22240%22%20fill%3D%22%231AC98E%22%2F%3E%0A%20%20%20%20%20%20%20%20%3Ccircle%20cx%3D%22120%22%20cy%3D%2292%22%20r%3D%2242%22%20fill%3D%22rgba(255%2C255%2C255%2C0.28)%22%2F%3E%0A%20%20%20%20%20%20%20%20%3Cpath%20d%3D%22M52%20214c8-42%2036-62%2068-62s60%2020%2068%2062%22%20fill%3D%22rgba(255%2C255%2C255%2C0.28)%22%2F%3E%0A%20%20%20%20%20%20%20%20%3Ctext%20x%3D%22120%22%20y%3D%22132%22%20text-anchor%3D%22middle%22%20font-family%3D%22sans-serif%22%20font-size%3D%2244%22%20font-weight%3D%22700%22%20fill%3D%22%23ffffff%22%3EDM%3C%2Ftext%3E%0A%20%20%20%20%20%20%3C%2Fsvg%3E"
  },
  {
    "id": "stf-1796475085464",
    "name": "Gurveer Singh",
    "role": "GDA",
    "qual": "graduation & Experienxe",
    "spec": "nursing",
    "rating": "★ 4.9 (50+ visits)",
    "zone": "Bathinda",
    "bio": "Patient Hygiene, Bathing, Grooming & Personal Care.
Bed Making, Feeding Assistance, Position Changing & Mobility Support.
Vital Sign Assistance, Patient Transportation & Basic Bedside Support.",
    "photo": "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22240%22%20height%3D%22240%22%20viewBox%3D%220%200%20240%20240%22%3E%0A%20%20%20%20%20%20%20%20%3Crect%20width%3D%22240%22%20height%3D%22240%22%20fill%3D%22%231AC98E%22%2F%3E%0A%20%20%20%20%20%20%20%20%3Ccircle%20cx%3D%22120%22%20cy%3D%2292%22%20r%3D%2242%22%20fill%3D%22rgba(255%2C255%2C255%2C0.28)%22%2F%3E%0A%20%20%20%20%20%20%20%20%3Cpath%20d%3D%22M52%20214c8-42%2036-62%2068-62s60%2020%2068%2062%22%20fill%3D%22rgba(255%2C255%2C255%2C0.28)%22%2F%3E%0A%20%20%20%20%20%20%20%20%3Ctext%20x%3D%22120%22%20y%3D%22132%22%20text-anchor%3D%22middle%22%20font-family%3D%22sans-serif%22%20font-size%3D%2244%22%20font-weight%3D%22700%22%20fill%3D%22%23ffffff%22%3EGS%3C%2Ftext%3E%0A%20%20%20%20%20%20%3C%2Fsvg%3E"
  }
];

const DEFAULT_SERVICES = [
  {
    "id": "svc-nursing",
    "title": "Home Nursing Visit",
    "price": "₹450 – ₹750",
    "unit": "Per visit (12-Hr: ₹1,100–₹1,500/day)",
    "category": "home-care",
    "spec": "nursing",
    "staffId": "stf-1796474690300",
    "badge": "Clinical Care",
    "desc": "Injection, IV, wound dressing, catheter/NG tube care, vitals check, medication review & red-flag guidance with doctor prescription."
  },
  {
    "id": "svc-physio",
    "title": "Home Physiotherapy Session",
    "price": "₹500 – ₹700",
    "unit": "45 mins (10-Session Pack: ₹4,499)",
    "category": "home-care",
    "spec": "physio",
    "staffId": "stf-physio-1",
    "badge": "Rehab & Mobility",
    "desc": "Post-stroke, knee/back pain & post-surgery rehab, fall-prevention home check, progress notes & 10-min family/caregiver training."
  },
  {
    "id": "svc-gda",
    "title": "GDA (General Duty Attendant)",
    "price": "₹299 (2h) | ₹750 (12h) | ₹1,150 (24h)",
    "unit": "Monthly: ₹15,000–₹19,500 (12h) / ₹22,000–₹28,000 (24h)",
    "category": "home-care",
    "spec": "gda",
    "staffId": "stf-gda-1",
    "badge": "Most Booked",
    "desc": "Structured daily routine, hygiene, mobility, feeding support, companionship & 3x daily WhatsApp family updates."
  },
  {
    "id": "svc-teleconsult",
    "title": "Online Doctor Consultation",
    "price": "₹299 – ₹499",
    "unit": "Per consult + 3-day follow-up",
    "category": "connected-care",
    "spec": "doctor",
    "staffId": "",
    "badge": "Assisted Option",
    "desc": "Tele-consultation with digital prescription; optional Nurse/GDA pre-visit vitals check (BP, Sugar, SpO2) & file support at home."
  },
  {
    "id": "svc-lab",
    "title": "Home Lab Sample Collection",
    "price": "₹99",
    "unit": "Free above ₹799 test value",
    "category": "connected-care",
    "spec": "lab",
    "staffId": "stf-escort-1",
    "badge": "Report-to-Action",
    "desc": "Morning fasting blood/urine collection at home, digital report delivery, plain-language summary & doctor review option."
  },
  {
    "id": "svc-medicine",
    "title": "Express Medicine + Smart Dose Box",
    "price": "₹49 Delivery",
    "unit": "Free above ₹499 + 10–15% MRP off",
    "category": "connected-care",
    "spec": "medicine",
    "staffId": "stf-escort-1",
    "badge": "Out-of-the-Box",
    "desc": "Same-day medicine delivery with Morning/Afternoon/Night dose-sorted pill arrangement, clear labels & refill alerts."
  },
  {
    "id": "svc-quick-visit",
    "title": "Express 2-Hour Care / Escort",
    "price": "₹299 – ₹399",
    "unit": "+₹100 / extra hour",
    "category": "escort-plans",
    "spec": "escort",
    "staffId": "stf-escort-1",
    "badge": "Quick Care",
    "desc": "Fast 2-hour support for urgent errands, quick hospital/lab checkups, or immediate family backup in Bathinda."
  },
  {
    "id": "svc-hospital-escort",
    "title": "Half / Full-Day Hospital Companion",
    "price": "₹499 Half-Day | ₹899 Full-Day",
    "unit": "4–5 hrs Half-Day / 8–10 hrs Full-Day",
    "category": "escort-plans",
    "spec": "escort",
    "staffId": "stf-escort-1",
    "badge": "Zero-Stress Escort",
    "desc": "Dedicated escort for OPD queues, diagnostics, pharmacy, discharge coordination & real-time family updates."
  },
  {
    "id": "svc-nri-pass",
    "title": "NRI / Outstation Parent Care Pass",
    "price": "₹2,499",
    "unit": "Per month",
    "category": "escort-plans",
    "spec": "plans",
    "staffId": "",
    "badge": "For Families Away",
    "desc": "2 Nurse/GDA wellness checkups, monthly BP/sugar panel, smart medicine box refill & monthly health scorecard."
  },
  {
    "id": "svc-recovery-combo",
    "title": "Post-Surgery / Stroke Recovery Plan",
    "price": "₹18,999",
    "unit": "Per month (Customizable)",
    "category": "escort-plans",
    "spec": "plans",
    "staffId": "stf-physio-1",
    "badge": "Complete Combo",
    "desc": "Coordinated GDA daily support + scheduled Physiotherapy sessions + Nursing care & doctor follow-up tracking."
  }
];

const DEFAULT_REVIEWS = [
  {
    "name": "Gurpreet Kaur",
    "service": "Home Physiotherapy Session",
    "rating": 5,
    "tags": [
      "Punctual Arrival",
      "Helpful Guidance"
    ],
    "comment": "Dr. Manpreet checked our home walking space and trained our family on safe exercises for my father's knee recovery."
  },
  {
    "name": "Rohan Sharma (Chandigarh)",
    "service": "NRI / Outstation Parent Care Pass",
    "rating": 5,
    "tags": [
      "Clear Family Updates",
      "Accurate Vitals / Meds"
    ],
    "comment": "Living outside Bathinda, getting regular updates, BP/sugar tracking, and organized medicines gives real peace of mind."
  }
];

function loadState(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveState(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {
    alert("Browser storage limit reached. Try using smaller staff photos or image URLs.");
  }
}

let services = loadState(STORAGE_KEYS.services, DEFAULT_SERVICES);
let staffList = loadState(STORAGE_KEYS.staff, DEFAULT_STAFF);
let reviews = loadState(STORAGE_KEYS.reviews, DEFAULT_REVIEWS);
let currentLocation = loadState(STORAGE_KEYS.location, {
  localityId: "lal-singh-nagar",
  customArea: "",
  gpsCoords: ""
});

let activeCategory = "all";
let activeSpec = null;
let searchQuery = "";
let isOwnerUnlocked = false;
let selectedRating = 5;
let selectedTags = [];
let pendingStaffPhotoData = "";

// DOM References
const localitySelect = document.getElementById("localitySelect");
const customAreaInput = document.getElementById("customAreaInput");
const quickLocalityChips = document.getElementById("quickLocalityChips");
const locationStatusBanner = document.getElementById("locationStatusBanner");
const detectGpsBtn = document.getElementById("detectGpsBtn");
const gpsBtnText = document.getElementById("gpsBtnText");
const bookLocalityInput = document.getElementById("bookLocality");

const specializationsGrid = document.getElementById("specializationsGrid");
const servicesGrid = document.getElementById("servicesGrid");
const specialistsGrid = document.getElementById("specialistsGrid");
const serviceSearchInput = document.getElementById("serviceSearchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const categoryTabs = document.getElementById("categoryTabs");

const bookServiceSelect = document.getElementById("bookService");
const bookPreferredStaffSelect = document.getElementById("bookPreferredStaff");
const fbServiceSelect = document.getElementById("fbService");

// Location Functions
function getFormattedLocation() {
  const locObj = BATHINDA_LOCALITIES.find((l) => l.id === currentLocation.localityId) || BATHINDA_LOCALITIES[0];
  let label = `${locObj.name} (PIN ${locObj.pin})`;
  if (currentLocation.localityId === "custom" && currentLocation.customArea.trim()) {
    label = `${currentLocation.customArea.trim()} (Bathinda)`;
  } else if (currentLocation.customArea.trim()) {
    label = `${currentLocation.customArea.trim()}, ${locObj.name} (${locObj.pin})`;
  }
  if (currentLocation.gpsCoords) {
    label += ` • GPS: ${currentLocation.gpsCoords}`;
  }
  return { label, eta: locObj.eta };
}

function renderLocationUI() {
  localitySelect.innerHTML = BATHINDA_LOCALITIES.map(
    (loc) => `<option value="${loc.id}">${loc.name} (${loc.pin})</option>`
  ).join("");
  localitySelect.value = currentLocation.localityId;

  if (currentLocation.localityId === "custom" || currentLocation.customArea) {
    customAreaInput.classList.remove("hidden");
    customAreaInput.value = currentLocation.customArea || "";
  } else {
    customAreaInput.classList.add("hidden");
  }

  quickLocalityChips.innerHTML = BATHINDA_LOCALITIES.slice(0, 8)
    .map(
      (loc) =>
        `<button type="button" class="loc-chip ${loc.id === currentLocation.localityId ? "active" : ""}" data-loc-id="${loc.id}">${loc.name}</button>`
    )
    .join("");

  const { label, eta } = getFormattedLocation();
  locationStatusBanner.textContent = `Available in ${label} • Est. response/arrival: ${eta}`;
  if (bookLocalityInput) {
    bookLocalityInput.value = label;
  }
  saveState(STORAGE_KEYS.location, currentLocation);
}

localitySelect.addEventListener("change", (e) => {
  currentLocation.localityId = e.target.value;
  currentLocation.gpsCoords = "";
  if (currentLocation.localityId === "custom") {
    customAreaInput.classList.remove("hidden");
    customAreaInput.focus();
  }
  renderLocationUI();
});

customAreaInput.addEventListener("input", (e) => {
  currentLocation.customArea = e.target.value;
  renderLocationUI();
});

quickLocalityChips.addEventListener("click", (e) => {
  const chip = e.target.closest(".loc-chip");
  if (!chip) return;
  currentLocation.localityId = chip.dataset.locId;
  currentLocation.gpsCoords = "";
  renderLocationUI();
});

detectGpsBtn.addEventListener("click", () => {
  if (!navigator.geolocation) {
    locationStatusBanner.textContent = "GPS is not supported on this browser. Please select your locality manually.";
    return;
  }
  gpsBtnText.textContent = "Detecting GPS...";
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const lat = pos.coords.latitude.toFixed(4);
      const lng = pos.coords.longitude.toFixed(4);
      currentLocation.gpsCoords = `${lat}, ${lng}`;
      gpsBtnText.textContent = "GPS Updated";
      renderLocationUI();
      setTimeout(() => {
        gpsBtnText.textContent = "Use Current Location";
      }, 2500);
    },
    () => {
      gpsBtnText.textContent = "Use Current Location";
      locationStatusBanner.textContent = "Location permission denied or unavailable. Selected locality remains active.";
    },
    { enableHighAccuracy: true, timeout: 8000 }
  );
});

// Specializations
function renderSpecializations() {
  specializationsGrid.innerHTML = SPECIALIZATIONS.map(
    (spec) => `
      <button type="button" class="spec-tile ${activeSpec === spec.key ? "active-filter" : ""}" data-spec="${spec.key}" style="background:${spec.color}">
        <span class="spec-emoji">${spec.emoji}</span>
        <div>
          <strong>${spec.title}</strong>
          <small>${spec.sub}</small>
        </div>
      </button>
    `
  ).join("");
}

specializationsGrid.addEventListener("click", (e) => {
  const tile = e.target.closest(".spec-tile");
  if (!tile) return;
  const clickedKey = tile.dataset.spec;
  activeSpec = activeSpec === clickedKey ? null : clickedKey;
  activeCategory = "all";
  document.querySelectorAll(".tab-pill").forEach((b) => b.classList.toggle("active", b.dataset.category === "all"));
  renderSpecializations();
  renderServices();
  renderSpecialists();
  document.getElementById("services").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("resetSpecializationsBtn").addEventListener("click", () => {
  activeSpec = null;
  activeCategory = "all";
  searchQuery = "";
  serviceSearchInput.value = "";
  clearSearchBtn.classList.add("hidden");
  document.querySelectorAll(".tab-pill").forEach((b) => b.classList.toggle("active", b.dataset.category === "all"));
  renderSpecializations();
  renderServices();
  renderSpecialists();
});

// Search & Category Tabs
serviceSearchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value.trim().toLowerCase();
  clearSearchBtn.classList.toggle("hidden", !searchQuery);
  renderServices();
  renderSpecialists();
});

clearSearchBtn.addEventListener("click", () => {
  searchQuery = "";
  serviceSearchInput.value = "";
  clearSearchBtn.classList.add("hidden");
  renderServices();
  renderSpecialists();
});

document.getElementById("jumpToPricingBtn").addEventListener("click", () => {
  document.getElementById("services").scrollIntoView({ behavior: "smooth" });
});

categoryTabs.addEventListener("click", (e) => {
  const tab = e.target.closest(".tab-pill");
  if (!tab) return;
  activeCategory = tab.dataset.category;
  activeSpec = null;
  renderSpecializations();
  document.querySelectorAll(".tab-pill").forEach((t) => t.classList.toggle("active", t === tab));
  renderServices();
  renderSpecialists();
});

function getStaffPhotoSrc(staffObj) {
  if (staffObj && staffObj.photo && staffObj.photo.trim()) {
    return staffObj.photo.trim();
  }
  const initials = (staffObj && staffObj.name ? staffObj.name : "SS")
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return createFallbackAvatar(initials, "#1AC98E");
}

// Render Services (with Linked Staff Photo Badge)
function renderServices() {
  const filtered = services.filter((svc) => {
    const linkedStaff = staffList.find((st) => st.id === svc.staffId);
    const matchesCat = activeCategory === "all" || svc.category === activeCategory;
    const matchesSpec = !activeSpec || svc.spec === activeSpec;
    const hay = `${svc.title} ${svc.desc} ${svc.price} ${svc.unit} ${svc.badge || ""} ${linkedStaff ? linkedStaff.name + " " + linkedStaff.role : ""}`.toLowerCase();
    const matchesSearch = !searchQuery || hay.includes(searchQuery);
    return matchesCat && matchesSpec && matchesSearch;
  });

  if (!filtered.length) {
    servicesGrid.innerHTML = `<div class="service-card"><p class="service-desc">No matching services found. Try clearing your filter or search term.</p></div>`;
    return;
  }

  servicesGrid.innerHTML = filtered
    .map((svc) => {
      const linkedStaff = staffList.find((st) => st.id === svc.staffId);
      const staffHtml = linkedStaff
        ? `<div class="service-staff-pill">
            <img class="service-staff-avatar" src="${escapeHtml(getStaffPhotoSrc(linkedStaff))}" alt="${escapeHtml(linkedStaff.name)}" onerror="this.src='${createFallbackAvatar("SS", "#13314C")}'" />
            <div class="service-staff-info">
              <strong>${escapeHtml(linkedStaff.name)}</strong>
              <small>${escapeHtml(linkedStaff.role)} • ${escapeHtml(linkedStaff.qual)}</small>
            </div>
          </div>`
        : "";

      return `
      <article class="service-card">
        <div>
          <div class="service-top">
            <h3>${escapeHtml(svc.title)}</h3>
            ${svc.badge ? `<span class="service-badge">${escapeHtml(svc.badge)}</span>` : ""}
          </div>
          <p class="service-desc">${escapeHtml(svc.desc)}</p>
          ${staffHtml}
        </div>
        <div>
          <div class="service-meta">
            <span class="price-tag">${escapeHtml(svc.price)}</span>
            <span class="unit-tag">${escapeHtml(svc.unit || "")}</span>
          </div>
          <button type="button" class="btn-primary-sm" style="width:100%;margin-top:12px;" onclick="selectServiceForBooking('${escapeJs(svc.title)}', '${escapeJs(linkedStaff ? linkedStaff.name : "")}')">
            Select &amp; Book
          </button>
        </div>
      </article>
    `;
    })
    .join("");
}

// Render Staff / Caregivers Directory
function renderSpecialists() {
  const filteredStaff = staffList.filter((st) => {
    const matchesSpec = !activeSpec || st.spec === activeSpec;
    const hay = `${st.name} ${st.role} ${st.qual} ${st.bio} ${st.zone}`.toLowerCase();
    const matchesSearch = !searchQuery || hay.includes(searchQuery);
    return matchesSpec && matchesSearch;
  });

  if (!filteredStaff.length) {
    specialistsGrid.innerHTML = `<div class="specialist-card"><div class="staff-card-body"><p class="staff-bio-text">No staff members match the current filter.</p></div></div>`;
    return;
  }

  specialistsGrid.innerHTML = filteredStaff
    .map(
      (st) => `
      <article class="specialist-card">
        <div>
          <div class="staff-photo-header">
            <img src="${escapeHtml(getStaffPhotoSrc(st))}" alt="${escapeHtml(st.name)}" loading="lazy" onerror="this.src='${createFallbackAvatar("SS", "#1AC98E")}'" />
            <span class="staff-verified-pill">✓ Verified</span>
            <span class="staff-zone-pill">${escapeHtml(st.zone || "Bathinda")}</span>
          </div>
          <div class="staff-card-body">
            <h4>${escapeHtml(st.name)}</h4>
            <span class="staff-role-text">${escapeHtml(st.role)}</span>
            <span class="staff-qual-text">${escapeHtml(st.qual)}</span>
            <p class="staff-bio-text">${escapeHtml(st.bio)}</p>
          </div>
        </div>
        <div class="staff-card-footer">
          <div class="rating-row">${escapeHtml(st.rating || "★ 4.9")}</div>
          <button type="button" class="btn-primary-sm" style="width:100%;" onclick="selectStaffForBooking('${escapeJs(st.name)}', '${escapeJs(st.spec)}')">
            Request ${escapeHtml(st.name.split(" ")[0])}
          </button>
        </div>
      </article>
    `
    )
    .join("");
}

function selectServiceForBooking(serviceTitle, preferredStaffName = "") {
  syncDropdowns();
  if (bookServiceSelect) {
    bookServiceSelect.value = serviceTitle;
  }
  if (bookPreferredStaffSelect) {
    bookPreferredStaffSelect.value = preferredStaffName || "";
  }
  switchPanel("booking");
  document.getElementById("booking-feedback").scrollIntoView({ behavior: "smooth" });
}

function selectStaffForBooking(staffName, specKey) {
  syncDropdowns();
  const matchingSvc = services.find((s) => s.spec === specKey) || services[0];
  if (bookServiceSelect && matchingSvc) {
    bookServiceSelect.value = matchingSvc.title;
  }
  if (bookPreferredStaffSelect) {
    bookPreferredStaffSelect.value = staffName;
  }
  switchPanel("booking");
  document.getElementById("booking-feedback").scrollIntoView({ behavior: "smooth" });
}

window.selectServiceForBooking = selectServiceForBooking;
window.selectStaffForBooking = selectStaffForBooking;

function syncDropdowns() {
  const serviceOpts = services
    .map((s) => `<option value="${escapeHtml(s.title)}">${escapeHtml(s.title)} (${escapeHtml(s.price)})</option>`)
    .join("");

  if (bookServiceSelect) {
    const prev = bookServiceSelect.value;
    bookServiceSelect.innerHTML = serviceOpts;
    if (prev && [...bookServiceSelect.options].some((o) => o.value === prev)) {
      bookServiceSelect.value = prev;
    }
  }
  if (fbServiceSelect) {
    const prevFb = fbServiceSelect.value;
    fbServiceSelect.innerHTML = serviceOpts;
    if (prevFb && [...fbServiceSelect.options].some((o) => o.value === prevFb)) {
      fbServiceSelect.value = prevFb;
    }
  }

  if (bookPreferredStaffSelect) {
    const prevSt = bookPreferredStaffSelect.value;
    bookPreferredStaffSelect.innerHTML =
      `<option value="">Any Available Verified Specialist</option>` +
      staffList
        .map((st) => `<option value="${escapeHtml(st.name)}">${escapeHtml(st.name)} (${escapeHtml(st.role)})</option>`)
        .join("");
    if (prevSt && [...bookPreferredStaffSelect.options].some((o) => o.value === prevSt)) {
      bookPreferredStaffSelect.value = prevSt;
    }
  }

  const svcAssignedStaffSelect = document.getElementById("svcAssignedStaff");
  if (svcAssignedStaffSelect) {
    svcAssignedStaffSelect.innerHTML =
      `<option value="">None / General Team</option>` +
      staffList
        .map((st) => `<option value="${escapeHtml(st.id)}">${escapeHtml(st.name)} — ${escapeHtml(st.role)}</option>`)
        .join("");
  }
}

// Panel Switcher (Booking vs Feedback)
const showBookingPanelBtn = document.getElementById("showBookingPanelBtn");
const showFeedbackPanelBtn = document.getElementById("showFeedbackPanelBtn");
const bookingPanel = document.getElementById("bookingPanel");
const feedbackPanel = document.getElementById("feedbackPanel");

function switchPanel(mode) {
  const isBook = mode === "booking";
  showBookingPanelBtn.classList.toggle("active", isBook);
  showFeedbackPanelBtn.classList.toggle("active", !isBook);
  bookingPanel.classList.toggle("hidden", !isBook);
  feedbackPanel.classList.toggle("hidden", isBook);
}

showBookingPanelBtn.addEventListener("click", () => switchPanel("booking"));
showFeedbackPanelBtn.addEventListener("click", () => switchPanel("feedback"));

document.getElementById("mobilePlusBookBtn").addEventListener("click", () => {
  switchPanel("booking");
  document.getElementById("booking-feedback").scrollIntoView({ behavior: "smooth" });
});

// Booking Submit -> WhatsApp
document.getElementById("bookingForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("bookName").value.trim();
  const phone = document.getElementById("bookPhone").value.trim();
  const service = document.getElementById("bookService").value;
  const preferredStaff = document.getElementById("bookPreferredStaff").value || "Any Available Verified Specialist";
  const duration = document.getElementById("bookDuration").value.trim() || "Flexible / As Discussed";
  const locationText = getFormattedLocation().label;
  const rxStatus = document.getElementById("bookPrescription").value;
  const notes = document.getElementById("bookNotes").value.trim() || "None";

  const msg = [
    "*New Care Booking — SehSathi*",
    `Name: ${name}`,
    `Phone/WhatsApp: ${phone}`,
    `Service: ${service}`,
    `Preferred Staff: ${preferredStaff}`,
    `Timing/Shift: ${duration}`,
    `Location: ${locationText}`,
    `Prescription Status: ${rxStatus}`,
    `Notes: ${notes}`
  ].join("\n");

  const waUrl = `https://wa.me/${SEHSATHI_WHATSAPP}?text=${encodeURIComponent(msg)}`;
  const confBox = document.getElementById("bookingConfirmation");
  confBox.classList.remove("hidden");
  confBox.innerHTML = `<strong>Booking Request Prepared!</strong> WhatsApp is opening for <strong>+91 74044 73184</strong>. If it didn't open automatically, <a href="${waUrl}" target="_blank" rel="noopener noreferrer">click here to send on WhatsApp</a>.`;

  window.open(waUrl, "_blank", "noopener,noreferrer");
});

// Star Picker & Feedback Tags
const starButtons = document.querySelectorAll(".star-btn");
const starRatingText = document.getElementById("starRatingText");
const ratingLabels = {
  1: "1 / 5 — Needs Attention",
  2: "2 / 5 — Fair",
  3: "3 / 5 — Good",
  4: "4 / 5 — Very Good",
  5: "5 / 5 — Excellent"
};

starButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    selectedRating = Number(btn.dataset.value);
    starButtons.forEach((b) => b.classList.toggle("active", Number(b.dataset.value) <= selectedRating));
    starRatingText.textContent = ratingLabels[selectedRating];
  });
});

document.getElementById("feedbackTags").addEventListener("click", (e) => {
  const chip = e.target.closest(".tag-chip");
  if (!chip) return;
  const tag = chip.dataset.tag;
  if (selectedTags.includes(tag)) {
    selectedTags = selectedTags.filter((t) => t !== tag);
    chip.classList.remove("selected");
  } else {
    selectedTags.push(tag);
    chip.classList.add("selected");
  }
});

function renderReviews() {
  const listEl = document.getElementById("reviewsList");
  listEl.innerHTML = reviews
    .map(
      (r) => `
      <div class="review-card">
        <div class="review-head">
          <strong>${escapeHtml(r.name)} • <small>${escapeHtml(r.service)}</small></strong>
          <span class="review-stars">${"★".repeat(r.rating)}${"☆".repeat(5 - r.rating)}</span>
        </div>
        <p>${escapeHtml(r.comment)}</p>
      </div>
    `
    )
    .join("");
}

document.getElementById("feedbackForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("fbName").value.trim();
  const service = document.getElementById("fbService").value;
  const staff = document.getElementById("fbStaff").value.trim() || "SehSathi Care Team";
  const comment = document.getElementById("fbComments").value.trim();
  const locationText = getFormattedLocation().label;

  reviews.unshift({
    name,
    service,
    rating: selectedRating,
    tags: [...selectedTags],
    comment
  });
  saveState(STORAGE_KEYS.reviews, reviews);
  renderReviews();

  const msg = [
    "*Post-Closure Feedback — SehSathi*",
    `Name: ${name}`,
    `Service: ${service}`,
    `Staff: ${staff}`,
    `Rating: ${selectedRating}/5`,
    `Highlights: ${selectedTags.length ? selectedTags.join(", ") : "—"}`,
    `Location: ${locationText}`,
    `Feedback: ${comment}`
  ].join("\n");

  const waUrl = `https://wa.me/${SEHSATHI_WHATSAPP}?text=${encodeURIComponent(msg)}`;
  const confBox = document.getElementById("feedbackConfirmation");
  confBox.classList.remove("hidden");
  confBox.innerHTML = `<strong>Thank You for Your Feedback!</strong> Saved locally and ready on WhatsApp for <strong>+91 74044 73184</strong>. <a href="${waUrl}" target="_blank" rel="noopener noreferrer">Open WhatsApp</a>.`;

  e.target.reset();
  selectedTags = [];
  document.querySelectorAll(".tag-chip").forEach((c) => c.classList.remove("selected"));
  window.open(waUrl, "_blank", "noopener,noreferrer");
});

// Helpers
function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeJs(str) {
  return String(str || "").replace(/\/g, "\\").replace(/'/g, "\'");
}

// Initial Render
renderLocationUI();
renderSpecializations();
renderServices();
renderSpecialists();
syncDropdowns();
renderReviews();
