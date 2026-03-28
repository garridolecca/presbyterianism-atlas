export let lang = "en";
export function setLang(newLang) { lang = newLang; }
const ui = {
  en: {
    appTitle: "Presbyterian Heritage", appSubtitle: "Interactive Historical Atlas",
    splashVerse: '"For the LORD is our judge, the LORD is our lawgiver, the LORD is our king; he will save us."', splashVerseRef: "Isaiah 33:22",
    chipAll: "All Eras", chip1: "Scottish Reformation", chip2: "Covenanting", chip3: "Establishment", chip4: "Global Mission",
    btnTimeline: "Timeline", btnFigures: "Figures", btnNames: "Names",
    infoTitle: "About This Map", infoLegendTitle: "Four Eras", infoFeaturesTitle: "Features",
    infoFeature1: "30+ historical locations from Scotland to Korea",
    infoFeature2: "Click any location to read detailed historical narratives",
    infoFeature3: "Filter by era to explore specific periods",
    infoFeature4: "Navigate between stops with Previous / Next buttons",
    infoFeature5: "Toggle between historical and modern place names",
    infoVerse: '"Remember those who led you, who spoke the word of God to you; and considering the result of their conduct, imitate their faith." — Hebrews 13:7',
    donateTitle: "Support This Project",
    donateText: "This interactive map was built to preserve and share the rich heritage of Presbyterianism. If you find it helpful, consider supporting the project.",
    donateButton: "Donate", donateEmailLabel: "Feedback or questions?",
    sheetModernLabel: "Modern:", sheetRegionLabel: "Region:",
    showingHistorical: "Showing: Historical Names", showingModern: "Showing: Modern Names",
  },
  es: {
    appTitle: "Herencia Presbiteriana", appSubtitle: "Atlas Histórico Interactivo",
    splashVerse: '"Porque el SEÑOR es nuestro juez, el SEÑOR es nuestro legislador, el SEÑOR es nuestro rey; él nos salvará."', splashVerseRef: "Isaías 33:22",
    chipAll: "Todas las Eras", chip1: "Reforma Escocesa", chip2: "Pactantes", chip3: "Establecimiento", chip4: "Misión Global",
    btnTimeline: "Cronología", btnFigures: "Figuras", btnNames: "Nombres",
    infoTitle: "Sobre Este Mapa", infoLegendTitle: "Cuatro Eras", infoFeaturesTitle: "Características",
    infoFeature1: "Más de 30 ubicaciones desde Escocia hasta Corea",
    infoFeature2: "Haga clic en cualquier ubicación para leer narrativas detalladas",
    infoFeature3: "Filtre por era para explorar períodos específicos",
    infoFeature4: "Navegue entre paradas con Anterior / Siguiente",
    infoFeature5: "Alterne entre nombres históricos y modernos",
    infoVerse: '"Acordaos de vuestros pastores, que os hablaron la palabra de Dios; considerad cuál haya sido el resultado de su conducta, e imitad su fe." — Hebreos 13:7',
    donateTitle: "Apoya Este Proyecto",
    donateText: "Este mapa fue creado para preservar y compartir la rica herencia presbiteriana.",
    donateButton: "Donar", donateEmailLabel: "¿Comentarios o preguntas?",
    sheetModernLabel: "Moderno:", sheetRegionLabel: "Región:",
    showingHistorical: "Mostrando: Nombres Históricos", showingModern: "Mostrando: Nombres Modernos",
  },
};
export function t(key) { return ui[lang]?.[key] || ui.en[key] || key; }
const eraTranslations = {
  en: {
    1: { name: "Origins & Scottish Reformation", shortName: "Scottish Reformation", dateRange: "1560–1638", description: "Knox establishes Presbyterian government in Scotland." },
    2: { name: "Covenanting Era", shortName: "Covenanting", dateRange: "1638–1690", description: "The National Covenant, Westminster Assembly, and the Killing Times." },
    3: { name: "Establishment & Expansion", shortName: "Establishment", dateRange: "1690–1843", description: "Revolution Settlement, Great Awakening, and Princeton Seminary." },
    4: { name: "Divisions & Global Mission", shortName: "Global Mission", dateRange: "1843–1929", description: "The Disruption, Free Church missions, and Korean revival." },
  },
  es: {
    1: { name: "Orígenes y Reforma Escocesa", shortName: "Reforma Escocesa", dateRange: "1560–1638", description: "Knox establece el gobierno presbiteriano en Escocia." },
    2: { name: "Era de los Pactantes", shortName: "Pactantes", dateRange: "1638–1690", description: "El Pacto Nacional, la Asamblea de Westminster y los Tiempos de Muerte." },
    3: { name: "Establecimiento y Expansión", shortName: "Establecimiento", dateRange: "1690–1843", description: "La Revolución, el Gran Despertar y el Seminario de Princeton." },
    4: { name: "Divisiones y Misión Global", shortName: "Misión Global", dateRange: "1843–1929", description: "La Disrupción, las misiones de la Iglesia Libre y el avivamiento coreano." },
  },
};
export function eraText(eraId, field) { return eraTranslations[lang]?.[eraId]?.[field] || eraTranslations.en[eraId]?.[field] || ""; }
const locationTranslations = { es: {} };
export function locationText(locId, field) { return locationTranslations[lang]?.[locId]?.[field] || null; }
export function eventText(locId, year, field) { return null; }