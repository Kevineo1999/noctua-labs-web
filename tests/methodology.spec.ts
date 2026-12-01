import { expect, test } from '@playwright/test';
import {
  IMPROVISED_AI_POINTS,
  PREVENTIVE_QA_POINTS,
  PROCESS_STEPS,
} from '../src/lib/methodology-data';

test('defines comparison points (improvised AI vs preventive QA) and the 3-step process including 30-day warranty scope', () => {
  expect(IMPROVISED_AI_POINTS.length).toBeGreaterThanOrEqual(4);
  expect(PREVENTIVE_QA_POINTS.length).toBe(IMPROVISED_AI_POINTS.length);

  expect(PROCESS_STEPS).toHaveLength(3);
  expect(PROCESS_STEPS.map((s) => s.stepNumber)).toEqual(['01', '02', '03']);
  expect(PROCESS_STEPS.map((s) => s.title)).toEqual([
    'Diagnóstico',
    'Alcance y QA continuo',
    'Entrega y 30 días de garantía',
  ]);
  expect(PROCESS_STEPS[2].description).toMatch(/corrección de errores/i);
  expect(PROCESS_STEPS[2].description).toMatch(/sin costo/i);
});

test('renders #metodologia inside #servicios with the 2-column contrast using semantic QA colors (#EF4444 and #10B981)', async ({ page }) => {
  await page.goto('/');

  const methodology = page.locator('#servicios #metodologia');
  await expect(methodology).toBeVisible();

  const improvisedCard = methodology.getByTestId('comparison-improvised');
  const preventiveCard = methodology.getByTestId('comparison-preventive');

  await expect(improvisedCard.getByRole('heading', { name: /Desarrollo improvisado con IA/i })).toBeVisible();
  await expect(preventiveCard.getByRole('heading', { name: /Ingeniería con QA preventivo/i })).toBeVisible();

  await expect(improvisedCard.locator('[data-marker="error"]').first()).toHaveCSS('color', 'rgb(239, 68, 68)');
  await expect(preventiveCard.locator('[data-marker="pass"]').first()).toHaveCSS('color', 'rgb(16, 185, 129)');
});

test('renders the 3 numbered process steps in IBM Plex Mono with the 30-day no-cost error warranty', async ({ page }) => {
  await page.goto('/');

  const stepsList = page.locator('#metodologia [data-testid="process-steps"]');
  await expect(stepsList).toBeVisible();

  const numbers = stepsList.locator('[data-step-number]');
  await expect(numbers).toHaveCount(3);
  await expect(numbers.nth(0)).toHaveText('01');
  await expect(numbers.nth(0)).toHaveCSS('font-family', /IBM Plex Mono/);

  await expect(stepsList.getByRole('heading', { name: 'Diagnóstico' })).toBeVisible();
  await expect(stepsList.getByRole('heading', { name: 'Alcance y QA continuo' })).toBeVisible();
  await expect(stepsList.getByRole('heading', { name: 'Entrega y 30 días de garantía' })).toBeVisible();
  await expect(stepsList.getByText(/corrección de errores del alcance entregado, sin costo/i)).toBeVisible();
});
