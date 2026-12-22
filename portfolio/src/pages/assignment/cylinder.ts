// Orthographic surface renderer, dimensions in inches. The October print sheets
// specify a seam on the back. Their centre line is the front of the cue.
const bands = [
  // axial start, end, diameter at start/end, sheet x, y, width, height, Cauce x
  [0.46, 0.89, 1.251, 1.245, 0, 1.21, 0.43, 3.93, 1.05],
  [0.89, 4.44, 1.245, 1.197, 0.58, 1.22, 3.55, 3.91, 2.05],
  [4.44, 4.89, 1.197, 1.19, 4.28, 1.295, 0.45, 3.76, 6.17],
  [16.57, 16.95, 1.031, 1.026, 5.33, 1.555, 0.38, 3.24, 7.19],
  [16.97, 27.97, 1.025, 0.875, 5.86, 1.565, 11, 3.22, 8.14],
  [28, 28.37, 0.875, 0.87, 17.01, 1.8, 0.37, 2.75, 20.44],
];
const tau = Math.PI * 2;
const peak = (x: number, at: number, width: number) => Math.exp(-(((x - at) / width) ** 2));
function pixels(img: HTMLImageElement) {
  const temp = document.createElement('canvas');
  temp.width = img.naturalWidth;
  temp.height = img.naturalHeight;
  const ctx = temp.getContext('2d', { willReadFrequently: true })!;
  ctx.drawImage(img, 0, 0);
  return ctx.getImageData(0, 0, temp.width, temp.height);
}
export function renderer(canvas: HTMLCanvasElement, img: HTMLImageElement, cauce: boolean, front: boolean) {
  const sheet = pixels(img);
  const wide = cauce ? 21.41 : 18.2,
    high = cauce ? 7 : 6;
  const w = canvas.width,
    h = canvas.height;
  const ctx = canvas.getContext('2d')!;
  const frame = ctx.createImageData(w, h);
  const scale = w / (front ? 14.2 : 6.67);
  // For a fixed camera only the circumferential texture coordinate changes
  // during rotation. Cache normals, material response and axial position.
  const size = w * h;
  const theta = new Float32Array(size),
    u = new Float32Array(size),
    v = new Float32Array(size);
  const bend = new Float32Array(size),
    light = new Float32Array(size),
    glare = new Float32Array(size);
  const mat = new Uint8Array(size);
  const grain = new Uint8Array(1024 * 512);
  let seed = 1975;
  for (let i = 0; i < grain.length; i++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    grain[i] = seed >>> 24;
  }
  for (let col = 0; col < w; col++) {
    const x = col / scale + (front ? 15.61 : -0.52);
    if (x < 0) continue;
    const band = bands.find((b) => x >= b[0] && x <= b[1]);
    let radius = band
      ? (band[2] + ((band[3] - band[2]) * (x - band[0])) / (band[1] - band[0])) / 2
      : x < 0.46
        ? 0.615
        : x < 16.57
          ? 0.595 - (x - 4.89) * 0.0068
          : x > 29
            ? 0.421
            : x < 27.97
              ? 0.512
              : 0.434;
    let material = band ? 1 : x >= 4.89 && x < 16.57 ? 2 : x < 0.46 ? 3 : 4;
    if (x < 0.13) radius -= 0.126 - Math.sqrt(0.126 ** 2 - (x - 0.126) ** 2 + 0.0011);
    if (x < 0.46) radius -= 0.012 * peak(x, 0.315, 0.017);
    const r = scale * radius;
    const join = band ? Math.min(x - band[0], band[1] - x) : 1;
    const edge = join < 0.018 ? 0.35 + join * 32 : 1;
    const rim =
      x < 0.46
        ? 1 - 0.62 * peak(x, 0.312, 0.014) + 0.47 * peak(x, 0.337, 0.011) - 0.32 * peak(x, 0.412, 0.016)
        : 1;
    const t = band ? (x - band[0]) / (band[1] - band[0]) : 0;
    for (let row = 0; row < h; row++) {
      const k = row * w + col,
        y = (row + 0.5 - h / 2) / r;
      if (Math.abs(y) >= 1) continue;
      const normalZ = Math.sqrt(1 - y * y);
      // Orthographic intersection with a tapered cylinder.
      theta[k] = Math.asin(y) / tau;
      mat[k] = material;
      frame.data[k * 4 + 3] = Math.min(1, (1 - Math.abs(y)) * r) * 255;
      if (band) {
        u[k] =
          ((cauce ? band[8] + 0.125 + band[6] * t : band[4] + 0.012 + (band[6] - 0.024) * t) *
            sheet.width) /
          wide;
        v[k] = ((cauce ? radius * tau : band[7] - 0.028) * sheet.height) / high;
        bend[k] = cauce
          ? (Math.abs(band[3] - band[2]) * Math.PI * radius * Math.PI * 0.5 * sheet.width) / wide / band[6]
          : 0;
      } else u[k] = Math.floor(x * 145) & 1023;
      // Broad softbox, a narrow reflected strip, and a warm bounce.
      light[k] = (0.38 + 0.53 * normalZ - 0.22 * y + 0.18 * peak(y, -0.53, 0.39)) * rim * edge;
      glare[k] =
        (48 * peak(y, -0.62, 0.132) +
          16 * peak(y, -0.72, 0.027) +
          14 * peak(y, -0.92, 0.055) +
          13 * peak(y, 0.76, 0.083) +
          24 * peak(y, 0.96, 0.025)) *
        (material === 2 ? 0.34 : material === 3 ? 0.53 : 1) *
        rim *
        edge *
        (0.74 + 0.26 * Math.sin(2.3 + x * 0.89));
    }
  }
  const centre = ((cauce ? 3.78 : 3.175) * sheet.height) / high;
  const tex = sheet.data,
    rgba = frame.data;
  return (turn: number) => {
    const angle = turn / 360;
    for (let k = 0; k < size; k++) {
      if (!mat[k]) continue;
      const a = theta[k] + angle;
      const q = a - Math.floor(a + 0.5);
      const index = k * 4;
      const shade = light[k],
        spec = glare[k];
      let red, green, blue;
      if (mat[k] === 1) {
        const sx = u[k] + bend[k] * q * q * 4,
          sy = centre + v[k] * q;
        const p = (Math.floor(sy) * sheet.width + Math.floor(sx)) * 4;
        // Blend between adjacent samples as the pattern rolls into view.
        const f = sy - Math.floor(sy),
          next = p + sheet.width * 4;
        red = tex[p] + f * (tex[next] - tex[p]);
        green = tex[p + 1] + f * (tex[next + 1] - tex[p + 1]);
        blue = tex[p + 2] + f * (tex[next + 2] - tex[p + 2]);
      } else {
        const i = u[k] + (Math.floor((q + 0.5) * 512) & 511) * 1024;
        const n = grain[i];
        const base =
          mat[k] === 2
            ? 16 + n * 0.074 + (n - grain[(i + 1024) % grain.length]) * 0.054
            : mat[k] === 3
              ? 24 + n * 0.023
              : 18 + n * 0.014;
        red = base;
        green = base;
        blue = base + 1;
      }
      rgba[index] = red * shade + spec * 1.03;
      rgba[index + 1] = green * shade + spec;
      rgba[index + 2] = blue * shade + spec * 0.97;
    }
    ctx.putImageData(frame, 0, 0);
  };
}
