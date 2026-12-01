export interface CaseStudyItem {
  title: string;
  description: string;
}

export interface CaseStudyMetric {
  value: string;
  label: string;
  detail: string;
}

export interface CaseStudyScreenshot {
  id: string;
  tabLabel: string;
  src: string;
  alt: string;
  caption: string;
}

export interface CaseStudyData {
  clientName: string;
  productName: string;
  stackSummary: string;
  problemTitle: string;
  problemIntro: string;
  problems: CaseStudyItem[];
  solutionTitle: string;
  solutionIntro: string;
  solutions: CaseStudyItem[];
  metrics: CaseStudyMetric[];
  screenshots: CaseStudyScreenshot[];
  testimonial: {
    quote: string;
    author: string;
    role: string;
  };
}

export const ANELE_CASE_STUDY: CaseStudyData = {
  clientName: 'Anele Repostería',
  productName: 'Anele Sweet Studio',
  stackSummary: 'PWA · React · Firebase · Operación Móvil y Desktop',
  problemTitle: 'Crecimiento frenado por la operación manual',
  problemIntro:
    'Anele Repostería tenía la demanda y la calidad artesanal, pero su gestión diaria dependía de procesos manuales dispersos entre chats de WhatsApp, notas del celular y tickets físicos.',
  problems: [
    {
      title: 'Cotizaciones lentas',
      description:
        'Calcular precios según porciones, sabores, rellenos y extras tomaba entre 10 y 15 minutos por cliente, robando tiempo clave de producción en el taller.',
    },
    {
      title: 'Ceguera en costos y márgenes',
      description:
        'Sin un registro centralizado de compras, era difícil detectar variaciones de precio en materia prima entre proveedores (Costco, Central de Abastos, cremerías) o saber la utilidad real al cierre del mes.',
    },
    {
      title: 'Caos de archivos y pagos',
      description:
        'Más de 700 diseños de pasteles y recursos gráficos difíciles de buscar rápido desde el teléfono, sumado al riesgo de perder el rastro de anticipos y saldos pendientes.',
    },
  ],
  solutionTitle: 'Un Command Center a la medida (Anele Sweet Studio)',
  solutionIntro:
    'Noctua Labs diseñó y construyó una plataforma web progresiva (PWA) en React y Firebase, pensada para operarse con una sola mano desde el celular o en computadora.',
  solutions: [
    {
      title: 'Generador de Cotizaciones Boutique',
      description:
        'Cotizador inteligente con tarifas configurables (pasteles, cupcakes y galletas) que exporta tarjetas visuales listas para compartir por WhatsApp con desglose y datos bancarios.',
    },
    {
      title: 'Agenda Comercial y Control de Caja',
      description:
        'Vinculación directa entre pedidos, anticipos y liquidaciones finales con recálculo automático de saldos.',
    },
    {
      title: 'Finanzas y Radar de Insumos',
      description:
        'Módulo contable con carga de comprobantes fotográficos, filtros por tipo de producto y comparador de precios por unidad para identificar dónde conviene más surtir cada ingrediente.',
    },
    {
      title: 'Catálogo y Bóveda Creativa Optimizada',
      description:
        'Más de 2,100 activos visuales indexados con carga diferida (lazy loading) y compresión en cliente para navegar fluido sin quemar los datos móviles.',
    },
  ],
  metrics: [
    {
      value: '-80%',
      label: 'en tiempo administrativo',
      detail: 'Cotizar, agendar y enviar datos de depósito pasó de 15 minutos a menos de 60 segundos.',
    },
    {
      value: '+2,100',
      label: 'activos centralizados',
      detail: '708 diseños de catálogo y 1,458 recursos gráficos disponibles al instante con consumo mínimo de red celular.',
    },
    {
      value: '100%',
      label: 'trazabilidad financiera',
      detail: 'Cero fugas en anticipos y visibilidad clara de la utilidad neta frente al costo real de insumos.',
    },
  ],
  screenshots: [
    {
      id: 'dashboard',
      tabLabel: 'Command Center',
      src: '/cases/anele/dashboard.jpg',
      alt: 'Command Center del Taller en Anele Sweet Studio mostrando balance mensual y accesos rápidos',
      caption: 'Command Center del Taller: balance mensual en tiempo real, entregas próximas y acciones rápidas.',
    },
    {
      id: 'order-form',
      tabLabel: 'Nuevo Pedido',
      src: '/cases/anele/order-form.jpg',
      alt: 'Formulario de Nuevo Pedido en Agenda con control de estado en cocina de un toque',
      caption: 'Registro ágil de pedidos con estado de producción en cocina (Por Hornear, Por Decorar, Entregado).',
    },
    {
      id: 'catalog',
      tabLabel: 'Catálogo (708)',
      src: '/cases/anele/catalog.jpg',
      alt: 'Catálogo Pastelitos con 708 diseños filtrables por categoría y etiquetas',
      caption: 'Bóveda visual con 708 diseños indexados por categoría, técnica y etiquetas con carga diferida.',
    },
    {
      id: 'orders-db',
      tabLabel: 'Base de Pedidos',
      src: '/cases/anele/orders-db.jpg',
      alt: 'Base de Datos Maestro de Pedidos con seguimiento de anticipos y saldos pendientes',
      caption: 'Control total de cobranza: vinculación directa entre folios, abonos, saldos pendientes y estatus.',
    },
    {
      id: 'production-calendar',
      tabLabel: 'Agenda Producción',
      src: '/cases/anele/production-calendar.png',
      alt: 'Calendario mensual de Agenda de Producción y panel de pedidos críticos de la semana',
      caption: 'Calendario operativo mensual y alertas de encargos críticos de la semana.',
    },
  ],
  testimonial: {
    quote:
      'Antes se me iba medio día haciendo cuentas y buscando fotos en el celular entre horneadas. Ahora en menos de un minuto mando la cotización con imagen y tengo claro cuánto entra, cuánto gasto y qué tengo que entregar.',
    author: 'Jocelyne Serna',
    role: 'Fundadora de Anele Repostería',
  },
};
