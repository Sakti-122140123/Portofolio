// Mencatat kunjungan untuk /pantau: halaman yang dibuka, tautan yang diklik, dan lama halaman terlihat.
const FLUSH = 30000;
export const SKIP = "pantau-skip"; // dipasang di browser admin supaya kunjungannya sendiri tidak dihitung

export async function trackVisit() {
  if (import.meta.env.DEV || navigator.webdriver || location.pathname.startsWith("/pantau")) return;
  let id;
  try {
    if (localStorage.getItem(SKIP)) return;
    id = sessionStorage.getItem("visit") ?? crypto.randomUUID();
    sessionStorage.setItem("visit", id);
  } catch {
    return; // penyimpanan browser diblokir
  }

  let since = document.hidden ? null : performance.now();
  let seconds = 0;
  let opened = [{ type: "page", label: location.pathname }];
  const pause = () => {
    if (since !== null) seconds += (performance.now() - since) / 1000;
    since = null;
  };
  const flush = (extra) => {
    const visible = since !== null;
    pause();
    if (visible) since = performance.now();
    if (seconds < 1 && !opened.length) return;
    navigator.sendBeacon("/api/track", JSON.stringify({ id, seconds: Math.round(seconds), opened, ...extra }));
    seconds = 0;
    opened = [];
  };

  addEventListener("click", (event) => {
    const link = event.target.closest?.("a[href]");
    if (!link || link.getAttribute("href").startsWith("#")) return;
    const label = (link.getAttribute("aria-label") || link.innerText || link.href).replace(/\s+/g, " ").trim();
    opened.push({ type: "link", label: label.slice(0, 120), url: link.href.slice(0, 300) });
  }, { capture: true });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      pause();
      flush();
    } else since = performance.now();
  });
  addEventListener("pagehide", () => flush());
  setInterval(() => since !== null && flush(), FLUSH);

  // merek HP hanya diberikan browser berbasis Chromium
  const hints = await navigator.userAgentData?.getHighEntropyValues(["model"]).catch(() => null);
  flush({
    model: hints?.model ?? "",
    screen: `${screen.width}x${screen.height}`,
    from: document.referrer.startsWith(location.origin) ? "" : document.referrer.slice(0, 300),
    // tautan bertanda, misalnya ?ref=nama-perusahaan, menunjukkan siapa yang diberi tautan itu
    ref: new URLSearchParams(location.search).get("ref")?.slice(0, 60) ?? "",
  });
}
