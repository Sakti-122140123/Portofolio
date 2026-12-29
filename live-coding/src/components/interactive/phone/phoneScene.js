// iPhone 18 Pro Max 3D. Model: Ranguel di Sketchfab, CC BY 4.0 (kredit tampil di halaman).
// Berkasnya sudah disatukan ke satu ruang koordinat (y = tinggi HP, dari -1 sampai 1) dan
// diiris melintang, supaya badan HP bisa dipuntir di shader seperti pita.
import {
  CubeTexture, DataTexture, DataUtils, DirectionalLight, Group, HalfFloatType, LinearFilter, LinearMipmapLinearFilter,
  MathUtils, PerspectiveCamera, RGBAFormat, Scene, WebGLRenderer,
} from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { createPhoneScreen } from "./phoneScreen";

const nextFrame = () => new Promise(requestAnimationFrame);

// setiap ketinggian HP diputar sedikit berbeda: ujung atas +twist, ujung bawah -twist
const createBend = () => ({
  uniforms: { twist: { value: 0 }, pivot: { value: 0 } },
  declare: "uniform float twist, pivot;",
  matrix: "float bendAngle = twist * position.y; float bendC = cos(bendAngle), bendS = sin(bendAngle); mat2 bend = mat2(bendC, -bendS, bendS, bendC);",
  position: "transformed.z += pivot; transformed.xz = bend * transformed.xz; transformed.z -= pivot;",
});

function applyBend(material, bend) {
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, bend.uniforms);
    shader.vertexShader = `${bend.declare}\n${shader.vertexShader}`
      .replace("#include <beginnormal_vertex>", `#include <beginnormal_vertex>
        ${bend.matrix}
        objectNormal.xz = bend * objectNormal.xz;
        #ifdef USE_TANGENT
          objectTangent.xz = bend * objectTangent.xz;
        #endif`)
      .replace("#include <begin_vertex>", `#include <begin_vertex>\n${bend.position}`);
  };
}

// Pantulan ruangan (RoomEnvironment three.js) yang sudah dihitung lebih dulu; menghitungnya di browser
// membuat ponsel macet sekitar satu detik. Baris gambar: sisi kubus 64, 32, 16, 8, 4 piksel, enam sisi per baris.
// Separuh kiri berisi warna, separuh kanan pangkat duanya.
async function loadRoomLight() {
  const response = await fetch("/models/room-light.webp");
  const image = await createImageBitmap(await response.blob(), { colorSpaceConversion: "none" });
  const canvas = document.createElement("canvas");
  canvas.width = image.width;
  canvas.height = image.height;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(image, 0, 0);
  const readSide = (x, y, size) => {
    const color = ctx.getImageData(x, y, size, size).data;
    const power = ctx.getImageData(x + image.width / 2, y, size, size).data;
    const light = new Uint16Array(color.length);
    for (let i = 0; i < color.length; i++) {
      light[i] = DataUtils.toHalfFloat(i % 4 === 3 ? 1 : (color[i] / 255) * 2 ** (power[i] - 128));
    }
    return new DataTexture(light, size, size, RGBAFormat, HalfFloatType);
  };
  const levels = [];
  for (let size = 64, y = 0; size >= 4; y += size, size /= 2) {
    levels.push(Array.from({ length: 6 }, (_, side) => readSide(side * size, y, size)));
  }
  const texture = new CubeTexture(levels[0]);
  texture.mipmaps = levels.slice(1).map((sides) => ({ image: sides }));
  texture.type = HalfFloatType;
  texture.format = RGBAFormat;
  texture.magFilter = LinearFilter;
  texture.minFilter = LinearMipmapLinearFilter;
  texture.generateMipmaps = false;
  texture.isPMREMTexture = true; // sudah berisi tingkat kekasaran, tidak perlu dihitung lagi
  texture.needsUpdate = true;
  return texture;
}

// Melempar galat kalau WebGL atau model tidak tersedia; pemanggil menampilkan gambar diam.
export async function createPhoneScene(canvas, projectIds) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  const bend = createBend();
  const [{ scene: phone }, screen, roomLight] = await Promise.all([
    new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync("/models/iphone-18-pro-max.glb"),
    createPhoneScreen(renderer, projectIds, bend),
    loadRoomLight(),
  ]);
  const textures = new Set();
  phone.traverse((part) => {
    if (!part.material) return;
    // puntiran bisa membawa ujung HP keluar dari kotak pembatas aslinya
    part.frustumCulled = false;
    bend.uniforms.pivot.value = part.position.z / part.scale.z;
    if (part.material.name === "OLED") {
      part.material = screen.material;
      return;
    }
    applyBend(part.material, bend);
    Object.values(part.material).forEach((value) => value?.isTexture && textures.add(value));
  });

  const scene = new Scene();
  scene.environment = roomLight;
  scene.environmentIntensity = 1.7;
  const light = new DirectionalLight("#FFFFFF", 1.6);
  light.position.set(-6, 10, 14);
  const turn = new Group().add(phone);
  const tilt = new Group().add(turn);
  scene.add(light, tilt);

  const camera = new PerspectiveCamera(26, 1, 1, 100);
  camera.position.z = 44;

  // siapkan shader dan tekstur sedikit demi sedikit sebelum HP terlihat, supaya kemunculannya tidak tersendat
  await renderer.compileAsync(scene, camera);
  for (const texture of textures) {
    await nextFrame();
    renderer.initTexture(texture);
  }
  screen.prepare();

  return {
    screen,
    resize(width, height) {
      // layar ponsel sangat rapat; di atas 1,75 bedanya tidak terlihat tetapi jauh lebih berat
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, width < 640 ? 1.75 : 2));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    },
    // sudut dalam derajat; ujung atas dan bawah boleh berbeda, selisihnya menjadi puntiran
    render({ x, top, bottom, z }) {
      bend.uniforms.twist.value = MathUtils.degToRad((top - bottom) / 2);
      tilt.rotation.z = MathUtils.degToRad(z);
      turn.rotation.set(MathUtils.degToRad(x), MathUtils.degToRad((top + bottom) / 2), 0);
      renderer.render(scene, camera);
    },
    dispose() {
      phone.traverse(({ geometry, material }) => {
        geometry?.dispose();
        material?.dispose();
      });
      textures.forEach((texture) => texture.dispose());
      roomLight.dispose();
      screen.dispose();
      renderer.dispose();
    },
  };
}
