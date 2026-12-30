const places = [
  {
    name: "සීගිරිය (Sigiriya Rock Fortress)",
    wikiTitle: "Sigiriya",
    lat: 7.9570,
    lng: 80.7603,
    desc: "ලෝක උරුමයක් වන සීගිරිය, කාශ්‍යප රජුගේ බලකොටුව සහ ලෝක ප්‍රසිද්ධ සීගිරි බිතුසිතුවම් නැරඹිය හැකි ස්ථානයකි."
  },
  {
    name: "ඇල්ල - ආරුක්කු නවයේ පාලම (Nine Arch Bridge)",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Nine_Arches_Bridge_in_Ella%2C_Sri_Lanka.jpg/800px-Nine_Arches_Bridge_in_Ella%2C_Sri_Lanka.jpg",
    wikiTitle: "Demodara_Nine_Arch_Bridge",
    lat: 6.8768,
    lng: 81.0608,
    desc: "තේ වතු සහ මීදුම අතරින් දිවෙන දුම්රිය මාර්ගය සහ ශ්‍රී ලංකාවේ වඩාත්ම ජනප්‍රිය ඡායාරූප ගන්නා ස්ථානය."
  },
  {
    name: "ගාලු කොටුව (Galle Dutch Fort)",
    wikiTitle: "Galle_Fort",
    lat: 6.0268,
    lng: 80.2170,
    desc: "ලන්දේසි ගෘහ නිර්මාණ ශිල්පය, මුහුදු වෙරළ, ලයිට් හවුස් එක සහ නිදහස් සැන්දෑවක් ගත කිරීමට සුදුසුම තැන."
  },
  {
    name: "මහනුවර ශ්‍රී දළදා මාලිගාව (Temple of the Tooth)",
    wikiTitle: "Temple_of_the_Tooth",
    lat: 7.2936,
    lng: 80.6413,
    desc: "බුදුන් වහන්සේගේ දන්ත ධාතූන් වහන්සේ වැඩ වසන පූජනීය සහ ඓතිහාසික මධ්‍යස්ථානය."
  },
  {
    name: "මිරිස්ස - Coconut Tree Hill",
    wikiTitle: "Mirissa",
    lat: 5.9447,
    lng: 80.4592,
    desc: "තල්මසුන් නැරඹීම (Whale Watching), සර්ෆිං සහ Coconut Tree Hill නැරඹීමට කදිම වෙරළ තීරය."
  },
  {
    name: "නුවරඑළිය - ග්‍රෙගරි වැව (Gregory Lake)",
    wikiTitle: "Lake_Gregory_(Nuwara_Eliya)",
    lat: 6.9570,
    lng: 80.7795,
    desc: "සිසිල් දේශගුණය, ග්‍රෙගරි වැව, හෝටන් තැන්න සහ හරිත පැහැති තේ වතු වලින් පිරුණු සුන්දර නගරය."
  },
  {
    name: "යාල ජාතික වනෝද්‍යානය (Yala National Park)",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Sri_Lankan_leopard_%28Panthera_pardus_kotiya%29_at_Yala_National_Park.jpg/800px-Sri_Lankan_leopard_%28Panthera_pardus_kotiya%29_at_Yala_National_Park.jpg",
    wikiTitle: "Sri_Lankan_leopard",
    lat: 6.3716,
    lng: 81.5169,
    desc: "දිවියන්, අලින් සහ වනසතුන් ස්වභාවික පරිසරයේ නැරඹීමට ශ්‍රී ලංකාවේ හොඳම සෆාරි වනෝද්‍යානය."
  },
  {
    name: "අනුරාධපුර රුවන්වැලි මහා සෑය (Ruwanwelisaya)",
    wikiTitle: "Ruwanwelisaya",
    lat: 8.3500,
    lng: 80.3964,
    desc: "දුටුගැමුණු රජු විසින් කරවන ලද ඓතිහාසික මහා චෛත්‍යය සහ පූජනීය අනුරාධපුර නගරය."
  },
  {
    name: "හෝටන් තැන්න - ලෝකාන්තය (World's End)",
    wikiTitle: "Horton_Plains_National_Park",
    lat: 6.7805,
    lng: 80.7939,
    desc: "අඩි 4000කට වඩා ගැඹුරු ප්‍රපාතය සහ බේකර්ස් ඇල්ල නැරඹිය හැකි සුන්දර හයිකින් ගමනාන්තය."
  },
  {
