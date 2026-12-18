export const REF_W = 736;
export const REF_H = 414;
export const PITCH = 92;
export const CARD_SIDE = 118;

export const easeInOutQuint = (t: number) =>
  t < 0.5 ? 16 * t * t * t * t * t : 1 - Math.pow(-2 * t + 2, 5) / 2;

export const easeOutQuint = (t: number) => 1 - Math.pow(1 - t, 5);

export const VKEYS: [number, number][] = [
  [0, 0], [0.4, 0.48], [2.8, 0.44], [3.25, 1.23], [3.6, 2.52], [3.95, 2.04], [4.2, 1.09], [4.45, 0.34],
  [4.65, 3.06], [4.85, 3.75], [5.15, 2.04], [5.45, 0.45], [6.2, 0.25], [6.8, 0], [7, 0], [7.2, -0.13],
  [7.6, -0.45], [8, -0.72], [8.4, -1.52], [8.8, -2.71], [9.2, -3.9], [9.6, -4.24], [10, -3.14], [10.4, -2.12],
  [10.8, -1.27], [11.2, -0.72], [11.6, -0.36], [12, -0.12], [12.25, 0], [12.4, -0.37], [12.8, -0.23], [13.2, -0.15],
  [13.6, -0.05], [13.85, 0], [14, 0], [14.2, 0.24], [14.4, 0.51], [14.6, 0.95], [14.8, 2.21], [15.05, 3.47],
  [15.3, 1.9], [15.5, 1.25], [15.7, 0.95], [15.9, 0.5], [16.05, 0.2], [16.25, 0], [19, 0],
];

export const GLIDES: [number, number, number][] = [
  [0, 7.0, -6.2],
  [7.0, 12.3, 8.55],
  [12.3, 13.95, 0.27],
  [13.95, 16.3, -2.62],
];

export const CYCLE = VKEYS[VKEYS.length - 1][0];
const STEP = 1 / 240;

const TABLE: number[] = (() => {
  const speed = (t: number) => {
    let i = 0;
    while (i < VKEYS.length - 2 && VKEYS[i + 1][0] <= t) i++;
    const [t0, v0] = VKEYS[i];
    const [t1, v1] = VKEYS[i + 1];
    const k = Math.min(1, Math.max(0, (t - t0) / (t1 - t0)));
    return v0 + (v1 - v0) * (0.5 - Math.cos(Math.PI * k) / 2);
  };
  const n = Math.round(CYCLE / STEP);
  const raw = [0];
  for (let i = 1; i <= n; i++) raw.push(raw[i - 1] + speed((i - 0.5) * STEP) * STEP);
  const out = raw.slice();
  for (const [a, b, by] of GLIDES) {
    const ia = Math.round(a / STEP);
    const ib = Math.round(b / STEP);
    const got = raw[ib] - raw[ia];
    const k = got === 0 ? 0 : by / got;
    const base = out[ia];
    for (let i = ia + 1; i <= ib; i++) out[i] = base + (raw[i] - raw[ia]) * k;
    for (let i = ib + 1; i <= n; i++) out[i] = out[ib];
  }
  return out;
})();

/** Offset (in cards) of the scheduled strip, t seconds into the loop. */
export function scheduleAt(t: number): number {
  const u = ((t % CYCLE) + CYCLE) % CYCLE;
  const f = u / STEP;
  const i = Math.min(TABLE.length - 2, Math.floor(f));
  return TABLE[i] + (TABLE[i + 1] - TABLE[i]) * (f - i);
}

/** Wraps a card's distance from the crown (in cards) into [-n/2, n/2). */
export function wrap(d: number, n: number): number {
  return d - n * Math.floor(d / n + 0.5);
}

/** How far a card at |d| reference px from the centre sits below the crown, and its scale. */
export function hill(d: number): { drop: number; scale: number } {
  const a = Math.abs(d);
  const drop = 0.3 * a + 0.0068 * Math.max(0, a - 180) ** 2;
  const scale = 1 - 0.09 * Math.min(1, a / 368);
  return { drop, scale };
}

/** A card's laid-out size in reference px: the same area for every aspect. */
export function cardSize(w: number, h: number): { w: number; h: number } {
  const ar = w / h;
  return { w: CARD_SIDE * Math.sqrt(ar), h: CARD_SIDE / Math.sqrt(ar) };
}
