// Layar HP: menggulir tangkapan panjang tiap proyek, lalu bergeser ke proyek berikutnya.
const WIDTH = 640;
const HEIGHT = 1390;
const STATUS = 88;
const SPEED = 260; // piksel per detik
const HOLD = 1400;
const SLIDE = 600;

const load = (id) =>
  new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = `/projects/phone/${id}.webp`;
  });
const ease = (p) => (p < 0.5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2);

// `still`: tampilkan proyek pertama tanpa gerak. `onChange` dipanggil dengan id proyek yang tampil.
export async function createPhoneScreen(ids, { still, onChange }) {
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const ctx = canvas.getContext("2d");
  const pages = [];

  const addPage = async (id) => {
    const image = await load(id);
    // warna bilah status mengikuti pojok kiri atas situsnya
    const probe = document.createElement("canvas").getContext("2d");
    probe.drawImage(image, 4, 4, 1, 1, 0, 0, 1, 1);
    const [r, g, b] = probe.getImageData(0, 0, 1, 1).data;
    pages.push({ id, image, bar: `rgb(${r} ${g} ${b})`, ink: r * 0.3 + g * 0.59 + b * 0.11 > 140 ? "#111111" : "#FFFFFF" });
  };
  await addPage(ids[0]);
  // sisanya menyusul satu per satu; yang gagal dimuat dilewati
  if (!still) ids.slice(1).reduce((queue, id) => queue.then(() => addPage(id)).catch(() => {}), Promise.resolve());

  const drawPage = ({ image, bar, ink }, x, scroll) => {
    ctx.fillStyle = bar;
    ctx.fillRect(x, 0, WIDTH, HEIGHT);
    ctx.drawImage(image, 0, scroll, WIDTH, HEIGHT - STATUS, x, STATUS, WIDTH, HEIGHT - STATUS);
    ctx.fillStyle = ink;
    ctx.strokeStyle = ink;
    ctx.font = "600 28px Inter, sans-serif";
    ctx.fillText("9:41", x + 72, 56);
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(x + 520, 36, 44, 22, 7);
    ctx.stroke();
    ctx.beginPath();
    ctx.roundRect(x + 524, 40, 32, 14, 4);
    ctx.fill();
  };

  let index = 0;
  let clock = 0;
  let last = null;
  drawPage(pages[0], 0, 0);

  return {
    canvas,
    // maju mengikuti waktu; mengembalikan true kalau gambarnya berubah
    advance(now) {
      if (still) return false;
      // jeda panjang (tab tidak aktif atau HP di luar layar) tidak melompatkan gulir
      clock += Math.min(now - (last ?? now), 100);
      last = now;
      const page = pages[index];
      const distance = page.image.height - (HEIGHT - STATUS);
      const travel = (distance / SPEED) * 1000;
      const scroll = distance * ease(Math.min(Math.max((clock - HOLD) / travel, 0), 1));
      const slide = (clock - HOLD * 2 - travel) / SLIDE;
      if (slide <= 0) {
        drawPage(page, 0, scroll);
        return true;
      }
      const next = (index + 1) % pages.length;
      const x = -WIDTH * ease(Math.min(slide, 1));
      drawPage(page, x, scroll);
      drawPage(pages[next], x + WIDTH, 0);
      if (slide >= 1) {
        index = next;
        clock = 0;
        onChange(pages[index].id);
      }
      return true;
    },
  };
}
