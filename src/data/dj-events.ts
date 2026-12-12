/**
 * Milongas and events where Joel played as tango DJ, newest first.
 * Shown on the Tango DJ page (src/views/TangoDjPage.astro).
 *
 * To add an event: put the poster in src/assets/images/dj-events/, import it
 * below and add an entry. `date` is YYYY-MM-DD, YYYY-MM or YYYY: the page
 * shows only what is known. Posters are shown whole; photos (with `photoAlt`)
 * fill the frame.
 */
import type { ImageMetadata } from 'astro';
import type { Language } from '../i18n/languages';
import nocturnaDecember2026 from '../assets/images/dj-events/koeln-la-nocturna-dezember-2026.jpg';
import wuppertal2026 from '../assets/images/dj-events/wuppertal-juan-darienzo-2026.jpg';
import nocturnaMay2026 from '../assets/images/dj-events/koeln-la-nocturna-mai-2026.jpg';
import nocturnaNewYear2026 from '../assets/images/dj-events/koeln-la-nocturna-neujahr-2026.jpg';
import cheBandoneon2025 from '../assets/images/dj-events/krefeld-che-bandoneon-2025.jpg';
import museum2024 from '../assets/images/dj-events/krefeld-kaiser-wilhelm-museum-2024.jpg';
import liege2024 from '../assets/images/dj-events/liege-milonga-boverie-2024.jpg';
import tangoBrutal2025 from '../assets/images/dj-events/heerlen-tango-brutal-2025.png';
import kPlusCafe2025 from '../assets/images/dj-events/krefeld-k-plus-cafe-2025.jpg';

export interface DjEvent {
  /** Name of the event as on the poster (not translated). */
  name: string;
  /** Organiser or venue (not translated). */
  host: string;
  city: Record<Language, string>;
  date: string;
  /** Last day, for events of several days (YYYY-MM-DD). */
  endDate?: string;
  /** Short description per language, shown for upcoming events. */
  description?: Record<Language, string>;
  poster: ImageMetadata;
  /** Set when the image is a photo instead of a poster: its description per language. */
  photoAlt?: Record<Language, string>;
  /** Instagram post about the event, if there is one. */
  instagramUrl?: string;
  /** Website of the event, if there is one (used when there is no Instagram post). */
  websiteUrl?: string;
}

const COLOGNE = { en: 'Cologne', nl: 'Keulen', de: 'Köln' };
const KREFELD = { en: 'Krefeld', nl: 'Krefeld', de: 'Krefeld' };

export const DJ_EVENTS: DjEvent[] = [
  {
    name: '¡Feliz NavidADA! Tango Silvester Wuppertal',
    host: 'Café ADA, Café Tango, Silbersaal',
    city: { en: 'Wuppertal', nl: 'Wuppertal', de: 'Wuppertal' },
    date: '2026-12-29',
    endDate: '2027-01-03',
    description: {
      en: 'Six days of Argentine tango between the years, with milongas, workshops, shows and a New Year’s Eve milonga. Joel is one of the festival DJs.',
      nl: 'Zes dagen Argentijnse tango tussen kerst en nieuwjaar, met milonga’s, workshops, shows en een oudejaarsmilonga. Joel is een van de festival-dj’s.',
      de: 'Sechs Tage argentinischer Tango zwischen den Jahren, mit Milongas, Workshops, Shows und einer Silvester-Milonga. Joel ist einer der Festival-DJs.',
    },
    poster: tangoBrutal2025,
    photoAlt: {
      en: 'Joel Correa with headphones at the DJ table',
      nl: 'Joel Correa met koptelefoon achter de dj-tafel',
      de: 'Joel Correa mit Kopfhörern am DJ-Pult',
    },
    websiteUrl: 'https://www.feliz-navidada.de/',
  },
  {
    name: 'Milonga La Nocturna',
    host: 'Tango Vida Mia',
    city: COLOGNE,
    date: '2026-12-05',
    poster: nocturnaDecember2026,
    instagramUrl: 'https://www.instagram.com/p/DgfnCPMs3ho/',
  },
  {
    name: 'La Juan D’Arienzo & Milonga Vos Popular',
    host: 'Vos Popular Tango',
    city: { en: 'Wuppertal', nl: 'Wuppertal', de: 'Wuppertal' },
    date: '2026-05-20',
    poster: wuppertal2026,
    instagramUrl: 'https://www.instagram.com/p/DXztTwRltcK/',
  },
  {
    name: 'Milonga La Nocturna',
    host: 'Tango Vida Mia',
    city: COLOGNE,
    date: '2026-05',
    poster: nocturnaMay2026,
    instagramUrl: 'https://www.instagram.com/p/DXy9EKKEVns/',
  },
  {
    name: 'Neujahrs-Milonga La Nocturna · 10 Jahre Vida Mia',
    host: 'Tango Vida Mia',
    city: COLOGNE,
    date: '2026-01-03',
    poster: nocturnaNewYear2026,
    instagramUrl: 'https://www.instagram.com/p/DS2uevgDBPN/',
  },
  {
    name: 'Tango Brutal 2025',
    host: 'Royal Theater',
    city: { en: 'Heerlen', nl: 'Heerlen', de: 'Heerlen' },
    date: '2025',
    poster: tangoBrutal2025,
    photoAlt: {
      en: 'Joel Correa with headphones at the DJ table of Tango Brutal 2025',
      nl: 'Joel Correa met koptelefoon achter de dj-tafel van Tango Brutal 2025',
      de: 'Joel Correa mit Kopfhörern am DJ-Pult von Tango Brutal 2025',
    },
    websiteUrl: 'https://www.tangobrutal.com/',
  },
  {
    name: 'Tangoabend im K+',
    host: 'K+ Café, Kaiser Wilhelm Museum',
    city: KREFELD,
    date: '2025-06-15',
    poster: kPlusCafe2025,
    photoAlt: {
      en: 'The K+ café of the Kaiser Wilhelm Museum in Krefeld',
      nl: 'Het K+ café van het Kaiser Wilhelm Museum in Krefeld',
      de: 'Das K+ Café im Kaiser Wilhelm Museum in Krefeld',
    },
    websiteUrl: 'https://kunstmuseenkrefeld.de/en/Program/2025/05/Tango-Nachmittag',
  },
  {
    name: 'Tanze Tango',
    host: 'Che Bandoneón',
    city: KREFELD,
    date: '2025-01-20',
    poster: cheBandoneon2025,
    instagramUrl: 'https://www.instagram.com/p/DE9pC13qc_9/',
  },
  {
    name: 'Folklore and Tango Night',
    host: 'Kaiser Wilhelm Museum',
    city: KREFELD,
    date: '2024-11-22',
    poster: museum2024,
    instagramUrl: 'https://www.instagram.com/p/DCPcWPSuPtH/',
  },
  {
    name: 'La Milonga du Parc de la Boverie',
    host: 'Es-Tango',
    city: { en: 'Liège', nl: 'Luik', de: 'Lüttich' },
    date: '2024-11-18',
    poster: liege2024,
    instagramUrl: 'https://www.instagram.com/p/DCJXoXqKu5q/',
  },
];

