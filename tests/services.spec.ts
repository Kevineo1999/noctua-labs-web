import { expect, test } from '@playwright/test';
import { formatQaConsoleRun, QA_CONSOLE_TESTS, SERVICE_PILLARS } from '../src/lib/services-data';

test('defines the 3 Noctua service pillars (Sistemas y Plataformas a la medida, Consultoría y Acompañamiento Técnico, Blindaje de Calidad y Pruebas Automáticas) and simulates QA test console suite steps and summary', () => {
  expect(SERVICE_PILLARS).toHaveLength(3);
  expect(SERVICE_PILLARS.map((p) => p.title)).toEqual([
    'Sistemas y Plataformas a la medida',
    'Consultoría y Acompañamiento Técnico',
    'Blindaje de Calidad y Pruebas Automáticas',
  ]);

  for (const pillar of SERVICE_PILLARS) {
    expect(pillar.deliverables.length).toBeGreaterThanOrEqual(3);
    expect(pillar.tags.length).toBeGreaterThanOrEqual(2);
  }

  expect(QA_CONSOLE_TESTS.length).toBeGreaterThanOrEqual(4);
  const runResult = formatQaConsoleRun(QA_CONSOLE_TESTS);
  expect(runResult.allPassed).toBe(true);
  expect(runResult.summaryText).toContain('PASSED');
  expect(runResult.totalDurationMs).toBeGreaterThan(0);
});

test('renders the 3 collapsible service pillars in #servicios and toggles aria-expanded and detail panels on click', async ({ page }) => {
  await page.goto('/');

  const servicesSection = page.locator('#servicios');
  await expect(servicesSection.getByRole('heading', { name: /Soluciones de ingeniería/i })).toBeVisible();

  const btn1 = servicesSection.getByRole('button', { name: /Sistemas y Plataformas a la medida/i });
  const btn2 = servicesSection.getByRole('button', { name: /Consultoría y Acompañamiento Técnico/i });
  const btn3 = servicesSection.getByRole('button', { name: /Blindaje de Calidad y Pruebas Automáticas/i });

  await expect(btn1).toHaveAttribute('aria-expanded', 'true');
  await expect(btn2).toHaveAttribute('aria-expanded', 'false');
  await expect(btn3).toHaveAttribute('aria-expanded', 'false');

  await btn2.click();
  await expect(btn2).toHaveAttribute('aria-expanded', 'true');
  await expect(servicesSection.getByText(/socio tecnológico de confianza/i)).toBeVisible();
});

test('runs the simulated QA test mini-console inside the QA pillar and displays passing test logs (#10B981) in IBM Plex Mono', async ({ page }) => {
  await page.goto('/');

  const servicesSection = page.locator('#servicios');
  const btn3 = servicesSection.getByRole('button', { name: /Blindaje de Calidad y Pruebas Automáticas/i });
  await btn3.click();

  const consoleBox = page.getByTestId('qa-mini-console');
  await expect(consoleBox).toBeVisible();
  await expect(consoleBox).toHaveCSS('font-family', /IBM Plex Mono/);

  const runBtn = consoleBox.getByRole('button', { name: /Ejecutar suite QA/i });
  await runBtn.click();

  const summary = page.getByTestId('qa-console-summary');
  await expect(summary).toHaveText(/4\/4 PASSED · 0 BUGS EN PRODUCCIÓN/i);
  await expect(summary).toHaveCSS('color', 'rgb(16, 185, 129)');
});
