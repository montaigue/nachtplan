// REAL: club names, locations (approximate) and `events`. Every event was read by
// hand from the club's own website on LINEUPS_CHECKED; `source` is the page it came from.
// Nothing comes from Resident Advisor (their terms forbid copying). A club with
// `events: []` published no line-up we could read; never fill one in.
// DEMO: promoters, prices, door level, crowd age, dress code. No door reports yet (upcoming feature).
//
// Event: { date: 'YYYY-MM-DD', title, kind, start: 'HH:MM' or null, lineup: [...]
//          or floors: [{ name, lineup }], ticketUrl, source, spotify?: false for
//          karaoke hosts, talks and theatre }. "A b2b B" and "(live)" are fine in names.
// kind: 'club' (DJ or dance night), 'concert', 'karaoke', 'quiz' or 'stage' (film,
// talk, theatre, cabaret, open mic), judged from the title on the club's site.
// "Didn't get in?" only suggests club nights.
// To add a club: copy one object, give it a unique `id`, and make sure
// `promoterId` matches an entry in PROMOTERS. Run `npm test` after.

export const LINEUPS_CHECKED = '2026-11-30';

export const GENRES = ['Techno', 'House', 'Minimal', 'Disco', 'Hip-hop', 'Pop', 'Drum & bass', 'Experimental', 'Punk & rock', 'Commercial'];

export const PROMOTERS = [
  { id: 'tiefgang', name: 'Tiefgang', description: 'Long, dark techno nights. 12+ hour sets.' },
  { id: 'queerpulse', name: 'Queer Pulse', description: 'Queer-led parties with house, disco and pop.' },
  { id: 'mondkind', name: 'Mondkind Kollektiv', description: 'Open-air and riverside house sessions.' },
  { id: 'basslinie', name: 'Basslinie', description: 'Drum & bass, jungle and breaks.' },
  { id: 'glitzer', name: 'Glitzer & Grit', description: 'Drag, pop and karaoke chaos.' },
  { id: 'ostkreuz', name: 'Ostkreuz Soundsystem', description: 'Hip-hop, afrobeats and R&B.' },
  { id: 'nachtnebel', name: 'Nacht & Nebel', description: 'Experimental and leftfield club music.' },
  { id: 'skyline', name: 'Skyline Events', description: 'Commercial nights with table service.' },
  { id: 'livehaus', name: 'Livehaus Konzerte', description: 'Indie, rock and pop concerts, then a party after.' }
];


export const CLUBS = [
  {
    id: 'berghain', name: 'Berghain', district: 'Friedrichshain', lat: 52.5111, lng: 13.4430,
    scene: 'queer-friendly', genres: ['Techno'], dressCode: 'Dark, relaxed, no costumes. No photos inside.',
    door: 5, crowdAge: [26, 35], prices: { entry: 25, beer: 5, longdrink: 10, table: null },
    promoterId: 'tiefgang', website: "https://www.berghain.berlin/",
    events: [
      { date: "2026-12-03", title: "Hyper Real (Säule)", kind: "club", start: "22:00", lineup: ["Iarna (live)", "Denham Audio", "Kutmah", "MA SHA", "Opium Hum"], ticketUrl: null, source: "https://www.berghain.berlin/en/program/" },
      { date: "2026-12-04", title: "Your Love (Panorama Bar)", kind: "club", start: "22:00", lineup: ["Kalypso Bang (live)", "Lakuti b2b Tama Sumo", "NM DJ", "Yvonne Turner"], ticketUrl: null, source: "https://www.berghain.berlin/en/program/" },
      { date: "2026-12-05", title: "Klubnacht", kind: "club", start: "23:59", floors: [
        { name: "Berghain", lineup: ["DJ Maria.", "DJ Rush", "Fadi Mohem", "Kr!z", "Kyle Geiger", "Ogazón", "Red Rooms"] },
        { name: "Panorama Bar", lineup: ["BASHKKA", "Derrick Carter", "Ferg b2b Brennan", "Fiedel", "Luke Solomon", "Rosie Ama", "Tal Fussman"] }
      ], ticketUrl: null, source: "https://www.berghain.berlin/en/program/" }
    ],
  },
  {
    id: 'tresor', name: 'Tresor', district: 'Mitte', lat: 52.5100, lng: 13.4197,
    scene: 'mixed', genres: ['Techno', 'Experimental'], dressCode: 'Anything goes.',
    door: 3, crowdAge: [22, 30], prices: { entry: 18, beer: 4.5, longdrink: 9, table: null },
    promoterId: 'tiefgang', website: "https://tresorberlin.com/",
    events: [
      { date: "2026-11-30", title: "Singularity", kind: "club", start: null, lineup: ["Danny Wabbit", "Parisha", "Ruslan Mays", "The Muffin Man"], ticketUrl: null, source: "https://tresorberlin.com/event/20261130-singularity/" },
      { date: "2026-12-02", title: "Tresor New Faces hosted by Grab The Groove", kind: "club", start: "23:00", floors: [
        { name: "Tresor", lineup: ["Cynthia Matisse", "AHURA", "Alexey Dunchyk", "Scheermann"] },
        { name: "Aurora Bar", lineup: ["evah"] }
      ], ticketUrl: "https://ra.co/events/2572449", source: "https://tresorberlin.com/event/20261202-tresor-new-faces-hosted-by-grab-the-groove/" },
      { date: "2026-12-04", title: "The Continuous Present", kind: "club", start: "23:00", floors: [
        { name: "Tresor", lineup: ["Adlas", "Any Mello", "Lee Gamble", "HAMY"] },
        { name: "Globus", lineup: ["Yushh", "Peder Mannerfelt", "yungfya"] }
      ], ticketUrl: "https://ra.co/events/2572464", source: "https://tresorberlin.com/event/20261204-tresor-the-continuous-present/" },
      { date: "2026-12-05", title: "Tresor Klubnacht", kind: "club", start: "23:00", floors: [
        { name: "Tresor", lineup: ["Cressida", "Laura van Hal", "Charlton", "Sunil Sharpe"] },
        { name: "Globus", lineup: ["Eric Cloutier b2b XDB (all night long)"] }
      ], ticketUrl: "https://ra.co/events/2572474", source: "https://tresorberlin.com/event/20261205-tresor-klubnacht/" }
    ],
  },
  {
    id: 'katerblau', name: 'Kater Blau', district: 'Friedrichshain', lat: 52.5113, lng: 13.4254,
    scene: 'mixed', genres: ['House', 'Minimal'], dressCode: 'Playful. Glitter welcome.',
    door: 4, crowdAge: [25, 34], prices: { entry: 18, beer: 5, longdrink: 10, table: null },
    promoterId: 'mondkind', website: "https://www.katerclub.de/",
    events: [
      { date: "2026-11-30", title: "49 Katzen… tanzen auf'm Tisch (day 3, running since Sat)", kind: "club", start: null, floors: [
        { name: "Hopper", lineup: ["Robin Dey", "Upercent", "Jonathan Kaspar", "Special Guest (live)", "Hardt Antoine", "Britta Arnold"] },
        { name: "Acid Bogen", lineup: ["LENI", "Maglia", "DAJO (live)", "meera", "Damian Lazarus", "Acid Pauli"] },
        { name: "Extra", lineup: ["mattmosphere"] }
      ], ticketUrl: null, source: "https://www.katerclub.de/" },
      { date: "2026-12-03", title: "Hot Mess with Andreas Gessner", kind: "club", start: "17:00", lineup: ["Andreas Gessner"], ticketUrl: null, source: "https://www.katerclub.de/" },
      { date: "2026-12-03", title: "Seifentheater: KASSANDRA (theatre)", kind: "stage", start: "20:00", lineup: [], ticketUrl: "https://seifentheater.ticket.io/N7J144zZ/?lang=de", source: "https://www.katerclub.de/", spotify: false },
      { date: "2026-12-04", title: "Hot Mess with Erik & Die Blaue Stunde", kind: "club", start: "17:00", lineup: ["Erik & Die Blaue Stunde"], ticketUrl: null, source: "https://www.katerclub.de/" },
      { date: "2026-12-04", title: "Seifentheater: KASSANDRA (theatre)", kind: "stage", start: "20:00", lineup: [], ticketUrl: "https://seifentheater.ticket.io/SpbNtAzL/?lang=de", source: "https://www.katerclub.de/", spotify: false },
      { date: "2026-12-04", title: "Kater x 30 years of Moodmusic", kind: "club", start: "22:00", floors: [
        { name: "Hopper", lineup: ["Jepe", "Stelios Vassiloudis b2b Sasse", "Stella Stellar", "Wewerka"] },
        { name: "Acid Bogen", lineup: ["Amine K", "babxi", "Kristin Velvet", "miAs"] }
      ], ticketUrl: "https://de.ra.co/events/2562485", source: "https://www.katerclub.de/" },
      { date: "2026-12-05", title: "Hot Mess with Karl Kobs", kind: "club", start: "17:00", lineup: ["Karl Kobs"], ticketUrl: null, source: "https://www.katerclub.de/" },
      { date: "2026-12-05", title: "Katernacht", kind: "club", start: "22:00", floors: [
        { name: "Hopper", lineup: ["Mike Shannon", "Monty Luke", "Sabine Hoffmann"] },
        { name: "Acid Bogen", lineup: ["Balthazar Martinez", "Lea Lisa", "Manolo", "Vanaenae"] },
        { name: "Extra by Fiasco", lineup: ["Seb Webber b2b Max Blume", "Simml b2b Lottl", "Sinamin b2b Überhaupt & Außerdem"] }
      ], ticketUrl: "https://de.ra.co/events/2563041", source: "https://www.katerclub.de/" }
    ],
  },
  {
    id: 'renate', name: 'Salon zur Wilden Renate', district: 'Friedrichshain', lat: 52.4975, lng: 13.4655,
    scene: 'queer-friendly', genres: ['House', 'Techno'], dressCode: 'Creative. Costumes welcome.',
    door: 3, crowdAge: [23, 31], prices: { entry: 17, beer: 4.5, longdrink: 9, table: null },
    promoterId: 'queerpulse', website: "https://www.renate.cc/",
    events: [
      { date: "2026-12-04", title: "Our House Is Your House", kind: "club", start: "18:00", lineup: [], ticketUrl: "https://de.ra.co/events/2552134", source: "https://www.renate.cc/" },
      { date: "2026-12-04", title: "Renate Klubnacht w/ Enigma & OLIV invites", kind: "club", start: "22:00", floors: [
        { name: "Black (Enigma)", lineup: ["DAHRAXT", "Mystral", "Tasha Safari"] },
        { name: "Red (OLIV)", lineup: ["OLIV", "charis", "bavedacon b2b Klix"] }
      ], ticketUrl: "https://de.ra.co/events/2552134", source: "https://www.renate.cc/" },
      { date: "2026-12-05", title: "Benefit: Protect the Dolls & Casa Kua (entry by donation)", kind: "club", start: null, lineup: [], ticketUrl: null, source: "https://www.renate.cc/", spotify: false },
      { date: "2026-12-05", title: "Renate Klubnacht w/ FEUCHT x WITH US, HIR & QUATSCH", kind: "club", start: "22:00", floors: [
        { name: "Green (FEUCHT x WITH US)", lineup: ["CHRANDY", "Doctora Amor", "Mars O10C", "Femur", "Julie Desire"] },
        { name: "Black (HIR)", lineup: ["Amphia", "Khloe", "Barbad"] }
      ], ticketUrl: "https://de.ra.co/events/2552136", source: "https://www.renate.cc/" }
    ],
  },
  {
    id: 'matrix', name: 'Matrix', district: 'Friedrichshain', lat: 52.5054, lng: 13.4492,
    scene: 'mixed', genres: ['Hip-hop', 'Commercial'], dressCode: 'Smart casual. No sportswear.',
    door: 2, crowdAge: [18, 25], prices: { entry: 12, beer: 5, longdrink: 11, table: 250 },
    promoterId: 'ostkreuz', website: "https://matrix-berlin.de/",
    events: [
      { date: "2026-11-30", title: "Reboot", kind: "club", start: "22:00", lineup: ["DJ MIBA"], ticketUrl: "https://www.eventbrite.de/o/matrix-club-berlin-8503327526", source: "https://matrix-berlin.de/schedule" }
    ],
  },
  {
    id: 'cassiopeia', name: 'Cassiopeia', district: 'Friedrichshain', lat: 52.5076, lng: 13.4545,
    scene: 'mixed', genres: ['Hip-hop', 'Drum & bass'], dressCode: 'None.',
    door: 1, crowdAge: [19, 27], prices: { entry: 10, beer: 4, longdrink: 8, table: null },
    promoterId: 'basslinie', website: "https://www.cassiopeia-berlin.de/",
    events: [
      { date: "2026-11-30", title: "C.O.F.F.I.N. (concert)", kind: "concert", start: "20:00", lineup: ["C.O.F.F.I.N."], ticketUrl: null, source: "https://www.cassiopeia-berlin.de/club" },
      { date: "2026-12-01", title: "Cold Years (concert)", kind: "concert", start: "20:00", lineup: ["Cold Years"], ticketUrl: null, source: "https://www.cassiopeia-berlin.de/club" },
      { date: "2026-12-02", title: "Quizcarraldo (pub quiz)", kind: "quiz", start: "19:30", lineup: [], ticketUrl: null, source: "https://www.cassiopeia-berlin.de/club", spotify: false },
      { date: "2026-12-03", title: "Rising Insane (concert)", kind: "concert", start: "20:00", lineup: ["Rising Insane"], ticketUrl: null, source: "https://www.cassiopeia-berlin.de/club" },
      { date: "2026-12-04", title: "Empire Of Giants Jahresabschluss (concert)", kind: "concert", start: "20:00", lineup: ["Empire Of Giants"], ticketUrl: null, source: "https://www.cassiopeia-berlin.de/club" },
      { date: "2026-12-04", title: "I Can't Stop Dancing: Christmas Party Edition", kind: "club", start: "22:00", lineup: [], ticketUrl: null, source: "https://www.cassiopeia-berlin.de/club" }
    ],
  },
  {
    id: 'weekend', name: 'Weekend Club', district: 'Mitte (Alexanderplatz)', lat: 52.5225, lng: 13.4140,
    scene: 'mixed', genres: ['Commercial', 'House'], dressCode: 'Smart. Shirts and clean shoes.',
    door: 3, crowdAge: [24, 33], prices: { entry: 15, beer: 6.5, longdrink: 13, table: 400 },
    promoterId: 'skyline', website: "https://www.weekendclub.berlin/",
    events: [
      { date: "2026-12-05", title: "Propaganda: Mister Gay Berlin 2026", kind: "club", start: "22:00", lineup: [], ticketUrl: "https://www.eventim-light.com/de/a/66bd1c5a5f95d22f84def2fd/e/6ad880e371ca20fd0a2ae2e1", source: "https://www.weekendclub.berlin/events" }
    ],
  },
  {
    id: 'ritterbutzke', name: 'Ritter Butzke', district: 'Kreuzberg', lat: 52.5027, lng: 13.4085,
    scene: 'mixed', genres: ['House', 'Techno'], dressCode: 'Casual, playful.',
    door: 3, crowdAge: [22, 30], prices: { entry: 16, beer: 4.5, longdrink: 9, table: null },
    promoterId: 'mondkind', website: "https://club.ritterbutzke.com/",
    events: [
      { date: "2026-12-04", title: "KOLLEGIAL pres. by BSTHP", kind: "club", start: null, lineup: ["Felix Raphael (live)"], ticketUrl: null, source: "https://club.ritterbutzke.com/event/041226-KOLLEGIALpres-byBSTHP-w-FelixRaphael-hybridLiVE-andmanymore" },
      { date: "2026-12-05", title: "Michael Canitrot", kind: "club", start: null, lineup: ["Michael Canitrot"], ticketUrl: null, source: "https://club.ritterbutzke.com/event/051226-MICHAELCANITROT" },
      { date: "2026-12-05", title: "Don Diablo", kind: "club", start: null, lineup: ["Don Diablo"], ticketUrl: null, source: "https://club.ritterbutzke.com/event/051226-DONDIABLO" }
    ],
  },
  {
    id: 'ohm', name: 'OHM', district: 'Mitte', lat: 52.5102, lng: 13.4199,
    scene: 'queer-friendly', genres: ['Experimental', 'Techno'], dressCode: 'None.',
    door: 2, crowdAge: [24, 32], prices: { entry: 14, beer: 4, longdrink: 8, table: null },
    promoterId: 'nachtnebel', website: "https://ohmberlin.com/",
    events: [
      { date: "2026-12-03", title: "ZEL", kind: "club", start: "22:00", lineup: ["Andrew James Gustav", "Francesco Salvadori (live)", "Italomario", "Johnson"], ticketUrl: null, source: "https://ohmberlin.com/" },
      { date: "2026-12-04", title: "Body Language pres. Body Talk", kind: "club", start: "23:59", lineup: ["131bpm", "Camilla Rae", "Surprise Resident"], ticketUrl: null, source: "https://ohmberlin.com/" },
      { date: "2026-12-05", title: "Harmony Label Night", kind: "club", start: "23:59", lineup: ["Ayū & BB. angel (live)", "Blu:sh", "Georgia Bird", "Mary Lake b2b Hylke", "Yan"], ticketUrl: null, source: "https://ohmberlin.com/" }
    ],
  },
  {
    id: 'gretchen', name: 'Gretchen', district: 'Kreuzberg', lat: 52.4990, lng: 13.3850,
    scene: 'mixed', genres: ['Drum & bass', 'Hip-hop'], dressCode: 'None.',
    door: 1, crowdAge: [20, 28], prices: { entry: 14, beer: 4.5, longdrink: 9, table: null },
    promoterId: 'basslinie', website: "https://www.gretchen-club.de/",
    events: [
      { date: "2026-11-30", title: "Okvsho +experience", kind: "concert", start: "20:30", lineup: ["Okvsho +experience (live)", "Sean Steinfeger"], ticketUrl: null, source: "https://www.gretchen-club.de/detail.php?id=3453" },
      { date: "2026-12-01", title: "Toshiki Soejima", kind: "concert", start: "20:30", lineup: ["Toshiki Soejima (live)", "Sean Steinfeger"], ticketUrl: null, source: "https://www.gretchen-club.de/detail.php?id=3581" },
      { date: "2026-12-03", title: "G Sessions: 360° live show", kind: "concert", start: "20:30", lineup: ["Charlotte Colace (live)", "Diego Alejandro Ensemble (live)", "Gabriel Rosenbach (live)", "Outernationals", "Allynx b2b Sean Steinfeger"], ticketUrl: null, source: "https://www.gretchen-club.de/detail.php?id=3640" },
      { date: "2026-12-04", title: "Trinity presents: Gotts Street Park", kind: "concert", start: "20:00", lineup: ["Gotts Street Park (live)", "Meron (live)"], ticketUrl: null, source: "https://www.gretchen-club.de/detail.php?id=3509" },
      { date: "2026-12-04", title: "Afro Latin Festival", kind: "club", start: "23:59", floors: [
        { name: "Latin", lineup: ["Delam Intl", "Juliany LSP"] },
        { name: "Afro", lineup: ["Afro Haus Soundsystem"] }
      ], ticketUrl: null, source: "https://www.gretchen-club.de/detail.php?id=3642" },
      { date: "2026-12-05", title: "Trinity presents: Tank and the Bangas", kind: "concert", start: "20:00", lineup: ["Tank and the Bangas (live)"], ticketUrl: null, source: "https://www.gretchen-club.de/detail.php?id=3557" },
      { date: "2026-12-05", title: "Hollywood Tramp: Beyoncé Club Night", kind: "club", start: "23:59", floors: [
        { name: "Beyoncé", lineup: ["Hollywood Tramp"] },
        { name: "Pop non-stop", lineup: ["Bambi Mercury"] }
      ], ticketUrl: null, source: "https://www.gretchen-club.de/detail.php?id=3641" },
      { date: "2026-12-06", title: "System Olympia", kind: "concert", start: "20:30", lineup: ["System Olympia (live)", "Paty Vapor"], ticketUrl: null, source: "https://www.gretchen-club.de/detail.php?id=3560" }
    ],
  },
  {
    id: 'so36', name: 'SO36', district: 'Kreuzberg', lat: 52.5003, lng: 13.4222,
    scene: 'queer-friendly', genres: ['Punk & rock', 'Disco', 'Pop'], dressCode: 'None.',
    door: 1, crowdAge: [22, 32], prices: { entry: 10, beer: 3.5, longdrink: 7, table: null },
    promoterId: 'queerpulse', website: "https://www.so36.com/",
    events: [
      { date: "2026-11-30", title: "Kid Kapichi (concert)", kind: "concert", start: "20:00", lineup: ["Kid Kapichi", "Demob Happy"], ticketUrl: "https://www.so36.com/produkte/93894-tickets-kid-kapichi-so36-berlin-am-30-11-2026", source: "https://www.so36.com/" },
      { date: "2026-12-01", title: "Shantel & Bucovina Club Soundsystem", kind: "concert", start: null, lineup: [], ticketUrl: "https://www.so36.com/produkte/91779-tickets-shantel-bucovina-club-soundsystem-so36-berlin-am-01-12-2026", source: "https://www.so36.com/" },
      { date: "2026-12-02", title: "Kennen Sie Kino?", kind: "stage", start: null, lineup: [], ticketUrl: "https://www.so36.com/produkte/103297-tickets-kennen-sie-kino-so36-berlin-am-02-12-2026", source: "https://www.so36.com/", spotify: false },
      { date: "2026-12-03", title: "Talk ohne Gast", kind: "stage", start: null, lineup: [], ticketUrl: "https://www.so36.com/produkte/100408-tickets-talk-ohne-gast-so36-berlin-am-03-12-2026", source: "https://www.so36.com/", spotify: false },
      { date: "2026-12-04", title: "Master Boot Record & Fulci", kind: "concert", start: null, lineup: [], ticketUrl: "https://www.so36.com/produkte/94424-tickets-master-boot-record-fulci-so36-berlin-am-04-12-2026", source: "https://www.so36.com/" },
      { date: "2026-12-05", title: "Udo Butter & Das Team", kind: "concert", start: null, lineup: [], ticketUrl: "https://www.so36.com/produkte/96641-tickets-udo-butter-das-team-so36-berlin-am-05-12-2026", source: "https://www.so36.com/" },
      { date: "2026-12-06", title: "Вышел покурить / Vyshel Pokurit", kind: "concert", start: null, lineup: [], ticketUrl: "https://www.so36.com/produkte/93864-tickets-vyshel-pokurit-so36-berlin-am-06-12-2026", source: "https://www.so36.com/" }
    ],
  },
  {
    id: 'ronsons', name: "Monster Ronson's Ichiban Karaoke", district: 'Friedrichshain', lat: 52.5055, lng: 13.4485,
    scene: 'queer-led', genres: ['Pop'], dressCode: 'Sequins optional, confidence required.',
    door: 1, crowdAge: [22, 30], prices: { entry: 5, beer: 4, longdrink: 8, table: null },
    promoterId: 'glitzer', website: "https://karaokemonster.de/",
    events: [
      { date: "2026-11-30", title: "Boxhopping (karaoke)", kind: "karaoke", start: "18:00", lineup: ["FAUXPAS"], ticketUrl: null, source: "https://karaokemonster.de/events", spotify: false },
      { date: "2026-12-01", title: "Sing with Lady Dina", kind: "karaoke", start: "21:00", lineup: ["Lady Dina"], ticketUrl: null, source: "https://karaokemonster.de/events", spotify: false },
      { date: "2026-12-02", title: "Sing with Silver Ndiaye", kind: "karaoke", start: "21:00", lineup: ["Silver Ndiaye"], ticketUrl: null, source: "https://karaokemonster.de/events", spotify: false },
      { date: "2026-12-03", title: "Sing with Wild Thing", kind: "karaoke", start: "21:00", lineup: ["Wild Thing"], ticketUrl: null, source: "https://karaokemonster.de/events", spotify: false },
      { date: "2026-12-04", title: "Sing with Oozing Gloop & Ivanka Tramp", kind: "karaoke", start: "19:00", lineup: ["Oozing Gloop", "Ivanka Tramp"], ticketUrl: null, source: "https://karaokemonster.de/events", spotify: false },
      { date: "2026-12-05", title: "Sing with Fortune Taylor & Ferris Mueller", kind: "karaoke", start: "18:00", lineup: ["Fortune Taylor", "Ferris Mueller"], ticketUrl: null, source: "https://karaokemonster.de/events", spotify: false },
      { date: "2026-12-06", title: "Sing with Scotty Technology", kind: "karaoke", start: "18:00", lineup: ["Scotty Technology"], ticketUrl: null, source: "https://karaokemonster.de/events", spotify: false }
    ],
  },
  {
    id: 'hoppetosse', name: 'Hoppetosse', district: 'Treptow', lat: 52.4970, lng: 13.4530,
    scene: 'mixed', genres: ['House', 'Disco'], dressCode: 'Casual.',
    door: 2, crowdAge: [25, 34], prices: { entry: 13, beer: 4.5, longdrink: 9, table: null },
    promoterId: 'queerpulse', website: "https://hoppetosse.berlin/",
    events: [
      { date: "2026-11-30", title: "Omniversal Earkestra Jazz Mondays", kind: "concert", start: "20:30", lineup: ["The Omniversal Earkestra (live)"], ticketUrl: null, source: "https://hoppetosse.berlin/program/" },
      { date: "2026-12-04", title: "Focal Point x Bizarre Trax", kind: "club", start: "23:00", lineup: ["B.Love", "Felon5", "Jade Seatle", "Matthew Dexter", "Titus Hope"], ticketUrl: null, source: "https://hoppetosse.berlin/program/" },
      { date: "2026-12-04", title: "Get Perlonized", kind: "club", start: "23:59", lineup: ["A Guy Called Gerald (live)", "Daniel Bell", "Sammy Dee", "Zip"], ticketUrl: null, source: "https://hoppetosse.berlin/program/" },
      { date: "2026-12-05", title: "Pager Records", kind: "club", start: "23:00", lineup: ["Tom Ries b2b Klix", "Thilini", "Rayya", "Markus Sommer"], ticketUrl: null, source: "https://hoppetosse.berlin/program/" }
    ],
  },
  {
    id: 'paloma', name: "Paloma Bar", district: "Kreuzberg", lat: 52.4990, lng: 13.4183,
    scene: 'mixed', genres: ["House", "Techno"], dressCode: "Casual.",
    door: 2, crowdAge: [24, 32], prices: { entry: 12, beer: 4, longdrink: 8, table: null },
    promoterId: 'nachtnebel', website: "https://palomabar.de/programm.php",
    events: [
      { date: "2026-12-03", title: "Puls & Shockwerk X-Mas Session", kind: "club", start: "20:00", lineup: ["TINO MACHAUER", "LUISELLE", "COMMUNITY DJS"], ticketUrl: null, source: "https://palomabar.de/programm.php" },
      { date: "2026-12-04", title: "Ziyan Records invites Bruno Pronsato", kind: "club", start: "22:00", floors: [
        { name: "Ziyan Records", lineup: ["STAMINA", "BRUNO PRONSATO", "GLENN SCHULZ", "4METER"] },
        { name: "Into Orbit", lineup: ["JIYUN KIM", "JOSIANE", "CARL BERGé"] }
      ], ticketUrl: null, source: "https://palomabar.de/programm.php" },
      { date: "2026-12-05", title: "Elektorni", kind: "club", start: "22:00", floors: [
        { name: "Elektorni", lineup: ["JUHANI OIVO", "WITCH TRIALS", "SUB BASICS"] },
        { name: "Reach House", lineup: ["DOREEN", "DJ LOVECATT"] }
      ], ticketUrl: null, source: "https://palomabar.de/programm.php" },
      { date: "2026-12-06", title: "Contr4st pres. FKA.M4A", kind: "club", start: null, lineup: ["JAY JACKSON (FKA.M4A)", "ORIK"], ticketUrl: null, source: "https://palomabar.de/programm.php" }
    ],
  },
  {
    id: 'crackbellmer', name: "Crack Bellmer", district: "Friedrichshain (RAW)", lat: 52.5078, lng: 13.4560,
    scene: 'queer-friendly', genres: ["Disco", "House", "Experimental"], dressCode: "Anything goes. Glitter welcome.",
    door: 1, crowdAge: [22, 30], prices: { entry: 10, beer: 4, longdrink: 8, table: null },
    promoterId: 'glitzer', website: "https://www.crackbellmer.de/",
    events: [
      { date: "2026-12-01", title: "Bellmer Balboa (trad jazz, ragtime, early swing)", kind: "concert", start: "19:00", lineup: ["The Ragtime Nightmare (live)"], ticketUrl: null, source: "https://www.crackbellmer.de/program/this-month" },
      { date: "2026-12-03", title: "ZWAMP", kind: "club", start: "21:00", lineup: ["Manta", "Kali", "Laeia", "Inga Sama"], ticketUrl: null, source: "https://www.crackbellmer.de/program/this-month" },
      { date: "2026-12-04", title: "Chandelier: Just One Drink (drag show)", kind: "stage", start: "19:00", lineup: ["Nicole M Pikole"], ticketUrl: null, source: "https://www.crackbellmer.de/program/this-month", spotify: false },
      { date: "2026-12-04", title: "Disco Drops", kind: "club", start: "22:00", lineup: ["Lotte Ahoi", "Nigel Nagel", "MAUGLI", "Marafis", "Neobeo", "Moni von Pisani", "Aggy Lou", "Überhaupt und Außerdem"], ticketUrl: null, source: "https://www.crackbellmer.de/program/this-month" },
      { date: "2026-12-05", title: "SÜMA (progressive trance, acid, UK garage)", kind: "club", start: "16:00", lineup: ["Süma", "Mall O Ry", "DJ Keyframe", "Orcus", "DJ Fiona"], ticketUrl: null, source: "https://www.crackbellmer.de/program/this-month" },
      { date: "2026-12-05", title: "Ala Børa: Icing on the Cake", kind: "club", start: "22:00", lineup: ["Anaté", "KITI ARSA", "Lilly & Kazan", "Nedelcut", "SAXØNWAX"], ticketUrl: null, source: "https://www.crackbellmer.de/program/this-month" },
      { date: "2026-12-06", title: "The Sinners Saloon (cabaret)", kind: "stage", start: "19:30", lineup: ["Freida Nipples", "Lady Wildflower", "Billy Von Burton", "Lumineiro Salve", "Lady Toxic", "Setty Mois", "Don Rogall"], ticketUrl: null, source: "https://www.crackbellmer.de/program/this-month", spotify: false }
    ],
  },
  {
    id: 'fitzroy', name: "Fitzroy", district: "Mitte (Jannowitzbrücke)", lat: 52.5128, lng: 13.4195,
    scene: 'mixed', genres: ["House", "Techno"], dressCode: "Casual, dark.",
    door: 3, crowdAge: [23, 31], prices: { entry: 15, beer: 5, longdrink: 10, table: null },
    promoterId: 'mondkind', website: "https://www.fitzroy-berlin.de/",
    events: [
      { date: "2026-12-04", title: "Puddings", kind: "club", start: "23:00", lineup: [], ticketUrl: "https://fr.ra.co/events/2577165", source: "https://www.fitzroy-berlin.de/" },
      { date: "2026-12-05", title: "Supersonic", kind: "club", start: "22:00", lineup: ["Eline", "Carmelina"], ticketUrl: "https://fr.ra.co/events/2559937", source: "https://www.fitzroy-berlin.de/" },
      { date: "2026-12-06", title: "FADE. Edition 6", kind: "club", start: "17:00", lineup: ["mi-el", "Hanaby", "Kikelomo", "Amowia", "LIL RISK"], ticketUrl: "https://fr.ra.co/events/2585540", source: "https://www.fitzroy-berlin.de/" }
    ],
  },
  {
    id: 'lido', name: "Lido", district: "Kreuzberg", lat: 52.4993, lng: 13.4446,
    scene: 'mixed', genres: ["Punk & rock", "Pop"], dressCode: "None.",
    door: 1, crowdAge: [22, 32], prices: { entry: 25, beer: 4.5, longdrink: 9, table: null },
    promoterId: 'livehaus', website: "https://www.lido-berlin.de/",
    events: [
      { date: "2026-11-30", title: "Tex singt Leonard Cohen", kind: "concert", start: "19:00", lineup: [], ticketUrl: null, source: "https://www.lido-berlin.de/" },
      { date: "2026-12-02", title: "Wednesday 13 + The Birthday Massacre", kind: "concert", start: "19:00", lineup: ["WEDNESDAY 13", "THE BIRTHDAY MASSACRE", "KILLUS"], ticketUrl: null, source: "https://www.lido-berlin.de/" },
      { date: "2026-12-03", title: "Cockney Rejects (concert)", kind: "concert", start: "20:00", lineup: ["COCKNEY REJECTS", "CITTIZINS"], ticketUrl: null, source: "https://www.lido-berlin.de/" },
      { date: "2026-12-04", title: "Dynamit Party", kind: "club", start: "18:00", lineup: [], ticketUrl: null, source: "https://www.lido-berlin.de/" },
      { date: "2026-12-04", title: "The Early Days: Let's Dance to Joy Division", kind: "club", start: "23:59", lineup: [], ticketUrl: null, source: "https://www.lido-berlin.de/" },
      { date: "2026-12-05", title: "Guana Batz (concert)", kind: "concert", start: "20:00", lineup: ["GUANA BATZ", "LA MAFIA DEL BAILE"], ticketUrl: null, source: "https://www.lido-berlin.de/" },
      { date: "2026-12-05", title: "Dancing With Myself! (80s, pop, disco)", kind: "club", start: "23:59", lineup: [], ticketUrl: null, source: "https://www.lido-berlin.de/" },
      { date: "2026-12-06", title: "Senta (sold out)", kind: "concert", start: "16:00", lineup: ["SENTA"], ticketUrl: null, source: "https://www.lido-berlin.de/" }
    ],
  },
  {
    id: 'privatclub', name: "Privatclub", district: "Kreuzberg", lat: 52.4996, lng: 13.4372,
    scene: 'mixed', genres: ["Pop", "Punk & rock", "Hip-hop"], dressCode: "None.",
    door: 1, crowdAge: [22, 31], prices: { entry: 22, beer: 4.5, longdrink: 9, table: null },
    promoterId: 'livehaus', website: "https://www.privatclub-berlin.de/",
    events: [
      { date: "2026-11-30", title: "Little Miss Nasty", kind: "concert", start: "20:00", lineup: ["Little Miss Nasty"], ticketUrl: "https://www.eventbrite.com/e/little-miss-nasty-tickets-1999714854962", source: "https://www.privatclub-berlin.de/" },
      { date: "2026-12-01", title: "MT Jones: Joy UK/EU Tour 2026", kind: "concert", start: "20:00", lineup: ["MT Jones", "LOULIA"], ticketUrl: "https://www.eventim.de/noapp/event/mt-jones-joy-ukeu-tour-2026-privatclub-21650410/", source: "https://www.privatclub-berlin.de/" },
      { date: "2026-12-02", title: "8LANCO: Something Brighter Tour", kind: "concert", start: "20:00", lineup: ["8LANCO"], ticketUrl: "https://www.ticketmaster.de/event/8lanco-something-brighter-tour-tickets/380632649", source: "https://www.privatclub-berlin.de/" },
      { date: "2026-12-03", title: "Joshua Burnside", kind: "concert", start: "20:00", lineup: ["Joshua Burnside", "Lili Mare"], ticketUrl: "https://tickets.loft.de/event/joshua-burnside-03t61j", source: "https://www.privatclub-berlin.de/" },
      { date: "2026-12-04", title: "NeoPerreo Party", kind: "club", start: "23:00", lineup: [], ticketUrl: null, source: "https://www.privatclub-berlin.de/" },
      { date: "2026-12-05", title: "IFA x Never Back Down", kind: "concert", start: "20:00", lineup: ["Ifa", "Never Back Down"], ticketUrl: "https://loveyourartist.com/de/profiles/privatclub-3ZRNPW/events/ifa-x-never-back-down-berlin-U2FUI7", source: "https://www.privatclub-berlin.de/" },
      { date: "2026-12-05", title: "Hip City Soul Club", kind: "club", start: "23:00", lineup: [], ticketUrl: null, source: "https://www.privatclub-berlin.de/" },
      { date: "2026-12-06", title: "Pauken & Planeten meets Nevio Passaro (kids' concert)", kind: "concert", start: "13:00", lineup: ["Pauken & Planeten", "Nevio Passaro"], ticketUrl: "https://milchsalon.de/shop/tickets/20261206-pauken-planeten-meets-nevio-passaro/", source: "https://www.privatclub-berlin.de/" }
    ],
  },
  {
    id: 'astra', name: "Astra Kulturhaus", district: "Friedrichshain (RAW)", lat: 52.5070, lng: 13.4540,
    scene: 'mixed', genres: ["Punk & rock", "Pop"], dressCode: "None.",
    door: 1, crowdAge: [24, 34], prices: { entry: 30, beer: 5, longdrink: 10, table: null },
    promoterId: 'livehaus', website: "https://www.astra-berlin.de/",
    events: [
      { date: "2026-12-02", title: "Selig: The Epic Years Tour 2026", kind: "concert", start: "20:00", lineup: ["SELIG"], ticketUrl: null, source: "https://www.astra-berlin.de/events/2026-12-02-selig" },
      { date: "2026-12-03", title: "The Revival Tour", kind: "concert", start: "20:00", lineup: ["FRANK TURNER", "CHUCK RAGAN", "TIM BARRY", "BEN NICHOLS", "Special Guest"], ticketUrl: null, source: "https://www.astra-berlin.de/" },
      { date: "2026-12-04", title: "Biga*Ranx: Rainshine Tour 2026", kind: "concert", start: "20:00", lineup: ["BIGA*RANX"], ticketUrl: null, source: "https://www.astra-berlin.de/" },
      { date: "2026-12-04", title: "Dynamit Party", kind: "club", start: null, lineup: [], ticketUrl: null, source: "https://www.astra-berlin.de/" },
      { date: "2026-12-05", title: "Bingo Loco", kind: "quiz", start: null, lineup: [], ticketUrl: null, source: "https://www.astra-berlin.de/", spotify: false },
      { date: "2026-12-06", title: "Shabjdeed & Al Nather", kind: "concert", start: "20:00", lineup: ["SHABJDEED", "AL NATHER"], ticketUrl: null, source: "https://www.astra-berlin.de/" }
    ],
  },
  {
    id: 'badehaus', name: "Badehaus", district: "Friedrichshain (RAW)", lat: 52.5083, lng: 13.4530,
    scene: 'mixed', genres: ["Hip-hop", "Pop"], dressCode: "None.",
    door: 1, crowdAge: [20, 28], prices: { entry: 18, beer: 4, longdrink: 8, table: null },
    promoterId: 'ostkreuz', website: "https://www.badehaus-berlin.com/",
    events: [
      { date: "2026-11-30", title: "Molass", kind: "concert", start: "19:00", lineup: ["Molass", "D.$ahin"], ticketUrl: "https://vvk.link/w3b6z", source: "https://www.badehaus-berlin.com/" },
      { date: "2026-12-01", title: "Swag Jam (open stage, open mic)", kind: "stage", start: "19:00", lineup: [], ticketUrl: "https://vvk.link/yewgb", source: "https://www.badehaus-berlin.com/", spotify: false },
      { date: "2026-12-02", title: "LEDBYHER: Midwinter Tour", kind: "concert", start: "19:00", lineup: ["LEDBYHER"], ticketUrl: "https://www.eventim.de/noapp/event/ledbyher-midwinter-tour-badehaus-raw-gelaende-eingang-simon-dach-str--22236314/", source: "https://www.badehaus-berlin.com/" },
      { date: "2026-12-02", title: "Pubquiz with Simply Quiz", kind: "quiz", start: "19:30", lineup: [], ticketUrl: null, source: "https://www.badehaus-berlin.com/", spotify: false },
      { date: "2026-12-03", title: "Mehr Als Musik Clubshow (free)", kind: "concert", start: "19:00", lineup: ["Joppe", "Amelie", "Ciez", "JonE"], ticketUrl: "https://www.eventbrite.com/e/free-mehr-als-musik-clubshow-tickets-2004008437182", source: "https://www.badehaus-berlin.com/" },
      { date: "2026-12-04", title: "Dominic Donner", kind: "concert", start: "19:00", lineup: ["DOMINIC DONNER"], ticketUrl: "https://www.greyzone-tickets.de/produkte/1301", source: "https://www.badehaus-berlin.com/" },
      { date: "2026-12-04", title: "VIBEZ! Dubwise", kind: "club", start: "23:30", lineup: [], ticketUrl: null, source: "https://www.badehaus-berlin.com/" }
    ],
  }
];
