/**
 * Milongas and events where Joel played as tango DJ, newest first.
 * Shown on the Tango DJ page (src/views/TangoDjPage.astro).
 *
 * To add an event: put the poster in src/assets/images/dj-events/, import it
 * below and add an entry. `date` is YYYY-MM-DD, or YYYY-MM when only the month
 * is known (the page then shows the month only).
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

export interface DjEvent {
  /** Name of the event as on the poster (not translated). */
  name: string;
  /** Organiser or venue (not translated). */
  host: string;
  city: Record<Language, string>;
  date: string;
  poster: ImageMetadata;
  /** Instagram post about the event, if there is one. */
  instagramUrl?: string;
}

const COLOGNE = { en: 'Cologne', nl: 'Keulen', de: 'Köln' };
const KREFELD = { en: 'Krefeld', nl: 'Krefeld', de: 'Krefeld' };

export const DJ_EVENTS: DjEvent[] = [
  {
    name: 'Milonga La Nocturna',
    host: 'Tango Vida Mia',
    city: COLOGNE,
    date: '2026-12-05',
    poster: nocturnaDecember2026,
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

/** Events without a poster on the page, shown as a short list. */
export const TANGO_BRUTAL_URL = 'https://www.tangobrutal.com/';
export const MUSEUM_AFTERNOON = {
  date: '2025-06-15',
  url: 'https://kunstmuseenkrefeld.de/en/Program/2025/05/Tango-Nachmittag',
};
