// प्रोजेक्ट्स की लिस्ट। नया प्रोजेक्ट जोड़ने के लिए नीचे एक और { ... } ब्लॉक जोड़ें।
//   id        छोटा अंग्रेज़ी नाम (पेज के अंदर का पता)
//   name      नाम,  line  एक लाइन का परिचय
//   features  पहले चार-पाँच खास फ़ीचर,  more  "और फ़ीचर" दबाने पर दिखने वाले
//   link      साइट का पता,  button  बटन पर लिखा शब्द,  note  लिंक की जगह छोटी बात
//   shot      shots/ फ़ोल्डर की तस्वीर,  kind  "phone" या "wide"
//   size      "half" (आधी चौड़ाई) या "third" (तिहाई)
//   bg, ink   खाने का रंग और लिखाई का रंग
window.PROJECTS = [
  { id: "astro", name: "AstroPI सूर्य पंचांग", line: "आज का अच्छा समय, पंचांग और आपकी कुंडली।",
    features: ["दिन का चक्र: कब शुरू करें, कब रुकें", "राहुकाल, अभिजित और बाकी मुहूर्त", "जन्म विवरण से कुंडली और दशा", "Universe: ग्रह और नक्षत्रों वाला आसमान"],
    more: ["20 से ज़्यादा थीम", "राशि चुनते ही सीधा नतीजा", "फ़ोन में ऐप की तरह इंस्टॉल"],
    link: "https://astro.privacy360.online", shot: "astro", kind: "phone", size: "half", bg: "#17130f", ink: "#ffffff" },
  { id: "bhakti", name: "भक्ति", line: "आरती, चालीसा, मंत्र और श्लोक, पढ़ने और सुनने के लिए।",
    features: ["घंटी और शंख की आवाज़", "पढ़ते समय अपने आप स्क्रॉल", "हर पाठ का भावार्थ, जब चाहें तब", "एक बार खुलने के बाद बिना इंटरनेट"],
    more: ["श्लोक-दर-श्लोक बोलकर पढ़ना", "भगवान के हिसाब से पाठ", "पसंदीदा, खोज, दिन और रात का रंग", "ई-बुक रीडर, जहाँ छोड़ा वहीं से"],
    link: "https://pooja.privacy360.online", shot: "bhakti", kind: "phone", size: "half", bg: "#ffb61f", ink: "#5a0d12" },
  { id: "jobs", name: "Job Autopilot", line: "CV एक बार डालिए, मिलती-जुलती नौकरियाँ सामने।",
    features: ["हर नौकरी को CV से मिलाकर 100 में से अंक", "LinkedIn और Naukri एक ही जगह", "कहाँ अप्लाई करना है, आप तय करते हैं", "CV आपके ही डिवाइस में रहता है"],
    more: ["कई शहरों में एक साथ खोज", "कौन-सी स्किल कम है और उसके कोर्स", "रोज़ इंटरव्यू के 5 सवाल", "हाथ में आने वाली सैलरी का अंदाज़ा", "एक पेज का साफ़ CV, PDF में"],
    link: "https://jobs.privacy360.online", shot: "jobs", kind: "phone", size: "half", bg: "#1b49d6", ink: "#ffffff" },
  { id: "vr", name: "VR Games", line: "फ़ोन को VR हेडसेट में लगाइए और खेलिए।",
    features: ["दिल्ली की असली सड़कों पर ऑटो, कार, बाइक", "जंगल सफारी, जहाँ जानवर पास आते हैं", "ड्रोन, स्काईडाइव और रोलर कोस्टर", "सिर घुमाकर या बोलकर चलाइए"],
    more: ["पेरिस से मैटरहॉर्न तक वर्ल्ड ड्रोन टूर", "फूलों की घाटी के ऊपर उड़ान", "हिंदी और अंग्रेज़ी दोनों"],
    link: "https://vrgames.privacy360.online", button: "गेम खोलें", shot: "vr", kind: "phone", size: "half", bg: "#12a5b5", ink: "#04222a" },
  { id: "dressing", name: "Dressing Sense", line: "बाल कटाने से पहले देख लीजिए, कैसा लगेगा।",
    features: ["हेयरस्टाइल, दाढ़ी और चश्मे अपनी फ़ोटो पर", "चेहरे के आकार से सुझाव", "फ़ोटो फ़ोन से बाहर नहीं जाती"],
    more: ["बालों के रंग और ombre", "घूमने वाला 3D सिर", "पहले और बाद की तुलना", "नाई को दिखाने वाला कार्ड"],
    link: "https://dressing.privacy360.online", shot: "dressing", kind: "phone", size: "third", bg: "#d9c3a5", ink: "#2b1d10" },
  { id: "family", name: "FamilyTree", line: "दादाजी से बच्चों तक, पूरा परिवार एक पेड़ पर।",
    features: ["फ़ोटो से चेहरे अपने आप अलग", "हर रिश्तेदार की आवाज़ में कहानी", "सब कुछ ऑफ़लाइन, आपके ब्राउज़र में"],
    more: ["रिश्तों के नाम हिंदी और अंग्रेज़ी में", "बच्चों के लिए \"यह कौन है?\" क्विज़", "दीवार का पोस्टर, PDF और Word", "SQLite बैकअप"],
    link: "https://familytree.privacy360.online", shot: "family", kind: "phone", size: "third", bg: "#1e5a41", ink: "#ffffff" },
  { id: "paisa", name: "Paisa-Pai", line: "बोलिए \"चाय बीस रुपये\", हिसाब लिख जाएगा।",
    features: ["हिंदी और हिंग्लिश में बोलकर एंट्री", "रसीद की फ़ोटो से खर्च", "घर वालों के साथ साझा लिस्ट"],
    more: ["बिना इंटरनेट भी चलता है", "रिपोर्ट और कैटेगरी चार्ट", "किराने की अलग लिस्ट", "CSV से पुराना हिसाब लाना"],
    link: "https://paisapai.privacy360.online", shot: "paisa", kind: "phone", size: "third", bg: "#a9e3c4", ink: "#06382a" },
  { id: "car", name: "Apex Streets", line: "अपने शहर की असली सड़कों पर 3D रेसिंग।",
    features: ["नक्शे पर कोई भी जगह चुनिए", "GT कार या सुपरबाइक", "खुली सैर या ट्रैक रेस", "लीडरबोर्ड"],
    link: "https://car.privacy360.online", button: "गेम खोलें", shot: "car", kind: "wide", size: "half", bg: "#b8310f", ink: "#ffffff" },
  { id: "vanish", name: "VanishCut", line: "वीडियो एडिटर, सीधे ब्राउज़र में।",
    features: ["वॉटरमार्क ब्लर या पैच से हटाना", "काटना, जोड़ना और छोटा करना", "टेक्स्ट, सबटाइटल और स्टिकर", "फ़िल्टर, स्पीड और ऑडियो"],
    link: "https://videoeditor.privacy360.online", shot: "vanish", kind: "wide", size: "half", bg: "#5a3ce8", ink: "#ffffff" },
  { id: "download", name: "Downloadbox", line: "ऑडियो और वीडियो के रोज़ के काम, एक डिब्बे में।",
    features: ["MP3, MP4 और दूसरे फ़ॉर्मैट में बदलना", "रिंगटोन और GIF बनाना", "वीडियो का साइज़ घटाना", "फ़ाइलें ब्राउज़र में ही रहती हैं"],
    more: ["कराओके और Lo-Fi", "सबटाइटल का समय ठीक करना", "QR कोड", "Chrome और Edge एक्सटेंशन"],
    link: "https://download.privacy360.online", shot: "download", kind: "wide", size: "half", bg: "#ffc9c2", ink: "#5a0f12" },
  { id: "autotube", name: "AutoTube Studio", line: "वीडियो का फ़ोल्डर डालिए, YouTube पर कतार लग जाएगी।",
    features: ["AI से टाइटल, विवरण और टैग", "प्लेलिस्ट अपने आप", "अलग-अलग समय पर पब्लिश", "अपलोड से पहले वीडियो ट्रिम"],
    link: "https://autotube.privacy360.online", shot: "autotube", kind: "wide", size: "half", bg: "#7c3a0a", ink: "#ffffff" },
  { id: "uploader", name: "YouTube Bulk Uploader", line: "Windows ऐप, जो ढेर सारे वीडियो खुद अपलोड करता है।",
    features: ["YouTube API की सीमा के बिना", "शेड्यूल, थंबनेल, प्लेलिस्ट और सबटाइटल", "एक ही वीडियो दोबारा नहीं जाता", "स्पीड, बचा समय और पूरा इतिहास"],
    link: "https://github.com/vimal13789work-lang/YoutubeUploaderWindows", button: "GitHub पर देखें", size: "half", bg: "#cfdcea", ink: "#10263d" },
  { id: "tab", name: "My Personal Tab", line: "ब्राउज़र का हर नया टैब, आपका अपना डेस्क।",
    features: ["खुले टैब, बुकमार्क और हिस्ट्री एक बोर्ड पर", "To-Do, नोट्स और रिमाइंडर", "Ctrl+K से सब कुछ खोजिए", "डेटा आपके डिवाइस पर"],
    note: "ब्राउज़र एक्सटेंशन, अभी निजी", size: "half", bg: "#c9ccff", ink: "#211b6b" }
];
