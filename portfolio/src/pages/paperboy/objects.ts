import * as T from 'three';

const prints = import.meta.glob<string>('./art/*', { query: '?inline', eager: true, import: 'default' });

function surface(width: number, height: number, paint: (ctx: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  paint(canvas.getContext('2d')!);
  return new T.CanvasTexture(canvas);
}

type PrintSet = Record<string, T.Texture>;

export async function loadPrints() {
  const loader = new T.TextureLoader();
  const textures: PrintSet = {};
  await Promise.all(
    Object.entries(prints).map(async ([path, url]) => {
      const map = await loader.loadAsync(url);
      map.colorSpace = T.SRGBColorSpace;
      map.anisotropy = 4;
      textures[path.split('/').pop()!.split('.')[0]] = map;
    }),
  );
  return textures;
}

type Vertex = [number, number, number, number, number];
// Physical panel corners (cm) and coordinates on each flattened print.
function panel(group: T.Group, map: T.Texture, vertices: Vertex[], alphaMap: T.Texture | null = null) {
  const geometry = new T.BufferGeometry();
  geometry.setAttribute(
    'position',
    new T.Float32BufferAttribute(
      vertices.flatMap((v) => v.slice(0, 3)),
      3,
    ),
  );
  geometry.setAttribute(
    'uv',
    new T.Float32BufferAttribute(
      vertices.flatMap((v) => v.slice(3)),
      2,
    ),
  );
  geometry.setIndex([0, 1, 2, 0, 2, 3]);
  geometry.computeVertexNormals();
  const mat = new T.MeshPhongMaterial({
    map,
    alphaMap,
    alphaTest: 0.5,
    side: T.FrontSide,
    specular: 0x151515,
    shininess: 32,
  });
  const mesh = new T.Mesh(geometry, mat);
  // Matte inner stock prevents the outside print appearing backwards through the window.
  const lining = new T.MeshStandardMaterial({
    side: T.BackSide,
    color: 0x372f2a,
    roughness: 0.95,
    alphaMap,
    alphaTest: 0.5,
  });
  group.add(mesh, new T.Mesh(geometry, lining));
  return mesh;
}

export function carton(tex: PrintSet) {
  const box = new T.Group();
  // Arcade window, centered on the raised part of the front.
  const windowMask = surface(900, 1512, (ctx) => {
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, 900, 1512);
    ctx.fillStyle = 'black';
    ctx.beginPath();
    ctx.roundRect(99, 95, 699, 596, 83);
    ctx.fill();
  });
  const seam = 0.327;
  panel(box, tex.front, [
    [-4.2, -6.85, 4, 0, 0],
    [4.2, -6.85, 4, 1, 0],
    [4.2, -2.25, 4, 1, seam],
    [-4.2, -2.25, 4, 0, seam],
  ]);
  panel(
    box,
    tex.front,
    [
      [-4.2, -2.25, 4, 0, seam],
      [4.2, -2.25, 4, 1, seam],
      [4.2, 6.85, 1.4, 1, 1],
      [-4.2, 6.85, 1.4, 0, 1],
    ],
    windowMask,
  );
  panel(box, tex.back, [
    [4.2, -6.85, -4, 0, 0],
    [-4.2, -6.85, -4, 1, 0],
    [-4.2, 6.85, -4, 1, 1],
    [4.2, 6.85, -4, 0, 1],
  ]);
  for (const side of [-1, 1]) {
    const x = side * 4.2;
    const a = side < 0 ? tex.rider : tex.logo;
    const point = (y: number, z: number): Vertex => [x, y, z, 0.5 - (side * z) / 8, (y + 6.85) / 13.7];
    const add = (lo: number, hi: number, z: number) => {
      const row = [point(lo, -4), point(lo, 4), point(hi, z), point(hi, -4)];
      panel(box, a, side < 0 ? row : row.reverse());
    };
    add(-6.85, -2.25, 4);
    add(-2.25, 6.85, 1.4);
  }
  const base = new T.Mesh(
    new T.BoxGeometry(8.38, 0.04, 7.96),
    new T.MeshStandardMaterial({ color: 0x1f1919 }),
  );
  base.position.y = -6.83;
  box.add(base);
  const lid = new T.Group();
  lid.position.set(0, 6.85, -4);
  panel(lid, tex.lid, [
    [-4.2, 0, 5.4, 0, 0],
    [4.2, 0, 5.4, 1, 0],
    [4.2, 0, 0, 1, 0.975],
    [-4.2, 0, 0, 0, 0.975],
  ]);
  box.add(lid);
  // The printed streetscape on the reverse fills the cabinet when the pouch is out.
  const street = tex.back.clone();
  street.repeat.set(0.97, 0.465);
  street.offset.set(0.015, 0.534);
  const screen = new T.Mesh(new T.PlaneGeometry(8.14, 6.91), new T.MeshBasicMaterial({ map: street }));
  screen.position.set(0, 3.18, 2.28);
  screen.rotation.x = -0.2783;
  box.add(screen);
  return { box, lid, screen };
}

// The pouch has an irregular heat-sealed edge. Inflate from its actual printed
// silhouette, leaving the perimeter flat where the two surfaces meet.
export function pouch(tex: PrintSet) {
  const bag = new T.Group(),
    w = 152,
    h = 210;
  const ctx = document.createElement('canvas').getContext('2d')!;
  ctx.canvas.width = w + 1;
  ctx.canvas.height = h + 1;
  ctx.drawImage(tex.face.image, 0, 0, w + 1, h + 1);
  const rgba = ctx.getImageData(0, 0, w + 1, h + 1).data;
  const distance = new Float32Array((w + 1) * (h + 1));
  for (let i = 0; i < distance.length; i++) {
    distance[i] =
      rgba[4 * i + 3] < 170 || i % (w + 1) === 0 || i % (w + 1) === w
        ? 0
        : Math.min(45, (distance[i - 1] || 0) + 1, (distance[i - w - 1] || 0) + 1);
  }
  for (let i = distance.length - 1; i >= 0; i--) {
    distance[i] = Math.min(distance[i], (distance[i + 1] || 0) + 1, (distance[i + w + 1] || 0) + 1);
  }
  // Smooth changes in depth across the folds.
  for (let pass = 0; pass < 10; pass++) {
    const prev = distance.slice();
    for (let i = w + 2; i < distance.length - w - 2; i++)
      if (prev[i])
        distance[i] = (prev[i] * 2 + prev[i - 1] + prev[i + 1] + prev[i + w + 1] + prev[i - w - 1]) / 6;
  }
  for (const face of [true, false]) {
    const geo = new T.PlaneGeometry(7.48, 10.4, w, h);
    const pos = geo.attributes.position,
      uv = geo.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i),
        y = pos.getY(i);
      const d = distance[i];
      const fold =
        (Math.sin(x * 5 + y * 0.43) + 0.48 * Math.cos(x * 9 - y * 2)) * 0.023 * Math.exp(-d / 12);
      const depth = 0.012 + (0.71 * (1 - Math.cos(Math.PI * Math.min(d / 43, 1)))) / 2;
      pos.setZ(i, (face ? depth : -depth) + fold + 0.045 * Math.sin(y * 1.75 + x * 0.5));
      if (!face) uv.setX(i, 1 - uv.getX(i));
    }
    geo.computeVertexNormals();
    const material = new T.MeshPhongMaterial({
      map: face ? tex.face : tex.reverse,
      alphaTest: 0.46,
      side: face ? T.FrontSide : T.BackSide,
      shininess: 48,
      specular: 0x292929,
    });
    bag.add(new T.Mesh(geo, material));
  }
  return bag;
}

export function quarter(tex: PrintSet) {
  const token = new T.Group();
  const rim = new T.MeshStandardMaterial({ color: 0xffcb73, metalness: 0.35, roughness: 0.38 });
  const body = new T.Mesh(new T.CylinderGeometry(0.94, 0.94, 0.13, 96), rim);
  body.rotation.x = Math.PI / 2;
  token.add(body);
  const stamp = new T.MeshPhongMaterial({ map: tex.seal, shininess: 20, specular: 0x666666 });
  for (const side of [-1, 1]) {
    const coinFace = new T.Mesh(new T.CircleGeometry(0.834, 96), stamp);
    coinFace.position.z = side * 0.069;
    if (side < 0) coinFace.rotation.y = Math.PI;
    token.add(coinFace);
    const lip = new T.Mesh(new T.TorusGeometry(0.878, 0.055, 10, 80), rim);
    lip.position.z = side * 0.064;
    token.add(lip);
  }
  return token;
}

export function shade(width: number, depth: number) {
  const map = surface(192, 192, (ctx) => {
    const ramp = ctx.createRadialGradient(96, 96, 0, 96, 96, 96);
    ramp.addColorStop(0, 'rgba(45,32,20,.9)');
    ramp.addColorStop(0.45, 'rgba(48,38,24,.48)');
    ramp.addColorStop(1, 'rgba(55,38,20,0)');
    ctx.fillStyle = ramp;
    ctx.fillRect(0, 0, 192, 192);
  });
  map.colorSpace = T.SRGBColorSpace;
  const shadow = new T.Mesh(
    new T.PlaneGeometry(width, depth),
    new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false }),
  );
  shadow.rotation.x = -Math.PI / 2;
  return shadow;
}
