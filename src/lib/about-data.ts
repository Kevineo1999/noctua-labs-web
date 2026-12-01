export interface GrowthPhase {
  number: string;
  badge: string;
  description: string;
}

export interface CoreValue {
  number: string;
  title: string;
  description: string;
}

export interface AboutData {
  origin: string;
  headline: string;
  teaser: string;
  highlights: string[];
  mission: {
    statement: string;
    dailyPoints: string[];
  };
  vision: {
    statement: string;
    phases: GrowthPhase[];
  };
  values: CoreValue[];
}

export const NOCTUA_ABOUT: AboutData = {
  origin: 'Documento Fundacional · León, Gto. · El Bajío',
  headline: '¿Quiénes Somos?',
  teaser:
    'Nacimos en León, Guanajuato, para democratizar el acceso a software de alta ingeniería. Combinamos inteligencia artificial con aseguramiento de calidad preventivo, arquitectura limpia y un trato directo de socio a socio desde el Bajío hacia mercados nacionales e internacionales.',
  highlights: [
    'Modo cooperativo: sin tecnicismos pretenciosos ni intermediarios burocráticos.',
    'Calidad innegociable: ningún código se entrega sin pasar nuestro filtro de QA.',
    'Del Bajío al mundo: solvencia técnica para negocios locales, pymes nacionales y equipos globales.',
  ],
  mission: {
    statement:
      'Democratizar el acceso a software de alta ingeniería para negocios y emprendedores, combinando el poder de la inteligencia artificial con el rigor del aseguramiento de calidad (QA), la arquitectura limpia y un acompañamiento cercano, de socio a socio, sin burocracia innecesaria.',
    dailyPoints: [
      'Transformamos cuellos de botella y procesos manuales caóticos en plataformas ágiles y robustas.',
      'Diseñamos con mentalidad de QA desde el minuto cero: definimos requerimientos, contemplamos casos de uso de borde y probamos antes de desplegar.',
      'Optimizamos tiempo e inversión: hacer las cosas bien a la primera siempre es más rápido y económico que apagar incendios en producción.',
    ],
  },
  vision: {
    statement:
      'Consolidar a Noctua Labs como el estudio boutique de referencia en desarrollo ágil y QA en la región del Bajío y a nivel nacional, expandiendo nuestra presencia hacia clientes y empresas internacionales que buscan solvencia técnica, transparencia operativa y software blindado de clase mundial.',
    phases: [
      {
        number: '01',
        badge: 'Fase regional | El Bajío',
        description:
          'Convertirnos en el socio técnico de confianza para negocios locales, digitalizando operaciones y demostrando un retorno de inversión tangible.',
      },
      {
        number: '02',
        badge: 'Fase nacional',
        description:
          'Posicionarnos como consultores especializados en QA, automatización de pruebas y desarrollo estructurado para startups y pymes mexicanas.',
      },
      {
        number: '03',
        badge: 'Fase internacional',
        description:
          'Exportar servicios de consultoría técnica y testing a mercados extranjeros (EE. UU. y Latinoamérica), compitiendo por calidad, agilidad y costo-beneficio.',
      },
    ],
  },
  values: [
    {
      number: '01',
      title: 'Calidad innegociable | Sello Noctua',
      description:
        'Para nosotros, un software que «medio funciona» no está terminado. La calidad no se revisa al final como un trámite: se construye desde los cimientos mediante pruebas metódicas, validación de datos y estabilidad comprobada. Preferimos entregar una función impecable que cinco a medio armar.',
    },
    {
      number: '02',
      title: 'Modo cooperativo y cercanía humana',
      description:
        'Trabajamos de igual a igual con el cliente, como el Player 2 técnico de su negocio. Cero soberbia, cero tecnicismos pretenciosos para impresionar y cero intermediarios burocráticos. Nos sentamos a la mesa a escuchar, entender el modelo de negocio y acompañar en cada paso.',
    },
    {
      number: '03',
      title: 'Humildad y respeto absoluto',
      description:
        'Jamás miramos a nadie por encima ni por debajo del hombro. Escuchamos al usuario no técnico con la misma atención que al ingeniero más experimentado. La humildad nos permite aprender rápido, investigar sin pena lo que desconocemos y poner siempre la solución correcta por encima del ego.',
    },
    {
      number: '04',
      title: 'Honestidad radical y claridad',
      description:
        'Cuentas claras, estimaciones realistas y comunicación directa. Si una idea del cliente es inviable o le va a costar de más, se lo decimos con fundamentos y le proponemos la alternativa sensata. La confianza no se exige: se gana diciendo la verdad técnica, incluso cuando es incómoda.',
    },
    {
      number: '05',
      title: 'Agilidad sin burocracia',
      description:
        'Documentamos lo esencial, diagramamos lo necesario y construimos lo que genera valor real. Creemos en la eficiencia: entregas continuas, retroalimentación temprana y procesos ligeros que permiten avanzar rápido sin perder el control de calidad.',
    },
  ],
};
