const COLOMBO = { lat: 6.9271, lon: 79.8612 };
let userOrigin = { ...COLOMBO };
let originLabel = "කොළඹ සිට";

const places = [
  {
    id: "sigiriya",
    name: "Sigiriya Lion Rock",
    district: "Matale",
    category: "Heritage",
    lat: 7.957,
    lon: 80.7603,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Sigiriya_rock.jpg/640px-Sigiriya_rock.jpg",
    desc: "පුරාණ රාජධානියක නටබුන් සහ චිත්‍ර තියෙන, උදෑසනට යන්න මරු ඓතිහාසික ගල."
  },
  {
    id: "ella-nine-arches",
    name: "Nine Arches Bridge (Ella)",
    district: "Badulla",
    category: "Hill Country",
    lat: 6.8768,
    lon: 81.0608,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Nine_Arches_Bridge%2C_Ella%2C_Sri_Lanka.jpg/640px-Nine_Arches_Bridge%2C_Ella%2C_Sri_Lanka.jpg",
    desc: "කඳුකරයේ හරිත පරිසරය මැදින් දුම්රිය යන වෙලාවට ඡායාරූප ගන්න සුපිරි තැනක්."
  },
  {
    id: "galle-fort",
    name: "Galle Dutch Fort",
    district: "Galle",
    category: "Beach",
    lat: 6.0267,
    lon: 80.217,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Galle_Fort_Lighthouse.jpg/640px-Galle_Fort_Lighthouse.jpg",
    desc: "මුහුදු සුළඟත් එක්ක පැරණි වීදි, cafés සහ lighthouse එක බලන්න හොඳම තැන."
  },
  {
    id: "kandy-dalada",
    name: "Temple of the Sacred Tooth Relic",
    district: "Kandy",
    category: "Heritage",
    lat: 7.2936,
    lon: 80.6413,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Sri_Dalada_Maligawa_Kandy.jpg/640px-Sri_Dalada_Maligawa_Kandy.jpg",
    desc: "මහනුවර වැව අද්දර පිහිටි, සෑම සංචාරකයෙක්ම අනිවාර්යයෙන්ම වැඳපුදා ගත යුතු ස්ථානය."
  },
  {
    id: "yala",
    name: "Yala National Park",
    district: "Hambantota",
    category: "Wildlife",
    lat: 6.3725,
    lon: 81.5169,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Sri_Lankan_leopard_%28Panthera_pardus_kotiya%29_female_at_Yala.jpg/640px-Sri_Lankan_leopard_%28Panthera_pardus_kotiya%29_female_at_Yala.jpg",
    desc: "දිවියන්, අලි සහ කුරුල්ලන් බලන්න Safari යන්න ලංකාවේ තියෙන ප්‍රසිද්ධම වනෝද්‍යානය."
  },
  {
    id: "mirissa",
    name: "Mirissa Beach & Coconut Tree Hill",
    district: "Matara",
    category: "Beach",
    lat: 5.9483,
    lon: 80.4563,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Mirissa_beach_Sri_Lanka.jpg/640px-Mirissa_beach_Sri_Lanka.jpg",
    desc: "පොල් ගස් කන්ද, Sunset එක සහ Whale Watching වලට සුපිරි වෙරළ තීරයක්."
  },
  {
    id: "nuwara-eliya",
    name: "Gregory Lake (Nuwara Eliya)",
    district: "Nuwara Eliya",
    category: "Hill Country",
    lat: 6.9565,
    lon: 80.7852,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Gregory_Lake_Nuwara_Eliya.jpg/640px-Gregory_Lake_Nuwara_Eliya.jpg",
    desc: "සීතල කාලගුණය, තේ වතු සහ බෝට්ටු සවාරි එක්ක පවුලේ හැමෝටම නිවාඩුවක් ගත කරන්න මරු."
  },
  {
    id: "horton-plains",
    name: "Horton Plains (World's End)",
    district: "Nuwara Eliya",
    category: "Hill Country",
    lat: 6.8096,
    lon: 80.802,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/World%27s_End_Horton_Plains.jpg/640px-World%27s_End_Horton_Plains.jpg",
    desc: "මීදුමෙන් වැසුණු තැනිතලාව, ලෝකාන්තය සහ බේකර්ස් ඇල්ල බලන්න උදේම යන්න ඕන hike එක."
  },
  {
    id: "trincomalee",
    name: "Nilaveli & Pigeon Island",
    district: "Trincomalee",
    category: "Beach",
    lat: 8.6946,
    lon: 81.1924,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Nilaveli_beach.jpg/640px-Nilaveli_beach.jpg",
    desc: "පිරිසිදු නිල් පාට මුහුද සහ Snorkeling වලට ලංකාවේ තියෙන ලස්සනම වෙරළක්."
  },
  {
    id: "anuradhapura",
    name: "Ruwanwelisaya & Sacred City",
    district: "Anuradhapura",
    category: "Heritage",
    lat: 8.35,
    lon: 80.3964,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Ruwanwelisaya_stupa.jpg/640px-Ruwanwelisaya_stupa.jpg",
    desc: "ශ්‍රී ලංකාවේ පැරණිම රාජධානියේ පූජනීය ස්ථාන සහ ශ්‍රී මහා බෝධිය පිහිටි ඓතිහාසික නගරය."
  }
];

function distanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const toRad = (v) => (v * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

const grid = document.getElementById("placesGrid");
const searchInput = document.getElementById("searchInput");
const filters = document.getElementById("filters");
const locBtn = document.getElementById("locBtn");
const locStatus = document.getElementById("locStatus");

let activeCat = "all";
let savedIds = JSON.parse(localStorage.getItem("lanka_go_favs") || "[]");

function toggleFav(id) {
  if (savedIds.includes(id)) {
    savedIds = savedIds.filter((item) => item !== id);
  } else {
    savedIds.push(id);
  }
  localStorage.setItem("lanka_go_favs", JSON.stringify(savedIds));
  render();
}

function render() {
  const q = searchInput.value.trim().toLowerCase();
  const filtered = places.filter((p) => {
    const matchCat =
      activeCat === "all" ||
      (activeCat === "favorites" ? savedIds.includes(p.id) : p.category === activeCat);
    const matchText =
      p.name.toLowerCase().includes(q) || p.district.toLowerCase().includes(q);
    return matchCat && matchText;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p style="color:#94a3b8; grid-column:1/-1; text-align:center;">මෙහි කිසිදු ස්ථානයක් හමු නොවීය.</p>`;
    return;
  }

  grid.innerHTML = filtered
    .map((p) => {
      const km = distanceKm(userOrigin.lat, userOrigin.lon, p.lat, p.lon);
      const mapUrl = `https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lon}`;
      const isSaved = savedIds.includes(p.id);
      return `
        <article class="card">
          <img src="${p.image}" alt="${p.name}" loading="lazy" />
          <div class="card-body">
            <span class="badge">${p.category} • ${p.district}</span>
            <h3>${p.name}</h3>
            <div class="meta">${originLabel} ආසන්න දුර: ~${km} km (straight-line)</div>
            <p class="desc">${p.desc}</p>
            <div class="card-actions">
              <a class="map-btn" href="${mapUrl}" target="_blank" rel="noopener">Google Maps මාර්ගය</a>
              <button class="fav-btn ${isSaved ? "saved" : ""}" data-id="${p.id}" title="Save to favorites">
                ${isSaved ? "❤️" : "🤍"}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

locBtn.addEventListener("click", () => {
  if (!navigator.geolocation) {
    locStatus.textContent = "ඔබේ browser එකේ GPS support නැහැ.";
    return;
  }

  locStatus.textContent = "ඔබේ තැන සොයමින්...";
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      userOrigin = {
        lat: pos.coords.latitude,
        lon: pos.coords.longitude
      };
      originLabel = "ඔබ ඉන්න තැන සිට";
      locStatus.textContent = "සාර්ථකයි: ඔබේ GPS ස්ථානය අනුව දුර පෙන්වයි";
      render();
    },
    () => {
      locStatus.textContent = "Location අවසර දුන්නේ නැහැ (කොළඹ සිට පෙන්වයි).";
    }
  );
});

grid.addEventListener("click", (e) => {
  const btn = e.target.closest(".fav-btn");
  if (!btn) return;
  toggleFav(btn.dataset.id);
});

filters.addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
  btn.classList.add("active");
  activeCat = btn.dataset.cat;
  render();
});

searchInput.addEventListener("input", render);
render();