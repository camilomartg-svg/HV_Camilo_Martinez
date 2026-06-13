import { Project, Experience, Education } from './types';

export const personalData = {
  name: "Camilo Martínez Guevara",
  title: "Arquitecto & BIM Developer",
  university: "Universidad Nacional de Colombia",
  age: 38,
  status: "Casado",
  location: "Bogotá, Colombia",
  summary: [
    "Llevo más de 18 años explorando la arquitectura no solo desde el plano y la obra, sino desde el código y la innovación constante. Me apasiona cerrar la brecha entre la creatividad arquitectónica y la rigurosidad tecnológica, desafiando el 'siempre se ha hecho así' para impulsar una verdadera transformación digital en la construcción en Colombia.",
    "Como arquitecto y BIM Developer, mi propósito es conectar el diseño con el poder de los datos, creando soluciones de software a medida que resuelvan problemas reales y liberen el potencial de los equipos. Creo firmemente en una cultura de colaboración abierta, donde los estándares como ISO 19650, las metodologías VDC y Lean Construction potencien la creatividad en lugar de limitarla. Más allá de las herramientas y las dimensiones del BIM, lo que verdaderamente me mueve es liderar desde la empatía y el coaching, compartiendo conocimiento para inspirar a nuevas generaciones y aportar una mirada disruptiva, eficiente y profundamente humana al sector."
  ],
  contact: {
    phone: "300 298 6572",
    email: "mcmartinezg@unal.edu.co",
    address: "Carrera 56 No 153 - 84 T1 apto 1304 - Colina Campestre, Bogotá",
  }
};

export const skillsData = {
  programas: [
    "Revit", "Navisworks", "Autocad Architecture", "3D Max", "Lumion", "Vray", 
    "Photoshop", "Flowdesign", "Ecotec", "Muse", "Illustrator", "Project", 
    "Excel", "Word", "Plataforma Construction Cloud (BIM 360)", "Trimble Connect", 
    "Speckle", "Git", "Visual Studio Code", "Sublime Text", "Affinity"
  ],
  lenguajes: [
    "Dynamo for Revit", "Python", "C++", "JavaScript", "TypeScript", 
    "Json", "HTML", "CSS", "C#", "M", "Visual Basic", "Macros", "Dataverse"
  ],
  powerPlatform: [
    "Power BI", "Power Apps", "Power Pages", "Power Automate"
  ],
  librerias: [
    "React", "Angular", "Vue", ".NET"
  ],
  plataformas: [
    "Azure", "Github"
  ],
  ia: [
    "ChatGPT (GPTs)", "Gemini", "Grock", "Cursor", "N8N", "AI Studio", "Claude"
  ],
  idiomas: [
    { name: "Español", level: "Nativo" },
    { name: "Inglés", level: "Nivel Medio" }
  ]
};

export const projectsData: Project[] = [
  {
    id: "ciudadela-armonia",
    name: "Ciudadela Armonía",
    location: "Bogotá, Cundinamarca, barrio La Cabrera",
    type: "Vivienda multifamiliar",
    status: "En curso",
    role: "BIM Manager",
    description: "Desarrollo integral de vivienda multifamiliar concebido como una ciudadela completa, compuesta por varios proyectos que se articulan en torno a espacios habitables, sostenibles y humanos. Su escala y complejidad lo convierten en un referente dentro de la implementación de metodologías digitales aplicadas a la construcción en Colombia.",
    achievements: [
      "Integración plena del flujo BIM en todas las fases (desde diseño y coordinación técnica hasta ejecución), consolidando un entorno de datos común (CDE) y procesos colaborativos.",
      "Liderazgo en la implementación y consolidación del ecosistema BIM bajo los lineamientos de la norma ISO 19650 y la metodología VDC (Virtual Design and Construction).",
      "Integración de herramientas como Revit, Navisworks, Trimble Connect y Autodesk Construction Cloud.",
      "Desarrollo y aplicación de una plataforma in-house (PBA) que centraliza procesos administrativos y técnicos, potenciando la eficiencia y la interoperabilidad.",
      "Impulso de desarrollos y flujos digitales para el control del avance de obra, análisis 4D y 5D, y la gestión integral de datos.",
      "Acompañamiento en la adopción de herramientas colaborativas y coaching de equipos."
    ]
  },
  {
    id: "arbore-torca",
    name: "Arboré - Lagos de Torca",
    location: "Bogotá, Cundinamarca, barrio La Cabrera",
    type: "Vivienda multifamiliar",
    status: "En fase de desarrollo y coordinación",
    role: "BIM Manager",
    description: "Proyecto piloto para la implementación del BIM 5D en Alcabama. Su desarrollo ha permitido integrar los procesos de diseño, coordinación y presupuesto en una misma línea de trabajo, estableciendo las bases para una gestión integral de costos y tiempos desde el modelo digital.",
    achievements: [
      "Convertido en laboratorio de innovación, donde la tecnología se aplica estratégicamente para aumentar la precisión en la planificación y reducir la incertidumbre.",
      "Liderazgo en la implementación del flujo 5D, conectando los modelos BIM con las áreas de presupuestos, compras y obra.",
      "Diseño e implementación de procedimientos para la extracción de cantidades y la vinculación de información con herramientas como Trimble Connect, Sinco y la plataforma interna PBA.",
      "Generación de reportes dinámicos para análisis y control estratégico en la etapa de construcción.",
      "Fortalecimiento de la interoperabilidad de los datos y unificación de criterios de trabajo entre diversas áreas."
    ]
  }
];

export const experienceData: Experience[] = [
  {
    company: "ALCABAMA",
    role: "BIM Manager",
    period: "2023 - Presente",
    description: "Responsable del desarrollo de la implementación BIM en todas sus áreas, generando un crecimiento integral en las habilidades de los diferentes equipos de trabajo.",
    achievements: [
      "Coordinación de áreas clave: diseño, presupuestos, comercial, obra, control, ambiental, coordinación técnica y calidad.",
      "Aplicación de tecnologías avanzadas como Inteligencia Artificial (IA), gemelos digitales y analítica de datos aplicada a la construcción.",
      "Diseño y ejecución de programas de capacitación para el personal interno, externos y contratistas en el manejo de BIM y entornos colaborativos.",
      "Gestión de investigación y desarrollo para el avance de la estrategia corporativa de I+D+I."
    ]
  },
  {
    company: "MACROTEC",
    role: "Docente - Instructor BIM",
    period: "2023 - Presente",
    description: "Labor de docente y capacitación de personal técnico y profesional en el ámbito de metodologías BIM.",
    achievements: [
      "Capacitación de equipos multidisciplinarios en herramientas líderes de la plataforma Autodesk.",
      "Instrucción en conceptos avanzados, flujos de trabajo eficientes y fundamentación teórica respecto a la metodología BIM."
    ]
  },
  {
    company: "MESH ESTUDIO",
    role: "Docente - Instructor BIM",
    period: "2024 - Presente",
    description: "Labor de docente externo dictando capacitaciones de primer nivel sobre herramientas BIM.",
    achievements: [
      "Enseñanza personalizada sobre herramientas de Autodesk para equipos multidisciplinarios.",
      "Formación teórica y práctica en la metodología BIM aplicada a proyectos reales."
    ]
  },
  {
    company: "KORN GROUP",
    role: "BIM Manager - Director BIM",
    period: "2022 - 2022",
    description: "Liderazgo de la implementación integral de la metodología BIM en la estructura corporativa de la organización.",
    achievements: [
      "Implementación completa de BIM en áreas de diseño, obra civil, administrativa y ventas.",
      "Diseño y desarrollo del BEP (BIM Execution Plan) y metodologías operativas.",
      "Dirección de procesos de proyectación, coordinación técnica y análisis estructural de los proyectos en BIM."
    ]
  },
  {
    company: "CONSTRUCTORA COALA",
    role: "BIM Project Manager",
    period: "2020 - 2022",
    description: "Dirección de proyectos de implementación integral de la metodología BIM en una de las primeras compañías del país en certificar altos estándares.",
    achievements: [
      "Coordinación y puesta a punto de procesos de diseño, proyectación, coordinación técnica y estructural en BIM.",
      "Desarrollo completo del BEP y estrategias operativas bajo las directrices de la norma internacional ISO 19650.",
      "Gestión avanzada del entorno común de datos en la plataforma BIM 360 (Autodesk Construction Cloud) y control de calidad riguroso.",
      "Liderazgo en la selección del proyecto sobresaliente que recibió el acompañamiento de Camacol para empresas de vanguardia digital.",
    ],
    reference: {
      name: "Lisa Pérez Calle (Jefe)",
      phone: "311 282 1335"
    }
  },
  {
    company: "DURAN & CHARRIS ARQUITECTOS SAS",
    role: "Arquitecto Diseñador BIM",
    period: "2019 - 2019",
    description: "Diseño y modelado técnico de proyectos comerciales de alta densidad utilizando metodologías de modelado paramétrico.",
    achievements: [
      "Diseño y modelado tridimensional de proyectos de arquitectura comercial.",
      "Garantía de la correcta coordinación técnica interdisciplinaria entre sistemas estructurales, hidrosanitarios y arquitectónicos usando Revit y Navisworks."
    ],
    reference: {
      name: "Jhon Roa (Jefe)",
      phone: "311 266 8721"
    }
  },
  {
    company: "MADAR ARQUITECTURA",
    role: "Diseñador Arquitectura - Diseño y Coordinación",
    period: "2010 - 2018",
    description: "Dirección y supervisión técnica del equipo de diseño conceptual y ejecutivo para proyectos multifamiliares e institucionales.",
    achievements: [
      "Liderazgo en planteamientos arquitectónicos desde la etapa de prefactibilidad hasta su entrega final.",
      "Desarrollo, diseño y coordinación integrada de sistemas especiales: redes eléctricas, hidrosanitarias, gas, HVAC, domótica y sistemas auto-sostenibles.",
      "Implementación y optimización de simulaciones BIM con Revit y Navisworks.",
      "Educación y entrenamiento técnico del equipo de diseño de la compañía."
    ],
    reference: {
      name: "Arq. Armando Muñoz J. (Jefe)",
      phone: "310 666 3423"
    }
  },
  {
    company: "MADAR ARQUITECTURA",
    role: "BIM Manager - Coordinación de Obra",
    period: "2010 - 2018",
    description: "Rol híbrido entre oficinas técnicas y ejecución física de obra, integrando flujos digitales en la construcción real.",
    achievements: [
      "Establecimiento de un puente de comunicación de alta fidelidad entre diseñadores y constructores en físico basado en modelos BIM.",
      "Control y planificación administrativa: estimación de presupuestos, cuantificaciones de obra y programación temporal.",
      "Residencia técnica de obra gris y acabados para control de calidad.",
      "Participación activa en licitaciones y proyectos de interventoría de obra."
    ],
    reference: {
      name: "Arq. Armando Muñoz J. (Jefe)",
      phone: "310 666 3423"
    }
  },
  {
    company: "MADAR ARQUITECTURA",
    role: "Asistente de Arquitectura",
    period: "2008 - 2010",
    description: "Apoyo operativo y técnico al departamento de diseño arquitectónico.",
    achievements: [
      "Brindar soporte en procesos de diseño preliminar y gestión de documentación técnica.",
      "Digitalización de planos tradicionales, modelado 3D, desarrollo de renders fotorrealistas y diseño de propuestas gráficas corporativas."
    ],
    reference: {
      name: "Arq. Armando Muñoz J. (Jefe)",
      phone: "310 666 3423"
    }
  }
];

export const educationData: Education[] = [
  {
    institution: "Universidad Nacional de Colombia",
    degree: "Maestría en Construcción",
    period: "Actualmente en curso",
    details: [
      "Investigación enfocada en la implementación, eficiencia y optimización de metodologías BIM en el sector constructor latinoamericano.",
      "Director de tesis: Msc. Arq. Francisco López Pérez."
    ]
  },
  {
    institution: "Universidad Nacional de Colombia",
    degree: "Pregrado en Arquitectura",
    period: "Finalizado",
    details: [
      "Trabajo de grado de alta investigación dedicado a la Metodología BIM.",
      "Director de proyecto de grado: Msc. Arq. Francisco López."
    ]
  },
  {
    institution: "Universidad Nacional de Colombia",
    period: "Finalizado",
    degree: "1er Encuentro Internacional Maestría en Construcción BIM",
    details: [
      "Sustentación de ponencias y participación técnica en conferencias nacionales e internacionales exponiendo el impacto e integración del modelado inteligente BIM más allá de un simple software."
    ]
  },
  {
    institution: "Colegio Comercial Granbogotano",
    degree: "Bachiller Comercial",
    period: "Finalizado",
    details: [
      "Formación orientada al comercio, contabilidad y estructuración inicial de negocios."
    ]
  }
];
