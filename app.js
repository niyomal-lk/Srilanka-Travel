const places = [
  {
    name: "සීගිරිය (Sigiriya Rock Fortress)",
    lat: 7.9570,
    lng: 80.7603,
    image: "https://images.unsplash.com/photo-1586613835341-78c143aef52c?auto=format&fit=crop&w=800&q=80",
    desc: "ලෝක උරුමයක් වන සීගිරිය, කාශ්‍යප රජුගේ බලකොටුව සහ ලෝක ප්‍රසිද්ධ සීගිරි බිතුසිතුවම් නැරඹිය හැකි ස්ථානයකි."
  },
  {
    name: "ඇල්ල - ආරුක්කු නවයේ පාලම (Nine Arch Bridge)",
    lat: 6.8768,
    lng: 81.0608,
    image: "https://images.unsplash.com/photo-1546708973-b339540b5162?auto=format&fit=crop&w=800&q=80",
    desc: "තේ වතු සහ මීදුම අතරින් දිවෙන දුම්රිය මාර්ගය සහ ශ්‍රී ලංකාවේ වඩාත්ම ජනප්‍රිය ඡායාරූප ගන්නා ස්ථානය."
  },
  {
    name: "ගාලු කොටුව (Galle Dutch Fort)",
    lat: 6.0268,
    lng: 80.2170,
    image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=800&q=80",
    desc: "ලන්දේසි ගෘහ නිර්මාණ ශිල්පය, මුහුදු වෙරළ, ලයිට් හවුස් එක සහ නිදහස් සැන්දෑවක් ගත කිරීමට සුදුසුම තැන."
  },
  {
    name: "මහනුවර ශ්‍රී දළදා මාලිගාව (Temple of the Tooth)",
    lat: 7.2936,
    lng: 80.6413,
    image: "https://images.unsplash.com/photo-1588598198321-9735fd52455b?auto=format&fit=crop&w=800&q=80",
    desc: "බුදුන් වහන්සේගේ දන්ත ධාතූන් වහන්සේ වැඩ වසන පූජනීය සහ ඓතිහාසික මධ්‍යස්ථානය."
  },
  {
    name: "මිරිස්ස වෙරළ (Mirissa Beach)",
    lat: 5.9483,
    lng: 80.4716,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    desc: "තල්මසුන් නැරඹීම (Whale Watching), සර්ෆිං සහ Coconut Tree Hill නැරඹීමට කදිම වෙරළ තීරය."
  },
  {
    name: "නුවරඑළිය (Nuwara Eliya)",
    lat: 6.9497,
    lng: 80.7891,
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80",
    desc: "සිසිල් දේශගුණය, ග්‍රෙගරි වැව, හෝටන් තැන්න සහ හරිත පැහැති තේ වතු වලින් පිරුණු සුන්දර නගරය."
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
      <img src="${place.image}" alt="${place.name}" loading="lazy" />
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

document.getElementById("searchInput").addEventListener("input", (e) => {
  renderPlaces(e.target.value);
});

document.getElementById("locBtn").addEventListener("click", () => {
  const status = document.getElementById("statusMsg");
  if (!navigator.geolocation) {
    status.textContent = "ඔබේ browser එක GPS support කරන්නේ නැහැ.";
    return;
  }
  status.textContent = "ඔබේ ස්ථානය සොයමින් පවතී...";
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      userLocation = {
        lat: pos.coords.latitude,
        lng: pos.coords.longitude
      };
      status.textContent = "✅ දුර හරියටම ගණනය කළා!";
      renderPlaces(document.getElementById("searchInput").value);
    },
    () => {
      status.textContent = "Location permission දීලා නැහැ. Settings වලින් Allow කරන්න.";
    }
  );
});

renderPlaces();
    
    
  
