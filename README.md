# Vimal Labs

विमल के सारे ऐप और साइट, एक ही जगह: **https://vimal.privacy360.online**

| प्रोजेक्ट | क्या करता है | लिंक |
|---|---|---|
| AstroPI सूर्य पंचांग | कुंडली, पंचांग और रोज़ के मुहूर्त | [astro](https://astro.privacy360.online) |
| भक्ति | आरती, चालीसा, मंत्र और श्लोक | [pooja](https://pooja.privacy360.online) |
| Job Autopilot | CV से मिलती-जुलती नौकरियाँ ढूँढना | [jobs](https://jobs.privacy360.online) |
| VR Games | फ़ोन वाले VR हेडसेट के गेम्स | [vrgames](https://vrgames.privacy360.online) |
| प्रॉम्प्ट लाइब्रेरी | 260 तैयार AI प्रॉम्प्ट | [prompts](https://prompts.privacy360.online) |
| स्टिकमैन | कहानी से हिंदी आवाज़ वाला कार्टून वीडियो | [stickman](https://stickman.privacy360.online) |
| Dressing Sense | हेयरस्टाइल और लुक आज़माना | [dressing](https://dressing.privacy360.online) |
| FamilyTree | ऑफ़लाइन वंशवृक्ष | [familytree](https://familytree.privacy360.online) |
| Paisa-Pai | खर्च और कमाई का हिसाब | [paisapai](https://paisapai.privacy360.online) |
| Apex Streets | असली सड़कों पर 3D रेसिंग | [car](https://car.privacy360.online) |
| VanishCut | ब्राउज़र में वीडियो एडिटर | [videoeditor](https://videoeditor.privacy360.online) |
| Downloadbox | ऑडियो-वीडियो टूलबॉक्स | [download](https://download.privacy360.online) |
| AutoTube Studio | YouTube पर थोक अपलोड | [autotube](https://autotube.privacy360.online) |
| YouTube Bulk Uploader | Windows का अपलोडर ऐप | [GitHub](https://github.com/vimal13789work-lang/YoutubeUploaderWindows) |
| 3D-Labs | ब्राउज़र में 3D किरदार बनाना | [3d](https://3d.privacy360.online) |
| My Personal Tab | ब्राउज़र का नया टैब पेज | एक्सटेंशन |

## तीन व्यू

पेज हमेशा 3D में खुलता है। ऊपर दाएँ बटन से व्यू बदलते हैं।

- **3D घेरा:** ऐप की स्क्रीनें घेरे में। बाएँ-दाएँ खींचिए। सीधा पता: https://vimal.privacy360.online/?view=3d
- **3D सीढ़ी:** घूमती सीढ़ी, ऊपर-नीचे खींचिए। सीधा पता: https://vimal.privacy360.online/?view=tower
- **सादा:** हर प्रोजेक्ट का अपना रंगीन हिस्सा। सीधा पता: https://vimal.privacy360.online/?view=wall

तीनों का डेटा `public/projects.js` से आता है, जो हर प्रोजेक्ट की README पर आधारित है। सादा व्यू `app.js` और `style.css` में है, 3D व्यू `space.js` और `space.css` में।

## नया प्रोजेक्ट जोड़ना

1. `public/projects.js` की लिस्ट में एक ब्लॉक जोड़ें। हर खाने का मतलब उसी फ़ाइल के ऊपर लिखा है।
2. स्क्रीनशॉट `public/shots/` में रखें।

## होस्टिंग

`public/` सादी HTML साइट है, कोई build नहीं। `main` पर चेक इन होते ही Cloudflare उसे अपने आप लाइव कर देता है (`wrangler.jsonc`)।
