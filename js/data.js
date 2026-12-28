/* ------------------------------------------------------------------
   CHURCH DATA — edit this one file to update details across the site.
   Fields ending in "Ml" hold the Malayalam version shown when the
   visitor switches language. Items marked "To be confirmed" are
   placeholders: replace them with the real details.
------------------------------------------------------------------- */
window.CHURCH = {
  name: "St. Gregorios Orthodox Church",
  nameMl: "സെന്റ് ഗ്രീഗോറിയോസ് ഓർത്തഡോക്സ് പള്ളി",
  place: "Marathamcode",
  placeMl: "മരത്തംകോട്",

  address: [
    "St. Gregorios Orthodox Church",
    "Kunnamkulam – Wadakkanchery Road",
    "Marathamcode, Thrissur (Dist), Kerala – 680501"
  ],
  addressMl: [
    "സെന്റ് ഗ്രീഗോറിയോസ് ഓർത്തഡോക്സ് പള്ളി",
    "കുന്നംകുളം – വടക്കാഞ്ചേരി റോഡ്",
    "മരത്തംകോട്, തൃശ്ശൂർ ജില്ല, കേരളം – 680501"
  ],
  phone: "04885 221136",
  mobile: "+91 90374 58434",
  email: "",                       // add the parish email, e.g. "office@example.org"
  instagram: "https://www.instagram.com/marathamcode_church/",
  facebook: "https://www.facebook.com/MarathancodeChurchOnline",
  youtube: "",                     // paste the YouTube channel link
  liveUrl: "",                     // link for live-streamed services
  mapQuery: "St. Gregorios Orthodox Church Marathamcode",

  vicar: {
    name: "Rev. Fr. Joseph Jose K.",
    photo: "img/committee/joseph-jose.jpg",
    mobile: "+91 94973 12642",
    nameMl: "റവ. ഫാ. ജോസഫ് ജോസ് കെ.",
    /* Each entry is one paragraph. */
    message: [
      "Dearly beloved in Christ, welcome to St. Gregorios Orthodox Church, Marathamcode. Our parish bears the name of Parumala Thirumeni and holds dear the memory of Puthencavil Kochu Thirumeni, who entered eternal rest here in 1951. These holy fathers remind us what a parish is for: prayer, fasting and service to all.",
      "Whether you belong to this parish, are far from home, or are visiting for the first time, the doors of this church are open to you. Come, let us worship the Lord together."
    ],
    messageMl: [
      "ക്രിസ്തുവിൽ പ്രിയരേ, മരത്തംകോട് സെന്റ് ഗ്രീഗോറിയോസ് ഓർത്തഡോക്സ് പള്ളിയിലേക്ക് ഏവർക്കും സ്വാഗതം. പരുമല തിരുമേനിയുടെ നാമത്തിലുള്ള നമ്മുടെ ഇടവക, 1951-ൽ ഇവിടെ വച്ച് കാലം ചെയ്ത പുത്തൻകാവിൽ കൊച്ചു തിരുമേനിയുടെ ഓർമ്മയും ഹൃദയത്തോടു ചേർത്തുപിടിക്കുന്നു. പ്രാർത്ഥനയും ഉപവാസവും ഏവർക്കുമുള്ള ശുശ്രൂഷയുമാണ് ഒരു ഇടവകയുടെ വിളിയെന്ന് ഈ പരിശുദ്ധ പിതാക്കന്മാർ നമ്മെ ഓർമ്മിപ്പിക്കുന്നു.",
      "ഈ ഇടവകാംഗമായാലും, നാട്ടിൽ നിന്ന് അകലെയായാലും, ആദ്യമായി വരുന്നവരായാലും, ഈ ദേവാലയത്തിന്റെ വാതിലുകൾ നിങ്ങൾക്കായി തുറന്നിരിക്കുന്നു. വരുവിൻ, നമുക്ക് ഒരുമിച്ച് കർത്താവിനെ ആരാധിക്കാം."
    ]
  },

  /* Scrolling news line under the banner (one list per language) */
  /* The next big programme — shown with its poster on the Home and Perunnal pages.
     Delete this whole block (or set it to null) once the programme is over. */
  upcoming: {
    image: "img/Kalkazhukal.jpeg",
    title: "Holy Week & the Washing of the Feet", titleMl: "ഹാശാ ആഴ്ചയും കാൽകഴുകൽ ശുശ്രൂഷയും",
    date: "21 – 28 March 2027", dateMl: "2027 മാർച്ച് 21 മുതൽ 28 വരെ",
    days: "21 – 28", month: "March 2027", monthMl: "മാർച്ച് 2027",
    start: "2027-03-21", end: "2027-03-28",          /* used for the "days to go" line */
    celebrant: "H.G. Dr. Joshua Mar Nicodimos Metropolitan", celebrantMl: "അഭിവന്ദ്യ ഡോ. ജോഷ്വാ മാർ നിക്കോദിമോസ് മെത്രാപ്പോലീത്ത",
    celebrantOf: "Diocese of Nilackal", celebrantOfMl: "നിലക്കൽ ഭദ്രാസനം",
    text: "The services from Hosanna Sunday to Easter Sunday will be led by His Grace as chief celebrant. All are welcome to take part in the services and receive the blessing.",
    ml: "ഓശാന ഞായറാഴ്ച മുതൽ ഉയിർപ്പ് ഞായറാഴ്ച വരെയുള്ള ശുശ്രൂഷകൾ അഭിവന്ദ്യ തിരുമനസ്സിന്റെ പ്രധാന കാർമികത്വത്തിൽ നടത്തപ്പെടുന്നു. ഏവരെയും ശുശ്രൂഷകളിൽ സംബന്ധിച്ച് അനുഗ്രഹം പ്രാപിക്കുവാൻ സ്വാഗതം ചെയ്യുന്നു.",
    /* The main days, shown as a row under the text. */
    schedule: [
      { day: "21", label: "Hosanna Sunday", ml: "ഓശാന ഞായർ" },
      { day: "25", label: "Pesaha Thursday", ml: "പെസഹാ വ്യാഴം" },
      { day: "26", label: "Good Friday", ml: "ദുഃഖവെള്ളി" },
      { day: "28", label: "Easter Sunday", ml: "ഉയിർപ്പ് ഞായർ" }
    ]
  },

  news: [
    "Holy Week & the Washing of the Feet service, 21 – 28 March 2027, led by H.G. Dr. Joshua Mar Nicodimos Metropolitan",
    "Welcome to the official website of St. Gregorios Orthodox Church, Marathamcode",
    "The new Managing Committee for 2026–2027 has taken charge"
  ],
  newsMl: [
    "ഹാശാ ആഴ്ചയും കാൽകഴുകൽ ശുശ്രൂഷയും — 2027 മാർച്ച് 21 മുതൽ 28 വരെ, അഭിവന്ദ്യ ഡോ. ജോഷ്വാ മാർ നിക്കോദിമോസ് മെത്രാപ്പോലീത്തായുടെ പ്രധാന കാർമികത്വത്തിൽ",
    "മരത്തംകോട് സെന്റ് ഗ്രീഗോറിയോസ് ഓർത്തഡോക്സ് പള്ളിയുടെ ഔദ്യോഗിക വെബ്സൈറ്റിലേക്ക് സ്വാഗതം",
    "2026–2027 വർഷത്തിലേക്കുള്ള പുതിയ ഭരണസമിതി ചുമതലയേറ്റു"
  ],

  /* Service timings — replace "To be confirmed" with the real time, e.g. "07:30 am" */
  timings: [
    { label: "Sunday – Holy Qurbana", ml: "ഞായർ – വിശുദ്ധ കുർബ്ബാന", time: "7:30 am", timeMl: "രാവിലെ 7:30" },
    { label: "Evening Prayer", ml: "സന്ധ്യാ നമസ്കാരം", time: "6:00 pm", timeMl: "വൈകിട്ട് 6:00" }
  ],

  /* Notice board entries */
  notices: [
    { date: "21 – 28 March 2027",
      text: "Holy Week and the Washing of the Feet service. The services from Hosanna Sunday to Easter Sunday will be led by His Grace Dr. Joshua Mar Nicodimos Metropolitan (Diocese of Nilackal). All are welcome.",
      ml: "ഹാശാ ആഴ്ചയും കാൽകഴുകൽ ശുശ്രൂഷയും. ഓശാന ഞായറാഴ്ച മുതൽ ഉയിർപ്പ് ഞായറാഴ്ച വരെയുള്ള ശുശ്രൂഷകൾ അഭിവന്ദ്യ ഡോ. ജോഷ്വാ മാർ നിക്കോദിമോസ് മെത്രാപ്പോലീത്ത (നിലക്കൽ ഭദ്രാസനം) തിരുമനസ്സിന്റെ പ്രധാന കാർമികത്വത്തിൽ നടത്തപ്പെടുന്നു. ഏവർക്കും സ്വാഗതം." },
    { date: "",
      text: "The new Managing Committee for 2026–2027 took charge after the Holy Qurbana, in a ceremony led by the Vicar. Vineeth K. Babu received the keys as Trustee from C. S. Thomas, and C. K. Aby received the minutes book as Secretary from Gracy Joy.",
      ml: "വിശുദ്ധ കുർബ്ബാനക്ക് ശേഷം ബഹു. വികാരിയുടെ നേതൃത്വത്തിൽ നടന്ന ചടങ്ങിൽ 2026–2027 വർഷത്തിലേക്കുള്ള പുതിയ ഭരണസമിതി ചുമതലയേറ്റു. മുൻ കൈസ്ഥാനി സി. എസ്. തോമസിൽ നിന്ന് താക്കോൽക്കൂട്ടം പുതിയ കൈസ്ഥാനി വിനീത് കെ. ബാബുവും, മുൻ സെക്രട്ടറി ഗ്രേസി ജോയിൽ നിന്ന് മിനിറ്റ്സ് ബുക്ക് പുതിയ സെക്രട്ടറി സി. കെ. അബിയും ഏറ്റുവാങ്ങി." }
  ],

  /* Managing Committee — shown on the About page. Each row: { role, roleMl, name, nameMl, photo }.
     Pictures are in img/committee; add  photo: "img/committee/name.jpg"  to a row to show one.
     Rows without a role (general members) show the name only.
     phones: the numbers printed on the committee notice; remove a row's phones to hide them. */
  committee: {
    term: "2026–2027",
    groups: [
      { title: "Office Bearers", titleMl: "ഭാരവാഹികൾ", size: "lg", rows: [
        { role: "Vicar", roleMl: "വികാരി", name: "Rev. Fr. Joseph Jose K.", phones: ["9497312642"], nameMl: "റവ. ഫാ. ജോസഫ് ജോസ് കെ.", photo: "img/committee/joseph-jose.jpg" },
        { role: "Trustee (Kaisthani)", roleMl: "കൈസ്ഥാനി", name: "Vineeth K. Babu", phones: ["9947656745"], nameMl: "വിനീത് കെ. ബാബു", photo: "img/committee/vineeth-k-babu.jpg" },
        { role: "Secretary", roleMl: "സെക്രട്ടറി", name: "C. K. Aby", phones: ["9446128135"], nameMl: "സി. കെ. അബി", photo: "img/committee/ck-abi.jpg" }
      ] },
      { title: "Ward Representatives", titleMl: "വാർഡ് പ്രതിനിധികൾ", rows: [
        { role: "St. Gregorios Ward (West)", roleMl: "സെന്റ് ഗ്രീഗോറിയോസ് വാർഡ് (പടിഞ്ഞാറ് ഭാഗം)", name: "Samson C. K.", phones: ["9846542666"], nameMl: "സാംസൺ C. K.", photo: "img/committee/samson-ck.jpg" },
        { role: "St. Thomas Ward (East)", roleMl: "സെന്റ് തോമസ് വാർഡ് (കിഴക്ക് ഭാഗം)", name: "Wilson C. K.", phones: ["9947512552"], nameMl: "വിൽസൺ C. K.", photo: "img/committee/wilson-ck.jpg" },
        { role: "Mar Philoxenos Ward (North)", roleMl: "മാർ പീലക്സിനോസ് വാർഡ് (വടക്ക് ഭാഗം)", name: "Jaison K. K.", phones: ["9847417301"], nameMl: "ജെയ്സൺ K. K.", photo: "img/committee/jaison-kk.jpg" },
        { role: "St. George Ward (South)", roleMl: "സെന്റ് ജോർജ് വാർഡ് (തെക്ക് ഭാഗം)", name: "Geevar C. K.", phones: ["9846948007"], nameMl: "ഗീവർ C. K.", photo: "img/committee/geevar-ck.jpg" },
        { role: "St. Mary's Ward (Velithiruthy)", roleMl: "സെന്റ് മേരീസ് വാർഡ് (വെളിത്തിരുത്തി)", name: "Shinoj M. C.", phones: ["9947901232"], nameMl: "ഷിനോജ് M. C.", photo: "img/committee/shinoj-mc.jpg" },
        { role: "St. Dionysius Ward (Pazhunnana, Chemmanthitta)", roleMl: "സെന്റ് ഡയനീഷ്യസ് വാർഡ് (പഴുന്നാന, ചെമ്മന്തിട്ട)", name: "Gracy Joy", phones: ["9562882449"], nameMl: "ഗ്രേസി ജോയ്", photo: "img/committee/gracy-joy.jpg" },
        { role: "St. John's Ward (Outside)", roleMl: "സെന്റ് ജോൺസ് വാർഡ് (ഔട്ട്‌സൈഡ്)", name: "Jio K. Wilson", phones: ["9633204330"], nameMl: "ജിയോ K. വിൽസൺ", photo: "img/committee/jio-k-wilson.jpg" },
        { role: "H.H. Paulose II Bava Ward (Outside)", roleMl: "പരി. പൗലോസ് ദ്വിതീയൻ ബാവാ വാർഡ് (ഔട്ട്‌സൈഡ്)", name: "Santhosh E. Simon", phones: ["9895572080"], nameMl: "സന്തോഷ് E. സൈമൺ", photo: "img/committee/santhosh-e-simon.jpg" }
      ] },
      { title: "Committee Conveners", titleMl: "കമ്മിറ്റി കൺവീനർമാർ", size: "sm", rows: [
        { role: "Food Committee", roleMl: "ഫുഡ് കമ്മിറ്റി", name: "V. P. Zachariah", phones: ["9605348833"], nameMl: "V. P. സക്കറിയ", photo: "img/committee/vp-zachariah.jpg" },
        { role: "Decoration Committee", roleMl: "ഡെക്കറേഷൻ കമ്മിറ്റി", name: "Geevar C. K.", phones: ["9846948007"], nameMl: "ഗീവർ C. K.", photo: "img/committee/geevar-ck.jpg" }
      ] },
      { title: "General Members & Auditor", titleMl: "ജനറൽ അംഗങ്ങളും ഓഡിറ്ററും", size: "sm", rows: [
        { name: "C. S. Thomas", phones: ["9446624417"], nameMl: "C. S. തോമസ്", photo: "img/committee/cs-thomas.jpg" },
        { name: "C. A. Reji", phones: ["9074127937"], nameMl: "C. A. റെജി", photo: "img/committee/ca-reji.jpg" },
        { name: "V. C. Johnson", phones: ["9544286952"], nameMl: "V. C. ജോൺസൺ", photo: "img/committee/vc-johnson.jpg" },
        { name: "Reeja Raju", phones: ["9946201931"], nameMl: "റീജ രാജു", photo: "img/committee/reeja-raju.jpg" },
        { role: "Auditor", roleMl: "ഓഡിറ്റർ", name: "Godson C. George", phones: ["9744030718"], nameMl: "ഗോഡ്സൺ C. ജോർജ്", photo: "img/committee/godson-c-george.jpg" }
      ] }
    ]
  },

  /* Bank details for offerings — leave accountNo empty to hide the box */
  account: { name: "", accountNo: "", ifsc: "", bank: "" },

  /* Home page hero. Only the FIRST entry is shown (no carousel, no photo). */
  slides: [
    { image: "", title: "St. Gregorios Orthodox Church", titleMl: "സെന്റ് ഗ്രീഗോറിയോസ് ഓർത്തഡോക്സ് പള്ളി",
      text: "Marathamcode · Diocese of Kunnamkulam", ml: "മരത്തംകോട് · കുന്നംകുളം ഭദ്രാസനം" },
    { image: "", title: "A House of Prayer", titleMl: "പ്രാർത്ഥനയുടെ ഭവനം",
      text: "Under the intercession of St. Gregorios of Parumala", ml: "പരുമല തിരുമേനിയുടെ മദ്ധ്യസ്ഥതയിൽ" },
    { image: "", title: "Come, Worship With Us", titleMl: "വരുവിൻ, നമുക്ക് ആരാധിക്കാം",
      text: "“I was glad when they said unto me, Let us go into the house of the Lord.” — Psalm 122:1",
      ml: "“യഹോവയുടെ ആലയത്തിലേക്കു നമുക്കു പോകാം എന്നു അവർ എന്നോടു പറഞ്ഞപ്പോൾ ഞാൻ സന്തോഷിച്ചു.” — സങ്കീർത്തനം 122:1" }
  ],

  /* Gallery photos: { src: "images/gallery/photo1.jpg", caption: "Perunnal 2026", captionMl: "പെരുന്നാൾ 2026" } */
  gallery: [
    { src: "img/gallery/church-2.jpg", caption: "Our church", captionMl: "നമ്മുടെ പള്ളി" },
    { src: "img/gallery/church-1.jpg", caption: "The church and the flagstaff", captionMl: "പള്ളിയും കൊടിമരവും" },
    { src: "img/gallery/church-3.jpg", caption: "The church and the stone cross", captionMl: "പള്ളിയും കൽക്കുരിശും" }
  ],

  /* Kalpanas shown on the Diocese page — newest first. Copy the title and link from
     https://mosc.in/downloads/kalpana/ when a new one is published. */
  kalpanasUrl: "https://mosc.in/downloads/kalpana/kalpana-2026/",
  kalpanas: [
    { no: "376", title: "Christmas 2026", titleMl: "ക്രിസ്തുമസ് 2026", url: "https://mosc.in/uploads/2026/01/No.-376-2026-Christmas-Kalpana-2026.pdf" },
    { no: "375", title: "HRM – KYC", url: "https://mosc.in/uploads/2026/01/No.-375-2026-HRM-Kalpana-KYC-.pdf" },
    { no: "354", title: "Perunnal Kalpana – L.L. Mar Dionysius and L.L. Dr. Paulose Mar Gregorios", titleMl: "പെരുന്നാൾ കല്പന – മാർ ദീവന്നാസിയോസ്, ഡോ. പൗലോസ് മാർ ഗ്രീഗോറിയോസ്", url: "https://mosc.in/uploads/2026/01/No.-354-2026-Perunnal-Kalpana-L.-L.-Mar-Dionysius-and-L.-L.-Dr.-Paulose-Mar-Gregorios.pdf" },
    { no: "353", title: "Perunnal – H.H. Baselios Augen I", titleMl: "പെരുന്നാൾ – പരിശുദ്ധ ബസേലിയോസ് ഔഗേൻ പ്രഥമൻ", url: "https://mosc.in/uploads/2026/01/No.-353-2026-Perunnal-H-H-Baselios-Augen-I.pdf" },
    { no: "339", title: "Perunnal Kalpana – H.H. Marthoma Mathews I", titleMl: "പെരുന്നാൾ കല്പന – പരിശുദ്ധ മാർത്തോമ്മാ മാത്യൂസ് പ്രഥമൻ", url: "https://mosc.in/uploads/2026/01/No.-339-2026-Perunnal-Kalpana-H-H-Marthoma-Mathews-I.pdf" },
    { no: "131", title: "Puthencavu Perunnal Kalpana", titleMl: "പുത്തൻകാവ് പെരുന്നാൾ കല്പന", url: "https://mosc.in/uploads/2026/01/No.-131-2026-Puthencavu-Perinnal-Kalpana-.pdf" }
  ]
};
