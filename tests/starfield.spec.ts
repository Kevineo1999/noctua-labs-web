import { expect, test } from '@playwright/test';
import {
  computeMeteorState,
  createBackgroundConstellations,
  createCelestialBodies,
  createGalaxyClusters,
  createStarfield,
  DEFAULT_STAR_COUNT,
  STAR_COLORS,
} from '../src/lib/starfield';

test('creates 4000 stars, diverse galaxies, sporadic meteor, and drifting constellations/celestial bodies', () => {
  expect(DEFAULT_STAR_COUNT).toBe(4000);
  const clusters = createGalaxyClusters(1200, 800);
  expect(clusters).toHaveLength(7);

  const types = new Set(clusters.map((c) => c.type));
  expect(types).toEqual(new Set(['spiral', 'barred', 'elliptical', 'lenticular', 'irregular']));

  const stars = createStarfield(DEFAULT_STAR_COUNT, 1200, 800);
  expect(stars).toHaveLength(4000);

  const colors = new Set(stars.map((s) => s.color));
  expect(colors.has(STAR_COLORS.distant)).toBe(true);
  expect(colors.has(STAR_COLORS.mid)).toBe(true);
  expect(colors.has(STAR_COLORS.accent)).toBe(true);

  const constellations = createBackgroundConstellations(1200, 800);
  expect(constellations.length).toBeGreaterThanOrEqual(3);
  expect(constellations[0].links.length).toBeGreaterThan(0);

  const bodies = createCelestialBodies(1200, 800);
  expect(bodies.map((b) => b.kind)).toEqual(expect.arrayContaining(['ringed-planet', 'pulsar']));

  const idleMeteor = computeMeteorState(1000, 1200, 800);
  expect(idleMeteor.active).toBe(false);

  const activeMeteor = computeMeteorState(5500, 1200, 800);
  expect(activeMeteor.active).toBe(true);
  expect(activeMeteor.headX).not.toBe(activeMeteor.tailX);
});

test('renders background starfield canvas with non-blocking pointer-events and updates parallax state on pointer move and scroll', async ({ page }) => {
  await page.goto('/');

  const canvas = page.getByTestId('starfield-canvas');
  await expect(canvas).toBeVisible();
  await expect(canvas).toHaveAttribute('aria-hidden', 'true');
  await expect(canvas).toHaveCSS('pointer-events', 'none');
  await expect(canvas).toHaveAttribute('data-star-count', '4000');
  await expect(canvas).toHaveAttribute('data-galaxy-count', '7');
  await expect(canvas).toHaveAttribute('data-constellation-count', '3');

  const initialOffset = await canvas.getAttribute('data-parallax-offset');
  await page.mouse.move(480, 240);
  await page.evaluate(() => window.scrollTo(0, 180));

  await expect(canvas).not.toHaveAttribute('data-parallax-offset', initialOffset ?? '');
});

test('renders static starfield and pauses continuous animation loop when prefers-reduced-motion is reduce', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');

  const canvas = page.getByTestId('starfield-canvas');
  await expect(canvas).toHaveAttribute('data-motion-mode', 'reduced');
  await page.waitForTimeout(100);
  await expect(canvas).toHaveAttribute('data-frame-count', '1');
});
