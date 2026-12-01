export interface DiagnosticPayload {
  name: string;
  contact: string;
  service: string;
  message: string;
}

export const CONTACT_CONFIG = {
  email: 'noctualabs1@gmail.com',
  whatsappPhone: '524772433627',
  whatsappDisplay: '+52 477 243 3627',
  calendlyUrl: '',
  web3FormsAccessKey: '',
  locationLabel: 'León, Gto. · México',
  directWhatsAppUrl:
    'https://wa.me/524772433627?text=' +
    encodeURIComponent('Hola Noctua Labs, me gustaría agendar un diagnóstico para mi proyecto.'),
} as const;

export const DIAGNOSTIC_SERVICE_OPTIONS = [
  'Sistemas y Plataformas a la medida',
  'Consultoría y Acompañamiento Técnico',
  'Blindaje de Calidad y Pruebas Automáticas',
  'Otro / Diagnóstico general',
] as const;

export function validateDiagnosticForm(payload: DiagnosticPayload): { valid: boolean; error?: string } {
  if (!payload.name.trim()) {
    return { valid: false, error: 'Por favor ingresa tu nombre.' };
  }
  if (!payload.contact.trim()) {
    return { valid: false, error: 'Ingresa un correo o WhatsApp para responderte.' };
  }
  if (!payload.message.trim()) {
    return { valid: false, error: 'Cuéntanos brevemente qué necesitas resolver.' };
  }
  return { valid: true };
}

export function buildDiagnosticSummary(payload: DiagnosticPayload): string {
  return [
    'Hola Noctua Labs, solicito un diagnóstico:',
    `• Nombre: ${payload.name.trim()}`,
    `• Contacto: ${payload.contact.trim()}`,
    `• Servicio: ${payload.service.trim()}`,
    `• Reto: ${payload.message.trim()}`,
  ].join('\n');
}

export function buildDiagnosticWhatsAppUrl(payload: DiagnosticPayload): string {
  const text = buildDiagnosticSummary(payload);
  return `https://wa.me/${CONTACT_CONFIG.whatsappPhone}?text=${encodeURIComponent(text)}`;
}

export function buildDiagnosticMailtoUrl(payload: DiagnosticPayload): string {
  const subject = `Diagnóstico Noctua Labs — ${payload.name.trim()}`;
  const body = buildDiagnosticSummary(payload);
  return `mailto:${CONTACT_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
