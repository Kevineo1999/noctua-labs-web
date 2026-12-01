import { expect, test } from '@playwright/test';
import { ANELE_CASE_STUDY } from '../src/lib/case-study-data';

test('defines Anele Repostería case study data (problem, solution, 3 impact metrics with 708/1,458 assets, 5 screenshots, and Jocelyne Serna testimonial)', () => {
  expect(ANELE_CASE_STUDY.clientName).toBe('Anele Repostería');
  expect(ANELE_CASE_STUDY.productName).toBe('Anele Sweet Studio');
  expect(ANELE_CASE_STUDY.problems).toHaveLength(3);
  expect(ANELE_CASE_STUDY.solutions).toHaveLength(4);
  expect(ANELE_CASE_STUDY.metrics.map((m) => m.value)).toEqual(['-80%', '+2,100', '100%']);
  expect(ANELE_CASE_STUDY.metrics[1].detail).toContain('708');
  expect(ANELE_CASE_STUDY.metrics[1].detail).toContain('1,458');
  expect(ANELE_CASE_STUDY.screenshots).toHaveLength(5);
  expect(ANELE_CASE_STUDY.testimonial.author).toContain('Jocelyne Serna');
});

test('renders #casos with Anele Sweet Studio problem, solution, impact metrics (-80%, +2,100, 100%) in IBM Plex Mono, and founder testimonial', async ({ page }) => {
  await page.goto('/');

  const casesSection = page.locator('#casos');
  await expect(casesSection.getByRole('heading', { name: /Anele Repostería/i })).toBeVisible();
  await expect(casesSection.getByText(/Crecimiento frenado por la operación manual/i)).toBeVisible();
  await expect(casesSection.getByText(/Un Command Center a la medida/i)).toBeVisible();

  const metrics = casesSection.locator('[data-metric-value]');
  await expect(metrics).toHaveCount(3);
  await expect(metrics.nth(0)).toHaveText('-80%');
  await expect(metrics.nth(0)).toHaveCSS('font-family', /IBM Plex Mono/);
  await expect(metrics.nth(0)).toHaveCSS('color', 'rgb(16, 185, 129)');
  await expect(metrics.nth(1)).toHaveText('+2,100');
  await expect(metrics.nth(2)).toHaveText('100%');

  await expect(casesSection.getByText(/Jocelyne Serna/i)).toBeVisible();
  await expect(casesSection.getByText(/en menos de un minuto mando la cotización/i)).toBeVisible();
});

test('switches the featured screenshot and caption in #casos when clicking gallery view tabs', async ({ page }) => {
  await page.goto('/');

  const gallery = page.getByTestId('case-gallery');
  await expect(gallery).toBeVisible();

  const featuredImg = page.getByTestId('case-featured-image');
  const featuredCaption = page.getByTestId('case-featured-caption');

  await expect(featuredImg).toHaveAttribute('src', '/cases/anele/dashboard.jpg');

  const catalogTab = gallery.getByRole('button', { name: /Catálogo \(708\)/i });
  await expect(catalogTab).toHaveAttribute('aria-pressed', 'false');
  await catalogTab.click();

  await expect(catalogTab).toHaveAttribute('aria-pressed', 'true');
  await expect(featuredImg).toHaveAttribute('src', '/cases/anele/catalog.jpg');
  await expect(featuredCaption).toContainText('708 diseños');
});
