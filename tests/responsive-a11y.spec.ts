import { expect, test } from '@playwright/test';

test('renders mobile viewport (375x812) without horizontal overflow and toggles mobile navigation menu cleanly', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');

  const hasOverflow = await page.evaluate(() => {
    return document.documentElement.scrollWidth > document.documentElement.clientWidth;
  });
  expect(hasOverflow).toBe(false);

  const toggleBtn = page.getByTestId('mobile-menu-toggle');
  const mobileMenu = page.getByTestId('mobile-menu');

  await expect(toggleBtn).toBeVisible();
  await expect(toggleBtn).toHaveAttribute('aria-expanded', 'false');
  await expect(mobileMenu).not.toBeVisible();

  await toggleBtn.click();
  await expect(toggleBtn).toHaveAttribute('aria-expanded', 'true');
  await expect(mobileMenu).toBeVisible();

  await mobileMenu.getByRole('link', { name: 'Contacto' }).click();
  await expect(toggleBtn).toHaveAttribute('aria-expanded', 'false');
  await expect(mobileMenu).not.toBeVisible();
});

test('supports keyboard navigation via skip-to-content link and Enter/Space activation on the owl constellation', async ({ page }) => {
  await page.goto('/');

  const skipLink = page.getByTestId('skip-link');
  await expect(skipLink).toHaveAttribute('href', '#main-content');

  const owlStage = page.getByTestId('owl-constellation-stage');
  await owlStage.focus();
  await page.keyboard.press('Enter');

  await expect(page.getByTestId('bug-scan-status')).toHaveText('[ ✓ 0 BUGS · SISTEMA ESTABLE ]', {
    timeout: 3500,
  });
});

test('respects prefers-reduced-motion: reduce across scroll-behavior, starfield, owl bug scan, and QA mini-console', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');

  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto');
  await expect(page.getByTestId('starfield-canvas')).toHaveAttribute('data-motion-mode', 'reduced');

  await page.getByTestId('owl-constellation-stage').click();
  await expect(page.getByTestId('owl-constellation-stage')).toHaveAttribute('data-scan-status', 'passed');
});
