export interface TranslationKeys {
  deckTitle: string;
  phaseLabel: string;
  accessLabel: string;
  accessOn: string;
  accessOff: string;
  langLabel: string;
  emergencyBtn: string;
  resolveBtn: string;
  metricsTitle: string;
  tabOverview: string;
  tabAnalytics: string;
  tabReports: string;
  entryFlow: string;
  gatesOpen: string;
  liftsActive: string;
  concessionsActive: string;
  concessionsUnit: string;
  paTitle: string;
  secTitle: string;
  secRules: string[];
  alertsTitle: string;
}

export const translations: Record<'en' | 'es' | 'fr' | 'de', TranslationKeys> = {
  en: {
    deckTitle: "MATCH-DAY SIMULATOR (JUDGE CONTROL PANEL)",
    phaseLabel: "Match Day Phase",
    accessLabel: "Accessibility Mode",
    accessOn: "Access: ON",
    accessOff: "Access: OFF",
    langLabel: "Language",
    emergencyBtn: "SIMULATE STADIUM EMERGENCY",
    resolveBtn: "RESOLVE EMERGENCY STATE",
    metricsTitle: "LIVE STADIUM METRICS PANEL",
    tabOverview: "Overview",
    tabAnalytics: "Analytics",
    tabReports: "Announcements",
    entryFlow: "Stadium Entry Flow Rate",
    gatesOpen: "GATES OPEN",
    liftsActive: "LIFTS ACTIVE",
    concessionsActive: "CONCESSIONS",
    concessionsUnit: "3 Active",
    paTitle: "LIVE PUBLIC ANNOUNCEMENTS",
    secTitle: "SECURITY PROTOCOLS",
    secRules: [
      "Follow lit path overrides on emergency",
      "Do not use taxi pickup zone (West gridlock)",
      "Direct accessibility entry lanes at Gate D"
    ],
    alertsTitle: "ACTIVE STADIUM ALERTS"
  },
  es: {
    deckTitle: "SIMULADOR DE JORNADA (PANEL DE CONTROL DE JUEZ)",
    phaseLabel: "Fase de la Jornada",
    accessLabel: "Modo de Accesibilidad",
    accessOn: "Acceso: ACTIVO",
    accessOff: "Acceso: INACTIVO",
    langLabel: "Idioma",
    emergencyBtn: "SIMULAR EMERGENCIA DEL ESTADIO",
    resolveBtn: "RESOLVER ESTADO DE EMERGENCIA",
    metricsTitle: "PANEL DE MÉTRICAS EN VIVO",
    tabOverview: "Resumen",
    tabAnalytics: "Análisis",
    tabReports: "Anuncios",
    entryFlow: "Tasa de Flujo de Entrada al Estadio",
    gatesOpen: "PUERTAS ABIERTAS",
    liftsActive: "ASCENSORES ACTIVOS",
    concessionsActive: "CONCESIONES",
    concessionsUnit: "3 Activas",
    paTitle: "ANUNCIOS PÚBLICOS EN VIVO",
    secTitle: "PROTOCOLOS DE SEGURIDAD",
    secRules: [
      "Siga las rutas iluminadas en emergencia",
      "Evite la zona de taxis (embotellamiento Oeste)",
      "Líneas directas de acceso en la Puerta D"
    ],
    alertsTitle: "ALERTAS DE ESTADIO ACTIVAS"
  },
  fr: {
    deckTitle: "SIMULATEUR DE MATCH (PANEL DE CONTRÔLE DU JUGE)",
    phaseLabel: "Phase de Match",
    accessLabel: "Mode d'Accessibilité",
    accessOn: "Accès: ACTIVÉ",
    accessOff: "Accès: DÉSACTIVÉ",
    langLabel: "Langue",
    emergencyBtn: "SIMULER UNE URGENCE DANS LE STADE",
    resolveBtn: "RÉSOUDRE L'ÉTAT D'URGENCE",
    metricsTitle: "PANNEAU DES METRIQUES EN DIRECT",
    tabOverview: "Aperçu",
    tabAnalytics: "Analyses",
    tabReports: "Annonces",
    entryFlow: "Débit d'Entrée du Stade",
    gatesOpen: "PORTES OUVERTES",
    liftsActive: "ASCENSEURS ACTIFS",
    concessionsActive: "STANDS",
    concessionsUnit: "3 Actifs",
    paTitle: "ANNONCES PUBLIQUES EN DIRECT",
    secTitle: "PROTOCOLES DE SÉCURITÉ",
    secRules: [
      "Suivre le chemin éclairé en cas d'urgence",
      "Éviter la zone de taxis (bouchon Ouest)",
      "Couloirs d'accessibilité à la Porte D"
    ],
    alertsTitle: "ALERTES ACTIVES DU STADE"
  },
  de: {
    deckTitle: "SPIELTAGS-SIMULATOR (JURY-KONTROLLPANEL)",
    phaseLabel: "Spieltagsphase",
    accessLabel: "Barrierefreiheit-Modus",
    accessOn: "Zugang: AN",
    accessOff: "Zugang: AUS",
    langLabel: "Sprache",
    emergencyBtn: "NOTFALL IM STADION SIMULIEREN",
    resolveBtn: "NOTSTAND AUFHEBEN",
    metricsTitle: "LIVE STADION METRIKEN PANEL",
    tabOverview: "Übersicht",
    tabAnalytics: "Analysen",
    tabReports: "Ankündigungen",
    entryFlow: "Stadion-Zustromrate",
    gatesOpen: "TORE GEÖFFNET",
    liftsActive: "FAHRSTÜHLE AKTIV",
    concessionsActive: "STÄNDE",
    concessionsUnit: "3 Aktiv",
    paTitle: "LIVE DURCHSAGEN FEED",
    secTitle: "SICHERHEITSPROTOKOLLE",
    secRules: [
      "Beleuchteten Fluchtwegen im Notfall folgen",
      "Taxizonen meiden (West-Stau)",
      "Direkte Barrierefreiheits-Eingänge an Tor D"
    ],
    alertsTitle: "AKTIVE STADION-ALARME"
  }
};
