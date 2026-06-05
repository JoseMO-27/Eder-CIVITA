import { 
  ModuleNode, 
  DiagnosticQuestion, 
  IcfesCase, 
  SimulationState, 
  Badge, 
  ReflectionEntry, 
  StudentProfile, 
  TeacherAnalytics 
} from "./types";

// Winding module route indicators
export const initialModules: ModuleNode[] = [
  {
    id: "historia",
    name: "Historia Colonial",
    status: "completed",
    progress: 100,
    subtopic: "Pensamiento Social",
    icon: "history_edu",
    colorClass: "bg-secondary-fixed text-on-secondary-fixed border-secondary",
  },
  {
    id: "geografia",
    name: "Geografía y Relieve",
    status: "in_progress",
    progress: 65,
    subtopic: "Interpretación de Mapas",
    icon: "public",
    colorClass: "bg-white text-primary border-primary",
  },
  {
    id: "economia",
    name: "Economía y Recursos",
    status: "locked",
    progress: 0,
    subtopic: "Pensamiento Crítico",
    icon: "lock",
    colorClass: "bg-surface-container text-outline border-outline-variant",
  },
  {
    id: "ciudadania",
    name: "Competencias Ciudadanas",
    status: "locked",
    progress: 0,
    subtopic: "Justicia y Paz",
    icon: "groups",
    colorClass: "bg-surface-container text-outline border-outline-variant",
  }
];

// Diagnostic quiz slides representing historical milestones
export const diagnosticQuestions: DiagnosticQuestion[] = [
  {
    id: "brújula-1",
    question: "Si fueras un habitante de la Nueva Granada en 1810, ¿qué noticia te habría impactado más?",
    teaser: "Tu elección revelará tu perfil como pensador social: ¿Te mueven los datos, las historias o la estrategia?",
    options: [
      {
        id: "opt-1",
        category: "Explorador",
        title: "El Florero de Llorente y el alboroto popular",
        text: "Me atrae entender cómo un pequeño evento encendió la chispa de toda una nación.",
        imageAlt: "Digital painting of an antique 19th-century newspaper with elegant typography resting on a wooden table, warm sun filtering in.",
        imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCRCO_w3bHP_qoe8Qb7PPnPVzH-aa0b5u_ysBsxxvd3FaAcEPhVk-yVHrORCAoA-TkUSX393UnEbQa3oGIxFpvdxc0gFG93-Yb7VD_TaEwTNZM730iXm7GHi_y3XcWv0U_gv_v54Q2QEkuUV3HHuhqAGZ6ebE-Hoc7OCyPljmSxzF_q8CZt22TNIg3wbA6oLJTeBTPgM34ZrrRA5pFwslWjL6381vBTCSoztt2Tr_7AIm4pomjnKAvG0Ehlc5roUAImoahVVhhHQP4"
      },
      {
        id: "opt-2",
        category: "Analista",
        title: "La firma del Acta de Independencia",
        text: "Prefiero analizar los acuerdos legales y los argumentos que cambiaron la estructura del poder.",
        imageAlt: "Quill pen, ink bottle, and stacked parchment sheets showing handwritten legal scripts in a bright morning academic workspace.",
        imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBiSCzYiZo1DurHdUP8rDIbUPty5Rddk9kUpbCVgoUO5A7ZqIfWA3ljhNL-JvG9RsMG2kt7dB29j64ABIZm9QwMRTB5DJfna63BYEAZbSvmz0rEN3NSiXhvGkWH3M5x5I44XcdBH1eygee86lSy06CbvvZEBsFO8ywtI4XtLotEEvZhv93EDlHCLZXpoDTgDucCCmLYOoDrKZcFMTqIWnqsh45Jm3iKpdFyFAa3-9_EGJ52gw8dmBeUk8QqTAq1hZXpSqYtWMoKrY4"
      },
      {
        id: "opt-3",
        category: "Estratega",
        title: "La invasión de Napoleón a España",
        text: "Me fascina cómo los conflictos externos crean oportunidades estratégicas internas.",
        imageAlt: "A clean strategic military layout map with small geometric wood tokens suggesting defensive placement, over warm tan paper background.",
        imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDcdFFicWuBCg9T_ZY39Cyd51eaqI1Dp6uo6rXrRC_bwIpRHq74DnK9ssx_JsYq8elhofPjU00R4ie-CzHSYa-g3QLPLI9aRFBkVGV2PR_i3YihJ8oRjDYeo8UXed7D0aUiEPIViGfPz8LBvyZqylKTSnkaIcN_8oZ_47gC87KBoUfMt24-VPfqgAFWkStnh3cnkQ0OSZ80eRnh-eFhx0ivmNzzw9haYQD-EmKdSI-6xp1lbVdT0EnIAjeI3Tyac2cNQdDyuxkYrxE"
      },
      {
        id: "opt-4",
        category: "Humanista",
        title: "La traducción de los Derechos del Hombre",
        text: "Me enfoco en el poder de las ideas y cómo los ideales de libertad transforman a las personas.",
        imageAlt: "Soft light illuminating an open leather-bound book, with glasses and small blooming flower sitting peacefully nearby.",
        imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCVpMNXiUXj555mTJ93vZEYX4fPEPtfQCvyF3hoIzhqrgvywWVTZznOKH2cvreFy1eRjpJiMEaZWOWwBfnnP26f6mVsAVz5Mqf9JNB3MRlIjp6ivYVrJM6cBXHrMhjxuCMkAB40r6A0otblGGfZt7Q4vnlDUwzxIg6aU2roFqpVauEBIh0cTxcmpR2RzE_AM08oapuIXSp9R1bFrmcv6PL558_u5cPB88DOZPpWNya4-wmVMLGa3U3uds5jI9kr6O-wXloMonsN16E"
      }
    ]
  }
];

// ICFES Case study setup on Encomienda (aligned to DBA 5 & 7)
export const icfesCaseData: IcfesCase = {
  id: "icfes-encomienda",
  moduleTitle: "Módulo: Siglo XVI",
  caseTitle: "La Encomienda: Conflicto en el Nuevo Mundo",
  caseImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuD3uQzrDchB5rzsRacID3PISZCx-7hIFtcPbqyCXLZg2OHPh31I3seYxEn0AidJmrAtlMbjGFtzndhsYFvYIVqLxEAyTANNbtS2C62u6hsxqdHHIgona6Rjr5vWBoqZct_3g35pJg0nqjsXHqJJw_kaVGA8sv2F82_NXh2pOfhV15ya8rrddLmwBA4h0j0O-1g0KP-MEwbJrdfObrZVmo3uQM9-Xmb8pX7ycbOUsvInSckB_fxshPOScNt-SRe8uZuxuIppvQOovak",
  situation: "En 1542, las Leyes Nuevas intentaron limitar el poder de los encomenderos para proteger a la población indígena. Sin embargo, en la plaza central de la Villa de Santa Cruz, un grupo de encomenderos se manifiesta violentamente alegando que \"sin la mano de obra nativa, las tierras de la Corona no producirán riqueza\". Al mismo tiempo, los líderes indígenas denuncian abusos físicos y el cobro excesivo de tributos que amenazan la subsistencia de sus pueblos.",
  question: "¿Cuál de las siguientes opciones describe mejor la contradicción fundamental del sistema de encomienda en este contexto?",
  options: [
    {
      letter: "A",
      text: "La necesidad de expandir la fe católica mediante el trabajo forzoso supervisado por la Iglesia."
    },
    {
      letter: "B",
      text: "La tensión entre la protección legal de la Corona hacia los nativos y la dependencia económica de los colonos sobre su trabajo."
    },
    {
      letter: "C",
      text: "El conflicto diplomático entre España y otras potencias europeas por el control territorial de las plazas coloniales."
    },
    {
      letter: "D",
      text: "La resistencia de los nativos a adoptar las tecnologías agrícolas traídas desde Europa para mejorar la producción."
    }
  ],
  correctAnswer: "B",
  mentorName: "Dra. Valeria Soler",
  mentorImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuAUO7e3oGNiAxAO5rJmshNFOOGsUeUZcQMZ6EYzz8pVV5qS6zzHouyS3v90Wywe37sHNMTplxhjEDHAICulabTcWV2VGab0kwWsfrcHks6olK0ASBqUvwR4TR0PS9XsN42mdYwHq0Exhd9Wf2CcaRSpdZNvKcWKZq8qe7ztHS1WVIzCqEh_P6z1uPrvo520yjt6S-mYfj31eL7xpSD7Hvgy3-pquI08ZDW5Ej0RLRo7VKwgXxfIjpuSsPWJuwRQpPmbdtxH8wMCjKk",
  mentorAdvice: "\"Recuerda analizar la fuente: las Leyes Nuevas buscaban equilibrio, pero la realidad en las plazas era dictada por el oro. ¿Qué pesa más en tu análisis?\""
};

// Post-Conflict Mayor Simulation / Dilemma State
export const initialSimulation: SimulationState = {
  socialTrust: 68,
  economicGrowth: 42,
  sustainability: 55,
  dilemmaTitle: "El Dilema de la Reconstrucción",
  dilemmaDescription: "Tras el acuerdo de paz, el municipio ha recibido una partida presupuestal extraordinaria. Sin embargo, no es suficiente para cubrir todas las necesidades urgentes. La comunidad de las veredas exige mejores vías para sacar sus productos, mientras que los colectivos de víctimas demandan espacios de reparación y memoria.",
  mentorAdvice: "\"Alcalde, el presupuesto es limitado. Debemos priorizar la reconstrucción del tejido social o la reactivación productiva.\"",
  options: [
    {
      id: "road-infrastructure",
      title: "Invertir en Infraestructura Vial",
      description: "Pavimentar 15km de vías terciarias para conectar mercados rurales.",
      impact: {
        trust: -8,
        economy: 15,
        sustainability: -3
      }
    },
    {
      id: "reparation-programs",
      title: "Programas de Reparación",
      description: "Financiar el Centro de Memoria y programas de apoyo psicosocial.",
      impact: {
        trust: 12,
        economy: -4,
        sustainability: 0
      }
    }
  ],
  projectedConsequences: [
    "El 70% de la población rural verá un cambio inmediato en su movilidad.",
    "Posible descontento en organizaciones de Derechos Humanos si se pospone la reparación."
  ]
};

// Achievements & Badges List
export const badgesList: Badge[] = [
  {
    id: "critico",
    title: "Pensador Crítico",
    description: "Otorgado por completar el módulo de Argumentación Dialéctica con un puntaje superior al 95%. Has demostrado una capacidad excepcional para deconstruir discursos políticos.",
    status: "unlocked",
    icon: "psychology",
    type: "gold",
    unlockCondition: "Complétado módulo con >95% de acierto socrático."
  },
  {
    id: "paz",
    title: "Constructor de Paz",
    description: "Obtenido tras mediar con éxito en 3 simulaciones de resolución de conflictos territoriales. Tu enfoque en la justicia restaurativa es ejemplar.",
    status: "unlocked",
    icon: "volunteer_activism",
    type: "silver",
    unlockCondition: "Mediar 3 conflictos de manera pacífica."
  },
  {
    id: "territorial",
    title: "Analista Territorial",
    description: "Se desbloquea al completar la unidad de 'Geopolítica de los Recursos Naturales'. Falta 1 lección para completar.",
    status: "locked",
    icon: "public",
    type: "locked",
    unlockCondition: "Finalizar unidad de Geopolítica Ambiental."
  },
  {
    id: "legislador",
    title: "Legislador Junior",
    description: "Otorgado al redactar una propuesta de política pública que cumpla con todos los estándares constitucionales colombianos.",
    status: "locked",
    icon: "gavel",
    type: "locked",
    unlockCondition: "Escribir propuesta constitucional de grado 8°."
  },
  {
    id: "historiador",
    title: "Historiador Vivo",
    description: "Otorgado al completar el archivo de memoria histórica local mediante entrevistas estructuradas en tu barrio.",
    status: "locked",
    icon: "history_edu",
    type: "locked",
    unlockCondition: "Generar archivo de tradición oral comunitaria."
  }
];

// Pre-populated journaling reflections (for Camilo)
export const initialReflections: ReflectionEntry[] = [
  {
    id: "ref-1",
    date: "14 Oct, 2023",
    topic: "Impacto de la Colonización",
    sentiment: "insight",
    questions: {
      surprised: "Me sorprendió cómo el trazado colonial en cuadrícula (presa romana) en nuestras plazas principales todavía influye en el tráfico y en la forma en que protestamos hoy.",
      applied: "Se ve en mi municipio: la plaza Bolívar sigue siendo el centro político y de comercio informal.",
      freeWriting: "Fue impresionante notar la persistencia de las desigualdades del Cabildo colonial."
    }
  },
  {
    id: "ref-2",
    date: "12 Oct, 2023",
    topic: "Derechos Humanos",
    sentiment: "positive",
    questions: {
      surprised: "Entendí que las leyes no sirven si no hay mecanismos de veeduría ciudadana y personería activa.",
      applied: "Podemos organizar un semillero de mediación estudiantil escolar.",
      freeWriting: "El personero de mi colegio tiene funciones claves parecidas al Defensor del Pueblo."
    }
  },
  {
    id: "ref-3",
    date: "10 Oct, 2023",
    topic: "Geografía Crítica",
    sentiment: "neutral",
    questions: {
      surprised: "Me costó un poco entender el concepto de espacio social de Milton Santos, pero voy progresando.",
      applied: "Se aplica al ver cómo se distribuyen los paraderos de bus y zonas verdes en mi barrio.",
      freeWriting: "Hay barrios con muchos más árboles que otros, lo cual muestra desigualdad ecológica territorial."
    }
  }
];

// Starting student profile for Camilo
export const initialProfile: StudentProfile = {
  name: "Camilo",
  roleTitle: "Estratega Social",
  roleDescription: "Apasionado por las dinámicas del poder y la geografía humana. Nivel 4 en la trayectoria de Ciencias Sociales.",
  avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBESyG8_na3T2I8ymbtDA5bumlFAbic31fChnC9nq614wgDIynJOqCY97Lz5dEiu2gquYQTiIXW4kPElU_VUO0uAOTo8HtPDNCgdGmJBMErOekiMgJB2hVx8TKXSzpD2ZK4BI-9cCt6NxSoNTEPShHT-iFE8quI9VThkmgKwXnHab4Tz37fNP9rRr1QUvqyUVwsCbv7ooskjoOVvRr4-M15xXpNZx8wFY1WxVYjseYMjGKfDjqv1h7HuUmuuxml2hmYJMjH-eO3vHw",
  level: 4,
  xp: 1250,
  maxXp: 2000,
  memberSince: "Enero 2024",
  radarScores: {
    thinking: 85,
    citizenship: 70,
    history: 92,
    geography: 64,
    economy: 78
  }
};

// Teacher Analytics Panel Stats (Grade 8A)
export const initialTeacherStats: TeacherAnalytics = {
  alert: "5 estudiantes requieren apoyo en Economía. El desempeño promedio en 'Conceptos de Inflación' ha caído un 15% esta semana.",
  alertStudentsCount: 5,
  alertDba: "DBA 3 (Sistemas Económicos y Capitalismo)",
  dbaProgress: [
    { id: "dba-1", title: "DBA 1: Identifica procesos económicos globales", percentage: 82 },
    { id: "dba-2", title: "DBA 2: Analiza la estructura del Estado", percentage: 65 },
    { id: "dba-3", title: "DBA 3: Participación Ciudadana y Acción Democrática", percentage: 48 }
  ],
  mentorRecommendation: "El grupo muestra gran interés en debates. Considera aplicar una sesión socrática para el DBA 3 antes del viernes.",
  students: [
    {
      id: "std-1",
      initials: "AM",
      name: "Alejandro Morales",
      lastActive: "Hace 10 min",
      statusColor: "bg-secondary",
      performance: "Sobresaliente",
      performanceColor: "bg-secondary-container text-on-secondary-container",
      trend: "up"
    },
    {
      id: "std-2",
      initials: "BC",
      name: "Beatriz Cardona",
      lastActive: "Hace 3 días",
      statusColor: "bg-error",
      performance: "Bajo",
      performanceColor: "bg-error-container text-on-error-container",
      trend: "down"
    },
    {
      id: "std-3",
      initials: "CG",
      name: "Carlos Gómez",
      lastActive: "En línea",
      statusColor: "bg-secondary",
      performance: "Básico",
      performanceColor: "bg-surface-container-high text-on-surface-variant",
      trend: "stable"
    },
    {
      id: "std-4",
      initials: "LR",
      name: "Laura Restrepo",
      lastActive: "Hace 1 hora",
      statusColor: "bg-secondary",
      performance: "Sobresaliente",
      performanceColor: "bg-secondary-container text-on-secondary-container",
      trend: "up"
    },
    {
      id: "std-5",
      initials: "SD",
      name: "Santiago Diaz",
      lastActive: "Hace 4 días",
      statusColor: "bg-error",
      performance: "Bajo",
      performanceColor: "bg-error-container text-on-error-container",
      trend: "down"
    }
  ]
};
