// Layar pembuka ada di index.html supaya langsung tampil sebelum JavaScript dimuat.
// Muncul sekali per kunjungan; dilepas setelah halaman dan huruf siap.
const SHORTEST = 1500; // animasi namanya sempat selesai

let finish;
export const loaderGone = new Promise((resolve) => { finish = resolve; });

export async function hideLoader() {
  const loader = document.getElementById("loader");
  if (!document.documentElement.classList.contains("is-loading") || !loader) return finish();
  await document.fonts.ready;
  await new Promise((resolve) => setTimeout(resolve, SHORTEST - performance.now()));
  document.documentElement.classList.remove("is-loading");
  loader.classList.add("is-leaving");
  setTimeout(finish, 350); // halaman mulai bergerak saat layar pembuka sedang terangkat
  setTimeout(() => loader.remove(), 1000);
}
