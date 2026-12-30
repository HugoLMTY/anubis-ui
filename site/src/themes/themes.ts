import type { Component } from 'vue'
import {
  Accessibility, Bath, BookOpen, Building2, Coffee, Disc3, Dumbbell, Flower2, FlaskConical, Gamepad2, GraduationCap, Landmark, Leaf,
  Map, Mic, Music, Palette as Art, Plane, Ruler, Scale, Shirt, Stethoscope, Telescope, Terminal, Wrench,
} from '@lucide/vue'
import type { Text } from '../shell/i18n'
import type { Mode, Seed } from './palette'

export const FONTS = {
  plex: "'IBM Plex Sans Variable', system-ui, sans-serif",
  sora: "'Sora Variable', system-ui, sans-serif",
  nunito: "'Nunito Variable', system-ui, sans-serif",
  baloo: "'Baloo 2 Variable', system-ui, sans-serif",
  grotesk: "'Space Grotesk Variable', system-ui, sans-serif",
  oswald: "'Oswald Variable', 'Arial Narrow', sans-serif",
  fraunces: "'Fraunces Variable', Georgia, serif",
  playfair: "'Playfair Display Variable', Georgia, serif",
  mono: "'IBM Plex Mono', ui-monospace, monospace",
} as const
export type Font = keyof typeof FONTS

export interface ThemePreset {
  id: string
  /** Who it is for. */
  who: Text
  icon: Component
  seed: Seed
  /** The one it was thought in. It has both. */
  mode: Mode
  /** Corners, in px. */
  radius: number
  font: Font
  /** What the small application of the preview says. */
  title: Text
  rows: [Text, string | Text][]
  action: Text
}

const T = (fr: string, en: string): Text => ({ fr, en })
const seed = (paper: string, ink: string, night: string, primary: string, second: string, third: string): Seed => ({ paper, ink, night, primary, second, third })

/** Invented places, chosen to look as unlike each other as possible. */
export const THEMES: ThemePreset[] = [
  {
    id: 'flowers', who: T('Fleurs', 'Flowers'), icon: Flower2, mode: 'light', radius: 22, font: 'fraunces',
    seed: seed('#fff5f3', '#3a1d2b', '#1f1018', '#c93a72', '#5b8c5a', '#f2b09a'),
    title: T('Les bouquets du jour', 'Today’s bouquets'), action: T('Préparer un bouquet', 'Make a bouquet'),
    rows: [[T('Pivoines', 'Peonies'), '12'], [T('Eucalyptus', 'Eucalyptus'), '30'], [T('Renoncules', 'Buttercups'), '8']],
  },
  {
    id: 'streaming', who: T('Streaming', 'Streaming'), icon: Gamepad2, mode: 'dark', radius: 10, font: 'grotesk',
    seed: seed('#f4f1ff', '#1a1233', '#0f0b1e', '#8f5bff', '#22d3ee', '#ff5fa2'),
    title: T('En direct ce soir', 'Live tonight'), action: T('Lancer le direct', 'Go live'),
    rows: [[T('Spectateurs', 'Viewers'), '1 204'], [T('Messages', 'Messages'), '386'], [T('Clips', 'Clips'), '17']],
  },
  {
    id: 'health', who: T('Santé', 'Health'), icon: Stethoscope, mode: 'light', radius: 16, font: 'nunito',
    seed: seed('#f1f9f9', '#12353a', '#0b1c20', '#0b7a7c', '#5aa9e6', '#ffb4a2'),
    title: T('Les rendez-vous du matin', 'This morning’s visits'), action: T('Appeler la suite', 'Call the next one'),
    rows: [[T('Consultation', 'Check-up'), '9:00'], [T('Vaccin', 'Vaccine'), '9:30'], [T('Suivi', 'Follow-up'), '10:00']],
  },
  {
    id: 'festival', who: T('Festival', 'Festival'), icon: Mic, mode: 'light', radius: 0, font: 'oswald',
    seed: seed('#ffe94a', '#1b1464', '#120d45', '#e01e5a', '#00a6a6', '#ff8a1f'),
    title: T('Samedi, grande scène', 'Saturday, main stage'), action: T('Prendre ma place', 'Get my ticket'),
    rows: [[T('Ouverture', 'Doors'), '18:00'], [T('Les Marées', 'The Tides'), '20:30'], [T('Nuit blanche', 'All night'), '23:00']],
  },
  {
    id: 'museum', who: T('Musée', 'Museum'), icon: Landmark, mode: 'light', radius: 0, font: 'playfair',
    seed: seed('#fafaf7', '#111111', '#0e0e0d', '#111111', '#a8803c', '#c9c4b8'),
    title: T('Salle 4, la lumière', 'Room 4, light'), action: T('Écouter la visite', 'Play the tour'),
    rows: [[T('Peintures', 'Paintings'), '14'], [T('Dessins', 'Drawings'), '9'], [T('Sculptures', 'Sculptures'), '3']],
  },
  {
    id: 'school', who: T('École', 'School'), icon: GraduationCap, mode: 'light', radius: 28, font: 'baloo',
    seed: seed('#fffae6', '#2b2a4c', '#1b1a33', '#ffc22e', '#ff6b6b', '#3db8f5'),
    title: T('La journée des petits', 'The little ones’ day'), action: T('Sonner la récré', 'Ring for playtime'),
    rows: [[T('Peinture', 'Painting'), '9:30'], [T('Sieste', 'Nap'), '13:00'], [T('Goûter', 'Snack'), '16:00']],
  },
  {
    id: 'sport', who: T('Sport', 'Sport'), icon: Dumbbell, mode: 'dark', radius: 4, font: 'oswald',
    seed: seed('#f6f4f2', '#1a1a1a', '#121212', '#ff5226', '#ffd23f', '#7d8597'),
    title: T('Séance du mardi', 'Tuesday session'), action: T('Démarrer', 'Start'),
    rows: [[T('Tractions', 'Pull-ups'), '4 × 8'], [T('Course', 'Run'), '5 km'], [T('Repos', 'Rest'), '90 s']],
  },
  {
    id: 'bank', who: T('Banque', 'Bank'), icon: Building2, mode: 'light', radius: 8, font: 'plex',
    seed: seed('#f5f7fa', '#14233b', '#0c1524', '#1b3f7a', '#4c9f8a', '#c9a14a'),
    title: T('Votre épargne', 'Your savings'), action: T('Faire un virement', 'Make a transfer'),
    rows: [[T('Livret', 'Savings'), '4 250 €'], [T('Projet maison', 'House'), '12 800 €'], [T('Vacances', 'Holidays'), '640 €']],
  },
  {
    id: 'astronomy', who: T('Astronomie', 'Astronomy'), icon: Telescope, mode: 'dark', radius: 18, font: 'sora',
    seed: seed('#f2f4fc', '#131a3a', '#070b1d', '#8fb4ff', '#ffd58a', '#c58bff'),
    title: T('Le ciel de ce soir', 'Tonight’s sky'), action: T('Pointer Saturne', 'Aim at Saturn'),
    rows: [[T('Jupiter', 'Jupiter'), '21:10'], [T('Saturne', 'Saturn'), '22:40'], [T('Orion', 'Orion'), '23:15']],
  },
  {
    id: 'coffee', who: T('Café', 'Café'), icon: Coffee, mode: 'light', radius: 14, font: 'fraunces',
    seed: seed('#fbf3e7', '#3b2417', '#1e130c', '#8a4b2a', '#c98b3c', '#6d8b74'),
    title: T('La carte', 'The menu'), action: T('Commander', 'Order'),
    rows: [[T('Expresso', 'Espresso'), '2,20 €'], [T('Cappuccino', 'Cappuccino'), '3,80 €'], [T('Tarte aux noix', 'Walnut tart'), '4,50 €']],
  },
  {
    id: 'fashion', who: T('Mode', 'Fashion'), icon: Shirt, mode: 'light', radius: 0, font: 'playfair',
    seed: seed('#e9e3ff', '#1a1033', '#120a26', '#4b2bff', '#ff7a59', '#b8f04a'),
    title: T('Collection d’hiver', 'Winter collection'), action: T('Voir le défilé', 'Watch the show'),
    rows: [[T('Manteaux', 'Coats'), '18'], [T('Mailles', 'Knitwear'), '24'], [T('Sacs', 'Bags'), '11']],
  },
  {
    id: 'code', who: T('Code', 'Code'), icon: Terminal, mode: 'dark', radius: 2, font: 'mono',
    seed: seed('#f3f7f2', '#0f2417', '#0a0f0b', '#3dff8b', '#ffcc4d', '#59b4ff'),
    title: T('Tout est au vert', 'All green'), action: T('Mettre en ligne', 'Ship it'),
    rows: [[T('tests', 'tests'), '412'], [T('durée', 'time'), '38 s'], [T('alertes', 'alerts'), '0']],
  },
  {
    id: 'books', who: T('Librairie', 'Bookshop'), icon: BookOpen, mode: 'light', radius: 8, font: 'fraunces',
    seed: seed('#faf5e9', '#20302a', '#0f1a16', '#1f5c45', '#c4552d', '#e0b354'),
    title: T('Les coups de cœur', 'Our favourites'), action: T('Mettre de côté', 'Set aside'),
    rows: [[T('Romans', 'Novels'), '42'], [T('Poésie', 'Poetry'), '15'], [T('Jeunesse', 'Children'), '28']],
  },
  {
    id: 'club', who: T('Musique', 'Music'), icon: Disc3, mode: 'dark', radius: 24, font: 'grotesk',
    seed: seed('#fff0fa', '#2a0a2b', '#14061f', '#ff3ea5', '#7c5cff', '#2ee6c8'),
    title: T('Le set de 23 h', 'The 11 pm set'), action: T('Enchaîner', 'Mix the next one'),
    rows: [[T('Tempo', 'Tempo'), '124'], [T('Tonalité', 'Key'), T('la mineur', 'A minor')], [T('Reste', 'Left'), '1:42']],
  },
  {
    id: 'farm', who: T('Ferme', 'Farm'), icon: Leaf, mode: 'light', radius: 18, font: 'nunito',
    seed: seed('#f6f7e6', '#26331a', '#12190c', '#4c7a24', '#d9822b', '#b23a48'),
    title: T('La récolte', 'The harvest'), action: T('Remplir un panier', 'Fill a basket'),
    rows: [[T('Tomates', 'Tomatoes'), '38 kg'], [T('Courges', 'Squash'), '21 kg'], [T('Œufs', 'Eggs'), '96']],
  },
  {
    id: 'architecture', who: T('Architecture', 'Architecture'), icon: Ruler, mode: 'light', radius: 0, font: 'grotesk',
    seed: seed('#ecebe7', '#1e1e1e', '#161616', '#d1431b', '#5c6b73', '#d9c9a8'),
    title: T('Maison du lac', 'The lake house'), action: T('Ouvrir la maquette', 'Open the model'),
    rows: [[T('Plans', 'Plans'), '7'], [T('Coupes', 'Sections'), '4'], [T('Façades', 'Elevations'), '4']],
  },
  {
    id: 'garage', who: T('Garage', 'Garage'), icon: Wrench, mode: 'dark', radius: 6, font: 'oswald',
    seed: seed('#f5f5f2', '#1d1e20', '#17181a', '#ffb400', '#5fa8d3', '#e4572e'),
    title: T('À l’atelier aujourd’hui', 'In the workshop today'), action: T('Prendre la suivante', 'Take the next one'),
    rows: [[T('Freins', 'Brakes'), '8:30'], [T('Vidange', 'Oil change'), '10:00'], [T('Pneus', 'Tyres'), '14:00']],
  },
  {
    id: 'travel', who: T('Voyage', 'Travel'), icon: Plane, mode: 'light', radius: 24, font: 'sora',
    seed: seed('#fff8ec', '#10324a', '#0a1b28', '#0077b6', '#ff8c61', '#ffd166'),
    title: T('Un week-end à la mer', 'A weekend by the sea'), action: T('Partir', 'Go'),
    rows: [[T('Train', 'Train'), '8:12'], [T('Hôtel', 'Hotel'), T('2 nuits', '2 nights')], [T('Plages', 'Beaches'), '3']],
  },
  {
    id: 'spa', who: T('Bien-être', 'Wellness'), icon: Bath, mode: 'light', radius: 30, font: 'fraunces',
    seed: seed('#f1f5f0', '#23393a', '#121d1d', '#3f7373', '#d8a48f', '#b9c9a9'),
    title: T('Un moment pour soi', 'Time for yourself'), action: T('Réserver', 'Book'),
    rows: [[T('Bain chaud', 'Hot bath'), '20 min'], [T('Massage', 'Massage'), '50 min'], [T('Tisane', 'Herbal tea'), '10 min']],
  },
  {
    id: 'law', who: T('Droit', 'Law'), icon: Scale, mode: 'light', radius: 4, font: 'playfair',
    seed: seed('#f8f5f1', '#2a1a1d', '#190f11', '#6b1f2e', '#8c7a5b', '#3e5c76'),
    title: T('Les dossiers de la semaine', 'This week’s files'), action: T('Ouvrir le dossier', 'Open the file'),
    rows: [[T('Signature', 'Signing'), T('lundi', 'Monday')], [T('Audience', 'Hearing'), T('mercredi', 'Wednesday')], [T('Relecture', 'Review'), T('jeudi', 'Thursday')]],
  },
  {
    id: 'radio', who: T('Radio', 'Radio'), icon: Music, mode: 'light', radius: 26, font: 'sora',
    seed: seed('#fff1e2', '#1c2a6b', '#10173d', '#d93f1d', '#1c2a6b', '#f7b538'),
    title: T('La matinale', 'The morning show'), action: T('Passer à l’antenne', 'Go on air'),
    rows: [[T('Infos', 'News'), '7:00'], [T('Invité surprise', 'Surprise guest'), '7:40'], [T('Météo', 'Weather'), '7:55']],
  },
  {
    id: 'city', who: T('Ville', 'City'), icon: Map, mode: 'light', radius: 10, font: 'plex',
    seed: seed('#f3f6ff', '#17204d', '#0d1230', '#3654e0', '#00a878', '#ffb627'),
    title: T('La ville en ce moment', 'The city right now'), action: T('Signaler un problème', 'Report a problem'),
    rows: [[T('Vélos libres', 'Free bikes'), '218'], [T('Places de parking', 'Parking spots'), '74'], [T('Bus à l’heure', 'Buses on time'), '96 %']],
  },
  {
    id: 'art', who: T('Atelier d’art', 'Art studio'), icon: Art, mode: 'light', radius: 20, font: 'baloo',
    seed: seed('#eafaf4', '#16302b', '#0d1c19', '#e8505b', '#f9d56e', '#14b1ab'),
    title: T('L’exposition des élèves', 'The students’ show'), action: T('Accrocher une œuvre', 'Hang a piece'),
    rows: [[T('Aquarelles', 'Watercolours'), '16'], [T('Collages', 'Collages'), '9'], [T('Terre cuite', 'Clay'), '12']],
  },
  {
    id: 'contrast', who: T('Basse vision', 'Low vision'), icon: Accessibility, mode: 'dark', radius: 8, font: 'plex',
    seed: seed('#ffffff', '#000000', '#000000', '#ffe600', '#00e5ff', '#ffffff'),
    title: T('L’essentiel, bien visible', 'The essentials, up front'), action: T('Continuer', 'Continue'),
    rows: [[T('Appeler', 'Call'), '1'], [T('Écrire', 'Write'), '2'], [T('Écouter', 'Listen'), '3']],
  },
]
