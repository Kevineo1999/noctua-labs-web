import { expect, test } from '@playwright/test';
import {
  computeBugScanState,
  createOwlConstellation,
  PASS_HOLD_MS,
  projectOwlConstellation,
  SCAN_DURATION_MS,
} from '../src/lib/owl-constellation';

test('builds Noctua owl constellation geometry (horns, brow, facial disc, beak, blue iris ring, pupil) and transforms nodes with cursor gaze and scroll progress', () => {
  const owl = createOwlConstellation();
  expect(owl.nodes.length).toBeGreaterThanOrEqual(28);
  expect(owl.links.length).toBeGreaterThanOrEqual(30);
  expect(owl.browRocks.length).toBeGreaterThanOrEqual(160);

  const regions = new Set(owl.nodes.map((n) => n.region));
  expect(regions).toEqual(new Set(['brow-horn', 'crown-horn', 'face-beak', 'iris', 'pupil']));

  const atRest = projectOwlConstellation(owl, { width: 420, height: 380, pointerX: 0, pointerY: 0, scrollProgress: 0, timeMs: 0 });
  const movedAndScrolled = projectOwlConstellation(owl, { width: 420, height: 380, pointerX: 0.8, pointerY: -0.4, scrollProgress: 0.6, timeMs: 0 });

  const pupilRest = atRest.nodes.find((n) => n.region === 'pupil')!;
  const pupilMoved = movedAndScrolled.nodes.find((n) => n.region === 'pupil')!;
  expect(pupilMoved.x).toBeGreaterThan(pupilRest.x);
  expect(movedAndScrolled.ringRotation).toBeGreaterThan(atRest.ringRotation);
});

test("transitions bug scan state machine from idle to scanning (eye flash + sweep progress) to passed ('[ ✓ 0 BUGS · SISTEMA ESTABLE ]')", () => {
  const idle = computeBugScanState(null, 1000);
  expect(idle.status).toBe('idle');
  expect(idle.label).toBe('[ CLIC EN EL BÚHO PARA ESCANEAR BUGS ]');
  expect(idle.eyeFlash).toBe(0);

  const midScan = computeBugScanState(1000, 1000 + SCAN_DURATION_MS * 0.4);
  expect(midScan.status).toBe('scanning');
  expect(midScan.label).toContain('ESCANEANDO');
  expect(midScan.eyeFlash).toBeGreaterThan(0.5);
  expect(midScan.sweepProgress).toBeCloseTo(0.4, 2);

  const finished = computeBugScanState(1000, 1000 + SCAN_DURATION_MS + 50);
  expect(finished.status).toBe('passed');
  expect(finished.label).toBe('[ ✓ 0 BUGS · SISTEMA ESTABLE ]');
  expect(finished.accentColor).toBe('#10B981');

  const resetToIdle = computeBugScanState(1000, 1000 + SCAN_DURATION_MS + PASS_HOLD_MS + 100);
  expect(resetToIdle.status).toBe('idle');
  expect(resetToIdle.accentColor).toBe('#0459FA');
});

test("renders frameless owl constellation blended with galaxies, reacts to pointer/scroll, and runs eye flash + QA bug scan on click", async ({ page }) => {
  await page.goto('/');

  const stage = page.getByTestId('owl-constellation-stage');
  await expect(stage).toBeVisible();
  await expect(stage).toHaveAttribute('role', 'button');
  await expect(stage).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await expect(stage).toHaveCSS('border-top-width', '0px');

  const owlCanvas = page.getByTestId('owl-constellation-canvas');
  await expect(owlCanvas).toBeVisible();
  await expect(owlCanvas).toHaveAttribute('data-node-count', '39');

  const statusBadge = page.getByTestId('bug-scan-status');
  await expect(statusBadge).toHaveText('[ CLIC EN EL BÚHO PARA ESCANEAR BUGS ]');

  await page.mouse.move(620, 240);
  await page.evaluate(() => window.scrollTo(0, 240));
  await expect(owlCanvas).not.toHaveAttribute('data-scroll-progress', '0.00');

  await page.evaluate(() => window.scrollTo(0, 0));
  await stage.click();

  await expect(statusBadge).toHaveText('[ ✓ 0 BUGS · SISTEMA ESTABLE ]', { timeout: 3500 });
  await expect(stage).toHaveAttribute('data-scan-status', 'passed');
});
