const places = [
  { name: "සීගිරිය (Sigiriya Rock Fortress)", category: "heritage", wikiTitle: "Sigiriya", lat: 7.9570, lng: 80.7603, desc: "ලෝක උරුමයක් වන සීගිරිය, කාශ්‍යප රජුගේ බලකොටුව සහ ලෝක ප්‍රසිද්ධ සීගිරි බිතුසිතුවම් නැරඹිය හැකි ස්ථානයකි." },
  { name: "ඇල්ල - ආරුක්කු නවයේ පාලම (Nine Arch Bridge)", category: "mountain", wikiTitle: "Nine_Arches_Bridge", lat: 6.8768, lng: 81.0608, desc: "තේ වතු සහ මීදුම අතරින් දිවෙන දුම්රිය මාර්ගය සහ ශ්‍රී ලංකාවේ වඩාත්ම ජනප්‍රිය ඡායාරූප ගන්නා ස්ථානය." },
  { name: "ගාලු කොටුව (Galle Dutch Fort)", category: "heritage", wikiTitle: "Galle_Fort", lat: 6.0268, lng: 80.2170, desc: "ලන්දේසි ගෘහ නිර්මාණ ශිල්පය, මුහුදු වෙරළ, ලයිට් හවුස් එක සහ නිදහස් සැන්දෑවක් ගත කිරීමට සුදුසුම තැන." },
  { name: "මහනුවර ශ්‍රී දළදා මාලිගාව (Temple of the Tooth)", category: "heritage", wikiTitle: "Temple_of_the_Tooth", lat: 7.2936, lng: 80.6413, desc: "බුදුන් වහන්සේගේ දන්ත ධාතූන් වහන්සේ වැඩ වසන පූජනීය සහ ඓතිහාසික මධ්‍යස්ථානය." },
  { name: "මිරිස්ස - Coconut Tree Hill", category: "beach", wikiTitle: "Mirissa", lat: 5.9447, lng: 80.4592, desc: "තල්මසුන් නැරඹීම (Whale Watching), සර්ෆිං සහ Coconut Tree Hill නැරඹීමට කදිම වෙරළ තීරය." },
  { name: "නුවරඑළිය - ග්‍රෙගරි වැව (Gregory Lake)", category: "mountain", wikiTitle: "Lake_Gregory_(Nuwara_Eliya)", lat: 6.9570, lng: 80.7795, desc: "සිසිල් දේශගුණය, ග්‍රෙගරි වැව, හෝටන් තැන්න සහ හරිත පැහැති තේ වතු වලින් පිරුණු සුන්දර නගරය." },
  { name: "යාල ජාතික වනෝද්‍යානය (Yala National Park)", category: "wildlife", wikiTitle: "Yala_National_Park", lat: 6.3716, lng: 81.5169, desc: "දිවියන්, අලින් සහ වනසතුන් ස්වභාවික පරිසරයේ නැරඹීමට ශ්‍රී ලංකාවේ හොඳම සෆාරි වනෝද්‍යානය." },
  { name: "අනුරාධපුර රුවන්වැලි මහා සෑය (Ruwanwelisaya)", category: "heritage", wikiTitle: "Ruwanwelisaya", lat: 8.3500, lng: 80.3964, desc: "දුටුගැමුණු රජු විසින් කරවන ලද ඓතිහාසික මහා චෛත්‍යය සහ පූජනීය අනුරාධපුර නගරය." },
  { name: "හෝටන් තැන්න - ලෝකාන්තය (World's End)", category: "mountain", wikiTitle: "Horton_Plains_National_Park", lat: 6.7805, lng: 80.7939, desc: "අඩි 4000කට වඩා ගැඹුරු ප්‍රපාතය සහ බේකර්ස් ඇල්ල නැරඹිය හැකි සුන්දර හයිකින් ගමනාන්තය." },
  { name: "පිදුරංගල ගල (Pidurangala Rock)", category: "mountain", wikiTitle: "Pidurangala_Rock", lat: 7.9665, lng: 80.7618, desc: "සීගිරිය සම්පූර්ණයෙන්ම ඉදිරියෙන් දිස්වන හිරු උදාව නැරඹීමට කදිම හයිකින් ස්ථානය." },
  { name: "දඹුල්ල රජමහා විහාරය (Dambulla Cave Temple)", category: "heritage", wikiTitle: "Dambulla_cave_temple", lat: 7.8567, lng: 80.6489, desc: "ලෝක උරුමයක් වන ලෙන් විහාර පද්ධතිය සහ බුදු පිළිම, බිතුසිතුවම් වලින් සමන්විත පූජනීය ස්ථානය." },
  { name: "ත්‍රිකුණාමලය - කෝනේශ්වරම් කෝවිල (Koneswaram)", category: "heritage", wikiTitle: "Koneswaram_Temple", lat: 8.5825, lng: 81.2456, desc: "මුහුදු වෙරළට ඉහළින් ස්වාමි රොක් කඳු මුදුනේ පිහිටි ඓතිහාසික හින්දු කෝවිල." },
  { name: "ආරුගම්බේ වෙරළ (Arugam Bay)", category: "beach", wikiTitle: "Arugam_Bay", lat: 6.8403, lng: 81.8368, desc: "ලෝක ප්‍රසිද්ධ සර්ෆිං (Surfing) පාරාදීසය සහ නිදහස් නැගෙනහිර වෙරළ තීරය." },
  { name: "ශ්‍රී පාදය (Adam's Peak / Sri Pada)", category: "mountain", wikiTitle: "Adam%27s_Peak", lat: 6.8096, lng: 80.4994, desc: "ඉර සේවය සහ බුදුන් වහන්සේගේ ශ්‍රී පාද ලාංඡනය වන්දනා කිරීමට යන පූජනීය කඳු මුදුන." },
  { name: "පින්නවල අලි අනාථාගාරය (Pinnawala)", category: "wildlife", wikiTitle: "Pinnawala_Elephant_Orphanage", lat: 7.3005, lng: 80.3871, desc: "මා ඔයේ දිය නාන අලි රංචුව සමීපයෙන් නැරඹිය හැකි පවුලේ හැමෝටම සුදුසු ස්ථානයක්." },
  { name: "පොළොන්නරුව - ගල් විහාරය (Gal Vihara)", category: "heritage", wikiTitle: "Gal_Vihara", lat: 7.9658, lng: 81.0049, desc: "එකම කළුගල් පර්වතයකින් නෙළන ලද විශිෂ්ට බුදු පිළිම සහිත ඓතිහාසික පොළොන්නරුව." },
  { name: "උණවටුන වෙරළ (Unawatuna Beach)", category: "beach", wikiTitle: "Unawatuna", lat: 6.0097, lng: 80.2484, desc: "පිහිනීමට, කොරල්පර නැරඹීමට සහ නිවාඩුවක් ගත කිරීමට ජනප්‍රිය දකුණු වෙරළ තීරය." },
  { name: "හික්කඩුව වෙරළ (Hikkaduwa Beach)", category: "beach", wikiTitle: "Hikkaduwa", lat: 6.1395, lng: 80.1063, desc: "කැස්බෑවන්, කොරල්පර සහ සර්ෆිං වලට ප්‍රසිද්ධ විචිත්‍රවත් වෙරළ තීරය." },
  { name: "බෙන්තොට වෙරළ (Bentota Beach)", category: "beach", wikiTitle: "Bentota", lat: 6.4211, lng: 79.9989, desc: "ජල ක්‍රීඩා (Water Sports), මදු ගඟ බෝට්ටු සවාරි සහ සුඛෝපභෝගී නිවාඩු නිකේතන සඳහා ප්‍රසිද්ධයි." },
  { name: "නීලාවැලි වෙරළ (Nilaveli Beach)", category: "beach", wikiTitle: "Nilaveli", lat: 8.6978, lng: 81.1922, desc: "පිරිසිදු සුදු වැලි, පරෙවි දූපත (Pigeon Island) සහ නිල්වන් මුහුදින් යුත් නිස්කලංක වෙරළ." },
  { name: "උඩවලව ජාතික වනෝද්‍යානය (Udawalawe)", category: "wildlife", wikiTitle: "Udawalawe_National_Park", lat: 6.4384, lng: 80.8886, desc: "වන අලින් රංචු පිටින් පහසුවෙන්ම දැකගත හැකි ශ්‍රී ලංකාවේ හොඳම සෆාරි ගමනාන්තයක්." },
  { name: "නකල්ස් කඳු වැටිය (Knuckles Range)", category: "mountain", wikiTitle: "Knuckles_Mountain_Range", lat: 7.4600, lng: 80.7800, desc: "ලෝක උරුම වනාන්තරයක් වන මෙය කඳු නැගීම, දියඇලි සහ කෑම්පින් වලට කදිම ස්ථානයකි." },
  { name: "සිංහරාජ වනාන්තරය (Sinharaja Forest)", category: "wildlife", wikiTitle: "Sinharaja_Forest_Reserve", lat: 6.4056, lng: 80.4222, desc: "ශ්‍රී ලංකාවට ආවේණික සතුන් සහ ශාක වලින් පිරුණු ලෝක උරුම නිවර්තන වැසි වනාන්තරය." },
  { name: "පේරාදෙණිය උද්භිද උද්‍යානය (Royal Botanical Gardens)", category: "wildlife", wikiTitle: "Royal_Botanical_Gardens,_Peradeniya", lat: 7.2696, lng: 80.5955, desc: "ඕකිඩ් මන්දිරය, යෝධ බම්බු සහ අලංකාර උද්‍යාන මංතීරු වලින් සමන්විත සුන්දර මල් වත්ත." },
  { name: "කොළඹ - ගාලු මුවදොර (Galle Face Green)", category: "beach", wikiTitle: "Galle_Face_Green", lat: 6.9244, lng: 79.8431, desc: "හිරු බැස යන සැන්දෑව, රසවත් වීදි ආහාර (Street Food) සහ සරුංගල් යැවීමට කොළඹ ජනප්‍රියම තැන." }
];

let userLocation = null;
let activeCategory = "all";
let favorites = [];
let visitedPlaces = [];

try { favorites = JSON.parse(localStorage.getItem("lankago_favorites") || "[]"); } catch (e) {}
try { visitedPlaces = JSON.parse(localStorage.getItem("lankago_visited") || "[]"); } catch (e) {}

function saveFavorites() { localStorage.setItem("lankago_favorites", JSON.stringify(favorites)); }
function saveVisited() { localStorage.setItem("lankago_visited", JSON.stringify(visitedPlaces)); }

function toggleFavorite(name) {
  favorites = favorites.includes(name) ? favorites.filter(i => i !== name) : [...favorites, name];
  saveFavorites();
  renderPlaces(searchInput ? searchInput.value : "");
}

function toggleVisited(name) {
  visitedPlaces = visitedPlaces.includes(name) ? visitedPlaces.filter(i => i !== name) : [...visitedPlaces, name];
  saveVisited();
  updateProgressBar();
  renderPlaces(searchInput ? searchInput.value : "");
}

function updateProgressBar() {
  const total = places.length;
  const done = visitedPlaces.filter(name => places.some(p => p.name === name)).length;
  const pct = total ? Math.round((done / total) * 100) : 0;
  const t = document.getElementById("progressText");
  const f = document.getElementById("progressFill");
  if (t) t.textContent = `${done} / ${total} (${pct}%)`;
  if (f) f.style.width = `${pct}%`;
}

function applyTheme(mode) {
  const isDark = mode === "dark";
  document.body.classList.toggle("dark", isDark);
  const btn = document.getElementById("themeBtn");
  if (btn) btn.textContent = isDark ? "☀️ Light" : "🌙 Dark";
  localStorage.setItem("lankago_theme", isDark ? "dark" : "light");
}

(function initTheme() {
  const saved = localStorage.getItem("lankago_theme");
  applyTheme(saved || "light");
  const btn = document.getElementById("themeBtn");
  if (btn) btn.addEventListener("click", () => applyTheme(document.body.classList.contains("dark") ? "light" : "dark"));
})();

function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
  return (R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))).toFixed(1);
}

async function fetchWikiImage(wikiTitle) {
  try {
    const res = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${wikiTitle}`);
    if (!res.ok) return null;
    const data = await res.json();
    return data.thumbnail?.source || data.originalimage?.source || null;
  } catch (e) { return null; }
}

function renderPlaces(filterText = "", highlightName = "") {
  const container = document.getElementById("placesContainer");
  if (!container) return;
  container.innerHTML = "";
  const query = filterText.toLowerCase();

  let filtered = places.filter(p => {
    const match = p.name.toLowerCase().includes(query) || p.desc.toLowerCase().includes(query);
    if (!match) return false;
    if (activeCategory === "all") return true;
    if (activeCategory === "favorites") return favorites.includes(p.name);
    if (activeCategory === "visited") return visitedPlaces.includes(p.name);
    return p.category === activeCategory;
  });

  if (userLocation) {
    filtered.sort((a, b) => parseFloat(calculateDistance(userLocation.lat, userLocation.lng, a.lat, a.lng)) - parseFloat(calculateDistance(userLocation.lat, userLocation.lng, b.lat, b.lng)));
  }

  if (filtered.length === 0) {
    container.innerHTML = `<div class="empty-state">ගැලපෙන ස්ථාන හමු වුණේ නැහැ.</div>`;
    return;
  }

  filtered.forEach(place => {
    let distText = "📍 දුර බැලීමට උඩ බොත්තම ඔබන්න";
    let mapUrl = `https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lng}`;
    if (userLocation) {
      distText = `📍 ඔබේ ස්ථානයේ සිට: ${calculateDistance(userLocation.lat, userLocation.lng, place.lat, place.lng)} km`;
      mapUrl = `https://www.google.com/maps/dir/?api=1&origin=${userLocation.lat},${userLocation.lng}&destination=${place.lat},${place.lng}`;
    }

    const isFav = favorites.includes(place.name);
    const isVisited = visitedPlaces.includes(place.name);
    const card = document.createElement("div");
    card.className = `card${place.name === highlightName ? " highlight-random" : ""}${isVisited ? " is-visited" : ""}`;
    card.innerHTML = `
      <div class="card-img-wrap">
        <img src="${place.image || `https://via.placeholder.com/800x500/0f766e/ffffff?text=${encodeURIComponent(place.name)}`}" alt="${place.name}" loading="lazy" />
        <button type="button" class="visited-btn ${isVisited ? "active" : ""}">${isVisited ? "✅ ගියා" : "☐ ගියාද?"}</button>
        <button type="button" class="fav-btn ${isFav ? "active" : ""}">${isFav ? "❤️" : "🤍"}</button>
      </div>
      <div class="card-body">
        <div class="card-title">${place.name}</div>
        <div class="card-desc">${place.desc}</div>
        <div class="distance-badge">${distText}</div>
        <div class="card-actions">
          <a class="map-btn" href="${mapUrl}" target="_blank" rel="noopener">🗺️ Google Maps</a>
          <button type="button" class="share-btn">📤 Share</button>
        </div>
      </div>
    `;
    container.appendChild(card);

    card.querySelector(".visited-btn").addEventListener("click", () => toggleVisited(place.name));
    card.querySelector(".fav-btn").addEventListener("click", () => toggleFavorite(place.name));
    card.querySelector(".share-btn").addEventListener("click", async () => {
      if (navigator.share) { try { await navigator.share({ title: place.name, text: place.desc, url: mapUrl }); } catch (e) {} }
      else if (navigator.clipboard) { await navigator.clipboard.writeText(`${place.name} - ${mapUrl}`); }
    });

    if (!place.image && place.wikiTitle) {
      const img = card.querySelector("img");
      fetchWikiImage(place.wikiTitle).then(url => { if (url) { place.image = url; img.src = url; } });
    }
  });
}

const searchInput = document.getElementById("searchInput");
if (searchInput) searchInput.addEventListener("input", (e) => renderPlaces(e.target.value));

document.querySelectorAll(".filter-chip").forEach(chip => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".filter-chip").forEach(c => c.classList.remove("active"));
    chip.classList.add("active");
    activeCategory = chip.dataset.category;
    renderPlaces(searchInput ? searchInput.value : "");
  });
});

const locBtn = document.getElementById("locBtn");
if (locBtn) {
  locBtn.addEventListener("click", () => {
    const status = document.getElementById("statusMsg");
    if (!navigator.geolocation) return;
    if (status) status.textContent = "ඔබේ ස්ථානය සොයමින් පවතී...";
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        userLocation = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        if (status) status.textContent = "✅ දුර හරියටම ගණනය කළා!";
        renderPlaces(searchInput ? searchInput.value : "");
      },
      () => { if (status) status.textContent = "Location permission දෙන්න."; }
    );
  });
}

const randomBtn = document.getElementById("randomBtn");
if (randomBtn) {
  randomBtn.addEventListener("click", () => {
    const picked = places[Math.floor(Math.random() * places.length)];
    renderPlaces("", picked.name);
    document.querySelector(".card.highlight-random")?.scrollIntoView({ behavior: "smooth", block: "center" });
  });
}

const scrollTopBtn = document.getElementById("scrollTopBtn");
if (scrollTopBtn) {
  window.addEventListener("scroll", () => scrollTopBtn.classList.toggle("show", window.scrollY > 350));
  scrollTopBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

(function initClipSwitcher() {
  const frame = document.getElementById("lankaClipFrame");
  const label = document.getElementById("clipLabel");
  const pills = document.querySelectorAll(".clip-pill");
  if (!frame || !pills.length) return;

  pills.forEach(pill => {
    pill.addEventListener("click", () => {
      pills.forEach(p => p.classList.remove("active"));
      pill.classList.add("active");

      const start = pill.dataset.start || "0";
      const title = pill.dataset.title || "Sri Lanka Clip";
      frame.src = `https://www.youtube.com/embed/frm7pr4nUao?start=${start}&autoplay=1&rel=0&playsinline=1`;
      if (label) label.textContent = `${title} — 8K Earth Wonders`;
    });
  });
})();

updateProgressBar();
renderPlaces();
