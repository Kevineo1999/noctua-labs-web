import { expect, test } from '@playwright/test';
import { NOCTUA_ABOUT } from '../src/lib/about-data';

test('defines Noctua Labs manifesto data (León Gto. origin, Mission with 3 daily points, Vision with 3 growth phases, and 5 core values)', () => {
  expect(NOCTUA_ABOUT.origin).toContain('León, Gto.');
  expect(NOCTUA_ABOUT.mission.dailyPoints).toHaveLength(3);
  expect(NOCTUA_ABOUT.vision.phases).toHaveLength(3);
  expect(NOCTUA_ABOUT.vision.phases.map((p) => p.badge)).toEqual([
    'Fase regional | El Bajío',
    'Fase nacional',
    'Fase internacional',
  ]);
  expect(NOCTUA_ABOUT.values).toHaveLength(5);
  expect(NOCTUA_ABOUT.values[0].title).toContain('Calidad innegociable');
});

test('renders compact editorial #nosotros section and opens the manifesto modal with Mission, Vision phases, and 5 Values on click', async ({ page }) => {
  await page.goto('/');

  const aboutSection = page.locator('#nosotros');
  await expect(aboutSection.getByText(/León, Gto\./i).first()).toBeVisible();
  await expect(aboutSection.getByRole('heading', { name: /¿Quiénes Somos\?/i })).toBeVisible();

  const openBtn = aboutSection.getByRole('button', { name: /Leer manifiesto completo/i });
  const modal = page.getByTestId('about-modal');
  await expect(modal).not.toBeVisible();

  await openBtn.click();
  await expect(modal).toBeVisible();

  await expect(modal.getByRole('heading', { name: 'Misión' })).toBeVisible();
  await expect(modal.getByRole('heading', { name: 'Visión' })).toBeVisible();
  await expect(modal.getByText('Fase regional | El Bajío')).toBeVisible();
  await expect(modal.getByText('Fase nacional')).toBeVisible();
  await expect(modal.getByText('Fase internacional')).toBeVisible();

  const valueCards = modal.locator('[data-value-card]');
  await expect(valueCards).toHaveCount(5);
  await expect(valueCards.first()).toContainText('Calidad innegociable');
});

test('closes the manifesto modal cleanly via close button and Escape key', async ({ page }) => {
  await page.goto('/');

  const openBtn = page.locator('#nosotros').getByRole('button', { name: /Leer manifiesto completo/i });
  const modal = page.getByTestId('about-modal');

  await openBtn.click();
  await expect(modal).toBeVisible();

  await modal.getByRole('button', { name: /Cerrar manifiesto/i }).click();
  await expect(modal).not.toBeVisible();

  await openBtn.click();
  await expect(modal).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(modal).not.toBeVisible();
});
