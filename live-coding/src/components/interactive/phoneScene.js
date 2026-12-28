// Model 3D HP dengan proporsi iPhone 18 Pro Max, dibangun langsung dari bentuk dasar
// (tanpa file model dan tanpa logo merek). Satuan: sentimeter.
import {
  CapsuleGeometry, CircleGeometry, CylinderGeometry, DirectionalLight, ExtrudeGeometry, Group, Mesh, MeshBasicMaterial,
  MeshPhysicalMaterial, MeshStandardMaterial, PerspectiveCamera, PMREMGenerator, Scene, Shape, ShapeGeometry,
  SRGBColorSpace, TextureLoader, TorusGeometry, WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const W = 7.8;
const H = 16.34;
const D = 0.88;
const SCREEN = { w: 7.4, h: 15.94, r: 1.12 };

function roundedRect(w, h, r) {
  const shape = new Shape();
  const x = w / 2;
  const y = h / 2;
  shape.moveTo(-x + r, -y);
  shape.lineTo(x - r, -y).absarc(x - r, -y + r, r, -Math.PI / 2, 0);
  shape.lineTo(x, y - r).absarc(x - r, y - r, r, 0, Math.PI / 2);
  shape.lineTo(-x + r, y).absarc(-x + r, y - r, r, Math.PI / 2, Math.PI);
  shape.lineTo(-x, -y + r).absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5);
  return shape;
}

// balok bersudut bulat dengan tepi melengkung, berpusat di titik nol
function slab(w, h, depth, r, bevel) {
  const geometry = new ExtrudeGeometry(roundedRect(w - bevel * 2, h - bevel * 2, r - bevel), {
    depth: depth - bevel * 2, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 8, curveSegments: 32,
  });
  return geometry.translate(0, 0, -(depth - bevel * 2) / 2);
}

function buildPhone(screenTexture) {
  const phone = new Group();
  const add = (parent, geometry, material, x = 0, y = 0, z = 0) => {
    const mesh = new Mesh(geometry, material);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  };
  const metal = new MeshStandardMaterial({ color: "#C9CDD3", metalness: 0.9, roughness: 0.32 });
  const backGlass = new MeshPhysicalMaterial({ color: "#8F959E", metalness: 0.3, roughness: 0.55, envMapIntensity: 0.6 });
  const black = new MeshPhysicalMaterial({ color: "#05070B", roughness: 0.15, clearcoat: 1 });
  const lens = new MeshPhysicalMaterial({ color: "#0B1426", metalness: 0.4, roughness: 0.05, clearcoat: 1 });
  const seam = new MeshStandardMaterial({ color: "#9BA1AA", roughness: 0.7 });

  add(phone, slab(W, H, D, 1.35, 0.22), metal);

  // muka depan: kaca hitam, layar, lalu dynamic island
  const front = D / 2;
  add(phone, new ShapeGeometry(roundedRect(W - 0.2, H - 0.2, 1.25), 32), black, 0, 0, front + 0.004);
  const screen = new ShapeGeometry(roundedRect(SCREEN.w, SCREEN.h, SCREEN.r), 32);
  // UV bawaan ShapeGeometry memakai koordinat bentuk; ubah ke rentang 0..1
  const uv = screen.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / SCREEN.w + 0.5, uv.getY(i) / SCREEN.h + 0.5);
  add(phone, screen, new MeshBasicMaterial({ map: screenTexture, toneMapped: false }), 0, 0, front + 0.012);
  add(phone, new ShapeGeometry(roundedRect(1.75, 0.5, 0.25), 24), new MeshBasicMaterial({ color: "#000000" }), 0, H / 2 - 0.72, front + 0.02);

  // muka belakang: dilihat dari belakang, kamera ada di kiri atas
  const back = new Group();
  back.rotation.y = Math.PI;
  back.position.z = -D / 2;
  phone.add(back);
  add(back, slab(6.7, 10.7, 0.06, 0.95, 0.025), backGlass, 0, -2.1, 0.005);
  add(back, slab(7.3, 4.1, 0.5, 1.2, 0.18), metal, 0, H / 2 - 2.35, 0);
  const plate = 0.25;
  const top = H / 2 - 2.35;
  for (const [x, y] of [[-2.45, 0.92], [-2.45, -0.92], [-0.55, 0]]) {
    add(back, new CylinderGeometry(0.88, 0.9, 0.24, 64).rotateX(Math.PI / 2), metal, x, top + y, plate + 0.1);
    add(back, new CylinderGeometry(0.78, 0.78, 0.02, 64).rotateX(Math.PI / 2), black, x, top + y, plate + 0.225);
    add(back, new TorusGeometry(0.5, 0.035, 12, 64), metal, x, top + y, plate + 0.23);
    add(back, new CylinderGeometry(0.4, 0.4, 0.02, 48).rotateX(Math.PI / 2), lens, x, top + y, plate + 0.235);
  }
  const flash = new MeshStandardMaterial({ color: "#F4EBD2", roughness: 0.3 });
  add(back, new CylinderGeometry(0.33, 0.33, 0.03, 48).rotateX(Math.PI / 2), flash, 2.75, top + 0.95, plate);
  add(back, new CylinderGeometry(0.07, 0.07, 0.03, 24).rotateX(Math.PI / 2), black, 2.75, top, plate);
  add(back, new CylinderGeometry(0.33, 0.33, 0.03, 48).rotateX(Math.PI / 2), black, 2.75, top - 0.95, plate);

  // tombol samping: [sisi, tinggi, posisi y]
  for (const [side, height, y] of [[1, 1.9, 3.1], [1, 1.5, -2.2], [-1, 0.75, 4.9], [-1, 1.15, 3.3], [-1, 1.15, 1.8]]) {
    add(phone, slab(0.16, height, 0.3, 0.08, 0.03), metal, side * (W / 2 + 0.01), y);
  }
  // garis antena
  for (const y of [H / 2 - 1.75, -H / 2 + 1.75]) add(phone, slab(W + 0.012, 0.07, D - 0.4, 0.035, 0.005), seam, 0, y);
  // port dan lubang speaker di sisi bawah
  add(phone, new CapsuleGeometry(0.13, 0.62, 8, 24).rotateZ(Math.PI / 2), black, 0, -H / 2 + 0.1);
  for (const x of [-2.3, -2, -1.7, -1.4, 1.4, 1.7, 2, 2.3]) {
    add(phone, new CircleGeometry(0.07, 20).rotateX(Math.PI / 2), black, x, -H / 2 - 0.004);
  }
  return phone;
}

// Melempar galat kalau WebGL atau gambar layar tidak tersedia; pemanggil menampilkan gambar diam.
export async function createPhoneScene(canvas, screenUrl) {
  const texture = await new TextureLoader().loadAsync(screenUrl);
  texture.colorSpace = SRGBColorSpace;
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();
  const light = new DirectionalLight("#FFFFFF", 1.6);
  light.position.set(-6, 10, 14);
  scene.add(light);

  const camera = new PerspectiveCamera(26, 1, 1, 100);
  camera.position.z = 44;
  const tilt = new Group();
  tilt.add(buildPhone(texture));
  scene.add(tilt);

  return {
    resize(width, height) {
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    },
    // sudut dalam derajat; miring dipasang terakhir supaya putaran mengikuti sumbu HP
    render(x, y, z) {
      tilt.rotation.z = (z * Math.PI) / 180;
      tilt.children[0].rotation.set((x * Math.PI) / 180, (y * Math.PI) / 180, 0);
      renderer.render(scene, camera);
    },
    dispose() {
      scene.traverse((item) => {
        item.geometry?.dispose();
        item.material?.dispose();
      });
      scene.environment.dispose();
      texture.dispose();
      renderer.dispose();
    },
  };
}
