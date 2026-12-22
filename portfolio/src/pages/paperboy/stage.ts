import * as T from 'three';
import { carton, pouch, shade, quarter, loadPrints } from './objects';

const clamp = (n: number) => Math.max(0, Math.min(1, n));
function step(n: number, a: number, b: number) {
  const t = clamp((n - a) / (b - a));
  return t * t * (3 - 2 * t);
}
const wrap = (angle: number) => Math.atan2(Math.sin(angle), Math.cos(angle));
type Mode = 'opening' | 'idle' | 'playing';

export async function stage(
  canvas: HTMLCanvasElement,
  slot: HTMLButtonElement,
  signal: AbortSignal,
  play: () => void,
  onMode: (s: Mode) => void,
  fail: () => void,
) {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: true });
  if (!gl) throw Error('WebGL unavailable');
  const prints = await loadPrints();
  if (signal.aborted) return;
  const renderer = new T.WebGLRenderer({ canvas, context: gl, alpha: true, antialias: true });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(24, 1, 0.1, 140);
  const { box, lid, screen } = carton(prints),
    bag = pouch(prints),
    coin = quarter(prints);
  const boxShadow = shade(13.4, 13.1),
    bagShadow = shade(10.35, 5.9);
  const key = new T.DirectionalLight(0xfff6e9, 1.73),
    fill = new T.DirectionalLight(0xe1eeff, 0.89);
  key.position.set(-10, 17, 21);
  fill.position.set(9, 6, -10);
  scene.add(box, bag, boxShadow, bagShadow, new T.HemisphereLight(0xfffefa, 0xffead7, 2.03), key, fill);
  box.add(coin);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let mode: Mode = 'idle',
    start = 0,
    frame = 0,
    previous = 0;
  let angle = 0.41,
    roll = -0.27,
    velocity = 0;
  let moving: 'box' | 'bag' = 'box';
  let pointer: number | null = null,
    lastX = 0,
    lastTime = 0;
  function schedule() {
    if (!frame && !signal.aborted) frame = requestAnimationFrame(draw);
  }
  function setMode(next: Mode) {
    mode = next;
    onMode(next);
    canvas.dataset.pose = next;
    velocity = 0;
    start = performance.now();
    schedule();
  }
  function reset() {
    angle = 0.41;
    roll = -0.27;
    setMode('idle');
  }
  function open() {
    if (mode === 'playing') return;
    angle = 0.41;
    roll = -0.27;
    setMode('opening');
  }
  function launch() {
    if (mode === 'playing') return;
    if (reduced.matches) {
      play();
      return;
    }
    if (mode === 'opening') reset();
    angle = wrap(angle);
    roll = wrap(roll);
    setMode('playing');
  }
  function turn(which: 'box' | 'bag', by: number) {
    if (mode === 'playing') return;
    if (mode === 'opening') reset();
    if (which === 'bag') roll += by;
    else angle += by;
    schedule();
  }
  function size() {
    const width = canvas.clientWidth,
      height = canvas.clientHeight;
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(2, devicePixelRatio));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    schedule();
  }
  const slotPoint = new T.Vector3(),
    aim = new T.Vector3();
  function draw(now: number) {
    frame = 0;
    const elapsed = Math.max(0, now - start);
    const dt = Math.min(44, now - previous);
    previous = now;
    if (mode === 'opening' && elapsed >= 3760) setMode('idle');
    if (mode === 'playing' && elapsed >= 1820) {
      reset();
      play();
      return;
    }
    if (Math.abs(velocity) > 0.00008 && pointer === null) {
      turn(moving, velocity * dt);
      velocity *= Math.exp(-dt / 216);
    }
    const p = mode === 'opening' ? elapsed / 3760 : 1;
    const q = mode === 'playing' ? elapsed / 1820 : 0;
    const lift = step(p, 0.226, 0.465),
      apart = step(p, 0.42, 0.74),
      lower = step(p, 0.642, 0.96);
    const reveal = step(p, 0.025, 0.326) - step(p, 0.6, 1);
    const closeUp = step(q, 0, 0.3),
      push = step(q, 0.63, 1);
    const openLid = step(p, 0.093, 0.26) - step(p, 0.61, 0.8);
    const land = Math.sin(Math.PI * step(p, 0.915, 1)) * 0.09;
    lid.rotation.x = -openLid * 1.93;
    box.position.set(4.18 * apart, 0, 0);
    box.rotation.y =
      (angle - 0.78 * (1 - step(p, 0, 0.45)) - 0.32 * Math.sin(Math.PI * apart)) * (1 - closeUp);
    bag.position.set(-5.43 * apart, 0.71 + 12.44 * lift - 14.94 * lower + land, -0.95 + 3.34 * apart);
    bag.rotation.set(
      0.015 * Math.sin(p * Math.PI),
      roll * apart + 2 * Math.PI * step(p, 0.47, 0.955),
      -0.072 * apart - 0.12 * Math.sin(Math.PI * apart),
    );
    // Keep the sealed edge clear of both walls while passing through the lid.
    if (p < 0.46) {
      const packed = 1 - step(p, 0.405, 0.46);
      bag.rotation.y += box.rotation.y * packed;
      bag.position.x -= 0.95 * Math.sin(box.rotation.y) * packed;
    }
    // The street scene is set deep in the carton, behind the pouch as it lifts.
    screen.position.z = -2.91 + 5.19 * step(p, 0.415, 0.555);
    boxShadow.position.set(box.position.x - 0.17, -6.88, -0.26);
    boxShadow.material.opacity = 0.52;
    bagShadow.position.set(bag.position.x + 0.21, -6.85, bag.position.z);
    bagShadow.material.opacity = 0.49 * lower;
    coin.visible = q > 0.04 && q < 0.66;
    const drop = step(q, 0.21, 0.49),
      insert = step(q, 0.46, 0.65);
    coin.position.set(2.77, 2.4 - 6.45 * drop, 7.45 - 4.7 * insert);
    coin.rotation.set(
      -0.15 * (1 - insert),
      -1.26 * (1 - step(q, 0.045, 0.26)) + 1.57 * insert,
      0.42 * (1 - drop),
    );
    coin.scale.setScalar(step(q, 0.04, 0.17) * (1 - 0.19 * insert));
    // Pan to the slot, then follow the upward tilt of the cabinet into the CRT.
    const zoom = step(q, 0.28, 0.62);
    const span = Math.max(18.4, 22.55 / camera.aspect);
    const distance = (span + 11.25 * reveal) / (2 * Math.tan(Math.PI / 15));
    const focus = (4.18 + 2.72 * zoom) * closeUp;
    const x = focus + (4.18 - focus) * push,
      y = 5.53 * reveal - 3.85 * zoom + 7.05 * push;
    const z = distance + (24 - distance) * closeUp - 6 * zoom - 12.45 * push;
    camera.position.set(x, y + (10.7 + reveal * 2) * (1 - closeUp) + 0.85 * push, z);
    camera.lookAt(aim.set(x, y, 0));
    camera.updateMatrixWorld();
    renderer.render(scene, camera);
    if (mode === 'idle' && Math.cos(angle) > 0.45) {
      slotPoint.set(2.77, -4.05, 4.02).applyMatrix4(box.matrixWorld).project(camera);
      slot.style.left = (1 + slotPoint.x) * 50 + '%';
      slot.style.top = (1 - slotPoint.y) * 50 + '%';
      slot.hidden = false;
    } else slot.hidden = true;
    if (mode !== 'idle') schedule();
  }
  const observer = new ResizeObserver(size);
  observer.observe(canvas);
  const options = { signal };
  canvas.addEventListener(
    'pointerdown',
    (e) => {
      if (!e.isPrimary || e.button !== 0 || mode === 'playing') return;
      if (mode === 'opening') reset();
      moving = e.offsetX < canvas.clientWidth * 0.462 ? 'bag' : 'box';
      pointer = e.pointerId;
      lastX = e.clientX;
      lastTime = e.timeStamp;
      velocity = 0;
      canvas.setPointerCapture(pointer);
    },
    options,
  );
  canvas.addEventListener(
    'pointermove',
    (e) => {
      if (pointer !== e.pointerId) return;
      const shift = ((e.clientX - lastX) * 7.45) / canvas.clientWidth;
      velocity = Math.min(0.015, Math.max(-0.015, shift / Math.max(8, e.timeStamp - lastTime)));
      lastX = e.clientX;
      lastTime = e.timeStamp;
      turn(moving, shift);
    },
    options,
  );
  canvas.addEventListener(
    'lostpointercapture',
    (e) => {
      if (e.pointerId !== pointer) return;
      pointer = null;
      if (e.timeStamp - lastTime > 70 || reduced.matches) velocity = 0;
      schedule();
    },
    options,
  );
  canvas.addEventListener('webglcontextlost', fail, options);
  reduced.addEventListener('change', reset, options);
  signal.addEventListener(
    'abort',
    () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      scene.traverse((mesh) => {
        if (mesh instanceof T.Mesh) {
          mesh.geometry.dispose();
          mesh.material.map?.dispose();
          mesh.material.alphaMap?.dispose();
          mesh.material.dispose();
        }
      });
      renderer.dispose();
    },
    { once: true },
  );
  size();
  if (reduced.matches) reset();
  else open();
  return { open, launch, reset, turn };
}
