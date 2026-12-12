/**
 * Tango DJ page texts: Joel as a tango DJ (since 2024, traditional Buenos Aires style)
 * and the milongas and events where he has played.
 *
 * The event list itself (names, dates, posters, links) is in src/data/dj-events.ts.
 */
import type { Language } from '../languages';

const en = {
  meta: {
    title: 'Tango DJ Joel Correa',
    description:
      'Joel Correa is a tango DJ from Buenos Aires with a traditional style, playing milongas in Cologne, Krefeld, Wuppertal and Liège since 2024.',
  },
  hero: {
    eyebrow: 'Tango DJ',
    heading: 'Joel Correa, tango DJ',
    description:
      'Music for dancing, the way it sounds in the milongas of Buenos Aires: traditional tandas, clear cortinas and a dance floor that keeps flowing.',
    imageAlt: 'Joel Correa with headphones, playing music at a milonga',
    primaryButton: 'Book Joel for your milonga',
    secondaryButton: 'Where he has played',
  },
  intro: {
    eyebrow: 'Behind the music',
    heading: 'A dancer behind the laptop',
    photoAlt: 'Joel Correa choosing the next tanda at a milonga',
    paragraphs: [
      'Joel has been a tango DJ since 2024. Before that, he spent more than ten years on the dance floor: he started dancing tango in Buenos Aires in 2012, and he still teaches and dances every week.',
      'That is how he chooses the music: from the point of view of the dancers. He listens to what the floor needs and builds the evening so that every couple, beginner or experienced, finds a tanda that makes them want to dance.',
    ],
  },
  style: {
    eyebrow: 'His style',
    heading: 'Traditional, Buenos Aires style',
    intro:
      'Joel plays the way the classic milongas of Buenos Aires do. No surprises in the structure, so you can relax and dance.',
    items: [
      {
        title: 'Tandas and cortinas',
        text: 'Tango, vals and milonga in tandas of one orchestra, separated by a short cortina so you can change partners calmly.',
      },
      {
        title: 'The golden age',
        text: 'Mostly recordings from the great orchestras of the golden age of tango: music that was made for dancing.',
      },
      {
        title: 'Reading the floor',
        text: 'The energy of the evening grows step by step. Joel adapts the next tanda to what he sees on the dance floor.',
      },
    ],
  },
  events: {
    eyebrow: 'Milongas and events',
    heading: 'Where Joel has played',
    intro: 'A selection of milongas, concerts and festivals in Germany and Belgium.',
    viewPost: 'View on Instagram',
    viewEvent: 'View the event',
    alsoHeading: 'Also played at',
    tangoBrutal: 'Tango Brutal 2025, tango festival',
    museumAfternoon: 'Tango evening in the K+ café of the Kaiser Wilhelm Museum, Krefeld, with live music by Leonel Capitano',
    posterAlt: 'Poster: {event}',
  },
  callToAction: {
    heading: 'Looking for a DJ for your milonga?',
    description: 'Joel plays at milongas, festivals, concerts and private tango events in the Netherlands, Germany and Belgium.',
    button: 'Get in touch',
  },
};

export type TangoDjText = typeof en;

const nl: TangoDjText = {
  meta: {
    title: 'Tango-dj Joel Correa',
    description:
      'Joel Correa is een tango-dj uit Buenos Aires met een traditionele stijl. Sinds 2024 draait hij op milonga’s in Keulen, Krefeld, Wuppertal en Luik.',
  },
  hero: {
    eyebrow: 'Tango-dj',
    heading: 'Joel Correa, tango-dj',
    description:
      'Muziek om op te dansen, zoals in de milonga’s van Buenos Aires: traditionele tanda’s, duidelijke cortina’s en een dansvloer die blijft stromen.',
    imageAlt: 'Joel Correa met koptelefoon, aan het draaien op een milonga',
    primaryButton: 'Boek Joel voor je milonga',
    secondaryButton: 'Waar hij heeft gedraaid',
  },
  intro: {
    eyebrow: 'Achter de muziek',
    heading: 'Een danser achter de laptop',
    photoAlt: 'Joel Correa kiest de volgende tanda op een milonga',
    paragraphs: [
      'Joel is sinds 2024 tango-dj. Daarvoor stond hij al meer dan tien jaar op de dansvloer: hij begon in 2012 met tangodansen in Buenos Aires, en hij geeft nog elke week les en danst zelf.',
      'Zo kiest hij ook de muziek: vanuit de dansers. Hij luistert naar wat de vloer nodig heeft en bouwt de avond zo op dat elk paar, beginner of ervaren, een tanda vindt waarop het wil dansen.',
    ],
  },
  style: {
    eyebrow: 'Zijn stijl',
    heading: 'Traditioneel, in de stijl van Buenos Aires',
    intro:
      'Joel draait zoals de klassieke milonga’s van Buenos Aires. Geen verrassingen in de opbouw, zodat je je kunt ontspannen en dansen.',
    items: [
      {
        title: 'Tanda’s en cortina’s',
        text: 'Tango, vals en milonga in tanda’s van één orkest, gescheiden door een korte cortina, zodat je rustig van partner kunt wisselen.',
      },
      {
        title: 'De gouden eeuw',
        text: 'Vooral opnames van de grote orkesten uit de gouden eeuw van de tango: muziek die gemaakt is om op te dansen.',
      },
      {
        title: 'De vloer lezen',
        text: 'De energie van de avond bouwt stap voor stap op. Joel stemt de volgende tanda af op wat hij op de dansvloer ziet.',
      },
    ],
  },
  events: {
    eyebrow: 'Milonga’s en evenementen',
    heading: 'Waar Joel heeft gedraaid',
    intro: 'Een selectie van milonga’s, concerten en festivals in Duitsland en België.',
    viewPost: 'Bekijk op Instagram',
    viewEvent: 'Bekijk het evenement',
    alsoHeading: 'Ook gedraaid op',
    tangoBrutal: 'Tango Brutal 2025, tangofestival',
    museumAfternoon: 'Tango-avond in het K+ café van het Kaiser Wilhelm Museum, Krefeld, met livemuziek van Leonel Capitano',
    posterAlt: 'Affiche: {event}',
  },
  callToAction: {
    heading: 'Op zoek naar een dj voor je milonga?',
    description: 'Joel draait op milonga’s, festivals, concerten en besloten tango-evenementen in Nederland, Duitsland en België.',
    button: 'Neem contact op',
  },
};

const de: TangoDjText = {
  meta: {
    title: 'Tango-DJ Joel Correa',
    description:
      'Joel Correa ist ein Tango-DJ aus Buenos Aires mit traditionellem Stil. Seit 2024 legt er auf Milongas in Köln, Krefeld, Wuppertal und Lüttich auf.',
  },
  hero: {
    eyebrow: 'Tango-DJ',
    heading: 'Joel Correa, Tango-DJ',
    description:
      'Musik zum Tanzen, so wie sie in den Milongas von Buenos Aires klingt: traditionelle Tandas, klare Cortinas und eine Tanzfläche, die im Fluss bleibt.',
    imageAlt: 'Joel Correa mit Kopfhörern beim Auflegen auf einer Milonga',
    primaryButton: 'Joel für deine Milonga buchen',
    secondaryButton: 'Wo er aufgelegt hat',
  },
  intro: {
    eyebrow: 'Hinter der Musik',
    heading: 'Ein Tänzer am Laptop',
    photoAlt: 'Joel Correa wählt auf einer Milonga die nächste Tanda aus',
    paragraphs: [
      'Joel ist seit 2024 Tango-DJ. Davor stand er schon mehr als zehn Jahre auf der Tanzfläche: 2012 begann er in Buenos Aires Tango zu tanzen, und bis heute unterrichtet und tanzt er jede Woche.',
      'So wählt er auch die Musik aus: aus der Sicht der Tanzenden. Er hört darauf, was die Tanzfläche braucht, und baut den Abend so auf, dass jedes Paar, ob Anfänger oder erfahren, eine Tanda findet, zu der es tanzen möchte.',
    ],
  },
  style: {
    eyebrow: 'Sein Stil',
    heading: 'Traditionell, im Stil von Buenos Aires',
    intro:
      'Joel legt auf wie die klassischen Milongas von Buenos Aires. Keine Überraschungen im Aufbau, damit du entspannt tanzen kannst.',
    items: [
      {
        title: 'Tandas und Cortinas',
        text: 'Tango, Vals und Milonga in Tandas eines Orchesters, getrennt durch eine kurze Cortina, damit du in Ruhe den Partner wechseln kannst.',
      },
      {
        title: 'Das goldene Zeitalter',
        text: 'Vor allem Aufnahmen der großen Orchester aus dem goldenen Zeitalter des Tango: Musik, die zum Tanzen gemacht wurde.',
      },
      {
        title: 'Die Tanzfläche lesen',
        text: 'Die Energie des Abends steigt Schritt für Schritt. Joel stimmt die nächste Tanda auf das ab, was er auf der Tanzfläche sieht.',
      },
    ],
  },
  events: {
    eyebrow: 'Milongas und Events',
    heading: 'Wo Joel aufgelegt hat',
    intro: 'Eine Auswahl an Milongas, Konzerten und Festivals in Deutschland und Belgien.',
    viewPost: 'Auf Instagram ansehen',
    viewEvent: 'Zum Event',
    alsoHeading: 'Außerdem aufgelegt bei',
    tangoBrutal: 'Tango Brutal 2025, Tangofestival',
    museumAfternoon: 'Tangoabend im K+ Café des Kaiser Wilhelm Museums, Krefeld, mit Livemusik von Leonel Capitano',
    posterAlt: 'Plakat: {event}',
  },
  callToAction: {
    heading: 'Suchst du einen DJ für deine Milonga?',
    description: 'Joel legt auf Milongas, Festivals, Konzerten und privaten Tango-Events in den Niederlanden, Deutschland und Belgien auf.',
    button: 'Kontakt aufnehmen',
  },
};

export const TANGO_DJ_TEXT: Record<Language, TangoDjText> = { en, nl, de };
