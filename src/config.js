// DEMO CONTENT: shown only where Sanity is still empty.
// Locally and on your demo link it is ON. For the client's live site,
// set VITE_SHOW_DEMO=false in Vercel and all of it disappears.
export const SHOW_DEMO = import.meta.env.VITE_SHOW_DEMO !== "false";
const demo = (x, empty = []) => (SHOW_DEMO ? x : empty);

export const brand = demo(
  {
    name: "Pwani Catering", // demo name; the real one comes from Site settings
    city: "Dar es Salaam",
    whatsapp: "255700000000",
    phone: "+255 700 000 000",
    email: "karibu@example.co.tz",
    instagram: "@pwanicatering",
    hours: ["Mon–Sat, 8am–7pm", "Jumatatu–Jumamosi, saa mbili asubuhi – saa moja jioni"],
    map: "https://maps.google.com/?q=Dar+es+Salaam",
  },
  { name: "", city: "Dar es Salaam", whatsapp: "", phone: "", email: "", instagram: "", hours: ["", ""], map: "" }
);

export const photos = { hero: "", story: "" };

export const events = demo(
  [
    ["Wedding", "Harusi"],
    ["Send-off / Kitchen party", "Send-off / Kitchen party"],
    ["Corporate / Seminar", "Kampuni / Semina"],
    ["Birthday / Graduation", "Birthday / Mahafali"],
    ["Funeral / Memorial", "Msiba / Kumbukumbu"],
    ["Other", "Nyingine"],
  ],
  [["Wedding", "Harusi"], ["Other", "Nyingine"]]
);

export const stats = demo([
  ["10+", ["years cooking for crowds", "miaka ya kupika watu wengi"]],
  ["20–1,000", ["guests per event", "wageni kwa tukio"]],
  ["Same day", ["priced quotes", "bei siku hiyo hiyo"]],
  ["50%", ["deposit locks your date", "amana inaweka tarehe"]],
]);

export const menu = demo([
  {
    c: ["Rice", "Wali na Pilau"],
    i: [
      ["Pilau ya nyama", "Beef or goat with cardamom and cumin, cooked in the big pot", "Nyama ya ng'ombe au mbuzi, iliki na bizari, inapikwa kwenye chungu kikubwa"],
      ["Biryani ya kuku", "Layered rice, saffron and fried onions", "Wali wa tabaka, zafarani na vitunguu vya kukaanga"],
      ["Wali wa nazi", "Rice cooked in fresh coconut milk", "Wali kwa tui la nazi bichi"],
    ],
  },
  {
    c: ["From the fire", "Kutoka motoni"],
    i: [
      ["Nyama choma", "Goat or beef, charcoal-grilled to order", "Mbuzi au ng'ombe, inachomwa kwa mkaa papo hapo"],
      ["Mishkaki", "Marinated skewers, served hot", "Vijiti vya nyama vilivyoloweshwa viungo"],
      ["Samaki wa kupaka", "Coastal fish in coconut and tamarind", "Samaki kwa tui la nazi na ukwaju"],
    ],
  },
  {
    c: ["On the side", "Vya kando"],
    i: [
      ["Maharage ya nazi", "Beans cooked slowly in coconut", "Maharage yaliyochemshwa taratibu kwa tui"],
      ["Mchicha na kachumbari", "Fresh greens and a sharp tomato salad", "Mboga mbichi na kachumbari kali"],
      ["Ugali na chapati", "Soft, made on site", "Laini, zinapikwa hapo hapo"],
    ],
  },
  {
    c: ["Sweet and cool", "Vitamu na baridi"],
    i: [
      ["Vitumbua na mandazi", "Warm, for tea or dessert", "Moto, kwa chai au kitindamlo"],
      ["Juisi ya ubuyu na miwa", "Baobab and sugarcane, chilled", "Ubuyu na miwa, baridi"],
      ["Chai ya tangawizi", "Spiced tea to close the night", "Chai ya viungo kumalizia usiku"],
    ],
  },
]);

export const gallery = demo([
  ["", "Pilau straight from the pot"],
  ["", "Nyama choma station"],
  ["", "Wedding buffet, Masaki"],
  ["", "Vitumbua and mandazi"],
  ["", "Tea break setup"],
  ["", "The team before service"],
]);

export const packages = demo([
  { id: "msingi", n: "Msingi", p: 18000, d: ["Pilau or wali, 2 meats, kachumbari, soft drinks", "Pilau au wali, nyama 2, kachumbari, vinywaji baridi"] },
  { id: "maalum", n: "Maalum", p: 28000, d: ["Starter, 3 mains, live grill, dessert table", "Kianzio, vyakula 3, choma papo hapo, meza ya vitamu"] },
  { id: "kifalme", n: "Kifalme", p: 45000, d: ["Three courses, chef on site, styled buffet", "Mlo wa hatua tatu, mpishi mkuu, bufee ya kupendeza"] },
]);

export const extras = demo([
  { id: "grill", n: ["Live nyama choma station", "Kituo cha nyama choma papo hapo"], p: 900000 },
  { id: "tents", n: ["Tents, tables and chairs", "Mahema, meza na viti"], p: 1800000 },
  { id: "decor", n: ["Buffet styling and table decor", "Mapambo ya bufee na meza"], p: 1200000 },
  { id: "drinks", n: ["Juice and tea bar", "Kituo cha juisi na chai"], p: 600000 },
]);

export const steps = demo([
  [["Tell us the date", "Tuambie tarehe"], ["Date, guests and venue. One minute on WhatsApp.", "Tarehe, wageni na ukumbi. Dakika moja WhatsApp."]],
  [["Get a priced menu", "Pata bei kamili"], ["Clear numbers the same day. No surprises later.", "Bei wazi siku hiyo hiyo. Hakuna mshangao baadaye."]],
  [["Taste, then confirm", "Onja kisha thibitisha"], ["Book a tasting. A 50% deposit by M-Pesa locks your date.", "Panga kuonja. Amana ya 50% kwa M-Pesa inaweka tarehe yako."]],
  [["We handle the day", "Siku yenyewe tuachie"], ["Cooking, setup, service and cleanup. You greet your guests.", "Kupika, kupanga, kuhudumia na kusafisha. Wewe pokea wageni."]],
]);

export const reviews = demo([
  [["Two hundred guests, hot food, and nobody stood in a long queue. My mother-in-law asked for the cook's number.", "Wageni mia mbili, chakula cha moto, na hakuna aliyesimama foleni ndefu. Mama mkwe aliomba namba ya mpishi."], "Neema, wedding in Masaki"],
  [["They arrived before us, set up quietly and left the hall cleaner than they found it.", "Walifika kabla yetu, wakapanga kimya kimya na wakaacha ukumbi msafi kuliko walivyoukuta."], "Omari, office seminar in Posta"],
]);

export const faq = demo([
  [["How do I book my date?", "Nitawekaje tarehe yangu?"], ["Send us the date and guest count on WhatsApp. Once you approve the quote, a 50% deposit locks the date and the balance is due before the event.", "Tutumie tarehe na idadi ya wageni WhatsApp. Ukikubali bei, amana ya 50% inaweka tarehe na salio linalipwa kabla ya tukio."]],
  [["Can we taste the food first?", "Tunaweza kuonja chakula kwanza?"], ["Yes. We arrange a tasting once you have a quote, so you choose the menu with confidence.", "Ndiyo. Tunapanga kuonja ukishapata bei, ili uchague menyu ukiwa na uhakika."]],
  [["Is the kitchen halal?", "Jikoni ni halali?"], ["Yes, all meat is halal.", "Ndiyo, nyama zote ni halali."]],
  [["Do you travel outside Dar es Salaam?", "Mnasafiri nje ya Dar es Salaam?"], ["Yes, to Bagamoyo, Morogoro and further on request. Transport is quoted separately.", "Ndiyo, Bagamoyo, Morogoro na kwingine kwa ombi. Usafiri unakadiriwa tofauti."]],
  [["How do I pay?", "Nalipaje?"], ["M-Pesa, Tigo Pesa, Airtel Money, bank transfer or cash. You get an invoice and a receipt.", "M-Pesa, Tigo Pesa, Airtel Money, benki au pesa taslimu. Unapewa ankara na risiti."]],
]);

export const areas = demo(["Masaki", "Mikocheni", "Mbezi Beach", "Kinondoni", "Ubungo", "Kigamboni", "Bagamoyo", "Morogoro"]);
export const payments = demo(["M-Pesa", "Tigo Pesa", "Airtel Money", "Bank transfer"]);

// Labels and headings (part of the design, not client content)
export const S = {
  nav: [["Menus", "Menyu"], ["Estimate", "Makadirio"], ["Our kitchen", "Jikoni kwetu"], ["FAQ", "Maswali"]],
  quote: ["Get a quote", "Pata bei"],
  kicker: ["Event catering · Dar es Salaam", "Upishi wa matukio · Dar es Salaam"],
  headline: demo(
    ["Karibu. We cook for the *days your family will remember.*", "Karibu. Tunapika kwa ajili ya *siku ambazo familia yako haitazisahau.*"],
    ["Karibu.", "Karibu."]
  ),
  sub: demo(
    ["Weddings, send-offs, kitchen parties, seminars and msiba. Cooked fresh on the day, served hot, cleared up after. Tell us the date and guest count and a priced menu reaches your WhatsApp the same day.",
     "Harusi, send-off, kitchen party, semina na misiba. Chakula kipya siku yenyewe, kinahudumiwa cha moto, tunasafisha baadaye. Tuambie tarehe na wageni, bei kamili inakufikia WhatsApp siku hiyo hiyo."],
    ["", ""]
  ),
  chat: ["Chat on WhatsApp", "Ongea nasi WhatsApp"],
  bar: [["Event", "Tukio"], ["Date", "Tarehe"], ["Guests", "Wageni"], ["Check my date", "Angalia tarehe yangu"]],
  menuT: ["Home flavours, cooked at event scale.", "Ladha za nyumbani, zinapikwa kwa kiwango cha tukio."],
  menuS: ["Everything is cooked fresh on the day. Pick what you love or let us build it for you.", "Kila kitu kinapikwa siku yenyewe. Chagua unachopenda au tukupangie."],
  estT: ["Know your budget before you call.", "Jua bajeti yako kabla ya kupiga simu."],
  estS: ["A starting estimate. Your final quote comes after a tasting and a look at the venue.", "Makadirio ya awali. Bei ya mwisho inatolewa baada ya kuonja na kuona ukumbi."],
  est: [["Guests", "Wageni"], ["Package", "Kifurushi"], ["Add-ons", "Ziada"], ["Estimated total", "Makadirio ya jumla"], ["Send this estimate", "Tuma makadirio haya"], ["Final price confirmed after tasting. 50% deposit locks your date.", "Bei ya mwisho baada ya kuonja. Amana ya 50% inaweka tarehe yako."]],
  storyT: ["Our kitchen", "Jikoni kwetu"],
  storyP: demo(
    ["We started cooking for family weddings and never stopped. Today our own cooks, grill masters and servers work from our own kitchen, and the person who answers your WhatsApp is the person who shows up at your event.",
     "Tulianza kupika harusi za ndugu na hatukuacha. Leo wapishi, wachomaji na wahudumu wetu wenyewe wanafanya kazi jikoni kwetu, na anayejibu WhatsApp yako ndiye anayefika kwenye tukio lako."],
    ["", ""]
  ),
  storyL: demo([
    ["Halal kitchen", "Jikoni halali"],
    ["Cooked fresh on the day", "Chakula kipya siku yenyewe"],
    ["Our own staff, not hired-in", "Wahudumu wetu wenyewe"],
    ["Proper invoices and receipts", "Ankara na risiti rasmi"],
  ]),
  howT: ["Four steps. No stress.", "Hatua rahisi. Bila presha."],
  faqT: ["Questions we hear often", "Maswali tunayoulizwa mara nyingi"],
  gal: ["From recent events", "Kutoka matukio ya karibuni"],
  ctaT: ["Tell us the date. We'll handle the rest.", "Tuambie tarehe. Mengine tuachie sisi."],
  pay: ["You can pay by", "Unaweza kulipa kwa"],
  area: ["We cater in", "Tunahudumia"],
  call: ["Call", "Piga"],
};