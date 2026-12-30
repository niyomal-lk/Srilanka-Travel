const places = [
  {
    name: "සීගිරිය (Sigiriya Rock Fortress)",
    lat: 7.9570,
    lng: 80.7603,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Sigiriya_%28141688197%29.jpeg/800px-Sigiriya_%28141688197%29.jpeg",
    desc: "ලෝක උරුමයක් වන සීගිරිය, කාශ්‍යප රජුගේ බලකොටුව සහ ලෝක ප්‍රසිද්ධ සීගිරි බිතුසිතුවම් නැරඹිය හැකි ස්ථානයකි."
  },
  {
    name: "ඇල්ල - ආරුක්කු නවයේ පාලම (Nine Arch Bridge)",
    lat: 6.8768,
    lng: 81.0608,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Nine_Arches_Bridge_Ella.jpg/800px-Nine_Arches_Bridge_Ella.jpg",
    desc: "තේ වතු සහ මීදුම අතරින් දිවෙන දුම්රිය මාර්ගය සහ ශ්‍රී ලංකාවේ වඩාත්ම ජනප්‍රිය ඡායාරූප ගන්නා ස්ථානය."
  },
  {
    name: "ගාලු කොටුව (Galle Dutch Fort)",
    lat: 6.0268,
    lng: 80.2170,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Galle_Fort_Lighthouse.jpg/800px-Galle_Fort_Lighthouse.jpg",
    desc: "ලන්දේසි ගෘහ නිර්මාණ ශිල්පය, මුහුදු වෙරළ, ලයිට් හවුස් එක සහ නිදහස් සැන්දෑවක් ගත කිරීමට සුදුසුම තැන."
  },
  {
    name: "මහනුවර ශ්‍රී දළදා මාලිගාව (Temple of the Tooth)",
    lat: 7.2936,
    lng: 80.6413,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Sri_Dalada_Maligawa_Kandy.jpg/800px-Sri_Dalada_Maligawa_Kandy.jpg",
    desc: "බුදුන් වහන්සේගේ දන්ත ධාතූන් වහන්සේ වැඩ වසන පූජනීය සහ ඓතිහාසික මධ්‍යස්ථානය."
  },
  {
    name: "මිරිස්ස - Coconut Tree Hill",
    lat: 5.9447,
    lng: 80.4592,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Coconut_Tree_Hill_Mirissa.jpg/800px-Coconut_Tree_Hill_Mirissa.jpg",
    desc: "තල්මසුන් නැරඹීම (Whale Watching), සර්ෆිං සහ Coconut Tree Hill නැරඹීමට කදිම වෙරළ තීරය."
  },
  {
    name: "නුවරඑළිය - ග්‍රෙගරි වැව (Gregory Lake)",
    lat: 6.9570,
    lng: 80.7795,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Gregory_Lake_Nuwara_Eliya.jpg/800px-Gregory_Lake_Nuwara_Eliya.jpg",
    desc: "සිසිල් දේශගුණය, ග්‍රෙගරි වැව, හෝටන් තැන්න සහ හරිත පැහැති තේ වතු වලින් පිරුණු සුන්දර නගරය."
  },
  {
    name: "යාල ජාතික වනෝද්‍යානය (Yala National Park)",
    lat: 6.3716,
    lng: 81.5169,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Sri_Lankan_leopard_%28Panthera_pardus_kotiya%29_at_Yala_National_Park.jpg/800px-Sri_Lankan_leopard_%28Panthera_pardus_kotiya%29_at_Yala_National_Park.jpg",
    desc: "දිවියන්, අලින් සහ වනසතුන් ස්වභාවික පරිසරයේ නැරඹීමට ශ්‍රී ලංකාවේ හොඳම සෆාරි වනෝද්‍යානය."
  },
  {
    name: "අනුරාධපුර රුවන්වැලි මහා සෑය (Ruwanwelisaya)",
    lat: 8.3500,
    lng: 80.3964,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Ruwanwelisaya_Stupa_Anuradhapura.jpg/800px-Ruwanwelisaya_Stupa_Anuradhapura.jpg",
    desc: "දුටුගැමුණු රජු විසින් කරවන ලද ඓතිහාසික මහා චෛත්‍යය සහ පූජනීය අනුරාධපුර නගරය."
  },
  {
    name: "හෝටන් තැන්න - ලෝකාන්තය (World's End)",
    lat: 6.7805,
    lng: 80.7939,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/World%27s_End_Horton_Plains.jpg/800px-World%27s_End_Horton_Plains.jpg",
    desc: "අඩි 4000කට වඩා ගැඹුරු ප්‍රපාතය සහ බේකර්ස් ඇල්ල නැරඹිය හැකි සුන්දර හයිකින් ගමනාන්තය."
  },
  {
    name: "පිදුරංගල ගල (Pidurangala Rock)",
    lat: 7.9665,
    lng: 80.7618,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Sigiriya_from_Pidurangala_Rock.jpg/800px-Sigiriya_from_Pidurangala_Rock.jpg",
    desc: "සීගිරිය සම්පූර්ණයෙන්ම ඉදිරියෙන් දිස්වන හිරු උදාව නැරඹීමට කදිම හයිකින් ස්ථානය."
  },
  {
    name: "දඹුල්ල රජමහා විහාරය (Dambulla Cave Temple)",
    lat: 7.8567,
    lng: 80.6489,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Dambulla_Cave_Temple_Golden_Buddha.jpg/800px-Dambulla_Cave_Temple_Golden_Buddha.jpg",
    desc: "ලෝක උරුමයක් වන ලෙන් විහාර පද්ධතිය සහ බුදු පිළිම, බිතුසිතුවම් වලින් සමන්විත පූජනීය ස්ථානය."
  },
  {
    name: "ත්‍රිකුණාමලය - කෝනේශ්වරම් කෝවිල (Koneswaram)",
    lat: 8.5825,
    lng: 81.2456,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Koneswaram_temple_Trincomalee.jpg/800px-Koneswaram_temple_Trincomalee.jpg",
    desc: "මුහුදු වෙරළට ඉහළින් ස්වාමි රොක් කඳු මුදුනේ පිහිටි ඓතිහාසික හින්දු කෝවිල."
  },
  {
    name: "ආරුගම්බේ වෙරළ (Arugam Bay)",
    lat: 6.8403,
    lng: 81.8368,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Arugam_Bay_beach.jpg/800px-Arugam_Bay_beach.jpg",
    desc: "ලෝක ප්‍රසිද්ධ සර්ෆිං (Surfing) පාරාදීසය සහ නිදහස් නැගෙනහිර වෙරළ තීරය."
  },
  {
    name: "ශ්‍රී පාදය (Adam's Peak / Sri Pada)",
    lat: 6.8096,
    lng: 80.4994,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Adam%27s_Peak_Sri_Lanka.jpg/800px-Adam%27s_Peak_Sri_Lanka.jpg",
    desc: "ඉර සේවය සහ බුදුන් වහන්සේගේ ශ්‍රී පාද ලාංඡනය වන්දනා කිරීමට යන පූජනීය කඳු මුදුන."
  },
  {
    name: "පින්නවල අලි අනාථාගාරය (Pinnawala)",
    lat: 7.3005,
    lng: 80.3871,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/Elephants_bathing_in_Pinnawala.jpg/800px-Elephants_bathing_in_Pinnawala.jpg",
    desc: "මා ඔයේ දිය නාන අලි රංචුව සමීපයෙන් නැරඹිය හැකි පවුලේ හැමෝටම සුදුසු ස්ථානයක්."
  },
  {
    name: "පොළොන්නරුව - ගල් විහාරය (Gal Vihara)",
    lat: 7.9658,
    lng: 81.0049,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Gal_Vihara_Polonnaruwa.jpg/800px-Gal_Vihara_Polonnaruwa.jpg",
    desc: "එකම කළුගල් පර්වතයකින් නෙළන ලද විශිෂ්ට බුදු පිළිම සහිත ඓතිහාසික පොළොන්නරුව."
  },
  {
    name: "උණවටුන වෙරළ (Unawatuna Beach)",
    lat: 6.0097,
    lng: 80.2484,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/Unawatuna_beach.jpg/800px-Unawatuna_beach.jpg",
    desc: "පිහිනීමට, කොරල්පර නැරඹීමට සහ නිවාඩුවක් ගත කිරීමට ජනප්‍රිය දකුණු වෙරළ තීරය."
  },
  {
    name: "හික්කඩුව වෙරළ (Hikkaduwa Beach)",
    lat: 6.1395,
    lng: 80.1063,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Hikkaduwa_Beach.jpg/800px-Hikkaduwa_Beach.jpg",
    desc: "කැස්බෑවන්, කොරල්පර සහ සර්ෆිං වලට ප්‍රසිද්ධ විචිත්‍රවත් වෙරළ තීරය."
  },
  {
    name: "බෙන්තොට වෙරළ (Bentota Beach)",
    lat: 6.4211,
    lng: 79.9989,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Bentota_Beach.jpg/800px-Bentota_Beach.jpg",
    desc: "ජල ක්‍රීඩා (Water Sports), මදු ගඟ බෝට්ටු සවාරි සහ සුඛෝපභෝගී නිවාඩු නිකේතන සඳහා ප්‍රසිද්ධයි."
  },
  {
    name: "නීලාවැලි වෙරළ (Nilaveli Beach)",
    lat: 8.6978,
    lng: 81.1922,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Nilaveli_Beach.jpg/800px-Nilaveli_Beach.jpg",
    desc: "පිරිසිදු සුදු වැලි, පරෙවි දූපත (Pigeon Island) සහ නිල්වන් මුහුදින් යුත් නිස්කලංක වෙරළ."
  },
  {
    name: "උඩවලව ජාතික වනෝද්‍යානය (Udawalawe)",
    lat: 6.4384,
    lng: 80.8886,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Elephants_in_Udawalawe_National_Park.jpg/800px-Elephants_in_Udawalawe_National_Park.jpg",
    desc: "වන අලින් රංචු පිටින් පහසුවෙන්ම දැකගත හැකි ශ්‍රී ලංකාවේ හොඳම සෆාරි ගමනාන්තයක්."
  },
  {
    name: "නකල්ස් කඳු වැටිය (Knuckles Range)",
    lat: 7.4600,
    lng: 80.7800,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Knuckles_Mountain_Range.jpg/800px-Knuckles_Mountain_Range.jpg",
    desc: "ලෝක උරුම වනාන්තරයක් වන මෙය කඳු නැගීම, දියඇලි සහ කෑම්පින් වලට කදිම ස්ථානයකි."
  },
  {
    name: "සිංහරාජ වනාන්තරය (Sinharaja Forest)",
    lat: 6.4056,
    lng: 80.4222,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Sinharaja_Forest_Reserve.jpg/800px-Sinharaja_Forest_Reserve.jpg",
    desc: "ශ්‍රී ලංකාවට ආවේණික සතුන් සහ ශාක වලින් පිරුණු ලෝක උරුම නිවර්තන වැසි වනාන්තරය."
  },
  {
    name: "පේරාදෙණිය උද්භිද උද්‍යානය (Royal Botanical Gardens)",
    lat: 7.2696,
    lng: 80.5955,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Royal_Botanical_Gardens_Peradeniya.jpg/800px-Royal_Botanical_Gardens_Peradeniya.jpg",
    desc: "ඕකිඩ් මන්දිරය, යෝධ බම්බු සහ අලංකාර උද්‍යාන මංතීරු වලින් සමන්විත සුන්දර මල් වත්ත."
  },
  {
    name: "කොළඹ - ගාලු මුවදොර (Galle Face Green)",
    lat: 6.9244,
    lng: 79.8431,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Galle_Face_Green_Colombo.jpg/800px-Galle_Face_Green_Colombo.jpg",
    desc: "හිරු බැස යන සැන්දෑව, රසවත් වීදි ආහාර (Street Food) සහ සරුංගල් යැවීමට කොළඹ ජනප්‍රියම තැන."
  }
];

let userLocation = null;

function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return (R * c).toFixed(1);
}

function renderPlaces(filterText = "") {
  const container = document.getElementById("placesContainer");
  if (!container) return;
  container.innerHTML = "";

  const filtered = places.filter(p =>
    p.name.toLowerCase().includes(filterText.toLowerCase()) ||
    p.desc.toLowerCase().includes(filterText.toLowerCase())
  );

  filtered.forEach(place => {
    let distText = "📍 දුර බැලීමට උඩ බොත්තම ඔබන්න";
    let mapUrl = `https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lng}`;

    if (userLocation) {
      const km = calculateDistance(userLocation.lat, userLocation.lng, place.lat, place.lng);
      distText = `📍 ඔබේ ස්ථානයේ සිට: ${km} km`;
      mapUrl = `https://www.google.com/maps/dir/?api=1&origin=${userLocation.lat},${userLocation.lng}&destination=${place.lat},${place.lng}`;
    }

    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img 
        src="${place.image}" 
        alt="${place.name}" 
        loading="lazy" 
        onerror="this.onerror=null; this.src='https://via.placeholder.com/800x500/0f766e/ffffff?text=${encodeURIComponent(place.name)}';"
      />
      <div class="card-body">
        <div class="card-title">${place.name}</div>
        <div class="card-desc">${place.desc}</div>
        <div class="distance-badge">${distText}</div>
        <a class="map-btn" href="${mapUrl}" target="_blank" rel="noopener">🗺️ Google Maps වලින් යන්න</a>
      </div>
    `;
    container.appendChild(card);
  });
}

const searchInput = document.getElementById("searchInput");
if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    renderPlaces(e.target.value);
  });
}

const locBtn = document.getElementById("locBtn");
if (locBtn) {
  locBtn.addEventListener("click", () => {
    const status = document.getElementById("statusMsg");
    if (!navigator.geolocation) {
      if (status) status.textContent = "ඔබේ browser එක GPS support කරන්නේ නැහැ.";
      return;
    }
    if (status) status.textContent = "ඔබේ ස්ථානය සොයමින් පවතී...";
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        userLocation = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude
        };
        if (status) status.textContent = "✅ දුර හරියටම ගණනය කළා!";
        renderPlaces(searchInput ? searchInput.value : "");
      },
      () => {
        if (status) status.textContent = "Location permission දීලා නැහැ. Settings වලින් Allow කරන්න.";
      }
    );
  });
}

renderPlaces();

// Splash Screen Hide Logic (Fast & Safe)
function hideSplashScreen() {
  const splash = document.getElementById("splash-screen");
  if (splash) {
    splash.classList.add("hide");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  setTimeout(hideSplashScreen, 1500);
});

setTimeout(hideSplashScreen, 3000);

// PWA Service Worker Registration
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/Srilanka-Travel/sw.js").catch(() => {});
  });
}

// Install App Button Logic
let deferredInstallPrompt = null;
const installBtn = document.getElementById("installBtn");

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  if (installBtn) {
    installBtn.hidden = false;
  }
});

installBtn?.addEventListener("click", async () => {
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    installBtn.hidden = true;
    return;
  }

  alert(
    "iPhone/iPad (Safari): Share (↑) → Add to Home Screen ඔබන්න.\nAndroid/PC: Browser menu එකෙන් Install app / Add to Home screen තෝරන්න."
  );
});

window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
  if (installBtn) {
    installBtn.hidden = true;
  }
});
