const base = import.meta.env.BASE_URL || './';
export const asset = (path) => `${base}${path.replace(/^\/+/, '')}`;

export const PROFILE = {
  handle: '@Ori',
  name: 'Sergio Orion Huerta',
  shortName: 'Sergio Orion',
  age: 21,
  location: 'Mérida, Yucatán · MX',
  school: 'Tecnológico de Software',
  os: 'Arch Linux',
  avatar: 'img/1779899490103.jpg',
  altAvatar: 'img/70817073.jpg',
  mascot: 'img/pengo.png',
  patGif: 'img/penguin-pat.gif',
  danceGif: 'img/penguin-dance-pengu.gif',
  bio: 'Estudiante de Desarrollo de Software de 21 años con fuerte interés en ciberseguridad, pentesting y sistemas Linux.',
  introTitle: 'Bienvenido, soy Ori',
  introLead:
    'Bienvenido a mi espacio digital. Soy estudiante de Desarrollo de Software en el Tecnológico de Software, enfocado en crear soluciones eficientes y seguras, con mucho gusto por aprender distintas tecnologías dentro y fuera del aula.',
  introBody:
    'Aquí reúno mis proyectos personales y universitarios, las certificaciones que he ido completando, eventos en los que he participado y una bitácora donde documento lo que aprendo o ajusto en mi Arch Linux.',
  studyAreas: [
    {
      title: 'Ciberseguridad',
      desc: 'Escaneo de redes, auditoría básica del sistema, revisión de permisos críticos y pentesting.',
      tools: 'Nmap · Ethical Hacking · Permisos Linux',
    },
    {
      title: 'Sistemas Linux',
      desc: 'Uso diario en Arch Linux, administración desde terminal y automatización con scripts.',
      tools: 'Arch Linux · Bash / Shell · CLI',
    },
    {
      title: 'Backend y Web',
      desc: 'Programación orientada a objetos, diseño de APIs y arquitectura MVC.',
      tools: 'Java · Spring · .NET · JS / HTML / CSS',
    },
    {
      title: 'Videojuegos',
      desc: 'Participación en game jams, lógica narrativa interactiva y homebrew en consolas.',
      tools: 'Unity · Lua · LovePotion (3DS)',
    },
  ],
  statusJson: [
    ['user', '"@Ori"'],
    ['os', '"Arch Linux"'],
    ['focus', '["cybersecurity", "backend", "linux"]'],
    ['learning', '["Spring", ".NET", "Cloud Security"]'],
  ],
  currentFocus: [
    'Aprendiendo .NET y Java con Spring para estructurar APIs y MVC',
    'Scripts modulares en Bash para auditar red y permisos en Linux',
    'Mejorando mi inglés y cursando 2 certificados nuevos de seguridad',
  ],
  skillGroups: [
    { label: 'Lenguajes', items: 'Java · Bash · JavaScript · Lua · HTML/CSS' },
    { label: 'Herramientas', items: 'Arch Linux · Git/GitHub · Nmap · Electron · Unity' },
    { label: 'En estudio', items: 'Spring · .NET · AWS Cloud · Pentesting' },
  ],
  interestsFlat: ['Ciberseguridad y pentesting', 'Sistemas Linux', 'Desarrollo de videojuegos'],
  contact: {
    email: 'OrionHuerta@protonmail.com',
    phoneDisplay: '+52 999 458 2902',
    phoneHref: '+529994582902',
    github: 'https://github.com/Ori31',
    githubHandle: 'github.com/Ori31',
    reposUrl: 'https://github.com/Ori31?tab=repositories',
    linkedin: 'https://www.linkedin.com/in/sergiosergio-huerta-56253331b/',
    linkedinLabel: 'Sergio Huerta',
  },
  track: {
    title: "03. Let's Have A Good Day",
    source: 'Z.A.T.O. OST',
    cover: 'img/37a0f8e74137e7622cdbb03bae36bd84.jpg',
    src: "music/3. Let's Have A Good Day.mp3",
  },
};

export const PROJECTS = [
  {
    id: 'scanlux',
    title: 'ScanLux',
    stack: 'Bash / Shell · Nmap',
    category: 'sec',
    origin: 'Proyecto personal',
    status: 'Funcional en terminal',
    repo: 'https://github.com/Ori31/ScanLux',
    repoShort: 'Ori31/ScanLux',
    summary:
      'Herramienta interactiva de seguridad escrita en Bash. Utiliza un diseño modular por menús para ejecutar escaneos de red con Nmap y verificar permisos de archivos críticos en el sistema Linux.',
    highlights: [
      'Menú interactivo en consola para lanzar perfiles de escaneo de red con Nmap sin escribir comandos largos.',
      'Revisión rápida de propietarios y permisos en rutas sensibles como /etc/passwd, /etc/shadow y configuración SSH.',
      'Organizado por funciones modulares en Bash para agregar nuevas comprobaciones fácilmente.',
    ],
    previewTitle: 'ejecución en terminal — scanlux.sh',
    previewLines: [
      '$ sudo ./scanlux.sh',
      '[1] Escaneo de red con Nmap',
      '[2] Auditoría de permisos en archivos críticos',
      '> opción seleccionada: 2',
      '[OK] /etc/passwd  (0644 root:root)',
      '[OK] /etc/shadow  (0640 root:shadow)',
      '[!!] /etc/ssh/sshd_config — revisar parámetros',
    ],
  },
  {
    id: 'reproductor-mp3',
    title: 'Reproductor MP3',
    stack: 'ElectronJS · JavaScript · HTML/CSS',
    category: 'js',
    origin: 'Proyecto personal',
    status: 'Aplicación de escritorio',
    repo: 'https://github.com/Ori31/ReproductorMusica',
    repoShort: 'Ori31/ReproductorMusica',
    summary:
      'Aplicación de escritorio funcional desarrollada para explorar el framework Electron, gestionando archivos de audio locales y una interfaz personalizada fuera del navegador.',
    highlights: [
      'Empaquetado como app de escritorio con proceso principal y ventana personalizada en Electron.',
      'Carga y control de pistas MP3 locales (reproducción, pausa, cambio de pista y progreso).',
      'Me sirvió para afianzar eventos del DOM, manejo de rutas locales y API de audio en JavaScript.',
    ],
    previewTitle: 'estructura del proyecto — electron',
    previewLines: [
      'ReproductorMusica/',
      '├─ main.js        # ventana principal de Electron',
      '├─ preload.js     # puente con la interfaz',
      '├─ src/player.js  # control de pistas y progreso',
      '└─ src/ui.css     # interfaz personalizada',
      "▶ Reproduciendo: 3. Let's Have A Good Day.mp3",
    ],
  },
  {
    id: 'homebrew-3ds',
    title: 'Homebrew para Nintendo 3DS',
    stack: 'Lua · LovePotion · Lovebrew',
    category: 'games',
    origin: 'Experimental / Consola portátil',
    status: 'Prototipo jugable en 3DS',
    repo: 'https://github.com/Ori31/JuegoGameJam',
    repoShort: 'Ori31/JuegoGameJam',
    summary:
      'Desarrollo de software y videojuegos caseros para la consola portátil Nintendo 3DS utilizando Lovebrew, LovePotion y scripts en Lua. Implementa las mecánicas básicas de una novela visual para comprender cómo se desarrolla en 3DS.',
    highlights: [
      'Aprovecha las dos pantallas de la Nintendo 3DS: narrativa e ilustración arriba, opciones interactivas abajo.',
      'Sistema ligero en Lua para avanzar diálogos, cambiar escenas y ramificar decisiones.',
      'Empaquetado con Lovebrew para probarse directamente en hardware/emulador de 3DS.',
    ],
    previewTitle: 'doble pantalla — lovepotion lua (3ds)',
    previewLines: [
      '-- Renderizado por pantalla en Nintendo 3DS',
      'pantalla superior (400x240) -> escena + caja de diálogo',
      'pantalla inferior (320x240) -> botones de decisión',
      'controles: cruceta / botón A para avanzar texto',
    ],
  },
  {
    id: 'pokemon-poo',
    title: 'Proyecto Pokémon',
    stack: 'Java · POO',
    category: 'java',
    origin: 'Proyecto final universitario (equipo)',
    status: 'Completado',
    repo: 'https://github.com/Josspoot/POKEMON_ProyectoFinal',
    repoShort: 'Josspoot/POKEMON_ProyectoFinal',
    summary:
      'Proyecto escolar en el que pusimos a prueba nuestros conocimientos en Java y Programación Orientada a Objetos mediante clases abstractas, interfaces, herencia, polimorfismo y excepciones personalizadas.',
    highlights: [
      'Jerarquía de clases para criaturas, tipos elementales y movimientos de combate.',
      'Uso de interfaces para contratos de ataque/estado y manejo propio de errores durante turnos.',
      'Desarrollado en equipo coordinando cambios con Git y GitHub.',
    ],
    previewTitle: 'arquitectura poo — java',
    previewLines: [
      'src/',
      '├─ modelo/Pokemon.java        (clase abstracta base)',
      '├─ interfaces/Combatiente.java (acciones de turno)',
      '├─ excepciones/CombateException.java',
      '└─ logica/MotorBatalla.java   (control de combate)',
    ],
  },
  {
    id: 'casino-java',
    title: 'Casino Java',
    stack: 'Java · CLI',
    category: 'java',
    origin: 'Universidad (colaborativo)',
    status: 'En consola (GUI planeada)',
    repo: 'https://github.com/Ori31/CasinoTec',
    repoShort: 'Ori31/CasinoTec',
    summary:
      'Colección de minijuegos hechos junto con compañeros de la universidad para llevar a la práctica lo aprendido en clase con Java. Actualmente funciona en consola con la meta de migrarlo a interfaz gráfica.',
    highlights: [
      'Incluye varios juegos clásicos integrados bajo un mismo menú y sistema de saldo.',
      'Lógica separada por juego para facilitar la futura transición de consola a ventana gráfica (Swing/JavaFX).',
      'Práctica colaborativa de control de flujo, validaciones de entrada y arreglos en Java.',
    ],
    previewTitle: 'menú en consola — casinotec',
    previewLines: [
      '$ java -jar CasinoTec.jar',
      '=== CASINO TEC (MODO CONSOLA) ===',
      '[1] Blackjack    [2] Ruleta',
      '[3] Dados        [0] Salir',
      'Saldo actual: 500 fichas | Elige juego: _',
    ],
  },
  {
    id: 'calculadora-js',
    title: 'Calculadora',
    stack: 'JavaScript · HTML · CSS',
    category: 'js',
    origin: 'Práctica personal',
    status: 'Completado',
    repo: 'https://github.com/Ori31/Calculadora',
    repoShort: 'Ori31/Calculadora',
    summary:
      'Calculadora básica hecha con JavaScript puro que busca parecerse visualmente a las calculadoras sencillas de mano que te encuentras en el centro, papelerías o tienditas.',
    highlights: [
      'Diseño inspirado en calculadoras físicas de bolsillo con pantalla clásica y botonera directa.',
      'Manejo de eventos de botones, encadenamiento de operaciones y captura de errores de sintaxis.',
      'Construida sin librerías externas como ejercicio de repaso de DOM y CSS.',
    ],
    previewTitle: 'componentes — calculadora web',
    previewLines: [
      'index.html  -> carcasa y matriz de botones',
      'style.css   -> acabado tipo calculadora física de bolsillo',
      'script.js   -> lectura de entradas, evaluación y reset',
    ],
  },
  {
    id: 'multiutilidades',
    title: 'Multiutilidades',
    stack: 'Java · En reescritura',
    category: 'java',
    origin: 'Laboratorio personal',
    status: 'Rehaciendo estructura',
    repo: 'https://github.com/Ori31/Multiutilidades',
    repoShort: 'Ori31/Multiutilidades',
    summary:
      'Conjunto de programas y utilidades donde practico mis habilidades en Java para resolver problemas cotidianos de mi día a día. Por detalles técnicos lo ando rehaciendo con código más limpio.',
    highlights: [
      'Reúne pequeños módulos utilitarios para cálculos rápidos, conversión de datos y ejercicios personales.',
      'En proceso de reescritura para ordenar paquetes y aplicar mejores prácticas vistas recientemente.',
    ],
    previewTitle: 'estado del repositorio — rama rewrite',
    previewLines: [
      'Multiutilidades/',
      '├─ src/Main.java        (menú lanzador en refactorización)',
      '└─ src/utilidades/      (módulos separados por tarea)',
      'Estado: reorganizando clases y limpiando código anterior',
    ],
  },
];

export const PROJECT_FILTERS = [
  { id: 'all', label: 'Todos (7)' },
  { id: 'sec', label: 'Bash' },
  { id: 'java', label: 'Java' },
  { id: 'js', label: 'JS / Electron' },
  { id: 'games', label: 'Lua / 3DS' },
];

export const CERTIFICATES = [
  {
    id: 'ibm-linux-shell',
    title: 'Hands-on Introduction to Linux Commands and Shell Scripting',
    shortTitle: 'Linux Commands & Shell Scripting',
    issuer: 'IBM · Coursera',
    date: 'Julio 2026',
    credentialId: 'J4T9NB45IX2B',
    verifyUrl: 'https://coursera.org/verify/J4T9NB45IX2B',
    category: 'linux',
    kind: 'document',
    topics: 'Navegación en GNU/Linux, permisos, tuberías, filtros de texto y automatización mediante scripts en Bash.',
    image: 'img/Certificados/PDF.js viewer_page-0001.jpg',
  },
  {
    id: 'hackermentor-ethical',
    title: 'Curso Ciberseguridad y Ethical Hacking (8 horas)',
    shortTitle: 'Ciberseguridad y Ethical Hacking',
    issuer: 'Hacker Mentor',
    date: 'Octubre 2025',
    credentialId: 'f4c6254f-f164',
    category: 'sec',
    kind: 'document',
    topics: 'Fundamentos de hacking ético, fases de reconocimiento, análisis de vulnerabilidades y buenas prácticas defensivas.',
    image: 'img/f4c6254f-f164-4003-8fc3-ecb7fbb98b5f_page-0001.jpg',
  },
  {
    id: 'ibm-cyber-fundamentals',
    title: 'Cybersecurity Fundamentals',
    shortTitle: 'Cybersecurity Fundamentals',
    issuer: 'IBM SkillsBuild',
    date: 'Badge oficial',
    category: 'sec',
    kind: 'badge',
    topics: 'Amenazas comunes, tríada CIA, criptografía básica, control de accesos y respuesta ante incidentes.',
    image: 'img/Certificados/cybersecurity-fundamentals.png',
  },
  {
    id: 'cisco-intro-cyber',
    title: 'Introduction to Cybersecurity',
    shortTitle: 'Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    date: 'Badge oficial',
    category: 'sec',
    kind: 'badge',
    topics: 'Seguridad en redes, protección de datos, vectores de ataque frecuentes y defensa de infraestructuras.',
    image: 'img/I2CS__1_.png',
  },
  {
    id: 'aws-cloud-foundations',
    title: 'AWS Academy Graduate — Cloud Foundations',
    shortTitle: 'AWS Cloud Foundations',
    issuer: 'AWS Academy',
    date: 'Badge oficial',
    category: 'cloud',
    kind: 'badge',
    topics: 'Conceptos centrales de nube en AWS, seguridad IAM, cómputo EC2, almacenamiento S3, redes VPC y costos.',
    image: 'img/Certificados/aws-academy-graduate-cloud-foundations-training-bad(1).png',
  },
  {
    id: 'aws-cloud-operations',
    title: 'AWS Academy Graduate — Cloud Operations',
    shortTitle: 'AWS Cloud Operations',
    issuer: 'AWS Academy',
    date: 'Badge oficial',
    category: 'cloud',
    kind: 'badge',
    topics: 'Operación, monitoreo, automatización de despliegues, alta disponibilidad y administración de recursos en AWS.',
    image: 'img/Certificados/aws-academy-graduate-cloud-operations-training-badg.png',
  },
  {
    id: 'hackerrank-java-basic',
    title: 'Java (Basic) Skill Certification',
    shortTitle: 'Java (Basic)',
    issuer: 'HackerRank',
    date: 'Abril 2026',
    credentialId: '13CFAC597FFA',
    category: 'java',
    kind: 'document',
    topics: 'Evaluación práctica cronometrada sobre sintaxis de Java, clases, estructuras de control, cadenas y colecciones.',
    image: 'img/certificadoJava.png',
  },
  {
    id: 'sololearn-java-intermediate',
    title: 'Java Intermediate',
    shortTitle: 'Java Intermedio',
    issuer: 'Sololearn',
    date: 'Mayo 2026',
    credentialId: 'CC-UPDC90LR',
    category: 'java',
    kind: 'document',
    topics: 'Programación orientada a objetos avanzada, manejo de excepciones, colecciones genéricas, archivos e hilos básicos.',
    image: 'img/Certificados/f76587d7-ff9e-4e7d-89a4-ccc24ba37351.png',
  },
];

export const CERT_FILTERS = [
  { id: 'all', label: 'Todos (8)' },
  { id: 'sec', label: 'Seguridad' },
  { id: 'cloud', label: 'AWS' },
  { id: 'java', label: 'Java' },
  { id: 'linux', label: 'Linux' },
];

export const CERTS_IN_PROGRESS = [
  { title: 'Cybersecurity Essentials', detail: 'Redes y defensa activa' },
  { title: 'Google Cloud Cybersecurity', detail: 'Seguridad en entornos cloud' },
];

export const TRAJECTORY = [
  {
    id: 'global-game-jam',
    label: 'Global Game Jam',
    sub: 'Game Jam · Unity',
    title: 'Global Game Jam',
    role: 'Lógica de diálogos, decisiones y narrativa interactiva en Unity',
    description:
      'Participación presencial en la Global Game Jam desarrollando el sistema de diálogos ramificados y toma de decisiones dentro del motor Unity, apostando por narrativa interactiva y estética experimental.',
    highlights: [
      'Implementación rápida bajo límite de tiempo trabajando en equipo multidisciplinario.',
      'Estructuración de estados de conversación y consecuencias según elecciones del jugador.',
    ],
    image: 'img/1770236229385.jpeg',
    caption: 'Sesión de trabajo durante la Global Game Jam',
  },
  {
    id: 'invent-for-the-planet',
    label: 'Invent for the Planet',
    sub: 'Evento internacional',
    title: 'Invent for the Planet',
    role: 'Análisis de datos técnicos y presentación · Tecnológico de Software',
    description:
      'Diseño colaborativo de un sistema circular de materiales centrado en el hogar: elaboramos una propuesta para transformar desechos textiles en materiales útiles para construcción.',
    highlights: [
      'Análisis de datos técnicos para sustentar las propiedades y factibilidad del material propuesto.',
      'Desarrollo y exposición de la presentación final enfocada en viabilidad comercial e impacto ambiental.',
    ],
    image: 'img/1772488934514.jpeg',
    caption: 'Reconocimientos de Invent for the Planet en el Tecnológico de Software',
  },
  {
    id: 'tec-software',
    label: 'Tecnológico de Software',
    sub: 'Formación actual',
    title: 'Tecnológico de Software',
    role: 'Estudiante de la carrera de Desarrollo de Software',
    description:
      'Formación universitaria enfocada en construcción de software, algoritmos, programación orientada a objetos y arquitectura de aplicaciones, complementada con estudio autodidacta en ciberseguridad y Linux.',
    highlights: [
      'Desarrollo backend con Java (Spring) y .NET aplicando arquitectura MVC y diseño de APIs.',
      'Algoritmos clásicos, estructuras de datos y trabajo colaborativo con Git y GitHub.',
      'Fortalecimiento constante de inglés técnico y certificaciones en seguridad e infraestructura cloud.',
    ],
    focusGrid: [
      { k: 'Semestre / enfoque', v: 'Backend, POO, estructuras de datos y redes' },
      { k: 'Stack académico', v: 'Java, Spring, C# / .NET, JavaScript, SQL' },
      { k: 'Laboratorio propio', v: 'Arch Linux, Bash, Nmap, máquinas de práctica' },
      { k: 'Meta profesional', v: 'Desarrollo seguro, pentesting e infraestructura' },
    ],
  },
];

export const TRAJECTORY_SUMMARY = [
  { k: 'Repositorios públicos', v: '7 proyectos' },
  { k: 'Certificados obtenidos', v: '8 constancias' },
  { k: 'En progreso', v: '2 certificaciones' },
  { k: 'Sistema de diario', v: 'Arch Linux' },
];

export const DIARY_ENTRIES = [
  {
    id: '2026-12-05',
    date: '05/12/2026',
    topic: 'backend',
    topicLabel: 'Backend · .NET & Spring',
    text: 'Durante estas semanas empecé a aprender sobre .NET y Java con Spring; esto me está ayudando bastante a aterrizar temas como APIs y el patrón MVC.',
  },
  {
    id: '2026-05-01',
    date: 'Feb – May 2026',
    topic: 'uni',
    topicLabel: 'Universidad & certificados',
    text: 'Estos meses me centré en las clases de la universidad y en mejorar mi inglés; de igual manera empecé a realizar certificados sobre distintas tecnologías.',
  },
  {
    id: '2026-01-04',
    date: '04/01/2026',
    topic: 'linux',
    topicLabel: 'Arch Linux',
    text: 'Tuve unos problemas con mi Arch Linux por lo que tuve que hacer una reinstalación completa del sistema, pero gracias a que subo mis proyectos a GitHub no perdí lo que traía en proceso.',
  },
  {
    id: '2025-12-30',
    date: '30/12/2025',
    topic: 'proyectos',
    topicLabel: 'Diseño CSS',
    text: 'Modifiqué completamente el estilo del CSS de mi página y añadí otra columna de información para aprovechar mejor el formato.',
  },
  {
    id: '2025-12-28',
    date: '28/12/2025',
    topic: 'proyectos',
    topicLabel: 'JavaScript',
    text: 'El último proyecto que hice fue una calculadora en JavaScript; el proyecto me sirvió como repaso del DOM y pude experimentar con métodos como eval.',
  },
  {
    id: '2025-12-11',
    date: '11/12/2025',
    topic: 'uni',
    topicLabel: 'Git & GitHub Pages',
    text: 'Estuve concentrado en pasar las materias de la uni y de paso aprendí a usar muchísimo mejor GitHub y GitHub Pages, subiendo varios proyectos para armar mi portafolio.',
  },
  {
    id: '2025-11-21',
    date: '21/11/2025',
    topic: 'proyectos',
    topicLabel: 'ElectronJS',
    text: 'Tuve un muy buen avance con un proyecto personal: un reproductor MP3 de escritorio hecho con Electron. Me divirtió bastante hacerlo, casi no me dio problemas y aprendí mucho de JavaScript.',
  },
  {
    id: '2025-11-07',
    date: '07/11/2025',
    topic: 'uni',
    topicLabel: 'Algoritmos y arreglos',
    text: 'Día tranquilo en la universidad. En programación estructurada trabajamos con arreglos y métodos clásicos de búsqueda y ordenamiento: bubble sort, quicksort y búsqueda binaria.',
  },
];

export const DIARY_FILTERS = [
  { id: 'all', label: 'Todas (8)' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'linux', label: 'Arch Linux' },
  { id: 'backend', label: 'Backend' },
  { id: 'uni', label: 'Universidad' },
];

export const REFERENCES = [
  {
    id: 'zato',
    label: 'Z.A.T.O.',
    kind: 'Novela visual indie',
    title: 'Z.A.T.O. // I Love the World and Everything In It',
    meta: 'Novela visual · Soundtrack en el reproductor lateral',
    image: 'img/37a0f8e74137e7622cdbb03bae36bd84.jpg',
    note: 'De lejos mi novela visual favorita. Me agrada muchísimo su ambientación; la forma en que combina música, arte y narración encaja perfecto con la historia que cuenta.',
    extra:
      'La pista que puedes reproducir aquí mismo en la columna izquierda ("03. Let\'s Have A Good Day") forma parte de su banda sonora y acompaña toda la estética del portafolio.',
    hasMusicCue: true,
  },
  {
    id: 'lain',
    label: 'Serial Experiments Lain',
    kind: 'Anime · 1998',
    title: 'Serial Experiments Lain',
    meta: 'Dirección: Ryutaro Nakamura · Guion: Chiaki J. Konaka',
    image: 'img/lain-serial-experiments-lain.gif',
    note: 'Me parece sumamente interesante el concepto de la red (la Wired) y la identidad digital que abarca; siento que estuvo muy adelantado para la época en la que salió.',
    extra:
      'Su estética de monitores CRT, cables, ruido estático y páginas personales de finales de los noventa es una referencia directa para el fondo y estilo de este sitio.',
  },
  {
    id: 'monster',
    label: 'Monster',
    kind: 'Anime / Manga',
    title: 'Monster',
    meta: 'Obra de Naoki Urasawa · Thriller psicológico',
    image: 'img/monster.jpg',
    note: 'Trata sobre el Dr. Tenma, un neurocirujano que salva la vida de un niño que termina siendo un asesino en serie; toda la trama gira en torno a las consecuencias de esa decisión.',
    extra:
      'Es de mis historias favoritas por cómo construye a sus personajes secundarios y plantea dilemas éticos sin respuestas fáciles.',
  },
  {
    id: 'manga-games',
    label: 'Manga y consolas',
    kind: 'Lectura y hardware',
    title: 'Manga, novelas visuales y consolas portátiles',
    meta: 'Pasatiempos fuera del código y homebrew en 3DS',
    image: 'img/f8d270a53b169510abb185970a456eee.jpg',
    note: 'Fuera de clases y de la terminal paso buen rato leyendo manga, probando novelas visuales independientes y experimentando con consolas portátiles.',
    extra:
      'Esa curiosidad por cómo funcionan las consolas por dentro fue lo que me llevó a programar mi propio prototipo homebrew en Lua para Nintendo 3DS.',
  },
];

export const EXTRA_HOBBIES = [
  'Personalización (ricing) y scripts en Arch Linux',
  'Soundtracks de novelas visuales y juegos indie',
  'Cacharrear con consolas portátiles y emulación',
  'Participar en game jams y eventos universitarios',
];

export const CONTACT_TOPICS = [
  'Prácticas o estancia profesional',
  'Colaboración en proyecto o repo',
  'Ciberseguridad / Linux',
  'Consulta general',
];
