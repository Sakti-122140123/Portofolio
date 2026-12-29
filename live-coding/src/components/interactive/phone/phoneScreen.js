// Layar HP: tangkapan panjang tiap proyek digulir langsung di GPU, jadi tidak ada gambar yang dikirim ulang tiap bingkai.
import { CanvasTexture, Color, DoubleSide, LinearFilter, ShaderMaterial, Texture } from "three";

const WIDTH = 640;
const HEIGHT = 1390;
const STATUS = 88;
const SPEED = 320; // piksel per detik
const HOLD = 1400;

const ease = (p) => (p < 0.5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2);

// jam dan baterai; warnanya diatur shader mengikuti tiap situs
function drawStatus() {
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = STATUS;
  const ctx = canvas.getContext("2d");
  ctx.font = "600 28px Inter, sans-serif";
  ctx.fillText("9:41", 72, 56);
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(520, 36, 44, 22, 7);
  ctx.stroke();
  ctx.beginPath();
  ctx.roundRect(524, 40, 32, 14, 4);
  ctx.fill();
  const texture = new CanvasTexture(canvas);
  texture.flipY = false;
  texture.generateMipmaps = false;
  texture.minFilter = LinearFilter;
  return texture;
}

async function loadPage(renderer, id) {
  const response = await fetch(`/projects/phone/${id}.webp`);
  if (!response.ok) throw new Error(`Tangkapan ${id} tidak ada`);
  // gambar diurai di luar jalur utama supaya animasi tidak tersendat
  const image = await createImageBitmap(await response.blob());
  // warna bilah status mengikuti pojok kiri atas situsnya
  const probe = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  probe.drawImage(image, 4, 4, 1, 1, 0, 0, 1, 1);
  const [r, g, b] = probe.getImageData(0, 0, 1, 1).data;
  const texture = new Texture(image);
  texture.flipY = false;
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
  texture.needsUpdate = true;
  renderer.initTexture(texture);
  return {
    id,
    texture,
    bar: [r / 255, g / 255, b / 255],
    ink: r * 0.3 + g * 0.59 + b * 0.11 > 140 ? 0.07 : 1,
    height: image.height,
  };
}

// `bend` adalah kode shader pemuntir yang sama dengan badan HP
export async function createPhoneScreen(renderer, ids, bend) {
  const uniforms = {
    ...bend.uniforms,
    page: { value: null },
    status: { value: drawStatus() },
    bar: { value: new Color() },
    ink: { value: 0 },
    scroll: { value: 0 },
    view: { value: 1 },
  };
  const material = new ShaderMaterial({
    side: DoubleSide,
    uniforms,
    vertexShader: `
      ${bend.declare}
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 transformed = position;
        ${bend.matrix}
        ${bend.position}
        gl_Position = projectionMatrix * modelViewMatrix * vec4(transformed, 1.0);
      }`,
    fragmentShader: `
      uniform sampler2D page, status;
      uniform vec3 bar;
      uniform float ink, scroll, view;
      varying vec2 vUv;
      const float BAR = ${(STATUS / HEIGHT).toFixed(5)};
      void main() {
        vec3 site = texture2D(page, vec2(vUv.x, scroll + (vUv.y - BAR) / (1.0 - BAR) * view)).rgb;
        float mark = texture2D(status, vec2(vUv.x, vUv.y / BAR)).a;
        gl_FragColor = vec4(vUv.y < BAR ? mix(bar, vec3(ink), mark) : site, 1.0);
      }`,
  });

  let current;
  let upcoming = null;
  let index = 0;
  let clock = 0;
  let disposed = false;

  const show = (page) => {
    current?.texture.dispose();
    current?.texture.image.close();
    current = page;
    clock = 0;
    uniforms.page.value = page.texture;
    uniforms.bar.value.fromArray(page.bar);
    uniforms.ink.value = page.ink;
    uniforms.view.value = (HEIGHT - STATUS) / page.height;
    uniforms.scroll.value = 0;
  };
  // hanya proyek berikutnya yang disimpan di memori; yang gagal dimuat dilewati
  const prepare = async () => {
    for (let tries = 1; tries < ids.length && !upcoming && !disposed; tries++) {
      index = (index + 1) % ids.length;
      upcoming = await loadPage(renderer, ids[index]).catch(() => null);
    }
  };

  show(await loadPage(renderer, ids[0]));

  return {
    material,
    prepare,
    // maju sekian milidetik; true kalau proyek ini selesai dan yang berikutnya siap
    advance(elapsed) {
      clock += elapsed;
      const distance = current.height - (HEIGHT - STATUS);
      const travel = (distance / SPEED) * 1000;
      uniforms.scroll.value = (distance * ease(Math.min(Math.max((clock - HOLD) / travel, 0), 1))) / current.height;
      return clock > HOLD * 2 + travel && upcoming !== null;
    },
    // pindah ke proyek berikutnya dan kembalikan id-nya
    next() {
      if (!upcoming) return current.id;
      show(upcoming);
      upcoming = null;
      prepare();
      return current.id;
    },
    dispose() {
      disposed = true;
      for (const page of [current, upcoming]) page?.texture.dispose();
      uniforms.status.value.dispose();
      material.dispose();
    },
  };
}
