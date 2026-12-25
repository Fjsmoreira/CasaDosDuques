export type LocaleCode = 'en' | 'pt' | 'nl' | 'fr';
export type RouteKey =
  | 'home'
  | 'house'
  | 'rooms'
  | 'amenities'
  | 'garden'
  | 'location'
  | 'thingsToDo'
  | 'dayTrips'
  | 'beaches'
  | 'rates'
  | 'booking'
  | 'reviews'
  | 'contact'
  | 'privacy'
  | 'guideAbiul'
  | 'guidePombal'
  | 'guideCentralPortugal'
  | 'faq'
  | 'blogIndex'
  | 'blogAbiulPombal'
  | 'blogRestaurantsPombal'
  | 'blogBuyingHome'
  | 'blogAdventurePark'
  | 'blogVakantiehuisRust'
  | 'blogHotSprings'
  | 'blogQueVisiter'
  | 'blogPatrimonioVale'
  | 'blogPraiasPombal'
  | 'blogRoadTripCar'
  | 'blogHerfstvakantie'
  | 'blogSeteMaravilhas'
  | 'blogOQueFazerPombal'
  | 'blogAldeiasXisto'
  | 'blogAstroturismo'
  | 'blogFeuxForet'
  | 'blogEchapperFoule'
  | 'blogArriereSaison'
  | 'blogWinterzon'
  | 'blogAutumnCentral'
  | 'blogBussaco'
  | 'blogWandelenPombal'
  | 'blogObidosNazareAlcobaca'
  | 'blogFatimaPombal'
  | 'blogCoimbraPombal'
  | 'blogPlagesFluvialesPombal'
  | 'blogAlcobacaBatalhaFatima'
  | 'blogBucacoPombal'
  | 'blogTomarConvento'
  | 'blogNoelCentrePortugal'
  | 'blogNazareGolvenPombal'
  | 'blogConimbriga'
  | 'blogWinterCentralPortugal'
  | 'blogCasteloLeiria'
  | 'blogTomarCouventFr'
  | 'blogBeachesPombal'
  | 'blogPlagesAtlantiquePombal'
  | 'blogZwemmenPombal'
  | 'blogObidosVilaNatal'
  | 'blogVliegveldPombal'
  | 'blogCentraalPortugal3Dagen'
  | 'blogCoimbraJourneeFr'
  | 'blogCountrysideCoimbra'
  | 'blogMosteiroBatalha'
  | 'blogCentralPortugalHighlights'
  | 'blogTrilhosPombal'
  | 'blogNazareVaguesFr'
  | 'blogZwembadZomer'
  | 'blogVacancesFevrierFr';

export const LOCALE_CODES: LocaleCode[] = ['en', 'pt', 'nl', 'fr'];

export const ROUTE_GROUPS: Record<RouteKey, Partial<Record<LocaleCode, string>>> = {
  home: {
    en: '/',
    pt: '/pt/',
    nl: '/nl/',
    fr: '/fr/',
  },
  house: {
    en: '/the-house/',
    pt: '/pt/a-casa/',
    nl: '/nl/huis/',
    fr: '/fr/la-maison/',
  },
  rooms: {
    en: '/rooms/',
    pt: '/pt/quartos/',
    nl: '/nl/slaapkamers/',
    fr: '/fr/chambres/',
  },
  amenities: {
    en: '/amenities/',
    pt: '/pt/comodidades/',
    nl: '/nl/voorzieningen/',
    fr: '/fr/equipements/',
  },
  garden: {
    en: '/garden/',
    pt: '/pt/jardim/',
    nl: '/nl/tuin/',
    fr: '/fr/jardin/',
  },
  location: {
    en: '/location/',
    pt: '/pt/localizacao/',
    nl: '/nl/locatie/',
    fr: '/fr/emplacement/',
  },
  thingsToDo: {
    en: '/things-to-do/',
    pt: '/pt/o-que-fazer/',
    nl: '/nl/activiteiten/',
    fr: '/fr/activites/',
  },
  dayTrips: {
    en: '/day-trips/',
    pt: '/pt/passeios/',
    nl: '/nl/daguitstapjes/',
    fr: '/fr/excursions/',
  },
  beaches: {
    en: '/beaches/',
    pt: '/pt/praias/',
    nl: '/nl/stranden/',
    fr: '/fr/plages/',
  },
  rates: {
    en: '/rates/',
    pt: '/pt/precos/',
    nl: '/nl/tarieven/',
    fr: '/fr/tarifs/',
  },
  booking: {
    en: '/booking/',
    pt: '/pt/reserva/',
    nl: '/nl/boeking/',
    fr: '/fr/reservation/',
  },
  reviews: {
    en: '/reviews/',
    pt: '/pt/avaliacoes/',
    nl: '/nl/reviews/',
    fr: '/fr/avis/',
  },
  contact: {
    en: '/contact/',
    pt: '/pt/contato/',
    nl: '/nl/contact/',
    fr: '/fr/contact/',
  },
  privacy: {
    en: '/privacy/',
    pt: '/pt/privacidade/',
    nl: '/nl/privacy/',
    fr: '/fr/confidentialite/',
  },
  // Partial-coverage routes — only locales with actual translated content
  guideAbiul: {
    en: '/guide/abiul/',
    pt: '/pt/guia/abiul/',
  },
  guidePombal: {
    en: '/guide/pombal/',
    pt: '/pt/guia/pombal/',
  },
  guideCentralPortugal: {
    en: '/guide/central-portugal/',
    pt: '/pt/guia/central-portugal/',
  },
  faq: {
    en: '/faq/',
    pt: '/pt/faq/',
    nl: '/nl/faq/',
    fr: '/fr/faq/',
  },
  blogIndex: {
    en: '/blog/',
    pt: '/pt/blog/',
    nl: '/nl/blog/',
    fr: '/fr/blog/',
  },
  blogAbiulPombal: {
    en: '/blog/discover-abiul-pombal-central-portugal/',
    pt: '/pt/blog/descobrir-abiul-pombal-centro-portugal/',
    nl: '/nl/blog/ontdek-abiul-pombal-centraal-portugal/',
    fr: '/fr/blog/decouvrir-abiul-pombal-centre-portugal/',
  },
  blogRestaurantsPombal: {
    en: '/blog/best-restaurants-pombal-portugal/',
    pt: '/pt/blog/melhores-restaurantes-pombal-portugal/',
    nl: '/nl/blog/beste-restaurants-pombal-portugal/',
    fr: '/fr/blog/meilleurs-restaurants-pombal-portugal/',
  },
  blogBuyingHome: {
    en: '/blog/buying-vacation-home-pombal-portugal/',
    pt: '/pt/blog/comprar-casa-ferias-pombal-portugal/',
    nl: '/nl/blog/vakantiehuis-kopen-pombal-portugal/',
    fr: '/fr/blog/acheter-maison-vacances-pombal-portugal/',
  },
  blogAdventurePark: {
    en: '/blog/adventure-park-castanheira-de-pera-central-portugal/',
  },
  blogVakantiehuisRust: {
    nl: '/nl/blog/vakantiehuis-centraal-portugal-rust-natuur/',
  },
  blogHotSprings: {
    en: '/blog/hot-springs-thermal-spas-near-pombal-central-portugal/',
  },
  blogQueVisiter: {
    fr: '/fr/blog/que-visiter-autour-de-pombal/',
  },
  blogPatrimonioVale: {
    pt: '/pt/blog/pombal-investe-patrimonio-aldeia-do-vale/',
  },
  blogPraiasPombal: {
    pt: '/pt/blog/praias-perto-de-pombal-urso-osso-baleia-pedrogao/',
  },
  blogRoadTripCar: {
    en: '/blog/central-portugal-road-trip-by-car-ev/',
  },
  blogHerfstvakantie: {
    nl: '/nl/blog/herfstvakantie-centraal-portugal-najaar/',
  },
  blogSeteMaravilhas: {
    pt: '/pt/blog/sete-maravilhas-centro-portugal-pombal/',
  },
  blogOQueFazerPombal: {
    pt: '/pt/blog/o-que-fazer-pombal-setembro/',
  },
  blogAldeiasXisto: {
    pt: '/pt/blog/aldeias-xisto-casal-sao-simao-passadico-fragas/',
  },
  blogAstroturismo: {
    pt: '/pt/blog/astroturismo-onde-ver-estrelas-centro-portugal/',
  },
  blogFeuxForet: {
    fr: '/fr/blog/feux-de-foret-portugal-centre-rassurance/',
  },
  blogEchapperFoule: {
    fr: '/fr/blog/echapper-a-la-foule-portugal-centre-pombal/',
  },
  blogArriereSaison: {
    fr: '/fr/blog/arriere-saison-portugal-septembre-octobre-centre/',
  },
  blogWinterzon: {
    nl: '/nl/blog/winterzon-centraal-portugal-december/',
  },
  blogAutumnCentral: {
    en: '/blog/autumn-central-portugal-september-october/',
  },
  blogBussaco: {
    en: '/blog/bussaco-forest-luso-day-trip-pombal/',
  },
  blogWandelenPombal: {
    nl: '/nl/blog/wandelen-rond-pombal-sico-zezere-dal/',
  },
  blogObidosNazareAlcobaca: {
    en: '/blog/obidos-nazare-alcobaca-day-trip-pombal/',
  },
  blogFatimaPombal: {
    en: '/blog/fatima-day-trip-from-pombal/',
    fr: '/fr/blog/fatima-depuis-pombal-une-journee/',
  },
  blogCoimbraPombal: {
    nl: '/nl/blog/coimbra-dagtocht-vanuit-pombal/',
  },
  blogPlagesFluvialesPombal: {
    fr: '/fr/blog/plages-fluviales-pres-de-pombal-baignade-riviere/',
  },
  blogAlcobacaBatalhaFatima: {
    nl: '/nl/blog/alcobaca-batalha-fatima-dagtocht-vanuit-pombal/',
  },
  blogBucacoPombal: {
    pt: '/pt/blog/mata-do-bucaco-visitar-desde-pombal/',
  },
  blogTomarConvento: {
    en: '/blog/tomar-convent-of-christ-day-trip-pombal/',
  },
  blogTomarCouventFr: {
    fr: '/fr/blog/tomar-couvent-du-christ-depuis-pombal/',
  },
  blogNoelCentrePortugal: {
    fr: '/fr/blog/noel-nouvel-an-centre-portugal-coimbra-obidos/',
  },
  blogNazareGolvenPombal: {
    nl: '/nl/blog/nazare-golven-dagtocht-vanuit-pombal/',
  },
  blogConimbriga: {
    pt: '/pt/blog/conimbriga-ruinas-romanas-desde-pombal/',
  },
  blogWinterCentralPortugal: {
    en: '/blog/winter-central-portugal-december-february/',
  },
  blogBeachesPombal: {
    en: '/blog/beaches-near-pombal-osso-da-baleia-praia-do-urso/',
  },
  blogPlagesAtlantiquePombal: {
    fr: '/fr/blog/plages-atlantique-pres-de-pombal-osso-da-baleia/',
  },
  blogCasteloLeiria: {
    pt: '/pt/blog/castelo-de-leiria-visita-desde-pombal/',
  },
  blogZwemmenPombal: {
    nl: '/nl/blog/zwemmen-bij-pombal-zee-of-rivier-stranden-gezinnen/',
  },
  blogObidosVilaNatal: {
    pt: '/pt/blog/obidos-vila-natal-2026-desde-pombal/',
  },
  blogVliegveldPombal: {
    nl: '/nl/blog/vliegveld-lissabon-of-porto-naar-pombal/',
  },
  blogCentraalPortugal3Dagen: {
    nl: '/nl/blog/centraal-portugal-3-dagen-hoogtepunten-vanuit-pombal/',
  },
  blogCoimbraJourneeFr: {
    fr: '/fr/blog/coimbra-une-journee-depuis-pombal/',
  },
  blogCountrysideCoimbra: {
    en: '/blog/countryside-stay-near-coimbra-pombal/',
  },
  blogMosteiroBatalha: {
    pt: '/pt/blog/mosteiro-da-batalha-desde-pombal/',
  },
  blogNazareVaguesFr: {
    fr: '/fr/blog/nazare-vagues-geantes-hiver-depuis-pombal/',
  },
  blogCentralPortugalHighlights: {
    en: '/blog/central-portugal-highlights-from-pombal/',
  },
  blogTrilhosPombal: {
    pt: '/pt/blog/trilhos-em-pombal-percursos-pedestres-serra-de-sico/',
  },
  blogZwembadZomer: {
    nl: '/nl/blog/vakantiehuis-portugal-met-zwembad-zomer/',
  },
  blogVacancesFevrierFr: {
    fr: '/fr/blog/vacances-fevrier-2027-centre-portugal-pombal/',
  },
};

const normalizePath = (path: string) => {
  if (!path) return '/';
  const withoutQuery = path.split('?')[0].split('#')[0];
  if (withoutQuery === '/') return '/';
  return withoutQuery.endsWith('/') ? withoutQuery : `${withoutQuery}/`;
};

export const getLocaleFromPath = (path: string): LocaleCode => {
  const match = normalizePath(path).match(/^\/(pt|nl|fr)(?:\/|$)/);
  return (match?.[1] as LocaleCode | undefined) || 'en';
};

export const getRouteKeyFromPath = (path: string): RouteKey | undefined => {
  const normalized = normalizePath(path);
  return (Object.entries(ROUTE_GROUPS).find(([, paths]) =>
    Object.values(paths).includes(normalized)
  )?.[0] || undefined) as RouteKey | undefined;
};

export const getLocalizedPath = (path: string, targetLocale: LocaleCode): string => {
  const routeKey = getRouteKeyFromPath(path);
  if (routeKey) {
    const localized = ROUTE_GROUPS[routeKey][targetLocale];
    if (localized) return localized;
  }

  // Unknown pages or pages without this locale — fall back to locale homepage.
  return ROUTE_GROUPS.home[targetLocale]!;
};
