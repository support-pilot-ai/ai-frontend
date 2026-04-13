/**
 * Jedan izvor istine za landing sadržaj — zamijeni vrijednosti za novog klijenta.
 */

export const site = {
  lang: 'bs',
  locale: 'bs_BA',

  brand: {
    name: 'AInžinjering',
    accentPart: 'AI',
    /** Dio imena prije "nžinjering" */
    restName: 'nžinjering',
    tagline: 'Automatizujemo ono što vas usporava',
  },

  seo: {
    description:
      'AI konsalting i automatizacija za male i srednje kompanije. Frankfurt, Sarajevo.',
    url: 'https://ainzinjering.com',
    keywords: [
      'AI konsalting',
      'automatizacija poslovnih procesa',
      'AI integracije',
      'poslovna analitika',
      'Frankfurt',
      'Sarajevo',
      'Bosna i Hercegovina',
      'Njemačka',
      'AInžinjering',
      'vještačka inteligencija za biznis',
      'digitalna transformacija',
      'AI konsultant',
      'automatizacija podataka',
      'poslovni procesi automatizacija',
      'AI konsalting Frankfurt',
      'AI konsalting Sarajevo',
      'AI savjetovanje BiH',
    ],
  },

  nav: [
    { label: 'Šta radimo', href: '/#usluge' },
    { label: 'Projekti', href: '/#projekti' },
    { label: 'Ko smo', href: '/#tim' },
    { label: 'Blog', href: '/blog' },
  ],

  navCta: { label: 'Zakaži razgovor', href: '/#kontakt' },

  hero: {
    label: 'AI Konsalting · Frankfurt / Sarajevo',
    titleLine1: 'Automatizujemo ono',
    titleLine2Before: 'što vas ',
    titleAccent: 'usporava',
    sub:
      'Pomažemo malim i srednjim kompanijama da eliminišu ručni rad i uvedu AI tamo gdje stvarno ima smisla — ne više, ne manje.',
    primaryCta: { label: 'Zakažite besplatan razgovor', href: '/#kontakt' },
    secondaryCta: { label: 'Pogledajte projekte', href: '/#projekti' },
  },

  locations: {
    label: 'Radili smo za kompanije u',
    items: ['Njemačka', 'Bosna i Hercegovina', 'Italija', 'SAD'],
  },

  servicesSection: {
    id: 'usluge',
    tag: 'Šta radimo',
    title: 'Tri stvari koje radimo dobro',
    lead:
      'Fokusirani smo na konkretne rezultate, ne na prezentacije. Svaki projekat počinje razumijevanjem vašeg problema.',
    items: [
      {
        num: '01',
        icon: 'automation' as const,
        title: 'Automatizacija poslovnih procesa',
        body:
          'Ponavljajući ručni rad — praćenje cijena, izvještaji, prikupljanje podataka — pretvaramo u automatske procese koji rade bez vašeg angažmana.',
      },
      {
        num: '02',
        icon: 'ai' as const,
        title: 'AI integracije',
        body:
          'Uvodimo AI tamo gdje može zamijeniti ili ubrzati konkretne zadatke — odgovaranje na upite, pretragu dokumenata ili obradu podataka. Samo gdje ima stvarnog smisla.',
      },
      {
        num: '03',
        icon: 'analytics' as const,
        title: 'Analitika i izvještavanje',
        body:
          'Pomažemo vam da iz svojih podataka izvučete konkretne zaključke — kroz dashboarde i analize koje podržavaju poslovne odluke, a ne samo popunjavaju prezentacije.',
      },
    ],
  },

  processSection: {
    id: 'proces',
    tag: 'Kako radimo',
    title: 'Bez iznenađenja, bez buzzworda',
    lead:
      'Svaki projekat prolazi kroz isti proces — jednostavan, transparentan i fokusiran na rezultat.',
    steps: [
      {
        num: '1',
        title: 'Razumijemo vaš problem',
        body:
          'Počinjemo s razgovorom. Bez pretpostavki, bez gotovih rješenja. Želimo razumjeti gdje gubite vrijeme i gdje leži stvarni problem.',
        note: '30 min · besplatno',
        noteIcon: 'clock' as const,
      },
      {
        num: '2',
        title: 'Predložimo konkretno rješenje',
        body:
          'Na osnovu razgovora predlažemo rješenje koje ima smisla za vašu situaciju. Ako smatramo da AI nije odgovor — reći ćemo vam to otvoreno.',
        note: 'Jasna ponuda, jasna cijena',
        noteIcon: 'check' as const,
      },
      {
        num: '3',
        title: 'Implementiramo brzo i jednostavno',
        body:
          'Isporučujemo konkretne rezultate, ne prezentacije. Radimo u malim koracima s jasnim ishodima na svakom.',
        note: 'Mjerljivi rezultati',
        noteIcon: 'star' as const,
      },
    ],
  },

  projectsSection: {
    id: 'projekti',
    tag: 'Naši projekti',
    titleLines: ['Stvarni problemi.', 'Stvarna rješenja.'],
    lead: 'Evo konkretnih primjera šta smo radili — bez uljepšavanja.',
    cards: [
      {
        tag: 'Automatizacija · Nekretnine',
        title: 'Praćenje cijena konkurencije — automatski',
        body:
          'Klijent iz Njemačke ručno je pratio cijene konkurentskih nekretnina na više tržišta (Njemačka, Italija, SAD). Automatizovali smo prikupljanje podataka i isporuku kroz custom web aplikaciju s preglednim dashboardom.',
        metrics: ['✓ Proces koji je trajao satima → automatski, svaki dan'],
      },
      {
        tag: 'Poslovna inteligencija · Proizvodnja',
        title: 'Inteligencija cijena za proizvodnu kompaniju',
        body:
          'Kompanija u BiH pratila je cijene konkurenata ručno, s ograničenim pokrivanjem tržišta. Implementirali smo sistem koji prati 20+ konkurenata svakodnevno i isporučuje rezultate u Excel dashboard s trendovima i upozorenjima.',
        metrics: ['✓ 20+ konkurenata praćeno automatski', '✓ 10+ sati uštede sedmično'],
      },
      {
        tag: 'AI integracija · Interno znanje',
        title: 'Interni AI asistent za pristup znanju kompanije',
        body:
          'Kompaniji je trebao jednostavan način da zaposlenici dođu do internih informacija bez pretraživanja dokumenata i slanja poruka kolegama. Implementirali smo AI asistenta dostupnog direktno kroz Telegram — prirodan i brz pristup.',
        metrics: ['✓ Instant pristup internim podacima'],
      },
      {
        tag: 'Analitika · Finansije i M&A',
        title: 'Analitika podataka i poslovne analize',
        body:
          'Pomažemo kompanijama da iz svojih podataka izvuku konkretne zaključke — od strukturiranja i čišćenja podataka do vizualizacija i dashboarda koji podržavaju poslovne odluke.',
        metrics: ['✓ Iskustvo stečeno na međunarodnim M&A projektima'],
      },
    ],
  },

  teamSection: {
    id: 'tim',
    tag: 'Ko smo',
    titleLines: ['Tim koji radi,', 'ne filozofira'],
    paragraphs: [
      'Tim smo od tri osobe koji spaja iskustvo u finansijskoj analitici, AI implementacijama i razvoju softvera.',
      'Radili smo na projektima od Frankfurta do Sarajeva, za kompanije u Njemačkoj, Italiji, SAD-u i BiH. Razumijemo kako biznisi funkcionišu iznutra.',
    ],
    highlightBold: 'Ne bavimo se teorijom',
    highlightRest:
      ' — radimo isključivo na konkretnim implementacijama koje donose mjerljivu vrijednost. I znamo reći i kada AI nije pravo rješenje.',
    values: [
      'Isporuka rezultata, ne prezentacija',
      'Transparentnost u svakom koraku',
      'Kažemo i kada ne možemo pomoći',
      'Dugoročni odnos, ne jednokratni projekat',
    ],
    members: [
      {
        initial: 'S',
        name: 'Semir',
        role: 'AI Strateg · Poslovni razvoj',
        bio: 'M&A finansijski analitičar i AI implementator s iskustvom stečenim u jednoj od vodećih globalnih konsultantskih kompanija. Vodio AI projekte za klijente u Njemačkoj i BiH.',
      },
      {
        initial: 'E',
        name: 'Emin',
        role: 'Backend razvoj · Integracije',
        bio: 'Software inženjer s iskustvom u razvoju backend sistema i tehničkih integracija. Fokus na pouzdanim i skalabilnim rješenjima.',
      },
      {
        initial: 'M',
        name: 'Mirza',
        role: 'Frontend razvoj · Korisnički interfejsi',
        bio: 'Software inženjer specijaliziran za razvoj korisničkih interfejsa i frontend implementacija. Brine da rješenja budu jednostavna za korištenje.',
      },
    ],
  },

  ctaSection: {
    id: 'kontakt',
    tag: 'Kontakt',
    title: 'Saznajte gdje gubite vrijeme koje možemo automatizovati',
    body:
      'U 30 minuta identificiramo 1–2 procesa koje možete automatizovati odmah. Bez obaveza, bez prodajnog pritiska.',
    formTitle: 'Zakažite besplatan razgovor',
    formSubtitle: 'Odgovaramo u roku od 24 sata',
    placeholders: {
      name: 'Ime i prezime',
      email: 'Email adresa',
      company: 'Kompanija',
      message: 'Kratko opišite vaš problem ili pitanje (opcionalno)',
    },
    submitLabel: 'Pošaljite zahtjev →',
    submittingLabel: 'Šaljemo…',
    email: 'info@ainzinjering.ba',
    emailNotePrefix: 'Ili nam pišite direktno na',
    privacyNote:
      'Slanjem forme slažete se s obradom navedenih podataka radi odgovora na upit. Detalji u',
    privacyLinkLabel: 'politici privatnosti',
    formSuccess: 'Hvala — poruka je poslana. Javljamo se uskoro.',
    formError: 'Slanje nije uspjelo. Pokušajte ponovo ili pišite na email.',
    formErrorConfig:
      'Forma još nije povezana s email servisom. Provjerite postavke na serveru (vidi .env.example).',
  },

  faqSection: {
    id: 'faq',
    tag: 'Česta pitanja',
    title: 'Odgovori na najčešća pitanja',
    items: [
      {
        q: 'Šta tačno radite i čime se bavite?',
        a: 'Pomažemo malim i srednjim kompanijama da automatizuju repetitivne poslovne procese i uvedu AI tamo gdje stvarno ima smisla. To uključuje automatizaciju prikupljanja i obrade podataka, AI integracije u interne procese, i poslovnu analitiku. Fokusirani smo na konkretne, mjerljive rezultate — ne na prezentacije.',
      },
      {
        q: 'Koje poslovne procese mogu automatizovati?',
        a: 'Najčešći kandidati su: praćenje cijena i konkurencije, generisanje i osvježavanje izvještaja, obrada ulaznih upita i emailova, prikupljanje podataka s weba i dokumenata, te zakazivanje i koordinacija. Ako nešto radite ručno, a ponavlja se svakodnevno ili sedmično — vjerovatno se može automatizovati.',
      },
      {
        q: 'Koliko košta uvođenje AI ili automatizacije?',
        a: 'Cijena zavisi od kompleksnosti projekta. Jednokratna automatizacija jednog procesa često košta znatno manje nego što se pretpostavlja. Svaki projekat dobija jasnu ponudu s fiksnom cijenom prije početka rada — bez iznenađenja. Besplatan uvodni razgovor ne obavezuje ni na šta.',
      },
      {
        q: 'Da li je AI prikladan za mala i srednja preduzeća?',
        a: 'Da — i upravo su MSP-ovi oni koji često mogu najviše profitirati jer su procesi jednostavniji i brže se implementiraju promjene. Važno je odabrati prave procese i ne pretjerivati s kompleksnošću. Ako AI nije pravo rješenje za vaš problem, reći ćemo vam to direktno.',
      },
      {
        q: 'Kako dugo traje implementacija?',
        a: 'Većina naših projekata traje 2–6 sedmica od prvog razgovora do isporuke. Radimo u malim koracima s jasnim ishodima na svakom. Ne čekate månecima na rezultate.',
      },
      {
        q: 'Gdje ste locirani i s kim radite?',
        a: 'Tim je baziran u Frankfurtu i Sarajevu. Radili smo s kompanijama u Njemačkoj, Bosni i Hercegovini, Italiji i SAD-u. Saradnja je moguća u potpunosti online, a za klijente u regionu i osobno.',
      },
    ],
  },

  footer: {
    year: 2026,
    line: 'Frankfurt · Sarajevo',
    links: [
      { label: 'Usluge', href: '/#usluge' },
      { label: 'Projekti', href: '/#projekti' },
      { label: 'Tim', href: '/#tim' },
      { label: 'Kontakt', href: '/#kontakt' },
      { label: 'Privatnost', href: '/privatnost' },
    ],
  },

  legal: {
    privacyPath: '/privatnost',
    privacyTitle: 'Politika privatnosti',
  },
} as const

export type SiteConfig = typeof site
