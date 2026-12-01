export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
}

export const IMPROVISED_AI_POINTS: string[] = [
  'Se genera código sin arquitectura ni requerimientos claros.',
  'Parches, retrasos y presupuesto perdido en retrabajo.',
  'Los errores aparecen cuando el cliente ya se quejó.',
  'Cada cambio puede romper algo en producción.',
];

export const PREVENTIVE_QA_POINTS: string[] = [
  'Arquitectura limpia y criterios de aceptación antes de programar.',
  'Calidad desde el primer día (Shift-Left) y entregas continuas.',
  'Pruebas automáticas que cubren casos de borde antes de desplegar.',
  'Ningún código llega al cliente sin pasar el filtro de QA.',
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: '01',
    title: 'Diagnóstico',
    description:
      'Nos sentamos contigo a entender cómo operas, qué frena tu proyecto y qué necesitas resolver.',
  },
  {
    stepNumber: '02',
    title: 'Alcance y QA continuo',
    description:
      'Definimos criterios claros antes de programar y probamos cada entrega de forma continua, nunca al final.',
  },
  {
    stepNumber: '03',
    title: 'Entrega y 30 días de garantía',
    description:
      'Recibes software validado por nuestro filtro de QA y 30 días de garantía con corrección de errores del alcance entregado, sin costo.',
  },
];
