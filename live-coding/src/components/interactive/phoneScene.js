// iPhone 18 Pro Max 3D. Model: Ranguel di Sketchfab, CC BY 4.0 (kredit tampil di halaman).
// File sudah dikompres; layarnya diganti dengan rekaman proyek.
import {
  CanvasTexture, DirectionalLight, DoubleSide, Group, MeshBasicMaterial, PerspectiveCamera, PMREMGenerator, Scene, SRGBColorSpace,
  WebGLRenderer,
} from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

async function loadPhone(texture) {
  const { scene } = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync("/models/iphone-18-pro-max.glb");
  const phone = scene.getObjectByName("iPhone_18_Pro_Max_6");
  phone.traverse((part) => {
    const { material, geometry } = part;
    if (!material) return;
    // efek tembus pandang membuat adegan digambar dua kali; tidak terlihat bedanya di ukuran ini
    if (material.transmission) material.transmission = 0;
    if (material.name === "Glass") material.opacity = 0.06;
    if (material.name === "OLED") {
      geometry.computeBoundingBox();
      const { min, max } = geometry.boundingBox;
      const { position, uv } = geometry.attributes;
      for (let i = 0; i < uv.count; i++) {
        uv.setXY(i, (max.x - position.getX(i)) / (max.x - min.x), (max.z - position.getZ(i)) / (max.z - min.z));
      }
      part.material = new MeshBasicMaterial({ map: texture, side: DoubleSide, toneMapped: false });
    }
  });
  // model aslinya rebah dalam meter; tegakkan, hadapkan layar ke depan, pakai sentimeter
  phone.position.set(0, -0.65, 0);
  phone.rotation.set(Math.PI / 2, Math.PI, 0, "YXZ");
  phone.scale.setScalar(100);
  return new Group().add(phone);
}

// Melempar galat kalau WebGL atau model tidak tersedia; pemanggil menampilkan gambar diam.
export async function createPhoneScene(canvas, screen) {
  const texture = new CanvasTexture(screen.canvas);
  texture.colorSpace = SRGBColorSpace;
  const phone = await loadPhone(texture);
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 1.7;
  pmrem.dispose();
  const light = new DirectionalLight("#FFFFFF", 1.6);
  light.position.set(-6, 10, 14);
  const tilt = new Group().add(phone);
  scene.add(light, tilt);

  const camera = new PerspectiveCamera(26, 1, 1, 100);
  camera.position.z = 44;

  return {
    resize(width, height) {
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    },
    // sudut dalam derajat; miring dipasang terakhir supaya putaran mengikuti sumbu HP
    render(now, x, y, z) {
      if (screen.advance(now)) texture.needsUpdate = true;
      tilt.rotation.z = (z * Math.PI) / 180;
      phone.rotation.set((x * Math.PI) / 180, (y * Math.PI) / 180, 0);
      renderer.render(scene, camera);
    },
    dispose() {
      scene.traverse(({ geometry, material }) => {
        geometry?.dispose();
        if (!material) return;
        Object.values(material).forEach((value) => value?.isTexture && value.dispose());
        material.dispose();
      });
      scene.environment.dispose();
      renderer.dispose();
    },
  };
}
