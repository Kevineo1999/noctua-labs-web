import { expect, test } from '@playwright/test';
import {
  buildDiagnosticMailtoUrl,
  buildDiagnosticWhatsAppUrl,
  CONTACT_CONFIG,
  validateDiagnosticForm,
} from '../src/lib/contact-data';

test('validates diagnostic form fields, catches empty inputs, and builds prefilled WhatsApp (524772433627) and mailto (noctualabs1@gmail.com) URLs', () => {
  expect(CONTACT_CONFIG.email).toBe('noctualabs1@gmail.com');
  expect(CONTACT_CONFIG.whatsappPhone).toBe('524772433627');

  const invalid = validateDiagnosticForm({ name: '', contact: '', service: 'qa', message: '' });
  expect(invalid.valid).toBe(false);
  expect(invalid.error).toBeTruthy();

  const payload = {
    name: 'Ana Gómez',
    contact: 'ana@empresa.mx',
    service: 'Sistemas y Plataformas a la medida',
    message: 'Necesitamos centralizar pedidos e inventario.',
  };
  const valid = validateDiagnosticForm(payload);
  expect(valid.valid).toBe(true);

  const waUrl = buildDiagnosticWhatsAppUrl(payload);
  expect(waUrl).toContain('https://wa.me/524772433627?text=');
  expect(decodeURIComponent(waUrl)).toContain('Ana Gómez');

  const mailUrl = buildDiagnosticMailtoUrl(payload);
  expect(mailUrl).toContain('mailto:noctualabs1@gmail.com?subject=');
});

test('renders #contacto with direct WhatsApp button, schedule CTA, and visible email noctualabs1@gmail.com with copy button', async ({ page }) => {
  await page.goto('/');

  const contactSection = page.locator('#contacto');
  await expect(contactSection.getByRole('heading', { name: /Hablemos de tu proyecto/i })).toBeVisible();

  const waLink = contactSection.getByTestId('contact-whatsapp-btn');
  await expect(waLink).toBeVisible();
  await expect(waLink).toHaveAttribute('href', /https:\/\/wa\.me\/524772433627/);

  const scheduleBtn = contactSection.getByTestId('contact-schedule-btn');
  await expect(scheduleBtn).toBeVisible();

  await expect(contactSection.getByText('noctualabs1@gmail.com')).toBeVisible();
  await expect(contactSection.getByRole('button', { name: /Copiar correo/i })).toBeVisible();
});

test('blocks empty form submission with #EF4444 error alert and shows #10B981 confirmation with prefilled WhatsApp/email action when valid', async ({ page }) => {
  await page.goto('/');

  const form = page.getByTestId('diagnostic-form');
  await form.getByRole('button', { name: /Preparar diagnóstico/i }).click();

  const feedback = page.getByTestId('diagnostic-feedback');
  await expect(feedback).toBeVisible();
  await expect(feedback).toContainText(/ingresa tu nombre/i);
  await expect(feedback).toHaveCSS('color', 'rgb(239, 68, 68)');

  await form.getByLabel(/Nombre/i).fill('Carlos Méndez');
  await form.getByLabel(/Correo o WhatsApp/i).fill('477 111 2233');
  await form.getByLabel(/Cuéntanos tu reto/i).fill('Queremos automatizar pruebas y mejorar nuestro panel de ventas.');
  await form.getByRole('button', { name: /Preparar diagnóstico/i }).click();

  await expect(feedback).toContainText(/Diagnóstico listo/i);
  await expect(feedback).toHaveCSS('color', 'rgb(16, 185, 129)');

  const sendWa = page.getByTestId('diagnostic-send-whatsapp');
  await expect(sendWa).toBeVisible();
  await expect(sendWa).toHaveAttribute('href', /Carlos%20M%C3%A9ndez/);
});
