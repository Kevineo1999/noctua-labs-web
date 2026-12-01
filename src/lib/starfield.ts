export const DEFAULT_STAR_COUNT = 4000;

export const STAR_COLORS = {
  distant: '#94A3B8',
  mid: '#F8FAFC',
  accent: '#0459FA',
} as const;

export type GalaxyType = 'spiral' | 'barred' | 'elliptical' | 'lenticular' | 'irregular';

export interface GalaxyCluster {
  id: number;
  type: GalaxyType;
  x: number;
  y: number;
  radius: number;
  angle: number;
  aspect: number;
  depth: number;
  phase: number;
}

export interface BackgroundConstellation {
  id: string;
  depth: number;
  phase: number;
  nodes: Array<{ x: number; y: number; radius: number }>;
  links: Array<[number, number]>;
}

export interface CelestialBody {
  id: string;
  kind: 'ringed-planet' | 'pulsar';
  x: number;
  y: number;
  radius: number;
  angle: number;
  depth: number;
  phase: number;
}

export interface MeteorState {
  active: boolean;
  headX: number;
  headY: number;
  tailX: number;
  tailY: number;
  alpha: number;
}

export interface StarParticle {
  x: number;
  y: number;
  radius: number;
  depth: number;
  color: string;
  phase: number;
  twinklePhase?: number;
  clusterId?: number;
}

export interface StarfieldViewport {
  width: number;
  height: number;
  pointerX: number;
  pointerY: number;
  scrollY: number;
  timeMs: number;
}

export function createGalaxyClusters(width: number, height: number): GalaxyCluster[] {
  const minDim = Math.max(260, Math.min(width, height));
  return [
    { id: 0, type: 'spiral', x: Math.round(width * 0.82), y: Math.round(height * 0.22), radius: Math.round(minDim * 0.16), angle: -0.45, aspect: 0.48, depth: 0.46, phase: 0.4 },
    { id: 1, type: 'barred', x: Math.round(width * 0.14), y: Math.round(height * 0.19), radius: Math.round(minDim * 0.14), angle: 0.55, aspect: 0.5, depth: 0.35, phase: 1.2 },
    { id: 2, type: 'lenticular', x: Math.round(width * 0.52), y: Math.round(height * 0.15), radius: Math.round(minDim * 0.15), angle: -0.28, aspect: 0.16, depth: 0.3, phase: 2.1 },
    { id: 3, type: 'elliptical', x: Math.round(width * 0.2), y: Math.round(height * 0.56), radius: Math.round(minDim * 0.12), angle: 0.2, aspect: 0.7, depth: 0.4, phase: 3.0 },
    { id: 4, type: 'irregular', x: Math.round(width * 0.85), y: Math.round(height * 0.58), radius: Math.round(minDim * 0.13), angle: -0.6, aspect: 0.58, depth: 0.52, phase: 3.9 },
    { id: 5, type: 'spiral', x: Math.round(width * 0.3), y: Math.round(height * 0.84), radius: Math.round(minDim * 0.15), angle: 0.72, aspect: 0.45, depth: 0.33, phase: 4.7 },
    { id: 6, type: 'barred', x: Math.round(width * 0.68), y: Math.round(height * 0.8), radius: Math.round(minDim * 0.14), angle: -0.35, aspect: 0.5, depth: 0.42, phase: 5.5 },
  ];
}

export function createBackgroundConstellations(width: number, height: number): BackgroundConstellation[] {
  return [
    {
      id: 'cassiopeia-minor',
      depth: 0.36,
      phase: 0.8,
      nodes: [
        { x: width * 0.08, y: height * 0.36, radius: 1.7 },
        { x: width * 0.11, y: height * 0.4, radius: 1.5 },
        { x: width * 0.14, y: height * 0.37, radius: 1.9 },
        { x: width * 0.17, y: height * 0.42, radius: 1.6 },
        { x: width * 0.2, y: height * 0.38, radius: 1.8 },
      ],
      links: [[0, 1], [1, 2], [2, 3], [3, 4]],
    },
    {
      id: 'lyra-arc',
      depth: 0.44,
      phase: 2.4,
      nodes: [
        { x: width * 0.56, y: height * 0.44, radius: 2.1 },
        { x: width * 0.59, y: height * 0.48, radius: 1.5 },
        { x: width * 0.63, y: height * 0.47, radius: 1.6 },
        { x: width * 0.61, y: height * 0.53, radius: 1.7 },
        { x: width * 0.57, y: height * 0.52, radius: 1.5 },
      ],
      links: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 1]],
    },
    {
      id: 'cygnus-cross',
      depth: 0.32,
      phase: 4.1,
      nodes: [
        { x: width * 0.44, y: height * 0.68, radius: 1.8 },
        { x: width * 0.48, y: height * 0.73, radius: 2.0 },
        { x: width * 0.52, y: height * 0.78, radius: 1.7 },
        { x: width * 0.45, y: height * 0.76, radius: 1.5 },
        { x: width * 0.51, y: height * 0.7, radius: 1.5 },
      ],
      links: [[0, 1], [1, 2], [3, 1], [1, 4]],
    },
  ];
}

export function createCelestialBodies(width: number, height: number): CelestialBody[] {
  return [
    { id: 'saturn-minor', kind: 'ringed-planet', x: Math.round(width * 0.12), y: Math.round(height * 0.72), radius: 9, angle: 0.42, depth: 0.58, phase: 1.1 },
    { id: 'pulsar-alpha', kind: 'pulsar', x: Math.round(width * 0.66), y: Math.round(height * 0.32), radius: 2.6, angle: 0, depth: 0.64, phase: 0.5 },
    { id: 'pulsar-beta', kind: 'pulsar', x: Math.round(width * 0.28), y: Math.round(height * 0.14), radius: 2.3, angle: 0.78, depth: 0.5, phase: 2.8 },
  ];
}

export function computeMeteorState(timeMs: number, width: number, height: number): MeteorState {
  const cycleMs = 15000;
  const delayMs = 5000;
  const durationMs = 1100;
  const cycleIndex = Math.floor(Math.max(0, timeMs) / cycleMs);
  const elapsed = (Math.max(0, timeMs) % cycleMs) - delayMs;

  if (elapsed < 0 || elapsed > durationMs) {
    return { active: false, headX: 0, headY: 0, tailX: 0, tailY: 0, alpha: 0 };
  }

  const progress = elapsed / durationMs;
  const lane = cycleIndex % 4;
  const startX = width * (lane === 0 ? 0.88 : lane === 1 ? 0.58 : lane === 2 ? 0.94 : 0.35);
  const startY = height * (lane === 0 ? 0.08 : lane === 1 ? 0.04 : lane === 2 ? 0.32 : 0.06);
  const vx = width * (lane === 3 ? 0.46 : -0.52);
  const vy = height * (lane === 2 ? 0.36 : 0.42);

  const headX = startX + vx * progress;
  const headY = startY + vy * progress;
  const tailFactor = Math.max(0, progress - 0.16);
  const tailX = startX + vx * tailFactor;
  const tailY = startY + vy * tailFactor;
  const alpha = Math.sin(progress * Math.PI);

  return { active: true, headX, headY, tailX, tailY, alpha };
}

function sampleGalaxyPoint(cluster: GalaxyCluster, index: number, rand: () => number) {
  const u = rand();
  const v = rand();
  const radial = Math.pow(u, 1.75) * cluster.radius;
  let localX = 0;
  let localY = 0;

  if (cluster.type === 'spiral') {
    const arms = cluster.id % 2 === 0 ? 2 : 3;
    const armAngle = (index % arms) * ((Math.PI * 2) / arms);
    const theta = armAngle + (radial / cluster.radius) * 3.8 + (v - 0.5) * 0.55;
    localX = Math.cos(theta) * radial;
    localY = Math.sin(theta) * radial * cluster.aspect;
  } else if (cluster.type === 'barred') {
    const barHalf = cluster.radius * 0.42;
    if (u < 0.38) {
      localX = (v * 2 - 1) * barHalf;
      localY = (rand() - 0.5) * cluster.radius * 0.12;
    } else {
      const side = index % 2 === 0 ? 1 : -1;
      const armProgress = (u - 0.38) / 0.62;
      const theta = (side > 0 ? 0 : Math.PI) + armProgress * 2.4 + (v - 0.5) * 0.45;
      const dist = barHalf + armProgress * cluster.radius * 0.58;
      localX = Math.cos(theta) * dist;
      localY = Math.sin(theta) * dist * cluster.aspect;
    }
  } else if (cluster.type === 'lenticular') {
    const spreadX = (v * 2 - 1) * Math.pow(u, 0.85) * cluster.radius;
    const bulge = Math.exp(-Math.pow(spreadX / (cluster.radius * 0.25), 2));
    const spreadY = (rand() - 0.5) * cluster.radius * (0.06 + 0.18 * bulge);
    localX = spreadX;
    localY = spreadY;
  } else if (cluster.type === 'elliptical') {
    const theta = v * Math.PI * 2;
    const r = Math.pow(u, 2.1) * cluster.radius;
    localX = Math.cos(theta) * r;
    localY = Math.sin(theta) * r * cluster.aspect;
  } else {
    const lobe = index % 3;
    const offsetX = lobe === 0 ? -0.25 : lobe === 1 ? 0.28 : 0.05;
    const offsetY = lobe === 0 ? 0.15 : lobe === 1 ? -0.18 : 0.22;
    const theta = v * Math.PI * 2;
    const r = Math.pow(u, 1.4) * cluster.radius * 0.6;
    localX = offsetX * cluster.radius + Math.cos(theta) * r;
    localY = (offsetY * cluster.radius + Math.sin(theta) * r) * cluster.aspect;
  }

  const cosA = Math.cos(cluster.angle);
  const sinA = Math.sin(cluster.angle);
  return {
    x: Math.round(cluster.x + localX * cosA - localY * sinA),
    y: Math.round(cluster.y + localX * sinA + localY * cosA),
  };
}

export function createStarfield(count: number, width: number, height: number): StarParticle[] {
  let seed = 42;
  const nextRand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  const clusters = createGalaxyClusters(width, height);

  return Array.from({ length: count }, (_, index) => {
    const inGalaxy = index % 3 !== 0;
    const tier = index % 10;
    const color =
      tier === 0 || (inGalaxy && tier === 5)
        ? STAR_COLORS.accent
        : tier < 5
          ? STAR_COLORS.mid
          : STAR_COLORS.distant;

    if (inGalaxy) {
      const cluster = clusters[index % clusters.length];
      const pt = sampleGalaxyPoint(cluster, index, nextRand);
      const radius = tier === 0 ? 1.45 : tier < 4 ? 0.95 : 0.55;
      return {
        x: pt.x,
        y: pt.y,
        radius,
        depth: cluster.depth,
        color,
        phase: cluster.phase,
        twinklePhase: nextRand() * Math.PI * 2,
        clusterId: cluster.id,
      };
    }

    const depth = tier === 0 ? 0.92 : tier < 4 ? 0.52 : 0.22;
    const radius = tier === 0 ? 1.65 : tier < 4 ? 1.05 : 0.65;
    return {
      x: Math.round(nextRand() * width),
      y: Math.round(nextRand() * height),
      radius,
      depth,
      color,
      phase: nextRand() * Math.PI * 2,
      twinklePhase: nextRand() * Math.PI * 2,
    };
  });
}

export function projectStar(star: StarParticle, view: StarfieldViewport) {
  const parallaxX = view.pointerX * 28 * star.depth;
  const parallaxY = view.pointerY * 28 * star.depth - view.scrollY * 0.22 * star.depth;
  const driftX = Math.sin(view.timeMs * 0.0004 + star.phase) * 4 * star.depth;
  const w = Math.max(1, view.width);
  const h = Math.max(1, view.height);
  const x = (((star.x + parallaxX + driftX) % w) + w) % w;
  const y = (((star.y + parallaxY) % h) + h) % h;
  const twinkle = star.twinklePhase ?? star.phase;
  const alpha = 0.45 + 0.45 * Math.sin(view.timeMs * 0.0018 + twinkle);
  return { x, y, alpha };
}
