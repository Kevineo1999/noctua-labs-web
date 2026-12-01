import { expect, test } from '@playwright/test';

test('renders root page with HTTP 200, Spanish lang attribute, and Noctua Labs heading', async ({ page }) => {
  const response = await page.goto('/');
  expect(response?.status()).toBe(200);
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.getByRole('heading', { name: /Noctua Labs/i })).toBeVisible();
});

test('loads root page without console or page errors and applies dark mode base styles', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (err) => errors.push(err.message));

  await page.goto('/');

  expect(errors).toEqual([]);
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(7, 9, 14)');
  await expect(page.locator('body')).toHaveCSS('color', 'rgb(248, 250, 252)');
});

test('renders minimalist navbar with inverted Noctua Labs logo and navigation links (#servicios, #casos, #nosotros, #contacto)', async ({ page }) => {
  await page.goto('/');

  const nav = page.getByRole('navigation');
  await expect(nav).toBeVisible();

  const logo = nav.getByRole('img', { name: /Noctua Labs/i });
  await expect(logo).toBeVisible();
  await expect(logo).toHaveAttribute('src', /noctua-logo-inverted\.png/);

  await expect(nav.getByRole('link', { name: 'Servicios' })).toHaveAttribute('href', '#servicios');
  await expect(nav.getByRole('link', { name: 'Casos' })).toHaveAttribute('href', '#casos');
  await expect(nav.getByRole('link', { name: 'Nosotros' })).toHaveAttribute('href', '#nosotros');
  await expect(nav.getByRole('link', { name: 'Contacto' })).toHaveAttribute('href', '#contacto');
});

test("renders Hero section with H1 'Ingeniería disciplinada: Software que no se rompe', value proposition copy, and primary CTA (#0459FA) to #contacto", async ({ page }) => {
  await page.goto('/');

  const h1 = page.getByRole('heading', { level: 1, name: /Ingeniería disciplinada:\s*Software que no se rompe/i });
  await expect(h1).toBeVisible();

  await expect(page.getByText(/QA preventivo/i).first()).toBeVisible();

  const cta = page.getByRole('link', { name: /Agendar diagnóstico/i });
  await expect(cta).toBeVisible();
  await expect(cta).toHaveAttribute('href', '#contacto');
  await expect(cta).toHaveCSS('background-color', 'rgb(4, 89, 250)');
});

test('applies brand typography tokens (Archivo, IBM Plex Sans, IBM Plex Mono) and dark surface/border tokens', async ({ page }) => {
  await page.goto('/');

  await expect(page.locator('h1')).toHaveCSS('font-family', /Archivo/);
  await expect(page.locator('body')).toHaveCSS('font-family', /IBM Plex Sans/);

  const qaBadge = page.getByTestId('qa-badge');
  await expect(qaBadge).toHaveCSS('font-family', /IBM Plex Mono/);
  await expect(qaBadge).toHaveCSS('background-color', 'rgb(14, 18, 27)');
  await expect(qaBadge).toHaveCSS('border-color', 'rgba(255, 255, 255, 0.08)');
});

test('includes favicon and Open Graph / Twitter metadata', async ({ page }) => {
  await page.goto('/');

  await expect(page.locator('link[rel="icon"]')).toHaveAttribute('href', '/favicon.svg');
  await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#07090E');
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /Noctua Labs/);
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', /Noctua Labs/);
  await expect(page.locator('meta[property="og:description"]')).toHaveAttribute('content', /calidad/i);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    'content',
    '/noctua-logo-inverted.png',
  );
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
    'content',
    'summary_large_image',
  );
});
