import type { Category, FollowUp, Question, Story } from './types'

export const categories: Category[] = [
  {
    slug: 'storia-aziendale',
    title: { it: 'Storia aziendale', es: 'Historia empresarial' },
    shortTitle: { it: 'Storia aziendale', es: 'Historia empresarial' },
    description: {
      it: 'Le svolte che hanno trasformato una fabbrica in un progetto di società.',
      es: 'Los cambios que transformaron una fábrica en un proyecto de sociedad.'
    },
    previewQuestion: {
      it: "Come un'impresa diventa parte della storia italiana?",
      es: '¿Cómo una empresa se convierte en parte de la historia italiana?'
    },
    color: '#ff7a00',
    legacyThemes: { it: 'Storia aziendale', es: 'Historia empresarial' },
    status: 'preview',
    questionIds: [],
    position: { x: 45.18, y: 12.05 }
  },
  {
    slug: 'tecnologia',
    title: { it: 'Tecnologia', es: 'Tecnología' },
    shortTitle: { it: 'Tecnologia', es: 'Tecnología' },
    description: {
      it: 'Macchine, tecnologie e gesti quotidiani che hanno reso il futuro utilizzabile.',
      es: 'Máquinas, tecnologías y gestos cotidianos que hicieron utilizable el futuro.'
    },
    previewQuestion: {
      it: 'Quando una macchina cambia il modo di pensare?',
      es: '¿Cuándo una máquina cambia la forma de pensar?'
    },
    color: '#ff2b1b',
    legacyThemes: { it: 'Tecnologia', es: 'Tecnología' },
    status: 'preview',
    questionIds: [],
    position: { x: 60.7, y: 13.09 }
  },
  {
    slug: 'pubblicita-design',
    title: { it: 'Pubblicità e design', es: 'Publicidad y diseño' },
    shortTitle: { it: 'Pubblicità e design', es: 'Publicidad y diseño' },
    description: {
      it: 'La forma, la grafica e le parole con cui Olivetti ha costruito un linguaggio riconoscibile.',
      es: 'La forma, la gráfica y las palabras con las que Olivetti construyó un lenguaje reconocible.'
    },
    previewQuestion: {
      it: 'Come il design diventa linguaggio?',
      es: '¿Cómo el diseño se convierte en lenguaje?'
    },
    color: '#00bca9',
    legacyThemes: { it: 'Pubblicità e design', es: 'Publicidad y diseño' },
    status: 'preview',
    questionIds: [],
    position: { x: 32.5, y: 29.76 }
  },
  {
    slug: 'architettura',
    title: { it: 'Architettura', es: 'Arquitectura' },
    shortTitle: { it: 'Architettura', es: 'Arquitectura' },
    description: {
      it: "Edifici, fabbriche e negozi come espressione visibile di un'idea d'impresa.",
      es: 'Edificios, fábricas y tiendas como expresión visible de una idea de empresa.'
    },
    previewQuestion: {
      it: "Come l'architettura comunica una visione?",
      es: '¿Cómo comunica una visión la arquitectura?'
    },
    color: '#f20574',
    legacyThemes: { it: 'Architettura', es: 'Arquitectura' },
    status: 'complete',
    questionIds: ['costruisce-luoghi', 'architettura-visione'],
    position: { x: 73.04, y: 33.22 }
  },
  {
    slug: 'prodotti',
    title: { it: 'Prodotti', es: 'Productos' },
    shortTitle: { it: 'Prodotti', es: 'Productos' },
    description: {
      it: 'Macchine e oggetti che hanno portato il progetto Olivetti nella vita quotidiana.',
      es: 'Máquinas y objetos que llevaron el proyecto Olivetti a la vida cotidiana.'
    },
    previewQuestion: {
      it: 'Quando un prodotto cambia il modo di pensare?',
      es: '¿Cuándo un producto cambia la forma de pensar?'
    },
    color: '#8256c5',
    legacyThemes: { it: 'Prodotti', es: 'Productos' },
    status: 'preview',
    questionIds: [],
    position: { x: 28.89, y: 59.02 }
  },
  {
    slug: 'attivita-sociali',
    title: { it: 'Attività sociali', es: 'Actividades sociales' },
    shortTitle: { it: 'Attività sociali', es: 'Actividades sociales' },
    description: {
      it: 'Servizi e comunità osservati come parte di un unico ecosistema umano.',
      es: 'Servicios y comunidad observados como parte de un único ecosistema humano.'
    },
    previewQuestion: {
      it: "Come un'impresa si prende cura della propria comunità?",
      es: '¿Cómo cuida una empresa de su comunidad?'
    },
    color: '#ffbf00',
    legacyThemes: { it: 'Attività sociali', es: 'Actividades sociales' },
    status: 'preview',
    questionIds: [],
    position: { x: 74.57, y: 62.54 }
  },
  {
    slug: 'personaggi',
    title: { it: 'Personaggi', es: 'Personajes' },
    shortTitle: { it: 'Personaggi', es: 'Personajes' },
    description: {
      it: 'Le persone che hanno dato forma alle idee, ai luoghi e alla cultura Olivetti.',
      es: 'Las personas que dieron forma a las ideas, los lugares y la cultura Olivetti.'
    },
    previewQuestion: {
      it: 'Chi ha trasformato una fabbrica in un progetto di società?',
      es: '¿Quién transformó una fábrica en un proyecto de sociedad?'
    },
    color: '#ff4a13',
    legacyThemes: { it: 'Personaggi', es: 'Personajes' },
    status: 'preview',
    questionIds: [],
    position: { x: 36.3, y: 86.8 }
  },
  {
    slug: 'iniziative-culturali',
    title: { it: 'Iniziative culturali', es: 'Iniciativas culturales' },
    shortTitle: { it: 'Iniziative culturali', es: 'Iniciativas culturales' },
    description: {
      it: "Mostre, editoria e iniziative che mettono l'impresa in dialogo con il territorio.",
      es: 'Exposiciones, edición e iniciativas que ponen la empresa en diálogo con el territorio.'
    },
    previewQuestion: {
      it: "Perché un'impresa investe in cultura?",
      es: '¿Por qué una empresa invierte en cultura?'
    },
    color: '#19b43d',
    legacyThemes: { it: 'Iniziative culturali', es: 'Iniciativas culturales' },
    status: 'preview',
    questionIds: [],
    position: { x: 65.8, y: 87.9 }
  },
  {
    slug: 'lavoro',
    title: { it: 'Lavoro', es: 'Trabajo' },
    shortTitle: { it: 'Lavoro', es: 'Trabajo' },
    description: {
      it: 'La fabbrica e i suoi spazi osservati come un ecosistema di relazioni.',
      es: 'La fábrica y sus espacios observados como un ecosistema de relaciones.'
    },
    previewQuestion: {
      it: 'Come gli spazi influenzano il lavoro?',
      es: '¿Cómo influyen los espacios en el trabajo?'
    },
    color: '#008ee8',
    legacyThemes: { it: 'Lavoro', es: 'Trabajo' },
    status: 'preview',
    questionIds: [],
    position: { x: 51.33, y: 98.18 }
  }
]

export const questions: Question[] = [
  {
    id: 'costruisce-luoghi',
    categorySlug: 'architettura',
    prompt: {
      it: "Come costruisce un'impresa i propri luoghi?",
      es: '¿Cómo construye una empresa sus propios espacios?'
    },
    introduction: {
      it: 'Dalle officine di Ivrea ai negozi internazionali: sei architetture mostrano come produzione, ricerca e rappresentazione richiedano spazi diversi.',
      es: 'De los talleres de Ivrea a las tiendas internacionales: seis arquitecturas muestran cómo producción, investigación y representación requieren espacios distintos.'
    },
    storyIds: [
      'officine-ico',
      'centro-studi',
      'palazzo-uffici',
      'negozio-san-marco',
      'quinta-strada',
      'parigi'
    ]
  },
  {
    id: 'architettura-visione',
    categorySlug: 'architettura',
    prompt: {
      it: "Come l'architettura comunica una visione?",
      es: '¿Cómo comunica una visión la arquitectura?'
    },
    introduction: {
      it: 'Sei racconti mostrano come fabbriche, uffici e negozi abbiano dato forma pubblica ai valori Olivetti.',
      es: 'Seis relatos muestran cómo fábricas, oficinas y tiendas dieron forma pública a los valores de Olivetti.'
    },
    storyIds: [
      'negozio-san-marco',
      'quinta-strada',
      'parigi',
      'palazzo-uffici',
      'officine-ico',
      'centro-studi',
    ]
  }
]

const demoCredit = {
  it: 'Fonte e immagini: Associazione Archivio Storico Olivetti · Storia Olivetti. Uso autorizzato per questa demo.',
  es: 'Fuente e imágenes: Associazione Archivio Storico Olivetti · Storia Olivetti. Uso autorizado para esta demo.'
}

export const stories: Story[] = [
  {
    id: 'officine-ico',
    categorySlugs: ['architettura', 'lavoro', 'attivita-sociali', 'storia-aziendale', 'personaggi'],
    title: { it: 'Officine ICO: una fabbrica che cambia Ivrea', es: 'Talleres ICO: una fábrica que transforma Ivrea' },
    eyebrow: { it: 'Ivrea · 1896–1958', es: 'Ivrea · 1896–1958' },
    abstract: {
      it: 'Dal nucleo in mattoni rossi agli ampliamenti vetrati, la fabbrica cresce lungo via Jervis e diventa parte del paesaggio urbano.',
      es: 'Del núcleo de ladrillo rojo a las ampliaciones acristaladas, la fábrica crece a lo largo de la vía Jervis y se integra en el paisaje urbano.'
    },
    quote: {
      it: 'Luce, spazio e produzione vengono progettati insieme per costruire una fabbrica a misura d’uomo.',
      es: 'Luz, espacio y producción se diseñan juntos para construir una fábrica a escala humana.'
    },
    paragraphs: {
      it: [
        'Il primo edificio nasce nel 1896 e dal 1908 ospita la società fondata da Camillo Olivetti. In circa sessant’anni il complesso si estende per quasi un chilometro.',
        'Con Figini e Pollini, dagli anni Trenta gli ampliamenti introducono finestre a nastro, grandi spazi di lavoro e una facciata vetrata che diventa il segno unitario delle Officine.'
      ],
      es: [
        'El primer edificio nace en 1896 y desde 1908 alberga la sociedad fundada por Camillo Olivetti. En unos sesenta años el conjunto se extiende casi un kilómetro.',
        'Con Figini y Pollini, desde los años treinta las ampliaciones incorporan ventanas corridas, grandes espacios de trabajo y una fachada acristalada que unifica los talleres.'
      ]
    },
    duration: 105,
    format: 'timeline',
    hero: `${import.meta.env.BASE_URL}media/storia/officine-01.jpg`,
    gallery: [
      `${import.meta.env.BASE_URL}media/storia/officine-01.jpg`,
      `${import.meta.env.BASE_URL}media/storia/officine-02.jpg`,
      `${import.meta.env.BASE_URL}media/storia/officine-03.jpg`,
      `${import.meta.env.BASE_URL}media/storia/officine-04.jpg`
    ],
    timeline: [
      {
        year: '1896–1908',
        title: { it: 'La fabbrica in mattoni rossi', es: 'La fábrica de ladrillo rojo' },
        text: { it: 'Il primo nucleo industriale diventa la sede della nuova società Olivetti.', es: 'El primer núcleo industrial se convierte en la sede de la nueva sociedad Olivetti.' }
      },
      {
        year: '1934–1940',
        title: { it: 'Tre ampliamenti moderni', es: 'Tres ampliaciones modernas' },
        text: { it: 'Figini e Pollini introducono luce, flessibilità e una lunga parete vetrata.', es: 'Figini y Pollini incorporan luz, flexibilidad y una larga fachada acristalada.' }
      },
      {
        year: '1956–1958',
        title: { it: 'La Nuova ICO', es: 'La Nueva ICO' },
        text: { it: 'La fabbrica distingue i cicli produttivi e completa il fronte di via Jervis.', es: 'La fábrica diferencia los ciclos productivos y completa el frente de la vía Jervis.' }
      },
      {
        year: '2018',
        title: { it: 'Patrimonio mondiale', es: 'Patrimonio mundial' },
        text: { it: 'Il sistema degli edifici olivettiani di Ivrea viene riconosciuto dall’UNESCO.', es: 'El sistema de edificios de Olivetti en Ivrea es reconocido por la UNESCO.' }
      }
    ],
    credit: demoCredit,
    sourceUrl: 'https://www.storiaolivetti.it/articolo/44-le-officine-olivetti-a-ivrea-1896-1958/',
    sourceTitle: { it: 'Le officine Olivetti a Ivrea: 1896-1958', es: 'Los talleres Olivetti en Ivrea: 1896-1958' },
    rightsStatus: 'licensed-demo',
    relatedStoryIds: ['centro-studi', 'palazzo-uffici']
  },
  {
    id: 'centro-studi',
    categorySlugs: ['architettura', 'prodotti', 'tecnologia'],
    title: { it: 'La casa blu della ricerca', es: 'La casa azul de la investigación' },
    eyebrow: { it: 'Ivrea · Centro Studi ed Esperienze', es: 'Ivrea · Centro de Estudios y Experiencias' },
    abstract: {
      it: 'Aperto nel 1955, l’edificio di Eduardo Vittoria separa il tempo della ricerca dal ritmo della produzione.',
      es: 'Inaugurado en 1955, el edificio de Eduardo Vittoria separa el tiempo de la investigación del ritmo de la producción.'
    },
    quote: {
      it: 'Quattro ali asimmetriche e un rivestimento azzurro rendono visibile l’idea di sperimentazione.',
      es: 'Cuatro alas asimétricas y un revestimiento azul hacen visible la idea de experimentación.'
    },
    paragraphs: {
      it: [
        'Nel 1951 Adriano Olivetti affida al giovane Eduardo Vittoria una sede specifica per organizzare studi e ricerche lontano dai ritmi della fabbrica.',
        'La costruzione si articola intorno a un nucleo centrale. Le quattro ali, diverse tra loro, corrispondono alle principali linee di prodotto del periodo.'
      ],
      es: [
        'En 1951 Adriano Olivetti encarga al joven Eduardo Vittoria una sede específica para organizar estudios e investigaciones lejos del ritmo de la fábrica.',
        'La construcción se articula alrededor de un núcleo central. Las cuatro alas, distintas entre sí, corresponden a las principales líneas de producto del período.'
      ]
    },
    duration: 75,
    format: 'audio',
    hero: `${import.meta.env.BASE_URL}media/storia/centro-01.jpg`,
    gallery: [`${import.meta.env.BASE_URL}media/storia/centro-01.jpg`, `${import.meta.env.BASE_URL}media/storia/centro-02.jpg`, `${import.meta.env.BASE_URL}media/storia/centro-03.jpg`, `${import.meta.env.BASE_URL}media/storia/centro-04.jpg`],
    transcript: {
      it: 'Nel 1955 apre a Ivrea la “casa blu”. La ricerca trova uno spazio autonomo, articolato in quattro bracci intorno a una scala centrale, dove le diverse competenze possono incontrarsi.',
      es: 'En 1955 abre en Ivrea la “casa azul”. La investigación encuentra un espacio autónomo, articulado en cuatro brazos alrededor de una escalera central, donde pueden encontrarse distintas competencias.'
    },
    credit: demoCredit,
    sourceUrl: 'https://www.storiaolivetti.it/articolo/4-la-palazzina-del-centro-studi-ed-esperienze-a-iv/',
    sourceTitle: { it: 'La palazzina del Centro Studi ed Esperienze a Ivrea', es: 'El edificio del Centro de Estudios y Experiencias en Ivrea' },
    rightsStatus: 'licensed-demo',
    relatedStoryIds: ['officine-ico', 'palazzo-uffici']
  },
  {
    id: 'palazzo-uffici',
    categorySlugs: ['architettura', 'storia-aziendale', 'personaggi'],
    title: { it: 'Palazzo Uffici: una sede nel paesaggio', es: 'Palacio de Oficinas: una sede en el paisaje' },
    eyebrow: { it: 'Ivrea · Montenavale', es: 'Ivrea · Montenavale' },
    abstract: {
      it: 'Tre ali disposte a 120 gradi partono da un nucleo esagonale: una geometria pensata per collegare uffici e paesaggio.',
      es: 'Tres alas dispuestas a 120 grados parten de un núcleo hexagonal: una geometría pensada para conectar oficinas y paisaje.'
    },
    quote: {
      it: 'Il grande scalone centrale funziona come una piazza: raccorda le ali e favorisce gli incontri.',
      es: 'La gran escalera central funciona como una plaza: conecta las alas y favorece los encuentros.'
    },
    paragraphs: {
      it: [
        'Nel 1960 Bernasconi, Fiocchi e Nizzoli progettano una sede capace di accogliere almeno duemila persone e di adattarsi al cambiamento degli uffici.',
        'L’edificio si inserisce in quasi ottantamila metri quadrati di prato e bosco. Le fasce vetrate portano luce naturale negli ambienti di lavoro.'
      ],
      es: [
        'En 1960 Bernasconi, Fiocchi y Nizzoli proyectan una sede capaz de acoger al menos a dos mil personas y adaptarse a los cambios de las oficinas.',
        'El edificio se integra en casi ochenta mil metros cuadrados de prados y bosque. Las franjas acristaladas llevan luz natural a los espacios de trabajo.'
      ]
    },
    duration: 80,
    format: 'image',
    hero: `${import.meta.env.BASE_URL}media/storia/palazzo-01.jpg`,
    gallery: [`${import.meta.env.BASE_URL}media/storia/palazzo-01.jpg`, `${import.meta.env.BASE_URL}media/storia/palazzo-02.jpg`, `${import.meta.env.BASE_URL}media/storia/palazzo-03.jpg`, `${import.meta.env.BASE_URL}media/storia/palazzo-04.jpg`],
    credit: demoCredit,
    sourceUrl: 'https://www.storiaolivetti.it/articolo/46-la-sede-centrale-dellolivetti-il-palazzo-uffici/',
    sourceTitle: { it: 'La sede centrale dell’Olivetti: il Palazzo Uffici a Ivrea', es: 'La sede central de Olivetti: el Palacio de Oficinas en Ivrea' },
    rightsStatus: 'licensed-demo',
    relatedStoryIds: ['officine-ico', 'centro-studi']
  },
  {
    id: 'negozio-san-marco',
    categorySlugs: ['architettura', 'pubblicita-design'],
    title: { it: 'San Marco: arte, tecnologia e dettaglio', es: 'San Marcos: arte, tecnología y detalle' },
    eyebrow: { it: 'Venezia · 1958', es: 'Venecia · 1958' },
    abstract: {
      it: 'Carlo Scarpa trasforma un piccolo spazio sotto le Procuratie Vecchie in un dialogo tra macchine moderne e storia di Venezia.',
      es: 'Carlo Scarpa transforma un pequeño espacio bajo las Procuratie Vecchie en un diálogo entre máquinas modernas y la historia de Venecia.'
    },
    quote: {
      it: 'Pietra, legno, vetro, mosaico, acqua e scultura costruiscono un’unica esperienza.',
      es: 'Piedra, madera, vidrio, mosaico, agua y escultura construyen una única experiencia.'
    },
    paragraphs: {
      it: [
        'Nel 1957 Adriano Olivetti affida a Scarpa il progetto del negozio. L’inaugurazione avviene l’anno successivo, nel cuore di piazza San Marco.',
        'Il percorso mette in relazione la vetrina, la scultura di Alberto Viani, la scala e le balconate. Ogni dettaglio guida lo sguardo e modifica la percezione dello spazio.'
      ],
      es: [
        'En 1957 Adriano Olivetti encarga a Scarpa el proyecto de la tienda. Se inaugura al año siguiente, en el corazón de la plaza de San Marcos.',
        'El recorrido relaciona el escaparate, la escultura de Alberto Viani, la escalera y los balcones. Cada detalle guía la mirada y modifica la percepción del espacio.'
      ]
    },
    duration: 90,
    format: 'gallery',
    hero: `${import.meta.env.BASE_URL}media/storia/san-marco-01.jpg`,
    gallery: [`${import.meta.env.BASE_URL}media/storia/san-marco-01.jpg`, `${import.meta.env.BASE_URL}media/storia/san-marco-02.jpg`, `${import.meta.env.BASE_URL}media/storia/san-marco-03.jpg`, `${import.meta.env.BASE_URL}media/storia/san-marco-04.jpg`],
    credit: demoCredit,
    sourceUrl: 'https://www.storiaolivetti.it/articolo/3-un-negozio-in-piazza-san-marco/',
    sourceTitle: { it: 'Un negozio in piazza San Marco', es: 'Una tienda en la plaza de San Marcos' },
    rightsStatus: 'licensed-demo',
    relatedStoryIds: ['quinta-strada', 'parigi']
  },
  {
    id: 'quinta-strada',
    categorySlugs: ['architettura', 'pubblicita-design'],
    title: { it: 'Quinta Strada: una vetrina da attraversare', es: 'Quinta Avenida: una vitrina que invita a entrar' },
    eyebrow: { it: 'New York · 584 Fifth Avenue', es: 'Nueva York · 584 Fifth Avenue' },
    abstract: {
      it: 'Nel 1954 lo studio BBPR trasforma il negozio in un manifesto aperto sulla strada, dove i passanti possono provare una Lettera 22.',
      es: 'En 1954 el estudio BBPR transforma la tienda en un manifiesto abierto a la calle, donde los transeúntes pueden probar una Lettera 22.'
    },
    quote: {
      it: 'La vetrina smette di essere una barriera e diventa una soglia da abitare.',
      es: 'La vitrina deja de ser una barrera y se convierte en un umbral para habitar.'
    },
    paragraphs: {
      it: [
        'Al 584 della Fifth Avenue, marmo, luce, arredi e l’opera di Costantino Nivola costruiscono un’immagine italiana dell’innovazione.',
        'Il montaggio della demo ricompone quattro immagini autorizzate. Sottotitoli e trascrizione rendono il racconto comprensibile anche senza audio.'
      ],
      es: [
        'En el 584 de la Quinta Avenida, mármol, luz, mobiliario y la obra de Costantino Nivola construyen una imagen italiana de la innovación.',
        'El montaje de la demo recompone cuatro imágenes autorizadas. Subtítulos y transcripción hacen comprensible el relato incluso sin audio.'
      ]
    },
    duration: 90,
    format: 'video',
    hero: `${import.meta.env.BASE_URL}media/storia/fifth-01.jpg`,
    gallery: [`${import.meta.env.BASE_URL}media/storia/fifth-01.jpg`, `${import.meta.env.BASE_URL}media/storia/fifth-02.jpg`, `${import.meta.env.BASE_URL}media/storia/fifth-03.jpg`, `${import.meta.env.BASE_URL}media/storia/fifth-04.jpg`],
    transcript: {
      it: 'Quinta Strada, 1954. Il progetto BBPR apre lo spazio alla città. Chi passa può entrare, osservare e provare una macchina per scrivere.',
      es: 'Quinta Avenida, 1954. El proyecto de BBPR abre el espacio a la ciudad. Quien pasa puede entrar, observar y probar una máquina de escribir.'
    },
    credit: demoCredit,
    sourceUrl: 'https://www.storiaolivetti.it/articolo/103-il-negozio-piu-bello-della-quinta-strada/',
    sourceTitle: { it: 'Il negozio più bello della Quinta Strada', es: 'La tienda más bella de la Quinta Avenida' },
    rightsStatus: 'licensed-demo',
    relatedStoryIds: ['negozio-san-marco', 'parigi']
  },
  {
    id: 'parigi',
    categorySlugs: ['architettura', 'pubblicita-design'],
    title: { it: 'Parigi: due modi di mettere in scena Olivetti', es: 'París: dos maneras de poner en escena a Olivetti' },
    eyebrow: { it: 'Parigi · 1959 / 1967', es: 'París · 1959 / 1967' },
    abstract: {
      it: 'Nello stesso showroom, Albini e Helg prima e Gae Aulenti poi traducono l’identità Olivetti in due linguaggi diversi.',
      es: 'En la misma sala de exposición, Albini y Helg primero y Gae Aulenti después traducen la identidad de Olivetti en dos lenguajes distintos.'
    },
    quote: {
      it: 'Uno spazio può cambiare completamente scena senza perdere il filo della stessa identità.',
      es: 'Un espacio puede cambiar por completo de escena sin perder el hilo de una misma identidad.'
    },
    paragraphs: {
      it: [
        'Nel 1959 Franco Albini e Franca Helg progettano un ambiente accogliente nella rue du Faubourg Saint-Honoré. Materiali, arredi e luce costruiscono un interno misurato.',
        'Nel 1967 Gae Aulenti ripensa lo showroom come una piazza italiana. Il confronto rende visibile come la comunicazione aziendale possa evolvere insieme al progetto dello spazio.'
      ],
      es: [
        'En 1959 Franco Albini y Franca Helg proyectan un ambiente acogedor en la rue du Faubourg Saint-Honoré. Materiales, mobiliario y luz construyen un interior medido.',
        'En 1967 Gae Aulenti replantea la sala como una plaza italiana. La comparación muestra cómo la comunicación empresarial puede evolucionar con el proyecto del espacio.'
      ]
    },
    duration: 100,
    format: 'text',
    hero: `${import.meta.env.BASE_URL}media/storia/paris-01.jpg`,
    gallery: [`${import.meta.env.BASE_URL}media/storia/paris-01.jpg`, `${import.meta.env.BASE_URL}media/storia/paris-02.jpg`, `${import.meta.env.BASE_URL}media/storia/paris-03.jpg`, `${import.meta.env.BASE_URL}media/storia/paris-04.jpg`],
    credit: demoCredit,
    sourceUrl: 'https://www.storiaolivetti.it/articolo/28-un-negozio-nel-cuore-di-parigi/',
    sourceTitle: { it: 'Un negozio nel cuore di Parigi', es: 'Una tienda en el corazón de París' },
    rightsStatus: 'licensed-demo',
    relatedStoryIds: ['negozio-san-marco', 'quinta-strada']
  }
]

export const followUps: FollowUp[] = [
  {
    id: 'follow-luoghi',
    categorySlug: 'architettura',
    prompt: { it: "Come costruisce un'impresa i propri luoghi?", es: '¿Cómo construye una empresa sus propios espacios?' },
    target: { kind: 'question', id: 'costruisce-luoghi' }
  },
  {
    id: 'follow-design',
    categorySlug: 'pubblicita-design',
    prompt: { it: 'Come il design diventa linguaggio?', es: '¿Cómo el diseño se convierte en lenguaje?' },
    target: { kind: 'category', id: 'pubblicita-design' }
  },
  {
    id: 'follow-cultura',
    categorySlug: 'iniziative-culturali',
    prompt: { it: "Perché un'impresa investe in cultura?", es: '¿Por qué una empresa invierte en cultura?' },
    target: { kind: 'category', id: 'iniziative-culturali' }
  }
]

export const getCategory = (slug: string) => categories.find((category) => category.slug === slug)
export const getQuestion = (id: string) => questions.find((question) => question.id === id)
export const getStory = (id: string) => stories.find((story) => story.id === id)
