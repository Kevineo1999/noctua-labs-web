export type OwlRegion = 'brow-horn' | 'crown-horn' | 'face-beak' | 'iris' | 'pupil';

export interface OwlNode {
  id: number;
  x: number;
  y: number;
  radius: number;
  region: OwlRegion;
  color: string;
}

export interface OwlBrowRock {
  x: number;
  y: number;
  size: number;
  aspect: number;
  angle: number;
  color: string;
  alpha: number;
}

export interface OwlConstellation {
  nodes: OwlNode[];
  links: Array<[number, number]>;
  browRocks: OwlBrowRock[];
  eyeCenter: { x: number; y: number; irisRadius: number };
}

export interface OwlViewport {
  width: number;
  height: number;
  pointerX: number;
  pointerY: number;
  scrollProgress: number;
  timeMs: number;
}

export function createOwlConstellation(): OwlConstellation {
  const raw: Array<[number, number, number, OwlRegion, string]> = [
    [0.02, 0.02, 2.6, 'brow-horn', '#F8FAFC'],
    [0.01, 0.09, 1.9, 'brow-horn', '#94A3B8'],
    [0.07, 0.23, 2.1, 'brow-horn', '#F8FAFC'],
    [0.22, 0.33, 2.2, 'brow-horn', '#F8FAFC'],
    [0.36, 0.37, 2.0, 'brow-horn', '#0459FA'],
    [0.44, 0.39, 2.1, 'brow-horn', '#0459FA'],
    [0.66, 0.56, 2.5, 'brow-horn', '#F8FAFC'],
    [0.60, 0.40, 2.0, 'brow-horn', '#94A3B8'],
    [0.44, 0.28, 2.2, 'brow-horn', '#F8FAFC'],
    [0.23, 0.17, 2.0, 'brow-horn', '#94A3B8'],

    [0.34, 0.14, 2.1, 'crown-horn', '#F8FAFC'],
    [0.57, 0.12, 2.2, 'crown-horn', '#F8FAFC'],
    [0.75, 0.16, 2.0, 'crown-horn', '#94A3B8'],
    [0.84, 0.26, 2.1, 'crown-horn', '#F8FAFC'],
    [0.99, 0.18, 2.7, 'crown-horn', '#0459FA'],
    [0.95, 0.29, 2.0, 'crown-horn', '#F8FAFC'],
    [0.79, 0.46, 2.1, 'crown-horn', '#94A3B8'],
    [0.72, 0.51, 2.2, 'crown-horn', '#F8FAFC'],
    [0.62, 0.31, 1.9, 'crown-horn', '#94A3B8'],

    [0.13, 0.33, 2.2, 'face-beak', '#F8FAFC'],
    [0.08, 0.47, 2.0, 'face-beak', '#94A3B8'],
    [0.16, 0.67, 2.1, 'face-beak', '#F8FAFC'],
    [0.40, 0.78, 2.2, 'face-beak', '#F8FAFC'],
    [0.58, 0.98, 2.8, 'face-beak', '#0459FA'],
    [0.71, 0.89, 2.1, 'face-beak', '#F8FAFC'],
    [0.84, 0.72, 2.0, 'face-beak', '#94A3B8'],
    [0.88, 0.44, 2.3, 'face-beak', '#F8FAFC'],
    [0.72, 0.60, 1.9, 'face-beak', '#94A3B8'],
    [0.59, 0.85, 2.2, 'face-beak', '#F8FAFC'],
    [0.50, 0.67, 2.1, 'face-beak', '#0459FA'],
    [0.26, 0.59, 1.9, 'face-beak', '#94A3B8'],
    [0.21, 0.38, 2.0, 'face-beak', '#F8FAFC'],

    [0.34, 0.39, 2.3, 'iris', '#0459FA'],
    [0.36, 0.51, 2.2, 'iris', '#0459FA'],
    [0.45, 0.57, 2.4, 'iris', '#0459FA'],
    [0.57, 0.55, 2.3, 'iris', '#0459FA'],
    [0.62, 0.46, 2.2, 'iris', '#0459FA'],
    [0.56, 0.38, 2.1, 'iris', '#0459FA'],

    [0.50, 0.44, 3.6, 'pupil', '#F8FAFC'],
  ];

  const nodes: OwlNode[] = raw.map(([x, y, radius, region, color], id) => ({
    id,
    x,
    y,
    radius,
    region,
    color,
  }));

  const links: Array<[number, number]> = [
    [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 0],
    [2, 9], [3, 8], [4, 8], [5, 7],
    [10, 11], [11, 12], [12, 13], [13, 14], [14, 15], [15, 16], [16, 17], [17, 18], [18, 10],
    [11, 18], [12, 18], [13, 16],
    [19, 20], [20, 21], [21, 22], [22, 23], [23, 24], [24, 25], [25, 26], [26, 27], [27, 28], [28, 29], [29, 30], [30, 31], [31, 19],
    [20, 30], [21, 30], [22, 29], [23, 28], [24, 28], [25, 27],
    [32, 33], [33, 34], [34, 35], [35, 36], [36, 37], [37, 32],
    [32, 38], [34, 38], [36, 38], [5, 38],
  ];

  let seed = 1337;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  const browTriangles: Array<[number, number, number]> = [
    [0, 1, 9],
    [1, 2, 9],
    [2, 8, 9],
    [2, 3, 8],
    [3, 4, 8],
    [4, 7, 8],
    [4, 5, 7],
    [5, 6, 7],
  ];
  const rockPalette = ['#05070B', '#06080D', '#07090E'];
  const browRocks: OwlBrowRock[] = Array.from({ length: 240 }, (_, i) => {
    const tri = browTriangles[i % browTriangles.length];
    const nA = nodes[tri[0]];
    const nB = nodes[tri[1]];
    const nC = nodes[tri[2]];
    let r1 = rand();
    let r2 = rand();
    if (r1 + r2 > 1) {
      r1 = 1 - r1;
      r2 = 1 - r2;
    }
    const wA = 0.08 + (1 - r1 - r2) * 0.84;
    const wB = 0.08 + r1 * 0.84;
    const wC = 1 - wA - wB;
    return {
      x: nA.x * wA + nB.x * wB + nC.x * wC,
      y: nA.y * wA + nB.y * wB + nC.y * wC,
      size: 2.2 + rand() * 4.2,
      aspect: 0.6 + rand() * 0.35,
      angle: rand() * Math.PI * 2,
      color: rockPalette[i % rockPalette.length],
      alpha: 0.92 + rand() * 0.08,
    };
  });

  return {
    nodes,
    links,
    browRocks,
    eyeCenter: { x: 0.48, y: 0.44, irisRadius: 0.14 },
  };
}

export function projectOwlConstellation(owl: OwlConstellation, view: OwlViewport) {
  const pad = Math.min(view.width, view.height) * 0.12;
  const size = Math.max(120, Math.min(view.width, view.height) - pad * 2);
  const offsetX = (view.width - size) * 0.5;
  const offsetY = (view.height - size) * 0.48;
  const scrollAngle = view.scrollProgress * 0.22;
  const scrollScale = 1 + view.scrollProgress * 0.08;
  const cosA = Math.cos(scrollAngle);
  const sinA = Math.sin(scrollAngle);

  const projectedNodes = owl.nodes.map((node) => {
    const cx = node.x - 0.5;
    const cy = node.y - 0.5;
    const rx = (cx * cosA - cy * sinA) * scrollScale;
    const ry = (cx * sinA + cy * cosA) * scrollScale;
    const gazeFactor = node.region === 'pupil' ? 14 : node.region === 'iris' ? 8 : 5;
    const breathe = Math.sin(view.timeMs * 0.0016 + node.id * 0.5) * 1.6;

    return {
      ...node,
      x: offsetX + (rx + 0.5) * size + view.pointerX * gazeFactor + breathe,
      y: offsetY + (ry + 0.5) * size + view.pointerY * gazeFactor - view.scrollProgress * 12,
    };
  });

  const projectedRocks = owl.browRocks.map((rock) => {
    const cx = rock.x - 0.5;
    const cy = rock.y - 0.5;
    const rx = (cx * cosA - cy * sinA) * scrollScale;
    const ry = (cx * sinA + cy * cosA) * scrollScale;
    return {
      ...rock,
      x: offsetX + (rx + 0.5) * size + view.pointerX * 5,
      y: offsetY + (ry + 0.5) * size + view.pointerY * 5 - view.scrollProgress * 12,
    };
  });

  const eyeNode = projectedNodes.find((n) => n.region === 'pupil')!;
  return {
    nodes: projectedNodes,
    browRocks: projectedRocks,
    eye: {
      x: eyeNode.x,
      y: eyeNode.y,
      irisRadius: owl.eyeCenter.irisRadius * size * scrollScale,
    },
    ringRotation: view.scrollProgress * Math.PI * 1.2 + view.timeMs * 0.0005,
  };
}

export const SCAN_DURATION_MS = 1600;
export const PASS_HOLD_MS = 4500;

export interface BugScanState {
  status: 'idle' | 'scanning' | 'passed';
  label: string;
  eyeFlash: number;
  sweepProgress: number;
  accentColor: string;
}

export function computeBugScanState(
  scanStartTimeMs: number | null,
  currentTimeMs: number,
  reducedMotion = false
): BugScanState {
  if (scanStartTimeMs === null) {
    return {
      status: 'idle',
      label: '[ CLIC EN EL BÚHO PARA ESCANEAR BUGS ]',
      eyeFlash: 0,
      sweepProgress: 0,
      accentColor: '#0459FA',
    };
  }

  const elapsed = Math.max(0, currentTimeMs - scanStartTimeMs);
  if (!reducedMotion && elapsed >= SCAN_DURATION_MS + PASS_HOLD_MS) {
    return {
      status: 'idle',
      label: '[ CLIC EN EL BÚHO PARA ESCANEAR BUGS ]',
      eyeFlash: 0,
      sweepProgress: 0,
      accentColor: '#0459FA',
    };
  }

  if (reducedMotion || elapsed >= SCAN_DURATION_MS) {
    return {
      status: 'passed',
      label: '[ ✓ 0 BUGS · SISTEMA ESTABLE ]',
      eyeFlash: 0.25,
      sweepProgress: 1,
      accentColor: '#10B981',
    };
  }

  const sweepProgress = elapsed / SCAN_DURATION_MS;
  const eyeFlash = Math.sin(sweepProgress * Math.PI);
  return {
    status: 'scanning',
    label: '[ ESCANEANDO DOM... ]',
    eyeFlash,
    sweepProgress,
    accentColor: sweepProgress > 0.75 ? '#10B981' : '#0459FA',
  };
}
