import { useEffect, useRef } from 'react';
import land from './land.json';

// Static coastlines and illustrative locations only. No tracking or client data.
function draw(can: HTMLCanvasElement, ctx: CanvasRenderingContext2D) {
  const size = Math.min(1900, Math.max(Math.round(can.clientWidth * 2), 800));
  can.width = size;
  can.height = size;
  const r = size * 0.485,
    m = size / 2,
    rad = Math.PI / 180,
    tilt = 28 * rad,
    st = Math.sin(tilt),
    ct = Math.cos(tilt);
  function project(lon: number, lat: number) {
    const a = (lon + 90) * rad,
      b = lat * rad,
      x = Math.cos(b) * Math.sin(a),
      y = Math.sin(b),
      z = Math.cos(a) * Math.cos(b);
    const h = st * z - ct * y;
    return [x * 0.968 - h * 0.251, x * 0.251 + h * 0.968, ct * z + st * y];
  }
  ctx.translate(m, m);
  ctx.scale(r, r);
  ctx.fillStyle = '#181918';
  ctx.beginPath();
  ctx.arc(0, 0, 1, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 0.001;
  ctx.strokeStyle = '#666865';
  ctx.stroke();
  ctx.strokeStyle = 'rgba(225,226,218,.23)';
  ctx.lineWidth = 0.0008;
  const grid = (f: (n: number) => number[], start: number, end: number, step: number) => {
    let last = false;
    ctx.beginPath();
    for (let k = start; k <= end; k += step) {
      let [x, y, z] = f(k);
      if (z >= 0) {
        if (last) ctx.lineTo(x, y);
        else ctx.moveTo(x, y);
      }
      last = z >= 0;
    }
    ctx.stroke();
  };
  for (let i = -180; i < 180; i += 15) grid((lat) => project(i, lat), -90, 90, 1);
  for (let i = -75; i <= 75; i += 15) grid((lon) => project(lon, i), -180, 180, 1);
  ctx.fillStyle = '#d7d7d0';
  for (let j = 0; j < land.length; j++) {
    const lat = -85 + j * 0.68,
      s = 0.68 / Math.cos(lat * rad),
      row = land[j];
    for (let i = 0; i < row.length; i += 2) {
      for (let k = row[i]; k < row[i + 1]; k++) {
        let [x, y, z] = project(k * s, lat);
        if (z < 0) continue;
        ctx.globalAlpha = 0.55 + z * 0.41;
        ctx.beginPath();
        ctx.arc(x, y, 0.002 + 0.0015 * z, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  ctx.globalAlpha = 1;
  const loc = [
    [-98, 29],
    [-95, 30],
    [-96.8, 32.8],
    [-104.9, 39.7],
    [-118, 34],
    [-115, 36],
    [-122, 37.8],
    [-122, 47],
    [-73.9, 40.7],
    [-112, 33],
    [-87.7, 41.8],
    [-84.4, 33.8],
    [-71, 42],
    [-80, 26],
    [-97, 35],
    [-99, 19],
    [-122, 49],
    [-66, 18],
    [-90, 30],
    [-86, 36],
    [-79, 44],
  ];
  loc.forEach(([lon, lat], i) => {
    const [x, y] = project(lon, lat);
    const h = i < 3 ? 0.012 : i % 4 === 0 ? 0.01 : 0.0074;
    ctx.fillStyle = '#ff4a20';
    ctx.beginPath();
    ctx.arc(x, y, h, 0, Math.PI * 2);
    ctx.fill();
    if (i % 3 === 0) {
      ctx.strokeStyle = '#ff4a20';
      ctx.lineWidth = 0.002;
      ctx.beginPath();
      ctx.arc(x, y, h * 2.35, 0, Math.PI * 2);
      ctx.stroke();
    }
  });
}

export function Globe() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext('2d');
    if (!el || !ctx) return;
    let width = 0;
    const paint = () => {
      if (Math.abs(width - el.clientWidth) > 8) {
        width = el.clientWidth;
        draw(el, ctx);
      }
    };
    paint();
    const observer = new ResizeObserver(paint);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <canvas
      ref={canvas}
      className="uglobe"
      role="img"
      aria-label="Illustration of the Data Studio globe with sample visitor locations"
    />
  );
}
