/** Seeded random number generator (mulberry32), returning values in [0, 1) */
function createRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32;
  };
}

const OUTLINE_POINTS = 360;

/**
 * Random closed outline around an origin: one radius per degree, made of a few
 * waves. Every radius is positive, so the shape is always a single body.
 */
function createOutline(seed: number) {
  const random = createRandom(seed);
  const waves = [2, 3, 4, 5].map((frequency) => ({
    frequency,
    amplitude: (0.15 + random() * 0.45) / frequency,
    phase: random() * Math.PI * 2,
  }));

  return Array.from({ length: OUTLINE_POINTS }, (_, degree) => {
    const angle = (degree / OUTLINE_POINTS) * Math.PI * 2;
    return waves.reduce(
      (radius, { frequency, amplitude, phase }) =>
        radius + amplitude * Math.sin(frequency * angle + phase),
      1
    );
  });
}

/** Keeps only the largest group of cells joined horizontally or vertically */
function keepLargestGroup(mask: boolean[], columns: number) {
  const visited = new Set<number>();
  let largest: number[] = [];

  mask.forEach((filled, start) => {
    if (!filled || visited.has(start)) return;

    const group = [start];
    visited.add(start);
    // The group grows while it is being walked
    for (const cell of group) {
      const column = cell % columns;
      const neighbours = [cell - columns, cell + columns];
      if (column > 0) neighbours.push(cell - 1);
      if (column < columns - 1) neighbours.push(cell + 1);

      for (const neighbour of neighbours) {
        if (mask[neighbour] && !visited.has(neighbour)) {
          visited.add(neighbour);
          group.push(neighbour);
        }
      }
    }
    if (group.length > largest.length) largest = group;
  });

  const kept = new Set(largest);
  return mask.map((_, cell) => kept.has(cell));
}

/**
 * Picks the cells of a grid (row by row) that fall inside a random shape
 * stretched to fill it. The result is always one connected body, and the same
 * seed always gives the same shape.
 */
export function createShapeMask(columns: number, rows: number, seed: number) {
  const radii = createOutline(seed);
  const points = radii.map((radius, degree) => {
    const angle = (degree / OUTLINE_POINTS) * Math.PI * 2;
    return { x: radius * Math.cos(angle), y: radius * Math.sin(angle) };
  });
  const minX = Math.min(...points.map(({ x }) => x));
  const maxX = Math.max(...points.map(({ x }) => x));
  const minY = Math.min(...points.map(({ y }) => y));
  const maxY = Math.max(...points.map(({ y }) => y));

  const mask = Array.from({ length: columns * rows }, (_, cell) => {
    const x = minX + (((cell % columns) + 0.5) / columns) * (maxX - minX);
    const y =
      minY + ((Math.floor(cell / columns) + 0.5) / rows) * (maxY - minY);
    const turn = Math.atan2(y, x) / (Math.PI * 2) + 1;
    const degree = Math.round(turn * OUTLINE_POINTS) % OUTLINE_POINTS;
    return Math.hypot(x, y) <= radii[degree];
  });

  return keepLargestGroup(mask, columns);
}
