/**
 * Einzige Inhaltsquelle der Website.
 *
 * Alles, was auf der Seite sichtbar ist, steht hier. Kein Text lebt in einer
 * Komponente. Wer Inhalte aendern will, aendert diese Datei und nichts sonst.
 *
 * Herkunft der Inhalte:
 *   [ORIGINAL] wortgetreu von www.daetwyler-ofenbau.ch uebernommen
 *   [REGISTER] aus oeffentlichen Verzeichnissen (local.ch, search.ch, moneyhouse, northdata)
 *   [TODO]     Platzhalter, muss vom Betrieb geliefert werden
 *
 * Schreibregeln:
 *   - Schweizer Rechtschreibung, also ss statt scharfem s, Strasse, Grösste.
 *   - Keine Gedankenstriche. Weder der lange noch der halblange. Punkt, Komma,
 *     Doppelpunkt oder Zeilenumbruch stattdessen. Bindestriche in Woertern
 *     wie Pellet-Cheminéeöfen bleiben selbstverstaendlich erhalten.
 */

export const SITE_URL = 'https://www.daetwyler-ofenbau.ch';

/* ------------------------------------------------------------------ */
/* Betrieb                                                             */
/* ------------------------------------------------------------------ */

export const company = {
  /** [ORIGINAL] */
  name: 'Dätwyler Ofenbau AG',
  /** [ORIGINAL] Zeile unter dem Wappen im Kopf der Altseite */
  tagline: 'Ofenbau  Cheminéebau  Plattenbeläge',
  /** [REGISTER] Handelsregister */
  uid: 'CHE-106.848.503',
  /** [REGISTER] AG seit 2001, der Betrieb selbst besteht laenger */
  foundedAg: 2001,
  /** [ORIGINAL] Formulierung der Altseite: ueber 30 Jahre */
  experienceYears: 30,

  address: {
    /** [ORIGINAL] Post, Ausstellung und Buero */
    street: 'Dorfstrasse 31',
    postalCode: '5046',
    city: 'Schmiedrued',
    region: 'Aargau',
    country: 'Schweiz',
    countryCode: 'CH',
  },

  /** [REGISTER] Lagerstandorte, nicht fuer Kundenbesuche */
  depots: ['Heggelenstrasse 643', 'Dorfstrasse 294'],

  /** [ORIGINAL] */
  phone: '062 726 27 70',
  phoneHref: 'tel:+41627262770',
  /** [ORIGINAL] */
  email: 'info@daetwyler-ofenbau.ch',
  emailHref: 'mailto:info@daetwyler-ofenbau.ch',

  /** [ORIGINAL] Wortlaut der Altseite */
  openingNote: 'Ausstellungsbesuche nach Vereinbarung',
  /** [REGISTER] */
  showroomArea: '120 m²',

  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=D%C3%A4twyler+Ofenbau+AG%2C+Dorfstrasse+31%2C+5046+Schmiedrued',
} as const;

/**
 * Ziel des Kontaktformulars.
 *
 * ACHTUNG: Die Seite wird statisch ausgeliefert und kann selbst keine Mail
 * versenden. Solange hier null steht, verschickt das Formular nichts. Es
 * zeigt dann einen ehrlichen Hinweis und bietet Telefon und E-Mail an.
 *
 * Zum Aktivieren einen Endpunkt eintragen, der ein POST als FormData
 * entgegennimmt, etwa von Formspree, Basin oder einer eigenen Funktion.
 */
export const FORM_ENDPOINT: string | null = null;

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

/** [ORIGINAL] Reihenfolge und Beschriftung der Altseite bleiben erhalten. */
export const navigation = [
  { label: 'Ofenbau', href: '/ofenbau' },
  { label: 'Plattenbeläge', href: '/plattenbelaege' },
  { label: 'Über uns', href: '/ueber-uns' },
  { label: 'Aktuell', href: '/aktuelles' },
  { label: 'Kontakt', href: '/kontakt' },
] as const;

/**
 * [TODO] Der Menuepunkt Shop zeigt auf der Altseite vermutlich auf ein
 * externes System. Sobald die Ziel-URL bekannt ist, hier eintragen. Bis
 * dahin erscheint der Punkt nicht in der Navigation.
 */
export const shopUrl: string | null = null;

/**
 * [TODO] Im Footer der Altseite sind vier Social-Symbole erkennbar. Die
 * Ziel-Adressen sind mir nicht bekannt. Eintraege mit leerem href werden
 * nicht gerendert.
 */
export const socialLinks: { label: string; href: string }[] = [];

/* ------------------------------------------------------------------ */
/* Die zwei Pfade                                                      */
/* ------------------------------------------------------------------ */

/**
 * Das staerkste Prinzip der bestehenden Seite: Der Betrieb hat zwei Gewerke
 * und trennt die Besucher sofort. Das bleibt und wird zum Rueckgrat.
 * [ORIGINAL] Beschriftung der beiden Hero-Schaltflaechen.
 */
export const paths = [
  {
    id: 'feuer',
    label: 'Interessiert am Feuer',
    href: '/ofenbau',
    title: 'Feuer',
    description:
      'Kachelofen, Cheminée, Speicherofen und Pelletofen. Gebaut auf Ihren Raum, Ihren Stil und Ihren Wärmebedarf.',
  },
  {
    id: 'platten',
    label: 'Interessiert an Plattenbelägen',
    href: '/plattenbelaege',
    title: 'Plattenbeläge',
    description:
      'Keramik und Naturstein an Wand und Boden, innen wie aussen. Vom einzelnen Bad bis zur ganzen Wohnung.',
  },
] as const;

/* ------------------------------------------------------------------ */
/* Startseite                                                          */
/* ------------------------------------------------------------------ */

export const hero = {
  /** [ORIGINAL] Wortlaut erhalten, Versalien und Ausrufezeichen entfallen. */
  headline: 'Solides Handwerk, das Begeisterung weckt',
  /** Verdichtet aus dem Positionierungsabsatz. 17 Woerter. */
  subline:
    'Seit über 30 Jahren bauen wir im Aargau Öfen und Beläge, die ein Leben lang halten.',
} as const;

export const positioning = {
  /** [ORIGINAL] */
  headline: 'Wir gestalten das Leben komfortabel und nachhaltig.',
  /** [ORIGINAL] wortgetreu, nur die Absatzgrenzen sind gesetzt. */
  paragraphs: [
    'In Richtung Zukunft mit einem CO2 neutralen Brennstoff. Wir vereinen ein nachhaltiges Heizsystem mit individuell angepasstem Design. Das Feuer wird zum Erlebnis und bietet die Möglichkeit, Ihr ganzes Haus auf Wunschtemperatur zu beheizen.',
    'Dätwyler Ofenbau AG setzt auf die neuste Ofenbautechnik für optimale Energieeffizienz.',
  ],
} as const;

/**
 * [ORIGINAL] Die sechs Leistungen der Altseite, unveraendert in Bestand und
 * Reihenfolge. Die Beschreibungen sind neu, weil die Altseite dort nur
 * Bildunterschriften fuehrt. Sie stuetzen sich auf die Leistungsangaben aus
 * den Verzeichniseintraegen und bleiben bewusst sachlich.
 *
 * span steuert die Bento-Zelle. Genau sechs Eintraege, genau sechs Zellen.
 */
export const services = [
  {
    slug: 'ofenbau',
    title: 'Ofenbau',
    href: '/ofenbau',
    path: 'feuer',
    span: 'wide',
    art: 'ember',
    summary:
      'Kachelofen, Speicherofen und Specksteinofen. Handwerklich gesetzt, auf Ihren Wärmebedarf gerechnet und auf Ihren Raum zugeschnitten.',
  },
  {
    slug: 'chemineebau',
    title: 'Cheminéebau',
    href: '/ofenbau#cheminee',
    path: 'feuer',
    span: 'tall',
    art: 'firebox',
    summary:
      'Offene und geschlossene Anlagen, ein-, zwei- oder dreiseitig einsehbar. Auch als Raumteiler zwischen zwei Zimmern.',
  },
  {
    slug: 'pellet-und-chemineeoefen',
    title: 'Pellet- und Cheminéeöfen',
    href: '/cheminee-und-pelletoefen',
    path: 'feuer',
    span: 'normal',
    art: 'stove',
    summary:
      'Fertige Öfen aus einer grossen Auswahl, geliefert und fachgerecht angeschlossen.',
  },
  {
    slug: 'keramik-und-naturstein',
    title: 'Keramik und Naturstein',
    href: '/plattenbelaege',
    path: 'platten',
    span: 'normal',
    art: 'stone',
    summary:
      'Granit, Sandstein, Kachel und Keramik an Wand und Boden, innen wie aussen.',
  },
  {
    slug: 'umbau-und-sanierung',
    title: 'Umbau und Sanierung',
    href: '/umbau-und-sanierung',
    path: 'platten',
    span: 'normal',
    art: 'grid',
    summary:
      'Rückbau, Untergrund, neuer Belag. Vom einzelnen Bad bis zur ganzen Wohnung, im bewohnten Haus.',
  },
  {
    slug: 'heizungen',
    title: 'Heizungen',
    href: '/heizungen',
    path: 'feuer',
    span: 'full',
    art: 'coil',
    summary:
      'Warmluft- und Hypokaustenanlagen sowie Flächenheizungen, abgestimmt auf die bestehende Haustechnik. Ein Ofen kann mehr als ein Zimmer wärmen.',
  },
] as const;

/**
 * [ORIGINAL] Der Beratungsablauf. Auf der Altseite steht er als grauer
 * Textblock ganz unten. Er ist der eigentliche Verkaufsgrund und wird hier
 * zum dunklen Ankerabschnitt. Der Wortlaut ist verdichtet, nicht ersetzt.
 */
export const consulting = {
  headline: 'Wir beraten Sie gerne',
  intro:
    'Ihren eigenen Ofen oder eine Cheminéeanlage zu planen, erfordert eine detaillierte Abklärung im Vorfeld. Welchen Stil bevorzugen Sie? Wie sieht Ihr Budget aus? Wo ist der geeignete Standort und wie sind die Platzverhältnisse?',
  steps: [
    {
      title: 'Das erste Gespräch bei Ihnen zu Hause',
      body: 'Viele Fragen Ihrer- und unsererseits. Deshalb kommen wir zu Ihnen, statt Sie ins Büro zu bitten. Wir sehen den Raum, den Standort und die Platzverhältnisse selbst.',
    },
    {
      title: 'Ihre Anlage im 3D-Programm',
      body: 'Innerhalb weniger Tage erstellen wir Ihre Anlage auf unserem 3D-Programm. Aus einer Idee wird etwas, das Sie ansehen und beurteilen können.',
    },
    {
      title: 'Zweite Besprechung in der Ausstellung',
      body: 'In Schmiedrued sehen Sie sämtliche Verkleidungen nebeneinander: Granite, Kacheln, Sandsteine und Keramikplatten. Material wählt man mit den Augen und den Händen, nicht am Bildschirm.',
    },
    {
      title: 'Ihr Ofen in Ihrer Stube',
      body: 'Das Grösste jedoch wird sein, wenn Sie Ihren Ofen in Ihrer Stube das erste Mal virtuell betrachten können. Die bereitliegende Kostenübersicht vermeidet schon im Vorfeld unerwartete Überraschungen.',
    },
  ],
  cta: { label: 'Termin vereinbaren', href: '/kontakt' },
} as const;

export const showroom = {
  headline: 'Material wählt man nicht am Bildschirm',
  body: 'Unsere Ausstellung in Schmiedrued umfasst über 120 m². Hier steht alles zum Heizen mit Holz und Pellets, dazu eine grosse Auswahl an Keramik- und Natursteinplatten. Nebeneinander, im gleichen Licht, zum Anfassen.',
  /** Materialstreifen. Farbwerte sind bewusst gedeckt und bleiben in der Palette. */
  materials: [
    { name: 'Granit', tone: '#6f6a65' },
    { name: 'Sandstein', tone: '#a68f73' },
    { name: 'Kachel', tone: '#e4ded4' },
    { name: 'Speckstein', tone: '#8a8378' },
    { name: 'Keramik', tone: '#3d3b38' },
  ],
  cta: { label: 'Ausstellung besuchen', href: '/kontakt' },
} as const;

/**
 * [TODO] Referenzprojekte.
 *
 * Diese Eintraege beschreiben Anlagentypen, die auf den Fotos der Altseite
 * erkennbar sind. Sie tragen bewusst keine erfundenen Kundennamen, keine
 * erfundenen Orte und keine erfundenen Jahreszahlen. Sobald echte Projekte
 * mit Fotos vorliegen, hier ersetzen.
 */
export const projects = [
  {
    title: 'Kachelofen in der offenen Küche',
    detail: 'Weisse Kachel, bündig gesetzt, Sichtfenster zur Wohnzone.',
    art: 'ember',
  },
  {
    title: 'Cheminée als Raumteiler',
    detail: 'Dreiseitig einsehbar, trennt Wohnen und Essen ohne Wand.',
    art: 'firebox',
  },
  {
    title: 'Pelletofen im Wohnraum',
    detail: 'Zylindrische Form, geringe Stellfläche, automatische Beschickung.',
    art: 'stove',
  },
  {
    title: 'Bad in Keramik und Naturstein',
    detail: 'Dunkler Grossformatbelag, fugenarm, bodengleiche Dusche.',
    art: 'stone',
  },
  {
    title: 'Flächenheizung im Umbau',
    detail: 'Neuer Aufbau im bewohnten Haus, Belag und Heizung in einem Zug.',
    art: 'coil',
  },
] as const;

/** [REGISTER] Geschaeftsleitung laut Handelsregister. */
export const team = [
  {
    name: 'Rudolf Dätwyler',
    role: 'Gründer und Verwaltungsrat',
    /** [TODO] Kurzprofil vom Betrieb liefern lassen. */
    note: null as string | null,
  },
  {
    name: 'André Brunner',
    role: 'Geschäftsführung',
    note: null as string | null,
  },
  {
    name: 'Karin Baumberger',
    role: 'Administration und Beratung',
    note: null as string | null,
  },
] as const;

/** [ORIGINAL] Stelleninserat der Altseite. */
export const jobs = {
  headline: 'Wir suchen Verstärkung',
  intro:
    'Wagen Sie den Schritt, Neues zu erleben und zu lernen. Wir freuen uns auf Ihre vollständigen Bewerbungsunterlagen.',
  positions: [
    { title: 'Plattenleger EFZ (w/m)', workload: '100 %' },
    { title: 'Ofenbauer und Plattenleger EFZ (w/m)', workload: '100 %' },
  ],
  /** [TODO] PDF unter public/ ablegen, dann Pfad hier eintragen. */
  pdf: null as string | null,
} as const;

/**
 * [TODO] Zertifikate und Partnerschaften.
 *
 * Auf der Altseite stehen Minergie, Platinum und Holzenergie Schweiz als
 * Logoleiste im Fuss. Aus den Verzeichnissen kommt zusaetzlich die
 * Hafnertec-Partnerschaft. Die Logos werden bewusst NICHT nachgezeichnet.
 * Bis die echten SVG-Dateien vorliegen, erscheint der Name als Wortmarke.
 * Sobald eine Datei unter src/assets/logos/ liegt, hier den Import setzen.
 */
export const certifications = [
  { name: 'Minergie', note: 'Energieeffizientes Bauen' },
  { name: 'Holzenergie Schweiz', note: 'Fachpartner' },
  { name: 'Hafnertec', note: 'Vertriebspartner' },
] as const;

/**
 * [TODO] Kundenstimmen.
 *
 * Bewusst leer. Erfundene Zitate mit erfundenen Namen auf der Seite eines
 * realen Betriebs waeren eine Faelschung. Der Abschnitt erscheint erst,
 * wenn hier echte Bewertungen stehen.
 */
export const testimonials: {
  quote: string;
  name: string;
  place: string;
}[] = [];

/**
 * [TODO] Beitraege fuer Aktuell. Leer ist ein gueltiger Zustand, die Seite
 * zeigt dann einen gestalteten Leerzustand statt einer leeren Liste.
 */
export const news: {
  title: string;
  date: string;
  summary: string;
  href?: string;
}[] = [];

/* ------------------------------------------------------------------ */
/* Leistungsseiten                                                     */
/* ------------------------------------------------------------------ */

export interface ServicePage {
  slug: string;
  path: 'feuer' | 'platten';
  title: string;
  lead: string;
  metaDescription: string;
  art: string;
  /** Nutzenpunkte, bewusst hoechstens vier. */
  points: { title: string; body: string }[];
  /** Materialien oder Varianten als Aufzaehlung. */
  variants?: string[];
  related: string[];
}

export const servicePages: ServicePage[] = [
  {
    slug: 'ofenbau',
    path: 'feuer',
    title: 'Ofenbau',
    metaDescription:
      'Kachelofen, Speicherofen, Specksteinofen und Cheminée vom Ofenbauer im Aargau. Dätwyler Ofenbau AG in Schmiedrued, seit über 30 Jahren.',
    lead: 'Ein gesetzter Ofen ist kein Gerät, das man kauft. Er wird für einen bestimmten Raum gerechnet, aus einzelnen Teilen aufgebaut und bleibt dort dreissig Jahre und länger stehen.',
    art: 'ember',
    points: [
      {
        title: 'Auf Ihren Wärmebedarf gerechnet',
        body: 'Speichermasse, Zugführung und Feuerraum werden auf die Kubatur Ihres Hauses ausgelegt. Ein zu grosser Ofen heizt schlecht, weil er selten richtig brennt.',
      },
      {
        title: 'Vor Ort aufgebaut',
        body: 'Der Ofen entsteht bei Ihnen, Schicht für Schicht. Deshalb passt er sich der Nische, der Deckenhöhe und dem Grundriss an, statt umgekehrt.',
      },
      {
        title: 'Verkleidung nach Ihrer Wahl',
        body: 'Kachel, Speckstein, Sandstein oder Naturstein. Alle Verkleidungen liegen in der Ausstellung nebeneinander bereit.',
      },
      {
        title: 'CO2 neutral befeuert',
        body: 'Holz und Pellets aus der Region. Ein nachhaltiges Heizsystem, das im Bedarfsfall das ganze Haus auf Wunschtemperatur bringt.',
      },
    ],
    variants: [
      'Kachelofen',
      'Speicherofen',
      'Specksteinofen',
      'Sandsteinofen',
      'Warmluft-Cheminée',
      'Hypokaustenanlage',
    ],
    related: ['kachel-und-speicherofen', 'speckstein-und-sandsteinofen', 'cheminee-und-pelletoefen'],
  },
  {
    slug: 'kachel-und-speicherofen',
    path: 'feuer',
    title: 'Kachel- und Speicherofen',
    metaDescription:
      'Kachelofen und Speicherofen vom Hafner. Handwerklich gesetzt, auf Ihren Raum gerechnet. Dätwyler Ofenbau AG, 5046 Schmiedrued.',
    lead: 'Der Speicherofen nimmt die Wärme eines einzigen Abbrands auf und gibt sie über viele Stunden wieder ab. Man heizt einmal und hat den ganzen Tag Ruhe.',
    art: 'kachel',
    points: [
      {
        title: 'Ein Abbrand, ein ganzer Tag',
        body: 'Die Speichermasse nimmt die Hitze auf und gibt sie langsam als Strahlungswärme zurück. Kein Nachlegen im Stundentakt.',
      },
      {
        title: 'Strahlungswärme statt heisser Luft',
        body: 'Die Wärme kommt über die Fläche, nicht über die Luft. Das trocknet den Raum weniger aus und wirbelt keinen Staub auf.',
      },
      {
        title: 'Kachel als Handwerk',
        body: 'Kacheln werden gesetzt, verfugt und einzeln angepasst. Kein Ofen gleicht dem anderen, weil kein Raum dem anderen gleicht.',
      },
    ],
    variants: ['Grundofen', 'Kombiofen mit Sichtfenster', 'Ofen mit Sitzbank', 'Wandheizung als Erweiterung'],
    related: ['ofenbau', 'speckstein-und-sandsteinofen', 'heizungen'],
  },
  {
    slug: 'speckstein-und-sandsteinofen',
    path: 'feuer',
    title: 'Speckstein- und Sandsteinofen',
    metaDescription:
      'Specksteinofen und Sandsteinofen: milde Strahlungswärme über viele Stunden. Dätwyler Ofenbau AG im Aargau.',
    lead: 'Speckstein nimmt Wärme schnell auf und gibt die gespeicherte Wärme als milde, wohltuende Strahlungswärme kontinuierlich an den Raum ab. Das macht das Wohnen behaglich.',
    art: 'stone',
    points: [
      {
        title: 'Schnell aufgenommen, langsam abgegeben',
        body: 'Speckstein leitet Wärme aussergewöhnlich gut in die Tiefe. Der Ofen wird zügig warm und bleibt es lange.',
      },
      {
        title: 'Jede Platte ein Unikat',
        body: 'Maserung und Farbton wechseln von Block zu Block. Wir legen die Platten vor dem Setzen aus und stimmen sie aufeinander ab.',
      },
      {
        title: 'Angenehm auf der Haut',
        body: 'Die Oberfläche wird warm, nicht heiss. Man kann sich anlehnen, ohne zurückzuzucken.',
      },
    ],
    variants: ['Speckstein', 'Sandstein', 'Kombination mit Kachel', 'Sitzbank aus Massivstein'],
    related: ['kachel-und-speicherofen', 'ofenbau', 'natursteinplatten'],
  },
  {
    slug: 'cheminee-und-pelletoefen',
    path: 'feuer',
    title: 'Cheminée- und Pelletöfen',
    metaDescription:
      'Cheminéeöfen und Pelletöfen aus grosser Auswahl, geliefert und fachgerecht angeschlossen. Dätwyler Ofenbau AG, Schmiedrued.',
    lead: 'Nicht jeder Raum braucht einen gesetzten Ofen. Ein fertiger Cheminée- oder Pelletofen steht schneller, kostet weniger und liefert dasselbe Bild vom Feuer.',
    art: 'stove',
    points: [
      {
        title: 'Grosse Auswahl, geprüfte Geräte',
        body: 'Wir führen Modelle vom schlanken Zylinder bis zum breiten Sichtfenster und beraten nach Raumgrösse, nicht nach Katalogseite.',
      },
      {
        title: 'Pellets heizen ohne Nachlegen',
        body: 'Automatische Beschickung, geregelte Leistung, gleichmässige Wärme. Praktisch, wenn tagsüber niemand zu Hause ist.',
      },
      {
        title: 'Fachgerecht angeschlossen',
        body: 'Rauchrohr, Zugverhältnisse und Brandschutzabstände gehören zur Montage. Wir liefern nicht nur, wir schliessen an.',
      },
    ],
    variants: ['Cheminéeofen', 'Pelletofen', 'Speicheraufsatz', 'Raumteiler mit Sichtfenster'],
    related: ['ofenbau', 'kachel-und-speicherofen', 'heizungen'],
  },
  {
    slug: 'heizungen',
    path: 'feuer',
    title: 'Heizungen',
    metaDescription:
      'Warmluft- und Hypokaustenanlagen sowie Flächenheizungen vom Ofenbauer. Dätwyler Ofenbau AG im Aargau.',
    lead: 'Ein Ofen kann mehr als ein Zimmer wärmen. Über Warmluftkanäle oder eine Hypokaustenanlage verteilt sich die Wärme im ganzen Haus.',
    art: 'coil',
    points: [
      {
        title: 'Warmluftanlagen',
        body: 'Kanäle führen die erwärmte Luft in angrenzende Räume und in das Obergeschoss. Eine Feuerstelle heizt mehrere Zimmer.',
      },
      {
        title: 'Hypokausten',
        body: 'Die Wärme wandert durch Hohlräume in Wand oder Bank und tritt als Strahlungswärme über die Fläche aus. Kein Gebläse, kein Geräusch.',
      },
      {
        title: 'Auf die Haustechnik abgestimmt',
        body: 'Die Anlage muss zur bestehenden Heizung passen. Wir klären das vor der Planung, nicht nach dem Einbau.',
      },
    ],
    related: ['ofenbau', 'kachel-und-speicherofen', 'umbau-und-sanierung'],
  },
  {
    slug: 'plattenbelaege',
    path: 'platten',
    title: 'Plattenbeläge',
    metaDescription:
      'Keramik- und Natursteinbeläge an Wand und Boden, innen und aussen. Plattenleger im Aargau: Dätwyler Ofenbau AG, Schmiedrued.',
    lead: 'Ein Belag hält so lange wie sein Untergrund. Deshalb beginnt bei uns jede Plattenarbeit unter der Platte und nicht bei der Musterkarte.',
    art: 'grid',
    points: [
      {
        title: 'Wand und Boden, innen und aussen',
        body: 'Keramische Beläge in Wohnräumen, Bädern, auf Terrassen und Sitzplätzen. Dazu Böden aus Natur- und Kunststein.',
      },
      {
        title: 'Der Untergrund entscheidet',
        body: 'Abdichtung, Entkopplung und Gefälle bestimmen, ob ein Belag zehn oder dreissig Jahre hält. Dieser Teil ist später unsichtbar und trotzdem der wichtigste.',
      },
      {
        title: 'Format und Fuge geplant',
        body: 'Wir legen den Plattenspiegel vorher fest, damit Schnitte dort liegen, wo man sie nicht sieht.',
      },
      {
        title: 'Auswahl in der Ausstellung',
        body: 'Granit, Sandstein, Kachel und Keramik liegen in Schmiedrued nebeneinander bereit, im gleichen Licht.',
      },
    ],
    variants: ['Keramik grossformatig', 'Feinsteinzeug', 'Naturstein', 'Kunststein', 'Mosaik', 'Aussenbeläge frostsicher'],
    related: ['natursteinplatten', 'umbau-und-sanierung', 'keramik-und-plattenbelaege'],
  },
  {
    slug: 'natursteinplatten',
    path: 'platten',
    title: 'Natursteinplatten',
    metaDescription:
      'Granit, Sandstein und Naturstein für Boden, Wand und Sitzplatz. Dätwyler Ofenbau AG in Schmiedrued, Aargau.',
    lead: 'Naturstein kommt aus dem Berg und nicht aus der Form. Zwei Platten aus demselben Block sind verwandt, aber nie gleich. Genau das macht ihn aus.',
    art: 'stone',
    points: [
      {
        title: 'Vor dem Verlegen ausgelegt',
        body: 'Wir sortieren die Platten nach Maserung und Ton, bevor die erste im Mörtel liegt. So entsteht ein ruhiges Bild statt eines Flickenteppichs.',
      },
      {
        title: 'Innen wie aussen',
        body: 'Bodenbeläge, Treppentritte, Fenstersimse, Sitzplätze und Ofenbänke. Für den Aussenbereich wählen wir frostsichere Sorten.',
      },
      {
        title: 'Richtig behandelt hält ewig',
        body: 'Jede Steinart braucht ihre eigene Imprägnierung und Pflege. Wir sagen Ihnen bei der Übergabe, welche.',
      },
    ],
    variants: ['Granit', 'Sandstein', 'Speckstein', 'Kalkstein', 'Kunststein'],
    related: ['plattenbelaege', 'speckstein-und-sandsteinofen', 'umbau-und-sanierung'],
  },
  {
    slug: 'keramik-und-plattenbelaege',
    path: 'platten',
    title: 'Keramik und Feinsteinzeug',
    metaDescription:
      'Keramische Wand- und Bodenbeläge, Grossformate und Feinsteinzeug. Plattenleger Dätwyler Ofenbau AG im Aargau.',
    lead: 'Keramik ist unempfindlich, pflegeleicht und heute in Formaten erhältlich, die vor zehn Jahren niemand verlegen konnte. Beides zusammen verändert, wie Räume wirken.',
    art: 'grid',
    points: [
      {
        title: 'Grossformate mit wenig Fuge',
        body: 'Weniger Fugen heisst ruhigere Flächen und weniger zu putzen. Grossformate verlangen einen ebenen Untergrund, den wir vorher herstellen.',
      },
      {
        title: 'Bad und Nasszelle',
        body: 'Bodengleiche Duschen, dichte Anschlüsse, sauberes Gefälle. Die Abdichtung ist hier keine Option, sondern die halbe Arbeit.',
      },
      {
        title: 'Nachhaltig unempfindlich',
        body: 'Feinsteinzeug nimmt kaum Wasser auf, ist kratzfest und bleibt farbstabil. Auch nach Jahren im Eingangsbereich.',
      },
    ],
    variants: ['Grossformat', 'Feinsteinzeug', 'Mosaik', 'Wandfliesen', 'Bodengleiche Dusche'],
    related: ['plattenbelaege', 'natursteinplatten', 'umbau-und-sanierung'],
  },
  {
    slug: 'umbau-und-sanierung',
    path: 'platten',
    title: 'Umbau und Sanierung',
    metaDescription:
      'Badumbau, Bodensanierung und Belagserneuerung im bewohnten Haus. Dätwyler Ofenbau AG, Schmiedrued im Aargau.',
    lead: 'Im Neubau ist alles leer. Im Umbau wohnen Menschen. Das ändert nicht die Handwerksregeln, aber alles an der Planung.',
    art: 'grid',
    points: [
      {
        title: 'Rückbau ohne Kollateralschaden',
        body: 'Alter Belag herunter, Untergrund prüfen, Staub eindämmen. Was stehen bleibt, wird abgedeckt und geschützt.',
      },
      {
        title: 'Termine, die halten',
        body: 'Wir sagen vorher, wie lange das Bad nicht nutzbar ist. Diese Zahl ist eine Zusage, keine Schätzung.',
      },
      {
        title: 'Ofensanierung',
        body: 'Bestehende Anlagen lassen sich oft erneuern statt ersetzen. Neuer Feuerraum, neue Verkleidung, gleiche Speichermasse.',
      },
      {
        title: 'Kosten vorher auf dem Tisch',
        body: 'Die bereitliegende Kostenübersicht vermeidet schon im Vorfeld unerwartete Überraschungen.',
      },
    ],
    related: ['plattenbelaege', 'keramik-und-plattenbelaege', 'ofenbau'],
  },
];

export function getServicePage(slug: string): ServicePage | undefined {
  return servicePages.find((page) => page.slug === slug);
}

/* ------------------------------------------------------------------ */
/* Rechtliches                                                         */
/* ------------------------------------------------------------------ */

export const legalNav = [
  { label: 'Impressum', href: '/impressum' },
  { label: 'AGB', href: '/agb' },
  { label: 'Datenschutz', href: '/datenschutz' },
] as const;
