export interface ServicePillar {
  id: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  businessValue: string;
  deliverables: string[];
  tags: string[];
  hasQaConsole?: boolean;
}

export interface QaTestEntry {
  id: string;
  suite: string;
  name: string;
  durationMs: number;
  status: 'PASS' | 'WARN';
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'engineering-hubs',
    indexLabel: '01',
    title: 'Sistemas y Plataformas a la medida',
    subtitle: 'Convierte tus procesos manuales y hojas de Excel en una plataforma rápida y ordenada.',
    businessValue:
      'Creamos herramientas pensadas para el día a día de tu negocio: primero entendemos exactamente cómo operas y luego construimos un sistema sólido, sin improvisaciones ni parches de último minuto.',
    deliverables: [
      'Paneles de control, sistemas internos y portales hechos a la medida de tu operación.',
      'Crecimiento ordenado: una base bien hecha para que puedas agregar funciones en el futuro sin tirar todo a la basura.',
      'Conexión directa con tus herramientas actuales (pagos, inventarios, WhatsApp e inteligencia artificial útil).',
    ],
    tags: ['Software a la medida', 'TypeScript', 'Integraciones', 'Cero improvisación'],
  },
  {
    id: 'agile-consulting',
    indexLabel: '02',
    title: 'Consultoría y Acompañamiento Técnico',
    subtitle: 'Tu socio tecnológico de confianza: hablamos claro, sin tecnicismos ni vueltas.',
    businessValue:
      'Nos sentamos contigo a revisar qué frena tu proyecto, definimos un plan realista y te ayudamos a tomar mejores decisiones para que no tires dinero en software que no sirve.',
    deliverables: [
      'Revisión y rescate de sistemas lentos, con fallas constantes o proyectos que se quedaron a medias.',
      'Traducimos tus ideas de negocio a un plan claro paso a paso antes de escribir una sola línea de código.',
      'Avances reales cada semana con cuentas claras y total transparencia en lo que se construye.',
    ],
    tags: ['Modo Cooperativo', 'Sin Burocracia', 'Planificación Clara', 'Rescate de Proyectos'],
  },
  {
    id: 'qa-automation',
    indexLabel: '03',
    title: 'Blindaje de Calidad y Pruebas Automáticas',
    subtitle: 'La calidad no se revisa al final por compromiso: aseguramos que tu sistema no falle desde el día uno.',
    businessValue:
      'Ponemos a prueba cada rincón de tu plataforma con robots automatizados antes de que tus clientes la usen, evitando caídas en momentos críticos o pérdidas por errores.',
    deliverables: [
      'Robots de prueba automáticos (Playwright) que revisan tu sistema 24/7 antes de cada actualización.',
      'Prevención real: detectamos y corregimos errores mientras construimos, no cuando el cliente ya se quejó.',
      'Protección total en cobros, inventarios y flujos críticos para que nunca se te caiga la operación.',
    ],
    tags: ['Playwright E2E', 'Cero Fallos Críticos', 'Pruebas Automáticas', 'Blindaje 24/7'],
    hasQaConsole: true,
  },
];

export const QA_CONSOLE_TESTS: QaTestEntry[] = [
  { id: 'auth-flow', suite: 'e2e/checkout.spec.ts', name: 'valida flujo crítico de pedidos y cálculo de totales sin errores', durationMs: 142, status: 'PASS' },
  { id: 'edge-cases', suite: 'unit/inventory.spec.ts', name: 'bloquea stock negativo y concurrencia en horario pico', durationMs: 38, status: 'PASS' },
  { id: 'api-contract', suite: 'api/webhooks.spec.ts', name: 'verifica firma criptográfica e idempotencia de pagos', durationMs: 89, status: 'PASS' },
  { id: 'ui-a11y', suite: 'e2e/accessibility.spec.ts', name: 'cumple navegación por teclado, contraste y cero errores en consola', durationMs: 114, status: 'PASS' },
];

export function formatQaConsoleRun(entries: QaTestEntry[]) {
  const totalDurationMs = entries.reduce((sum, item) => sum + item.durationMs, 0);
  const passedCount = entries.filter((item) => item.status === 'PASS').length;
  const allPassed = passedCount === entries.length;
  return {
    allPassed,
    passedCount,
    totalCount: entries.length,
    totalDurationMs,
    summaryText: `${passedCount}/${entries.length} PASSED · 0 BUGS EN PRODUCCIÓN (${totalDurationMs}ms)`,
  };
}
