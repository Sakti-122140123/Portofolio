// Layar pembuka 0-100% ada di index.html supaya langsung tampil sebelum JavaScript dimuat.
// Muncul sekali per kunjungan; dilepas setelah halaman dan huruf siap.
let finish;
export const loaderGone = new Promise((resolve) => { finish = resolve; });

export async function hideLoader() {
  const loader = document.getElementById("loader");
  if (!document.documentElement.classList.contains("is-loading") || !loader) return finish();
  await document.fonts.ready;
  await new Promise((resolve) => {
    loader.addEventListener("full", resolve, { once: true });
    loader.dataset.ready = "true";
  });
  document.documentElement.classList.remove("is-loading");
  loader.classList.add("is-leaving");
  finish();
  setTimeout(() => loader.remove(), 500);
}
