// Motion 02. Rebuild the approved loop from the supplied control points.
// One seeded path per fibre. The still photograph and orange band never move.
type Strand = {
  body: { x: number; y: number; h: number; depth: number; tilt: number }[];
  z: number;
  phase: number;
  width: number;
  opacity: number;
  flex: number;
};
const { min, max } = Math;
function buildGuides() {
  const { sin, cos, PI } = Math;
  let seed = 42901;
  function rnd() {
    seed = (Math.imul(1664525, seed) + 1013904223) | 0;
    return (seed >>> 0) / 4294967296;
  }
  const signed = () => rnd() * 2 - 1;
  const locks: Strand[] = [];
  // Each guide runs from free tip to fixed attachment, in the artwork's 1200 x 500 coordinates.
  // Sections are cubic curves. Each thread has its own length, depth, and flex.
  function tuft(
    count: number,
    spread: number,
    alpha: number,
    weight: number,
    phase: number,
    guide: number[],
  ) {
    const n = (guide.length - 2) / 2;
    for (let i = 0; i < count; i++) {
      const z = signed(),
        s = signed(),
        fuzz = rnd() ** 3,
        bow = signed(),
        tip = signed();
      const body = [];
      for (let j = 0; j <= n; j++) {
        const a = j / n;
        const x =
          guide[2 * j] +
          (j === 0 ? tip * Math.min(40, spread * 2.4) : 0) +
          (tip * (1 - a) ** 2 * 0.9 + signed() * 0.28) * spread;
        const y =
          guide[2 * j + 1] +
          spread *
            ((s * (0.52 + 0.3 * cos(a * 7)) +
              bow * sin(a * 9) * 0.36 +
              tip * (1 - a) ** 4 * 1.3 +
              signed() * (0.18 + 0.77 * fuzz)) *
              (1 - 0.45 * a));
        const h = Math.max(0, Math.min(1, (466 - x) / 400));
        body.push({
          x,
          y,
          h: h * h * (2.1 - 1.1 * h),
          depth: z * 16 + 7 * sin(a * 6 + phase),
          tilt: x * 0.009 + phase * 0.31 + z * 0.32,
        });
      }
      locks.push({
        body,
        z,
        phase: phase + z * 0.41 + signed() * 0.24,
        width: weight * (0.47 + 0.93 * rnd()),
        opacity: alpha * (0.35 + 0.9 * rnd()) * (1 - 0.53 * fuzz) * (z > 0.48 ? 1.47 : 0.96),
        flex: (1.03 + signed() * 0.25 + z * 0.14) * (1 + fuzz * 0.32),
      });
    }
  }
  tuft(
    28,
    14,
    0.37,
    0.85,
    0,
    [27, -43, 110, 46, 129, 58, 217, 37, 310, 12, 322, 65, 394, 92, 437, 103, 449, 114, 481, 169],
  );
  tuft(
    14,
    9,
    0.32,
    0.88,
    0.18,
    [74, -33, 129, 66, 165, 51, 227, 35, 319, 11, 331, 84, 385, 96, 414, 107, 447, 118, 478, 170],
  );
  tuft(
    11,
    26,
    0.21,
    0.72,
    0.32,
    [9, -9, 101, 16, 134, 67, 205, 40, 302, 5, 328, 75, 396, 95, 425, 104, 456, 128, 481, 165],
  );
  tuft(
    26,
    15,
    0.39,
    0.86,
    1.26,
    [68, 135, 141, 76, 177, 82, 248, 59, 315, 34, 319, 83, 386, 99, 432, 111, 445, 121, 476, 159],
  );
  tuft(
    14,
    7,
    0.34,
    0.92,
    1.14,
    [98, 114, 179, 68, 163, 94, 255, 59, 323, 33, 306, 83, 391, 101, 423, 109, 445, 116, 471, 145],
  );
  tuft(
    10,
    19,
    0.22,
    0.8,
    0.98,
    [5, 193, 94, 105, 78, 69, 224, 73, 270, 75, 323, 50, 368, 65, 415, 82, 443, 101, 459, 141],
  );
  tuft(
    19,
    12,
    0.36,
    0.83,
    2.52,
    [171, 130, 215, 111, 254, 93, 287, 104, 342, 121, 340, 85, 399, 107, 430, 119, 443, 130, 465, 162],
  );
  tuft(
    9,
    6,
    0.3,
    0.77,
    2.4,
    [212, 125, 248, 96, 263, 99, 292, 106, 330, 119, 355, 83, 390, 105, 419, 119, 450, 124, 464, 164],
  );
  tuft(7, 8, 0.41, 0.85, 3.92, [184, 187, 274, 208, 302, 145, 354, 132, 404, 110, 435, 129, 452, 183]);
  tuft(7, 13, 0.19, 0.69, 4.05, [130, 129, 202, 166, 233, 116, 278, 146, 331, 178, 360, 111, 423, 141]);
  tuft(16, 34, 0.23, 0.77, 0.46, [52, -54, 101, 17, 162, 74, 234, 70, 295, 68, 342, 16, 426, 41]);
  tuft(14, 29, 0.18, 0.8, 1.25, [38, 72, 145, 128, 225, 78, 276, 92, 320, 112, 379, 42, 462, 80]);
  tuft(14, 27, 0.25, 0.77, 1.9, [131, -50, 191, 97, 227, 73, 291, 119, 318, 138, 358, 138, 400, 176]);
  tuft(9, 17, 0.22, 0.7, 2.64, [187, 99, 238, 170, 283, 143, 321, 157, 361, 171, 365, 231, 401, 270]);
  tuft(
    1,
    1,
    0.74,
    1.16,
    0.4,
    [105, -40, 114, 12, 145, 62, 228, 36, 310, 10, 324, 70, 383, 89, 444, 112, 461, 118, 487, 193],
  );
  tuft(1, 1, 0.66, 1.22, 1.12, [27, 124, 119, 62, 222, 91, 277, 54, 317, 28, 341, 103, 403, 104]);
  tuft(1, 1, 0.72, 1.04, 2.3, [150, 88, 224, 129, 254, 81, 276, 97, 327, 134, 356, 84, 399, 107]);
  const ends = [
    [-2, 12, 80, 10, 90, 93, 178, 80, 243, 71, 278, 19, 371, 78],
    [17, -43, 136, 0, 1, 142, 206, 91, 285, 70, 342, 68, 412, 116],
    [-4, 128, 48, 66, 134, 44, 264, 104, 329, 137, 335, 21, 457, 66],
    [6, 199, 61, 173, 25, 88, 163, 75, 294, 60, 257, 154, 377, 130],
    [79, 256, 144, 97, 265, 224, 362, 128, 390, 100, 399, 118, 420, 156],
    [188, 291, 222, 203, 264, 251, 336, 174, 357, 149, 383, 196, 370, 224],
    [51, -63, 163, 136, 231, 29, 253, 119, 284, 230, 357, 97, 416, 194],
    [135, -33, 183, 50, 232, 26, 210, 106, 165, 303, 368, 65, 445, 139],
    [151, 136, 235, 147, 272, 51, 340, 111, 399, 164, 443, 125, 451, 186],
    [301, -10, 351, 24, 369, 80, 459, 58],
    [178, -21, 228, 121, 359, -12, 429, 102],
    [205, 117, 239, 155, 323, 135, 354, 181, 378, 229, 373, 251, 397, 278],
    [270, 318, 256, 227, 292, 181, 330, 167, 360, 155, 380, 181, 381, 227],
  ];
  ends.forEach((g, i) => tuft(1, 1, 0.75, 0.83, i * 1.73, g));
  locks.sort((a, b) => a.z - b.z);

  return locks;
}
const { sin, cos, PI } = Math;
const rnd = (v: number) => Number(v.toFixed(2));
function trace(l: Strand, t: number) {
  const w = ((t + 6.65) * PI) / 4;
  const { z, phase, body } = l;
  const pts = [];
  for (const p of body) {
    const a = (p.x - 216) * 0.0077 + phase * 0.27 + z * 0.29;
    const wave =
      0.83 * sin(w + a) +
      0.225 * sin(2 * w + 1.36 * a + 0.82 * phase + 0.75) +
      0.082 * cos(3 * w + 0.78 * a + phase);
    const flex = (p.h * 0.75 + Math.sqrt(p.h) * 0.25) * (0.5 + 0.5 * l.flex);
    const depth = p.depth + flex * (12 * sin(w + a - 1) + 5 * cos(2 * w + phase));
    const scale = 2600 / (2600 - depth);
    const drift = flex * (7.3 * cos(w + a + z) - 4.6 * wave * wave);
    const lift = flex * (44 * wave + 5.8 * sin(w + phase + z));
    pts.push(rnd(395 + (p.x - 395 + drift) * scale), rnd(92 + (p.y - 92 + lift) * scale));
  }
  return 'M' + pts[0] + ' ' + pts[1] + 'C' + pts.slice(2).join(' ');
}

// A single loop is 48 interpolated segments. The final frame equals the first.
function calculate() {
  return buildGuides().map((l, i) => {
    const x1 = min(l.body[0].x, 260);
    const x2 = min(x1 + 116 + 22 * l.z, 370);
    const frames = Array.from({ length: 49 }, (_, j) => trace(l, j / 6));
    return {
      id: 'uf-' + i,
      x1: rnd(x1),
      x2: rnd(x2),
      opacity: rnd(min(0.98, l.opacity * 1.08)),
      width: rnd(l.width),
      start: frames[0],
      values: frames.join(';'),
    };
  });
}
let cache: ReturnType<typeof calculate> | undefined;
export function strands() {
  return (cache ??= calculate());
}
