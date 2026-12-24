/*
 * Privé Hair Studio: all shop details live here.
 * Edit this file to change contact info, opening hours, prices and photos.
 * Fields left empty ("") are hidden on the site automatically.
 */
window.PRIVE = {
  name: "Privé Hair Studio",
  instagram: "privehairstudioks",

  // Concept mode: while the site is shown as a proposal, a small tag on the price list,
  // the footer and the booking page says the prices, hours and contact details are
  // examples, and the address and phone are kept out of the data Google reads.
  // Set to false once the studio's real details are in.
  concept: true,

  // Contact. Leave empty to hide. WhatsApp: digits only with country code, e.g. "38344123456".
  // With a WhatsApp number, booking requests go to WhatsApp; without one, to Instagram.
  // The phone and address below are demo values for the presentation: the phone number
  // is a placeholder that rings nobody, and the map shows a central street in Prishtina.
  phone: "+383 44 000 000",
  whatsapp: "",
  address: "Bulevardi Nëna Terezë",
  city: "Prishtinë",
  mapsQuery: "Bulevardi Nëna Terezë, Prishtinë",   // what Google Maps searches for (defaults to name + address + city)

  // Opening hours in the shop's local time. null = closed that day.
  timezone: "Europe/Belgrade",
  hours: {
    mon: ["09:00", "20:00"],
    tue: ["09:00", "20:00"],
    wed: ["09:00", "20:00"],
    thu: ["09:00", "20:00"],
    fri: ["09:00", "20:00"],
    sat: ["09:00", "18:00"],
    sun: null
  },
  slotMinutes: 30,        // booking time grid
  bookingDaysAhead: 14,   // how many days ahead people can book

  currency: "€",
  categories: {
    hair:     { sq: "Flokët",   en: "Hair" },
    beard:    { sq: "Mjekra",   en: "Beard" },
    packages: { sq: "Paketat",  en: "Packages" }
  },
  // `look` (optional) names a style from the catalogue below: on a computer, hovering the service
  // on the price list shows that style's photo next to the cursor.
  services: [
    { id: "classic",  cat: "hair", look: "taper",  price: 7,  min: 30, sq: "Prerje klasike", en: "Classic cut",
      d: { sq: "Makinë dhe gërshërë, larje dhe stilim në fund.", en: "Clippers and scissors, finished with a wash and style." } },
    { id: "fade",     cat: "hair", look: "mid",  price: 8,  min: 40, sq: "Fade / Skin fade", en: "Fade / Skin fade",
      d: { sq: "Kalim i butë deri në lëkurë, konture të pastra.", en: "Seamless blend down to the skin, crisp outlines." } },
    { id: "scissor",  cat: "hair",  price: 10, min: 45, sq: "Prerje me gërshërë", en: "Scissor cut",
      d: { sq: "Për flokë më të gjata dhe forma me teksturë.", en: "For longer hair and textured shapes." } },
    { id: "kids",     cat: "hair",  price: 5,  min: 25, sq: "Prerje për fëmijë", en: "Kids' cut",
      d: { sq: "Deri në 12 vjeç.", en: "Up to 12 years old." } },
    { id: "beard",    cat: "beard", look: "fullbeard", price: 4,  min: 20, sq: "Rregullim mjekre", en: "Beard trim & shape",
      d: { sq: "Formë, gjatësi dhe konture me brisk.", en: "Shape, length and razor-lined edges." } },
    { id: "shave",    cat: "beard", look: "shave", price: 6,  min: 30, sq: "Rruajtje me peshqir të nxehtë", en: "Hot towel shave",
      d: { sq: "Rruajtje klasike me brisk, peshqir i nxehtë dhe balsam.", en: "Classic straight-razor shave, hot towel and balm." } },
    { id: "lineup",   cat: "beard", look: "skin", price: 3,  min: 15, sq: "Konturim", en: "Line-up",
      d: { sq: "Rifreskim i kontureve mes dy prerjeve.", en: "Fresh edges between cuts." } },
    { id: "combo",    cat: "packages", look: "fullbeard", price: 11, min: 50, sq: "Prerje + mjekër", en: "Cut + beard",
      d: { sq: "Prerja që zgjedh plus rregullim i plotë i mjekrës.", en: "Any haircut plus a full beard trim." } },
    { id: "ritual",   cat: "packages", look: "shave", price: 18, min: 75, sq: "Privé Ritual", en: "Privé Ritual",
      d: { sq: "Prerje, mjekër, peshqir i nxehtë, maskë fytyre dhe stilim.", en: "Cut, beard, hot towel, face mask and styling." }, featured: true }
  ],

  // Fade Lab: what each choice costs and how long it takes.
  lab: {
    fades: [
      { id: "none",  price: 7, min: 30, sq: "Klasike",   en: "Classic" },
      { id: "taper", price: 8, min: 35, sq: "Taper",     en: "Taper" },
      { id: "low",   price: 8, min: 40, sq: "Low fade",  en: "Low fade" },
      { id: "mid",   price: 8, min: 40, sq: "Mid fade",  en: "Mid fade" },
      { id: "high",  price: 8, min: 40, sq: "High fade", en: "High fade" },
      { id: "skin",  price: 8, min: 45, sq: "Skin fade", en: "Skin fade" }
    ],
    longTop: { from: 40, price: 2, min: 10 },   // extra for scissor work when the top is at least `from` mm
    beards: [
      { id: "none",    price: 0, min: 0,  sq: "Pa mjekër",   en: "Clean" },
      { id: "stubble", price: 3, min: 10, sq: "Stubble",     en: "Stubble" },
      { id: "short",   price: 4, min: 20, sq: "E shkurtër",  en: "Short" },
      { id: "full",    price: 5, min: 25, sq: "E plotë",     en: "Full" }
    ],
    // Photos for the Fade Lab stage, per fade and beard style. Without one, the stage shows
    // the style's name on the striped panel. Each entry is a path, or { src, credit, href }
    // to show a photo credit. The ones here are freely licensed Wikimedia Commons photos
    // (see assets/img/stock/credits.json); replace them with the studio's own work.
    photos: {
      fades: {
        none:  "",
        taper: { src: "assets/img/stock/commons-classic-taper.jpg", credit: "Nenad Stojkovic / Wikimedia Commons, CC BY 2.0", href: "https://commons.wikimedia.org/wiki/File:Barber_cutting_hair_with_comb._Back_view_of_man_in_barber_shop.jpg" },
        low:   { src: "assets/img/stock/commons-low-fade.jpg", credit: "Classic Barbers / Wikimedia Commons, CC0", href: "https://commons.wikimedia.org/wiki/File:Mid-fade_07.jpg" },
        mid:   { src: "assets/img/stock/commons-mid-fade.jpg", credit: "Classic Barbers / Wikimedia Commons, CC0", href: "https://commons.wikimedia.org/wiki/File:Mid-fade_04.jpg" },
        high:  "",
        skin:  { src: "assets/img/stock/commons-Fade_Hair_Cut.jpg", credit: "Truth678 / Wikimedia Commons, CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Fade_Hair_Cut.jpg" }
      },
      beards: {
        stubble: "",
        short: "",
        full:  { src: "assets/img/stock/commons-full-beard.jpg", credit: "@nazanin / Wikimedia Commons, CC0", href: "https://commons.wikimedia.org/wiki/File:Photography-wallpaper-facial-hair-man-beard-chin-moustache-human-elder-portrait-1453095.jpg" }
      }
    },
    extras: [
      { id: "lineup", price: 2, min: 10, sq: "Konturim me brisk", en: "Razor line-up" },
      { id: "part",   price: 2, min: 10, sq: "Vijë anësore",      en: "Hard part" },
      { id: "towel",  price: 2, min: 10, sq: "Peshqir i nxehtë",  en: "Hot towel" },
      { id: "mask",   price: 4, min: 10, sq: "Maskë fytyre",      en: "Face mask" }
    ]
  },

  // Style catalogue: grouped looks with a short explanation, how often they need a
  // touch-up, and the settings "Try it" loads into the Fade Lab.
  // `fit` feeds the style finder: the face shapes (oval, round, square, long) and hair
  // types (straight, wavy, curly, coily, thin) a style suits, the morning styling it
  // needs (0 none, 1 about five minutes, 2 ten or more) and its character
  // (classic, modern, bold). Styles without `fit` are left out of the finder.
  // `photo` is a path/URL or { src, credit, href }; without it the card shows the drawing.
  lookGroups: {
    fade:    { sq: "Fade & taper", en: "Fade & taper" },
    classic: { sq: "Klasike",     en: "Classic" },
    short:   { sq: "Të shkurtra", en: "Short" },
    long:    { sq: "Të gjata",    en: "Long" },
    beard:   { sq: "Mjekër",      en: "Beard" }
  },
  looks: [
    { id: "low", group: "fade", fade: "low", top: 30, beard: "none", extras: [], weeks: 3,
      fit: { face: ["long", "oval", "square"], hair: ["straight", "wavy", "curly", "coily"], effort: 1, vibe: "modern" },
      sq: "Low fade", en: "Low fade",
      d: { sq: "Kalimi fillon shumë poshtë, pak mbi vesh dhe në zverk. I përmbajtur dhe i pastër, shkon me çdo stil sipër.",
           en: "The blend starts very low, just above the ear and at the nape. Subtle and clean, it works with any style on top." },
      photo: { src: "assets/img/stock/commons-low-fade.jpg", credit: "Classic Barbers / Wikimedia Commons, CC0", href: "https://commons.wikimedia.org/wiki/File:Mid-fade_07.jpg" },
      ask:   { sq: "“Low fade, nga #0.5 poshtë deri në #2–#3, sipër me gërshërë.” Thuaj edhe si e do zverkun: të rrumbullakët apo katror.",
               en: "“Low fade, #0.5 at the bottom up to a #2–#3, scissors on top.” Say how you want the neckline: rounded or squared." },
      suits: { sq: "Fytyrave të gjata e të ngushta, sepse mban pak gjerësi anash. Zgjedhje e sigurt për punë.",
               en: "Long and narrow faces, as it keeps a little width at the sides. A safe choice for work." },
      how:   { sq: "Pak krem ose argjilë mat sipër, me gishta. Dy minuta në mëngjes.",
               en: "A little cream or matte clay on top, worked in with your fingers. Two minutes in the morning." } },
    { id: "mid", group: "fade", fade: "mid", top: 35, beard: "none", extras: [], weeks: 3,
      fit: { face: ["oval", "round", "square", "long"], hair: ["straight", "wavy", "curly", "coily"], effort: 1, vibe: "modern" },
      sq: "Mid fade", en: "Mid fade",
      d: { sq: "Fillon në mes të anës, rreth tëmthave. Ekuilibri më i kërkuar mes të butës dhe të guximshmes.",
           en: "Starts halfway up the sides, around the temples. The most requested balance between subtle and bold." },
      photo: { src: "assets/img/stock/commons-mid-fade.jpg", credit: "Classic Barbers / Wikimedia Commons, CC0", href: "https://commons.wikimedia.org/wiki/File:Mid-fade_04.jpg" },
      ask:   { sq: "“Mid fade te tëmthat, nga #1 deri në #3–#4.” Nëse s'je i sigurt për lartësinë, mid-i është zgjedhja e sigurt.",
               en: "“Mid fade to the temples, from a #1 up to a #3–#4.” If you're unsure about the height, mid is the safe default." },
      suits: { sq: "Pothuajse çdo forme fytyre dhe lloji flokësh: ekuilibri mes të butës dhe kontrastit.",
               en: "Almost every face shape and hair type: the balance between soft and contrast." },
      how:   { sq: "Argjilë ose pastë për teksturë sipër; anët nuk kanë nevojë për asgjë.",
               en: "Clay or paste for texture on top; the sides need nothing." } },
    { id: "skin", group: "fade", fade: "skin", top: 18, beard: "stubble", extras: ["lineup"], weeks: 2,
      fit: { face: ["oval", "square"], hair: ["straight", "wavy", "coily"], effort: 0, vibe: "bold" },
      sq: "Skin fade", en: "Skin fade",
      d: { sq: "Anët shkojnë deri në lëkurë, pastaj kalojnë butë në flokë. Kontrasti më i fortë që mund të kesh.",
           en: "The sides go down to bare skin, then blend smoothly into the hair. The strongest contrast you can get." },
      photo: { src: "assets/img/stock/commons-Fade_Hair_Cut.jpg", credit: "Truth678 / Wikimedia Commons, CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Fade_Hair_Cut.jpg" },
      ask:   { sq: "“Skin fade” (ose “bald fade”): anët deri në lëkurë me brisk ose shaver, pastaj kalim i butë. Thuaj edhe lartësinë: low, mid apo high.",
               en: "“Skin fade” (or “bald fade”): sides down to bare skin with a razor or foil shaver, then a smooth blend. Also name the height: low, mid or high." },
      suits: { sq: "Fytyrave ovale e katrore dhe flokëve të trasha; kontrasti nxjerr në pah konturet.",
               en: "Oval and square faces and thick hair; the contrast shows off the outline." },
      how:   { sq: "Sipër si të duash; anët nuk kërkojnë asnjë stilim. Kontrasti humbet shpejt, prandaj rifreskim i shpeshtë.",
               en: "Style the top however you like; the sides need nothing. The contrast fades quickly, so plan frequent touch-ups." } },
    { id: "high", group: "fade", fade: "high", top: 12, beard: "none", extras: ["lineup"], weeks: 2,
      fit: { face: ["round", "oval"], hair: ["straight", "wavy", "thin"], effort: 0, vibe: "bold" },
      sq: "High & tight", en: "High & tight",
      d: { sq: "Fade i lartë deri afër majës, me pak flokë sipër. I pastër dhe pa asnjë rregullim në mëngjes.",
           en: "A high fade almost up to the crown with a short top. Clean, with zero styling in the morning." },
      photo: "",
      ask:   { sq: "“High and tight”: fade i lartë mbi tëmtha, sipër i shkurtër me #3–#4 ose 1–2 cm me gërshërë.",
               en: "“High and tight”: a high fade above the temples, a short top with a #3–#4 or 1–2 cm with scissors." },
      suits: { sq: "Fytyrave të rrumbullakëta, sepse lartësia dhe këndet e zgjatin fytyrën. Për një jetë aktive.",
               en: "Round faces, as the height and angles lengthen the face. Made for an active life." },
      how:   { sq: "Asgjë, ose pak pastë mat sipër.",
               en: "Nothing, or a touch of matte paste on top." } },
    { id: "drop", group: "fade", fade: "mid", top: 40, beard: "none", extras: [], weeks: 3,
      fit: { face: ["oval", "round"], hair: ["curly", "coily", "wavy"], effort: 1, vibe: "modern" },
      sq: "Drop fade", en: "Drop fade",
      d: { sq: "Fade-i bie pas veshit dhe ndjek formën e kokës drejt zverkut, duke krijuar një hark të butë.",
           en: "The fade drops behind the ear and follows the head down to the nape, forming a soft arc." },
      photo: "",
      ask:   { sq: "“Drop fade”: vija e fade-it të bjerë pas veshit dhe të ndjekë formën e kokës drejt zverkut.",
               en: "“Drop fade”: the fade line dropping behind the ear and following the head down to the nape." },
      suits: { sq: "Flokëve kaçurrela e të trasha, dhe kujtdo që do një profil më të butë anash.",
               en: "Curly and thick hair, and anyone who wants a softer side profile." },
      how:   { sq: "Krem për kaçurrela ose pastë, sipas teksturës sipër.",
               en: "Curl cream or paste, depending on the texture on top." } },
    { id: "hitop", group: "fade", fade: "high", top: 80, beard: "none", extras: ["lineup"], weeks: 3,
      fit: { face: ["round", "oval", "square"], hair: ["coily"], effort: 2, vibe: "bold" },
      sq: "Hi-top fade", en: "Hi-top fade",
      d: { sq: "Anë të shkurtra dhe sipër flokë të gjata, të ngritura drejt e lart në formë kubi. Klasik i viteve '90.",
           en: "Short sides with a tall top stood straight up into a block. A '90s classic." },
      photo: { src: "assets/img/stock/commons-Hi-top_fade.jpg", credit: "Paul Uzzo / Wikimedia Commons, CC BY-SA 3.0", href: "https://commons.wikimedia.org/wiki/File:Hi-top_fade.jpg" },
      ask:   { sq: "“Hi-top fade”: anët fade, sipër flokë të gjata të prera drejt lart në formë kubi me majë të sheshtë.",
               en: "“Hi-top fade”: faded sides with a tall top cut straight up into a flat-topped block." },
      suits: { sq: "Flokëve afro dhe shumë të dendura, që qëndrojnë vetë drejt.",
               en: "Afro-textured and very dense hair that stands up on its own." },
      how:   { sq: "Krehër me dhëmbë të rrallë dhe pak spraj; forma rregullohet shpesh.",
               en: "A pick comb and a little spray; the shape needs regular tidying." } },
    { id: "taper", group: "fade", fade: "taper", top: 45, beard: "none", extras: [], weeks: 4,
      fit: { face: ["oval", "square", "round", "long"], hair: ["straight", "wavy", "curly", "thin"], effort: 1, vibe: "classic" },
      sq: "Taper klasik", en: "Classic taper",
      d: { sq: "Shkurtim gradual vetëm te konturet: tëmthat dhe zverku. Më i butë se fade-i, ideal për zyrë.",
           en: "Gradual shortening only at the edges: temples and nape. Softer than a fade, ideal for the office." },
      photo: { src: "assets/img/stock/commons-classic-taper.jpg", credit: "Nenad Stojkovic / Wikimedia Commons, CC BY 2.0", href: "https://commons.wikimedia.org/wiki/File:Barber_cutting_hair_with_comb._Back_view_of_man_in_barber_shop.jpg" },
      ask:   { sq: "“Taper”: shkurtim gradual vetëm te tëmthat dhe zverku, pa e çuar në lëkurë, që linjat të mbeten të buta.",
               en: "“Taper”: gradual shortening only at the temples and nape, not down to skin, so the lines stay soft." },
      suits: { sq: "Kujtdo që do pamje profesionale; rritet bukur dhe duket e rregullt edhe pas disa javësh.",
               en: "Anyone after a professional look; it grows out gracefully and still looks neat weeks later." },
      how:   { sq: "Krem i lehtë dhe krehër, ose lëre natyral.",
               en: "A light cream and a comb, or leave it natural." } },
    { id: "pomp", group: "classic", fade: "low", top: 70, beard: "none", extras: [], weeks: 3,
      fit: { face: ["round", "oval"], hair: ["straight", "wavy"], effort: 2, vibe: "classic" },
      sq: "Pompadour", en: "Pompadour",
      d: { sq: "Volum i madh përpara, i krehur lart e mbrapa, me anë të shkurtra. Kërkon fen dhe pak pomadë.",
           en: "Big volume at the front, swept up and back, with short sides. Needs a blow-dry and a little pomade." },
      photo: "",
      ask:   { sq: "“Pompadour”: sipër 8–12 cm, më e gjatë përpara, anët me taper ose low fade që volumi të dallohet.",
               en: "“Pompadour”: 8–12 cm on top, longest at the front, with tapered or low-faded sides so the volume stands out." },
      suits: { sq: "Fytyrave të rrumbullakëta dhe ovale; lartësia përpara e zgjat fytyrën.",
               en: "Round and oval faces; the height at the front lengthens the face." },
      how:   { sq: "Fen me furçë të rrumbullakët lart e mbrapa, pastaj pomadë me shkëlqim.",
               en: "Blow-dry up and back with a round brush, then a shiny pomade." } },
    { id: "slick", group: "classic", fade: "taper", top: 70, beard: "short", extras: [], weeks: 4,
      fit: { face: ["oval", "square"], hair: ["straight", "wavy"], effort: 2, vibe: "classic" },
      sq: "Slick back", en: "Slick back",
      d: { sq: "Flokë mesatare të krehura mbrapa me xhel ose pomadë, me anë të pastra. Elegant dhe serioz.",
           en: "Medium-length hair combed straight back with gel or pomade, clean sides. Sharp and grown-up." },
      photo: "",
      ask:   { sq: "“Slick back”: sipër 7–10 cm me gjatësi të njëjtë, anët taper, pa vijë anësore.",
               en: "“Slick back”: 7–10 cm on top at an even length, tapered sides, no parting." },
      suits: { sq: "Fytyrave ovale dhe katrore; balli i lirë e mban pamjen elegante.",
               en: "Oval and square faces; an open forehead keeps it elegant." },
      how:   { sq: "Pomadë me bazë uji ose xhel mbi flokë pak të lagura, krehur drejt mbrapa.",
               en: "Water-based pomade or gel on slightly damp hair, combed straight back." } },
    { id: "part", group: "classic", fade: "none", top: 45, beard: "none", extras: ["part"], weeks: 4,
      fit: { face: ["square", "oval"], hair: ["straight", "wavy", "thin"], effort: 1, vibe: "classic" },
      sq: "Side part", en: "Side part",
      d: { sq: "Vijë anësore e qartë dhe flokë të krehura në njërën anë. Prerja e zotërinjve, nuk del kurrë nga moda.",
           en: "A clean side parting with the hair combed to one side. The gentleman's cut that never dates." },
      photo: "",
      ask:   { sq: "“Side part”: anët taper të shkurtër, sipër 5–7 cm dhe vijë aty ku ndahen flokët natyrshëm. Për vijë më të prerë, kërko “hard part”.",
               en: "“Side part”: short tapered sides, 5–7 cm on top and a parting where your hair naturally falls. For a sharper line, ask for a “hard part”." },
      suits: { sq: "Fytyrave katrore dhe ovale; klasikja për zyrë dhe dasma.",
               en: "Square and oval faces; the classic for the office and weddings." },
      how:   { sq: "Krehër dhe pak pomadë mat ose krem, krehur në njërën anë.",
               en: "A comb and a little matte pomade or cream, combed to one side." } },
    { id: "buzz", group: "short", fade: "none", top: 3, beard: "stubble", extras: [], weeks: 2,
      fit: { face: ["oval", "square"], hair: ["straight", "wavy", "curly", "coily", "thin"], effort: 0, vibe: "bold" },
      sq: "Buzz cut", en: "Buzz cut",
      d: { sq: "E njëjta gjatësi kudo me makinë, zakonisht 3–9 mm. Asnjë krehje: lahesh dhe del.",
           en: "One length all over with clippers, usually 3–9 mm. No styling: wash and go." },
      photo: "",
      ask:   { sq: "“Buzz cut me #2” (rreth 6 mm) kudo, ose “#1 anash, #2 sipër” për pak formë.",
               en: "“Buzz cut with a #2” (about 6 mm) all over, or “#1 on the sides, #2 on top” for a little shape." },
      suits: { sq: "Fytyrave ovale e katrore dhe kokave me formë të rregullt; zgjidhje e mirë kur flokët rrallohen.",
               en: "Oval and square faces and well-shaped heads; a good option when hair is thinning." },
      how:   { sq: "Asnjë: vetëm larje. Në verë, krem dielli edhe në kokë.",
               en: "None: just wash it. In summer, sunscreen on your scalp too." } },
    { id: "crew", group: "short", fade: "taper", top: 15, beard: "none", extras: [], weeks: 3,
      fit: { face: ["square", "oval"], hair: ["straight", "wavy", "thin"], effort: 0, vibe: "classic" },
      sq: "Crew cut", en: "Crew cut",
      d: { sq: "Pak më e gjatë përpara e sipër, anët të shkurtra. Klasikja që i rri mirë pothuajse çdo fytyre.",
           en: "A little longer at the front and top, short sides. The classic that suits almost every face." },
      photo: "",
      ask:   { sq: "“Crew cut”: sipër 2–4 cm, pak më e gjatë përpara, anët taper ose fade. Thuaj nëse poshtë e do në lëkurë apo me #1.",
               en: "“Crew cut”: 2–4 cm on top, a little longer at the front, tapered or faded sides. Say whether the bottom goes to skin or a #1." },
      suits: { sq: "Fytyrave katrore e ovale dhe pothuajse çdo lloji flokësh.",
               en: "Square and oval faces and almost any hair type." },
      how:   { sq: "Pak argjilë përpara, e ngritur lehtë ose krehur anash.",
               en: "A little clay at the front, pushed up slightly or to the side." } },
    { id: "crop", group: "short", fade: "mid", top: 25, beard: "none", extras: ["lineup"], weeks: 3,
      fit: { face: ["oval", "long"], hair: ["straight", "wavy", "thin"], effort: 0, vibe: "modern" },
      sq: "French crop", en: "French crop",
      d: { sq: "Sipër me teksturë dhe balluke e drejtë përpara, anët me fade. Modern dhe i lehtë për t'u rregulluar.",
           en: "A textured top with a short straight fringe and faded sides. Modern and easy to style." },
      photo: "",
      ask:   { sq: "“French crop”: sipër me teksturë, balluke e shkurtër që prek vijën e flokëve, anët fade. Sill një foto për gjatësinë e ballukes.",
               en: "“French crop”: a textured top, a short fringe that sits at the hairline, faded sides. Bring a photo for the fringe length." },
      suits: { sq: "Fytyrave ovale e të gjata dhe ballëve të larta; mbulon edhe vijën e flokëve që tërhiqet.",
               en: "Oval and long faces and high foreheads; it also hides a receding hairline." },
      how:   { sq: "Pluhur teksture ose argjilë mat, flokët përpara me gishta.",
               en: "Texture powder or matte clay, pushed forward with your fingers." } },
    { id: "curly", group: "long", fade: "mid", top: 55, beard: "none", extras: [], weeks: 4,
      fit: { face: ["oval", "round", "long"], hair: ["curly", "wavy", "coily"], effort: 1, vibe: "modern" },
      sq: "Kaçurrela sipër", en: "Curly top",
      d: { sq: "Kaçurrelat lihen të lira sipër dhe anët pastrohen, që forma të duket e qëllimshme, jo e harruar.",
           en: "Curls left free on top with tidy sides, so the shape looks intentional, not overgrown." },
      photo: "",
      ask:   { sq: "“Curly top me fade”: kaçurrelat sipër vetëm të formohen, jo të hollohen; anët fade sipas dëshirës.",
               en: "“Curly top with a fade”: only shape the curls on top, don't thin them; fade the sides to your liking." },
      suits: { sq: "Flokëve natyrshëm kaçurrela ose me valë; te fytyrat e rrumbullakëta ndihmon një fade më i lartë.",
               en: "Naturally curly or wavy hair; a higher fade helps round faces." },
      how:   { sq: "Krem për kaçurrela mbi flokë të lagura, pastaj lëri të thahen pa i prekur shumë.",
               en: "Curl cream on wet hair, then let it dry without touching it too much." } },
    { id: "long", group: "long", fade: "none", top: 80, beard: "short", extras: [], weeks: 6,
      fit: { face: ["square", "oval"], hair: ["straight", "wavy", "curly"], effort: 2, vibe: "bold" },
      sq: "Flokë të gjata", en: "Long hair",
      d: { sq: "Flokët mbahen në formë duke shkurtuar majat dhe pastruar konturet, pa humbur gjatësinë.",
           en: "Kept in shape by trimming the ends and cleaning the edges, without losing length." },
      photo: "",
      ask:   { sq: "“Vetëm majat”: 1–2 cm nga majat, konture të pastra te veshët dhe zverku, pa e humbur gjatësinë.",
               en: "“Just the ends”: 1–2 cm off the ends, clean outlines around the ears and nape, keeping the length." },
      suits: { sq: "Fytyrave katrore e ovale dhe flokëve të trasha; kërkon durim gjatë rritjes.",
               en: "Square and oval faces and thick hair; it takes patience while growing out." },
      how:   { sq: "Balsam pa shpëlarje dhe pak spraj me kripë deti për valë; lidhe bisht ose topuz.",
               en: "Leave-in conditioner and a little sea-salt spray for waves; tie it back or in a bun." } },
    { id: "fullbeard", group: "beard", fade: "low", top: 30, beard: "full", extras: ["towel"], weeks: 2,
      sq: "Mjekër e plotë", en: "Full beard",
      d: { sq: "Formohet me makinë dhe gërshërë, me vijë të pastër në faqe dhe në qafë. E plotë, por kurrë e çrregullt.",
           en: "Shaped with clippers and scissors, with clean cheek and neck lines. Full, but never messy." },
      photo: { src: "assets/img/stock/commons-full-beard.jpg", credit: "@nazanin / Wikimedia Commons, CC0", href: "https://commons.wikimedia.org/wiki/File:Photography-wallpaper-facial-hair-man-beard-chin-moustache-human-elder-portrait-1453095.jpg" },
      ask:   { sq: "“Formo mjekrën”: mbaj gjatësinë, pastro vijën e faqeve dhe vendos vijën e qafës rreth dy gishta mbi mollën e Adamit.",
               en: "“Shape the beard”: keep the length, clean the cheek line and set the neckline about two fingers above the Adam's apple." },
      suits: { sq: "Fytyrave të rrumbullakëta dhe ovale; mjekra i jep strukturë nofullës.",
               en: "Round and oval faces; the beard gives the jaw structure." },
      how:   { sq: "Vaj ose balsam mjekre çdo ditë dhe krehje drejt poshtë.",
               en: "Beard oil or balm every day, combed downwards." } },
    { id: "shortbeard", group: "beard", fade: "taper", top: 30, beard: "short", extras: ["lineup"], weeks: 2,
      sq: "Mjekër e shkurtër", en: "Short beard",
      d: { sq: "Mjekër e shkurtër me konture të sakta me brisk. Duket e rregullt edhe kur rritet pak.",
           en: "A short beard with razor-sharp edges. Still looks neat as it grows." },
      photo: "",
      ask:   { sq: "“Boxed beard i shkurtër”: rreth 1 cm, vijë e drejtë në faqe dhe vija e qafës afër nofullës, konture me brisk.",
               en: "“Short boxed beard”: about 1 cm, a straight cheek line and a neckline close to the jaw, edged with a razor." },
      suits: { sq: "Pothuajse çdo fytyre; ideale për zyrë sepse duket gjithmonë e rregullt.",
               en: "Almost every face; ideal for the office because it always looks tidy." },
      how:   { sq: "Makinë në shtëpi çdo 3–4 ditë për gjatësinë dhe pak vaj.",
               en: "Clippers at home every 3–4 days for the length, and a little oil." } },
    { id: "shave", group: "beard", fade: "none", top: 30, beard: "none", extras: ["towel"], weeks: 1,
      sq: "Rruajtje me peshqir", en: "Hot towel shave",
      d: { sq: "Peshqiri i nxehtë hap poret, pastaj rruajtje me brisk të drejtë dhe balsam. Lëkura më e butë që do ta ndjesh.",
           en: "A hot towel opens the pores, then a straight-razor shave and balm. The smoothest your skin will feel." },
      photo: { src: "assets/img/stock/commons-hot-towel-shave.jpg", credit: "Josecalvo / Wikimedia Commons, CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Barbero-afeitado-clasico-compressor.jpg" },
      ask:   { sq: "“Rruajtje me peshqir të nxehtë”: thuaj nëse ke lëkurë të ndjeshme, që të zgjidhet brisku dhe kremi i duhur.",
               en: "“Hot towel shave”: mention sensitive skin so the barber picks the right blade and cream." },
      suits: { sq: "Kujtdo që do fytyrë krejt të pastër: para dasmave, fotove ose thjesht si përkujdesje.",
               en: "Anyone who wants a perfectly clean face: before weddings or photos, or just as a treat." },
      how:   { sq: "Pas rruajtjes: krem hidratues pa alkool; shmang diellin e fortë atë ditë.",
               en: "Afterwards: an alcohol-free moisturiser; avoid strong sun that day." } }
  ],

  // The Privé Ritual section: the signature service it books (its price and length come
  // from `services`), and what happens at each minute of the visit.
  ritual: {
    service: "ritual",
    steps: [
      { at: 0,  sq: "Konsulta", en: "Consultation",
        d: { sq: "Flasim për formën e fytyrës, flokët dhe sa kohë ke në mëngjes, para se të prekim gërshërët.",
             en: "We talk about your face shape, your hair and how much time you have in the morning before the scissors come out." } },
      { at: 5,  sq: "Larja", en: "Wash",
        d: { sq: "Shampo dhe masazh i kokës, që prerja të fillojë në flokë të pastër e të qetë.",
             en: "Shampoo and a scalp massage, so the cut starts on clean, relaxed hair." } },
      { at: 15, sq: "Prerja", en: "The cut",
        d: { sq: "Fade ose gërshërë, sipas asaj që zgjodhe, me kalime të buta dhe konture të sakta.",
             en: "Fade or scissors, whichever you chose, with smooth blends and sharp outlines." } },
      { at: 45, sq: "Mjekra & peshqiri", en: "Beard & hot towel",
        d: { sq: "Peshqiri i nxehtë zbut qimen, pastaj forma dhe konturet me brisk.",
             en: "A hot towel softens the beard, then the shape and the lines are set with a razor." } },
      { at: 60, sq: "Maska", en: "Face mask",
        d: { sq: "Maskë që qetëson lëkurën pas briskut dhe e lë të freskët.",
             en: "A mask that calms the skin after the razor and leaves it fresh." } },
      { at: 70, sq: "Stilimi", en: "Styling",
        d: { sq: "Produkti i duhur dhe dy lëvizjet që të duhen për ta bërë vetë në shtëpi.",
             en: "The right product, and the two moves you need to do it yourself at home." } }
    ]
  },

  // Photos: put files in assets/img/ and list them here, e.g. "assets/img/cut-1.jpg".
  photos: {
    gallery: []           // e.g. ["assets/img/cut-1.jpg", "assets/img/cut-2.jpg", ...]
  }
};
