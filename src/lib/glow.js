/**
 * Ambient light colours. `strength` is the peak opacity, set per colour so that
 * bright hues never lift the background enough to break AA text contrast.
 * Bronze, silver and gold belong to the pipeline section only.
 */
export const GLOWS = {
  blue: { rgb: "45 110 255", strength: 0.36 },
  cyan: { rgb: "0 185 230", strength: 0.24 },
  teal: { rgb: "0 180 150", strength: 0.24 },
  violet: { rgb: "130 80 255", strength: 0.34 },
  bronze: { rgb: "200 105 40", strength: 0.3 },
  silver: { rgb: "150 165 190", strength: 0.2 },
  gold: { rgb: "215 160 35", strength: 0.22 },
};

export const GLOW_NAMES = Object.keys(GLOWS);

const smooth = (value) => {
  const t = Math.min(1, Math.max(0, value));
  return t * t * (3 - 2 * t);
};

/**
 * Works out how strongly each colour shows at scroll position `at`.
 * `stops` is an ordered list of { start, end, glow } in the same units as `at`;
 * neighbouring colours cross-fade around their shared edge, so weights total 1.
 */
export function glowWeights(stops, at, fade) {
  const weights = Object.fromEntries(GLOW_NAMES.map((name) => [name, 0]));
  if (!stops.length) return weights;

  let i = stops.findIndex((s) => at < s.end);
  if (i === -1) i = stops.length - 1;
  const cur = stops[i];
  const half = (other) => Math.min(fade, (cur.end - cur.start) / 2, (other.end - other.start) / 2) || 1;

  let share = 0;
  let neighbour = null;
  const prev = stops[i - 1];
  const next = stops[i + 1];
  if (prev && at - cur.start < half(prev)) {
    neighbour = prev;
    share = 1 - smooth(0.5 + (at - cur.start) / (2 * half(prev)));
  } else if (next && cur.end - at < half(next)) {
    neighbour = next;
    share = 1 - smooth(0.5 + (cur.end - at) / (2 * half(next)));
  }
  weights[cur.glow] += 1 - share;
  if (neighbour) weights[neighbour.glow] += share;
  return weights;
}
