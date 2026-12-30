/* Everything that changes often lives here: contact, locations, work and videos. */
window.STUDIO = {
  name: "INK ROOM by PRAD",
  whatsapp: "919211894060",
  phoneShown: "92118 94060",
  since: 2016,
  hours: "Mon to Sun, 11:00 AM to 9:30 PM",
  rating: "4.8", reviews: 176,            /* Google listing, checked 29 Dec 2026 */
  email: "inkroombyprad@gmail.com",
  instagram: "inkroom_byprad",
  youtube: "https://www.youtube.com/@mickeyinktattoo96",   /* link from their Instagram bio */
  reviewsUrl: "https://www.google.com/maps/search/?api=1&query=INK+ROOM+by+PRAD+Sarojini+Nagar",
  locations: [
    { id: "sarojini", area: "Sarojini Nagar", city: "New Delhi", photo: "studio02",
      lines: ["Shop A-164, Export Line", "Sarojini Nagar Market, New Delhi 110023"],
      maps: "https://www.google.com/maps/search/?api=1&query=INK+ROOM+by+PRAD+Sarojini+Nagar" }
  ]
};
/* id = file name in assets/img. The last field is the style filter. */
window.WORK = `
bg01|Four chevrons|Forearm|bg
bg02|Phases of the moon|Spine|bg
bg03|Unalome arrow and circle|Upper back|bg
bg04|Sun, anchor and pattern sleeve|Forearm|bg
bg05|Lotus unalome|Upper back|bg
bg06|Matching serpents|Upper arm|bg
bg07|Winged sword and lion|Forearm|bg
bg08|Hannya mask|Upper arm|bg
bg09|Tribal wolf|Chest and shoulder|bg
bg10|Holding hands|Forearm|bg
bg11|Trust no one|Forearm|bg
bg12|Devanagari name with tika|Forearm|bg
bg13|Mandala on the hand|Hand|bg
bg14|Geometric dagger|Neck|bg
bg15|A single rose|Hand|bg
bg16|Roses and pocket watch|Forearm|bg
bg17|Tiger on the hand|Hand|bg
bg18|Lotus and dot line|Forearm|bg
bg19|Geometric crab|Forearm|bg
bg20|Polynesian armband|Forearm|bg
bg21|Armband with a name|Forearm|bg
bg22|Lotus unalome, fine|Forearm|bg
bg23|Microphone and clef|Forearm|bg
bg24|Compass rose|Upper arm|bg
co01|Pink lilies|Forearm|colour
co02|Red ribbon|Arm|colour
co03|Red script|Forearm|colour
co04|Script on the ribs|Ribs|colour
co05|Patterned armband|Forearm|colour
co06|Red flowers down the spine|Back|colour
le02|A name in script|Forearm|lettering
le03|Gothic name|Neck|lettering
le04|Name in soft script|Forearm|lettering
le05|M with a feather|Forearm|lettering
le06|A word on the hand|Hand|lettering
le07|Lettering down the neck|Neck|lettering
le08|Ammu|Neck|lettering
le09|Devanagari line|Upper arm|lettering
le10|Noni|Arm|lettering
le11|Japanese characters|Neck|lettering
le12|Anasuya|Forearm|lettering
le13|Trust your power|Forearm|lettering
le14|Nothing happens for a reason|Thigh|lettering
le15|Wild spirit, soft heart, sweet soul|Forearm|lettering
le16|Matching lines for two|Forearm|lettering
le17|Everything happens for a reason|Forearm|lettering
le18|Script along the shoulder|Shoulder|lettering
fl01|Lotus and moon line|Shoulder|fine
fl03|LXVIII|Chest|fine
mi01|Lotus on the arm|Forearm|mini
mi02|Heartbeat and heart|Forearm|mini
mi03|Sea turtle|Forearm|mini
mi04|Bird in flight|Wrist|mini
mi05|Two fish|Forearm|mini
mi06|Small lotus|Wrist|mini
mi08|Little bird|Lower leg|mini
mi09|Blue butterfly|Collarbone|mini
mi10|Character lettering|Forearm|mini
mi11|Music notes|Neck|mini
mi12|Lotus mandala line|Forearm|mini
mi13|Twin crescents|Shoulder|mini
mi14|Lotus and dots|Forearm|mini
mi15|Tree of time|Forearm|mini
mi16|Scattered stars|Ankle|mini
mi17|Me with my sister|Forearm|mini
po01|Portrait with a line of verse|Forearm|portrait
sp01|Shiva with moon phases|Forearm|spiritual
sp02|Three names and a cross|Arm|spiritual
sp04|अंतः अस्ति प्रारंभः with trishul|Forearm|spiritual
sp05|Shiva with lotus|Forearm|spiritual
sp06|Kali|Forearm|spiritual
sp07|Hanuman|Forearm|spiritual
sp08|Trishul and peacock feather|Forearm|spiritual
sp09|ॐ between the shoulders|Upper back|spiritual
sp10|Sun with a mantra|Upper arm|spiritual
sp11|The end is the beginning|Upper arm|spiritual
sp12|ॐ with a line of Sanskrit|Upper arm|spiritual
sp13|महादेव|Forearm|spiritual
nw00|A line across the shoulders|Upper back|lettering
nw01|A crown and a name|Forearm|colour
nw02|Compass, clock and rose|Forearm|bg
nw03|Skull with red eyes|Shoulder|colour
nw04|Serpent over the shoulder|Chest|bg
nw05|Ribbon and sparkles|Forearm|mini
nw06|Two butterflies|Forearm|mini
nw07|A couple in one line|Forearm|mini
nw08|Spider on the hand|Hand|bg
nw09|Hanuman with श्री राम|Forearm|spiritual
nw10|Hanging blooms and butterfly|Forearm|colour
nw11|Two koi, red and black|Wrists|colour
nw12|Ganesha in red|Forearm|spiritual
nw13|Cover-up: a name turned crown|Wrist|bg
nw14|A single wing|Shoulder|mini
nw15|Anchor and red rope|Forearm|colour
nw16|Lion among flowers|Forearm|bg
nw17|Vintage camera|Forearm|mini
nw18|Paw, hand and treble clef|Forearm|mini
nw19|Stag and lettering|Neck|bg
nw25|Beginning, with a flower|Forearm|fine
nw26|Mountains and arrow|Forearm|bg
nw27|Dragon and blossoms|Forearm|bg
nw40|Devanagari script down the neck|Neck|lettering
nw41|Lightning from neck to shoulder|Neck and shoulder|fine
nw42|Om behind the ear|Neck|spiritual
nw43|Desire in gothic letters|Upper arm|lettering
`.trim().split("\n").map(r=>{const [n,title,place,tag]=r.split("|");return {n,title,place,tags:[tag]}});
/* the studio asked for the strongest photos first; softer ones sit at the end */
{const first="sp01 bg15 nw41 nw40 nw43 nw42 nw08 nw15 bg16 mi03 bg06 co01 mi09 sp05 bg09 le12 sp06 bg08 fl01 mi15 co06 bg02 sp11 bg24 mi17 le15 bg17 co03 sp07".split(" "), last="sp08 mi01 mi06 le10 le13 le02 le18".split(" ");
 const rank=w=>first.includes(w.n)?first.indexOf(w.n):last.includes(w.n)?900:500;
 window.WORK.sort((a,b)=>rank(a)-rank(b));}
window.STYLES = [
  ["mini","Minimalist","Small, clean pieces that say one thing.","mi03"],
  ["fine","Fine line","Delicate single lines with a clean finish.","fl01"],
  ["lettering","Lettering","Names, lines and verses in many scripts.","le12"],
  ["spiritual","Spiritual","Shiva, Hanuman, Kali, ॐ and mantras.","sp06"],
  ["bg","Black & grey","Shading with depth and contrast.","bg16"],
  ["colour","Colour","Flowers, ribbons and red ink scripts.","co01"],
  ["portrait","Portrait","Faces you want to keep close.","po01"]
];
window.VIDEOS = {
  rv01:"Stars at the ankle", rv02:"Panda and lavender", rv03:"The tribal sun", rv04:"ॐ on the arm",
  rv05:"Rose and pocket watch", rv06:"Lettering on the wrist", rv07:"Compass rose", rv08:"Koi with yin and yang", rv09:"Feather and birds",
  pr01:"In the studio", pr02:"Collarbone lettering", pr03:"Placing the stencil", pr04:"At the desk", pr06:"Close work",
  pr07:"Wiping it clean", pr08:"Fresh lettering", pr09:"Line by line"
};
window.STUDIO_FAQ = [
  ["Do I need an appointment?", "Booking first keeps time for you. You can also walk in to talk through your idea."],
  ["Is the consultation free?", "Yes. Talk through idea, placement, size and style before you decide."],
  ["I only have a rough idea. Is that enough?", "Yes. Send a word, a photo or a reference. The design is shaped with you before any ink."],
  ["Do you use disposable needles?", "Yes. Needles are single use and opened in front of you."],
  ["Can you cover an old tattoo or a name?", "Often, yes. Send a clear photo of the old ink so the studio can see what will hide it."],
  ["Do you do piercing, nail art and temporary tattoos?", "Yes, all three. Message the studio on WhatsApp to book."],
  ["Is home service available?", "Yes, across Delhi, Gurugram and NCR. Message the studio with your area and date."],
  ["How do I look after a new tattoo?", "Keep it clean, apply the recommended balm lightly, and avoid picking, soaking and strong sun while it heals. Your artist's instructions come first."],
  ["Where is the studio?", null]
];
