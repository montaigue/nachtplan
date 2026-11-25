// DEMO DATA. Club names and locations are real (approximate); line-ups, DJs,
// promoters, prices and door reports are invented for the prototype.
// Venues open and close often: check each one before showing this to anyone as real.
//
// To add a club: copy one object, give it a unique `id`, and make sure
// `tonight.promoterId` matches an entry in PROMOTERS. Run `npm test` after.

export const GENRES = ['Techno', 'House', 'Minimal', 'Disco', 'Hip-hop', 'Pop', 'Drum & bass', 'Experimental', 'Punk & rock', 'Commercial'];

export const PROMOTERS = [
  { id: 'tiefgang', name: 'Tiefgang', description: 'Long, dark techno nights. 12+ hour sets.' },
  { id: 'queerpulse', name: 'Queer Pulse', description: 'Queer-led parties with house, disco and pop.' },
  { id: 'mondkind', name: 'Mondkind Kollektiv', description: 'Open-air and riverside house sessions.' },
  { id: 'basslinie', name: 'Basslinie', description: 'Drum & bass, jungle and breaks.' },
  { id: 'glitzer', name: 'Glitzer & Grit', description: 'Drag, pop and karaoke chaos.' },
  { id: 'ostkreuz', name: 'Ostkreuz Soundsystem', description: 'Hip-hop, afrobeats and R&B.' },
  { id: 'nachtnebel', name: 'Nacht & Nebel', description: 'Experimental and leftfield club music.' },
  { id: 'skyline', name: 'Skyline Events', description: 'Commercial nights with table service.' }
];

const RA = 'https://ra.co/events/de/berlin';

const r = (outcome, queueMin, minutesAgo) => ({ outcome, queueMin, minutesAgo });

export const CLUBS = [
  {
    id: 'berghain', name: 'Berghain', district: 'Friedrichshain', lat: 52.5111, lng: 13.4430,
    scene: 'queer-friendly', genres: ['Techno'], dressCode: 'Dark, relaxed, no costumes. No photos inside.',
    door: 5, crowdAge: [26, 35], prices: { entry: 25, beer: 5, longdrink: 10, table: null },
    tonight: { title: 'Nachtschicht', djs: ['Mara Kessler', 'D.V.N.', 'Ilja Brandt'], promoterId: 'tiefgang', start: '23:59', ticketUrl: null },
    reports: [r('out', 90, 8), r('in', 120, 25), r('out', 100, 40), r('out', 80, 55), r('in', 110, 70), r('out', 95, 95)]
  },
  {
    id: 'tresor', name: 'Tresor', district: 'Mitte', lat: 52.5100, lng: 13.4197,
    scene: 'mixed', genres: ['Techno', 'Experimental'], dressCode: 'Anything goes.',
    door: 3, crowdAge: [22, 30], prices: { entry: 18, beer: 4.5, longdrink: 9, table: null },
    tonight: { title: 'Globus x Vault', djs: ['Kalt Front', 'Nyra'], promoterId: 'tiefgang', start: '23:00', ticketUrl: RA },
    reports: [r('in', 30, 12), r('in', 25, 35), r('out', 40, 50)]
  },
  {
    id: 'sisyphos', name: 'Sisyphos', district: 'Lichtenberg', lat: 52.4930, lng: 13.4910,
    scene: 'mixed', genres: ['House', 'Minimal'], dressCode: 'Colourful and comfy. Bring layers.',
    door: 4, crowdAge: [24, 33], prices: { entry: 20, beer: 4.5, longdrink: 9, table: null },
    tonight: { title: 'Wochenende ohne Ende', djs: ['Paula Lindqvist', 'Hamid Sol', 'Twin Ferns'], promoterId: 'mondkind', start: '22:00', ticketUrl: null },
    reports: [r('in', 60, 15), r('out', 70, 30), r('in', 50, 45), r('in', 45, 80)]
  },
  {
    id: 'aboutblank', name: '://about blank', district: 'Friedrichshain', lat: 52.5032, lng: 13.4670,
    scene: 'queer-friendly', genres: ['Techno', 'House'], dressCode: 'No dress code. Respect the awareness team.',
    door: 3, crowdAge: [23, 31], prices: { entry: 16, beer: 4, longdrink: 8, table: null },
    tonight: { title: 'Buttons', djs: ['Sasha Okoro', 'Fennek'], promoterId: 'queerpulse', start: '23:00', ticketUrl: RA },
    reports: [r('in', 35, 20), r('in', 30, 60)]
  },
  {
    id: 'rso', name: 'RSO.Berlin', district: 'Schöneweide', lat: 52.4560, lng: 13.5240,
    scene: 'mixed', genres: ['Techno'], dressCode: 'Black is safe.',
    door: 3, crowdAge: [21, 29], prices: { entry: 22, beer: 5, longdrink: 10, table: null },
    tonight: { title: 'Lokomotive', djs: ['Brutalis', 'Jana Wirth', 'OXID'], promoterId: 'tiefgang', start: '23:00', ticketUrl: RA },
    reports: [r('in', 20, 10)]
  },
  {
    id: 'katerblau', name: 'Kater Blau', district: 'Friedrichshain', lat: 52.5113, lng: 13.4254,
    scene: 'mixed', genres: ['House', 'Minimal'], dressCode: 'Playful. Glitter welcome.',
    door: 4, crowdAge: [25, 34], prices: { entry: 18, beer: 5, longdrink: 10, table: null },
    tonight: { title: 'Riverside Sunday', djs: ['Lou Arenas', 'Moritz Kalb'], promoterId: 'mondkind', start: '20:00', ticketUrl: null },
    reports: [r('out', 45, 18), r('in', 40, 40), r('in', 35, 65)]
  },
  {
    id: 'cdv', name: 'Club der Visionäre', district: 'Treptow', lat: 52.4967, lng: 13.4495,
    scene: 'mixed', genres: ['Minimal', 'House'], dressCode: 'Casual.',
    door: 2, crowdAge: [26, 35], prices: { entry: 12, beer: 4.5, longdrink: 9, table: null },
    tonight: { title: 'Kanal Minimal', djs: ['Teo Marchetti', 'Ruby Haze'], promoterId: 'mondkind', start: '21:00', ticketUrl: null },
    reports: [r('in', 15, 22), r('in', 10, 50)]
  },
  {
    id: 'renate', name: 'Salon zur Wilden Renate', district: 'Friedrichshain', lat: 52.4975, lng: 13.4655,
    scene: 'queer-friendly', genres: ['House', 'Techno'], dressCode: 'Creative. Costumes welcome.',
    door: 3, crowdAge: [23, 31], prices: { entry: 17, beer: 4.5, longdrink: 9, table: null },
    tonight: { title: 'Wohnzimmer Rave', djs: ['Ada Novak', 'Kito B.'], promoterId: 'queerpulse', start: '23:30', ticketUrl: RA },
    reports: [r('in', 25, 30), r('out', 30, 45), r('in', 20, 75)]
  },
  {
    id: 'matrix', name: 'Matrix', district: 'Friedrichshain', lat: 52.5054, lng: 13.4492,
    scene: 'mixed', genres: ['Hip-hop', 'Commercial'], dressCode: 'Smart casual. No sportswear.',
    door: 2, crowdAge: [18, 25], prices: { entry: 12, beer: 5, longdrink: 11, table: 250 },
    tonight: { title: 'Urban Saturday', djs: ['DJ Rami K', 'Selecta Joy'], promoterId: 'ostkreuz', start: '23:00', ticketUrl: RA },
    reports: [r('in', 15, 5), r('in', 20, 30), r('in', 10, 60)]
  },
  {
    id: 'cassiopeia', name: 'Cassiopeia', district: 'Friedrichshain', lat: 52.5076, lng: 13.4545,
    scene: 'mixed', genres: ['Hip-hop', 'Drum & bass'], dressCode: 'None.',
    door: 1, crowdAge: [19, 27], prices: { entry: 10, beer: 4, longdrink: 8, table: null },
    tonight: { title: 'Bass Arena', djs: ['Kilo Wave', 'Mxrcy'], promoterId: 'basslinie', start: '23:00', ticketUrl: RA },
    reports: [r('in', 5, 14)]
  },
  {
    id: 'felix', name: 'Felix Club', district: 'Mitte', lat: 52.5141, lng: 13.3810,
    scene: 'mixed', genres: ['Commercial', 'Hip-hop'], dressCode: 'Dress to impress. No trainers.',
    door: 4, crowdAge: [23, 32], prices: { entry: 15, beer: 7, longdrink: 14, table: 500 },
    tonight: { title: 'Velvet Fridays', djs: ['DJ Noir', 'Alexa Grant'], promoterId: 'skyline', start: '23:00', ticketUrl: RA },
    reports: [r('out', 20, 10), r('in', 25, 35), r('out', 15, 50)]
  },
  {
    id: 'weekend', name: 'House of Weekend', district: 'Mitte (Alexanderplatz)', lat: 52.5225, lng: 13.4140,
    scene: 'mixed', genres: ['Commercial', 'House'], dressCode: 'Smart. Shirts and clean shoes.',
    door: 3, crowdAge: [24, 33], prices: { entry: 15, beer: 6.5, longdrink: 13, table: 400 },
    tonight: { title: 'Rooftop Season', djs: ['Leon Vey', 'Sunny Cruz'], promoterId: 'skyline', start: '22:00', ticketUrl: RA },
    reports: [r('in', 15, 25)]
  },
  {
    id: 'ritterbutzke', name: 'Ritter Butzke', district: 'Kreuzberg', lat: 52.5027, lng: 13.4085,
    scene: 'mixed', genres: ['House', 'Techno'], dressCode: 'Casual, playful.',
    door: 3, crowdAge: [22, 30], prices: { entry: 16, beer: 4.5, longdrink: 9, table: null },
    tonight: { title: 'Ritterfest', djs: ['Clara Mohn', 'Benji Rivers'], promoterId: 'mondkind', start: '23:00', ticketUrl: RA },
    reports: [r('in', 25, 18), r('in', 30, 48)]
  },
  {
    id: 'ohm', name: 'OHM', district: 'Mitte', lat: 52.5102, lng: 13.4199,
    scene: 'queer-friendly', genres: ['Experimental', 'Techno'], dressCode: 'None.',
    door: 2, crowdAge: [24, 32], prices: { entry: 14, beer: 4, longdrink: 8, table: null },
    tonight: { title: 'Signal/Noise', djs: ['Ytterbium', 'Marlo Ise'], promoterId: 'nachtnebel', start: '23:00', ticketUrl: RA },
    reports: []
  },
  {
    id: 'gretchen', name: 'Gretchen', district: 'Kreuzberg', lat: 52.4990, lng: 13.3850,
    scene: 'mixed', genres: ['Drum & bass', 'Hip-hop'], dressCode: 'None.',
    door: 1, crowdAge: [20, 28], prices: { entry: 14, beer: 4.5, longdrink: 9, table: null },
    tonight: { title: 'Jungle Massive', djs: ['Rinse Theory', 'Pia Breaks'], promoterId: 'basslinie', start: '23:00', ticketUrl: RA },
    reports: [r('in', 10, 20)]
  },
  {
    id: 'polygon', name: 'Polygon', district: 'Treptow', lat: 52.4985, lng: 13.4925,
    scene: 'queer-friendly', genres: ['Techno'], dressCode: 'Dark and comfortable.',
    door: 3, crowdAge: [23, 31], prices: { entry: 18, beer: 4.5, longdrink: 9, table: null },
    tonight: { title: 'Hypnose', djs: ['Vela', 'Konrad Zeit'], promoterId: 'tiefgang', start: '23:59', ticketUrl: RA },
    reports: [r('in', 30, 28), r('out', 35, 52)]
  },
  {
    id: 'schwuz', name: 'SchwuZ', district: 'Neukölln', lat: 52.4815, lng: 13.4318,
    scene: 'queer-led', genres: ['Pop', 'House', 'Disco'], dressCode: 'Be yourself. Drag encouraged.',
    door: 1, crowdAge: [20, 29], prices: { entry: 12, beer: 4, longdrink: 8, table: null },
    tonight: { title: 'Popkicker', djs: ['Ms. Chandelier', 'Robin Gold'], promoterId: 'glitzer', start: '23:00', ticketUrl: RA },
    reports: [r('in', 15, 9), r('in', 20, 40)]
  },
  {
    id: 'so36', name: 'SO36', district: 'Kreuzberg', lat: 52.5003, lng: 13.4222,
    scene: 'queer-friendly', genres: ['Punk & rock', 'Disco', 'Pop'], dressCode: 'None.',
    door: 1, crowdAge: [22, 32], prices: { entry: 10, beer: 3.5, longdrink: 7, table: null },
    tonight: { title: 'Glitter Punk Disco', djs: ['Deniz Ay', 'Kemal Glitter'], promoterId: 'queerpulse', start: '22:00', ticketUrl: RA },
    reports: [r('in', 10, 30)]
  },
  {
    id: 'ronsons', name: "Monster Ronson's Ichiban Karaoke", district: 'Friedrichshain', lat: 52.5055, lng: 13.4485,
    scene: 'queer-led', genres: ['Pop'], dressCode: 'Sequins optional, confidence required.',
    door: 1, crowdAge: [22, 30], prices: { entry: 5, beer: 4, longdrink: 8, table: null },
    tonight: { title: 'Drag Karaoke', djs: ['Hostess Vera Vice'], promoterId: 'glitzer', start: '21:00', ticketUrl: null },
    reports: []
  },
  {
    id: 'hoppetosse', name: 'Hoppetosse', district: 'Treptow', lat: 52.4970, lng: 13.4530,
    scene: 'mixed', genres: ['House', 'Disco'], dressCode: 'Casual.',
    door: 2, crowdAge: [25, 34], prices: { entry: 13, beer: 4.5, longdrink: 9, table: null },
    tonight: { title: 'Boat Disco', djs: ['Nina Sol', 'Discotheque Dan'], promoterId: 'queerpulse', start: '22:00', ticketUrl: RA },
    reports: [r('in', 10, 15), r('in', 15, 55)]
  }
];
