// Halaman /pantau (admin): siapa yang berkunjung, dari mana, pakai apa, berapa lama, dan membuka apa.
import { useCallback, useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import ThemeToggle from "../common/ThemeToggle";
import { SKIP } from "../../lib/track";

const API = "/api/pantau";
const MESSAGES = {
  password: "Kata sandi salah.",
  limit: "Terlalu banyak percobaan. Coba lagi 15 menit lagi.",
  offline: "Data tidak bisa dimuat. Periksa koneksi, lalu coba lagi.",
};
const button = "inline-flex items-center gap-2 min-h-11 px-4 rounded-lg border border-border bg-surface text-sm font-semibold hover:border-accent hover:text-accent transition-colors cursor-pointer disabled:opacity-50";

const countries = new Intl.DisplayNames("id", { type: "region" });
const clock = (time) => new Date(Number(time)).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
const day = (time) => new Date(Number(time)).toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
const duration = (seconds) => (seconds < 60 ? `${seconds} dtk` : `${Math.floor(seconds / 60)} mnt ${seconds % 60} dtk`);
const placeOf = ({ city, country }) => [city, country && countries.of(country)].filter(Boolean).join(", ") || "Lokasi tidak diketahui";

async function call(path = "", options) {
  try {
    const response = await fetch(API + path, options);
    return await response.json();
  } catch {
    return { error: "offline" };
  }
}

function Setup() {
  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-bold mb-3">Pantau belum aktif</h1>
      <p className="text-text-secondary mb-4">Pencatatan baru berjalan setelah dua hal ini diatur di dashboard Vercel, project Portofolio:</p>
      <ol className="list-decimal pl-5 space-y-2 text-text-secondary">
        <li>Storage, Create Database, pilih Upstash for Redis (paket gratis), lalu hubungkan ke project ini.</li>
        <li>Settings, Environment Variables, tambahkan <code>PANTAU_PASSWORD</code> dengan kata sandi yang panjang.</li>
        <li>Deployments, Redeploy.</li>
      </ol>
    </div>
  );
}

function Login({ error, onSubmit }) {
  return (
    <form
      className="max-w-sm mx-auto mt-[12vh]"
      onSubmit={(event) => { event.preventDefault(); onSubmit(new FormData(event.target).get("password")); }}
    >
      <h1 className="text-2xl font-bold mb-5">Masuk ke Pantau</h1>
      <label htmlFor="password" className="block text-sm font-semibold mb-1.5">Kata sandi</label>
      <input id="password" name="password" type="password" required autoFocus autoComplete="current-password" className="w-full min-h-11 px-3 rounded-lg border border-border bg-surface" />
      <p role="alert" className="min-h-6 mt-1.5 text-sm text-red-600 dark:text-red-400">{MESSAGES[error]}</p>
      <button type="submit" className={`${button} mt-2`}>Masuk</button>
    </form>
  );
}

function Visit({ visit }) {
  const { ip, device = "Tidak diketahui", screen, start, last, seconds, from, ref, opened } = visit;
  return (
    <li className="border-b border-border">
      <details>
        <summary className="grid grid-cols-[4rem_1fr_auto] md:grid-cols-[4rem_1.4fr_1.4fr_1fr_7rem_6rem] gap-x-4 gap-y-0.5 items-baseline py-3 cursor-pointer hover:text-accent">
          <span className="font-semibold tabular-nums">{clock(start)}</span>
          <span className="font-semibold">{ref ? `${ref} · ` : ""}{placeOf(visit)}</span>
          <span className="max-md:col-start-2 text-text-secondary">{device}</span>
          <span className="max-md:col-start-2 text-text-secondary tabular-nums break-all">{ip}</span>
          <span className="max-md:row-start-1 max-md:col-start-3 tabular-nums">{duration(Number(seconds))}</span>
          <span className="max-md:col-start-2 text-text-secondary">{opened.length} dibuka</span>
        </summary>
        <div className="md:pl-20 pb-5 text-sm">
          <p className="text-text-secondary mb-2">
            Terakhir aktif {clock(last)}{screen && `, layar ${screen}`}{from && `, datang dari ${from}`}
          </p>
          <ol className="space-y-1">
            {opened.map((item, i) => (
              <li key={i} className="flex gap-3">
                <span className="tabular-nums text-text-secondary shrink-0">{clock(item.at)}</span>
                <span className="min-w-0 break-words">{item.type === "page" ? "Halaman" : "Klik"} <strong>{item.label}</strong> {item.url && <span className="text-text-secondary break-all">{item.url}</span>}</span>
              </li>
            ))}
          </ol>
        </div>
      </details>
    </li>
  );
}

export default function Pantau() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(true);

  const load = useCallback(async (skip = 0) => {
    const result = await call(`?skip=${skip}`);
    setBusy(false);
    setError(result.error ?? "");
    if (result.error) return;
    localStorage.setItem(SKIP, "1");
    setData((old) => {
      const known = new Set(skip ? old.visits.map(({ id }) => id) : []);
      return { ...result, visits: [...(skip ? old.visits : []), ...result.visits.filter(({ id }) => !known.has(id))] };
    });
  }, []);

  useEffect(() => {
    document.title = "Pantau | Sakti Mujahid";
    const robots = document.head.appendChild(Object.assign(document.createElement("meta"), { name: "robots", content: "noindex" }));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- state baru diisi setelah server menjawab
    load();
    return () => robots.remove();
  }, [load]);

  const signIn = async (password) => {
    const result = await call("", { method: "POST", body: JSON.stringify({ password }) });
    if (result.error) setError(result.error);
    else load();
  };
  const signOut = async () => {
    await call("", { method: "DELETE" });
    setData(null);
    setError("login");
  };
  const refresh = (skip) => { setBusy(true); load(skip); };

  let content = null;
  if (error === "setup") content = <Setup />;
  else if (["login", "password", "limit"].includes(error)) content = <Login error={error} onSubmit={signIn} />;
  else if (data) {
    const average = Math.round(data.visits.reduce((sum, { seconds }) => sum + Number(seconds), 0) / (data.visits.length || 1));
    content = (
      <>
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <h1 className="text-2xl font-bold">Pantau pengunjung</h1>
          <div className="flex gap-2">
            <button type="button" className={button} disabled={busy} onClick={() => refresh(0)}><RefreshCw size={16} aria-hidden="true" /> Muat ulang</button>
            <button type="button" className={button} onClick={signOut}>Keluar</button>
          </div>
        </div>
        <dl className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-4 mb-10">
          {[["Hari ini", data.today], ["7 hari terakhir", data.week], ["90 hari terakhir", data.total], [`Rata-rata lama (${data.visits.length} terakhir)`, duration(average)]].map(([label, value]) => (
            <div key={label}><dt className="text-sm text-text-secondary">{label}</dt><dd className="text-2xl font-bold tabular-nums">{value}</dd></div>
          ))}
        </dl>
        {data.visits.length === 0 && <p className="text-text-secondary">Belum ada kunjungan. Kunjungan dari browser ini tidak dicatat karena Anda admin.</p>}
        {Object.entries(Object.groupBy(data.visits, ({ start }) => day(start))).map(([date, visits]) => (
          <section key={date} className="mb-8">
            <h2 className="text-base font-bold pb-2 border-b border-border">{date} <span className="font-normal text-text-secondary">{visits.length} kunjungan</span></h2>
            <ul>{visits.map((visit) => <Visit key={visit.id} visit={visit} />)}</ul>
          </section>
        ))}
        {data.visits.length < data.total && <button type="button" className={button} disabled={busy} onClick={() => refresh(data.visits.length)}>Muat lebih banyak</button>}
        <p className="mt-10 text-sm text-text-secondary">Lokasi diperkirakan dari IP dan bisa meleset ke kota lain. Tambahkan <code>?ref=nama</code> pada tautan yang Anda bagikan untuk tahu siapa yang membukanya.</p>
      </>
    );
  } else if (error) {
    content = <div><p role="alert" className="mb-4">{MESSAGES[error] ?? MESSAGES.offline}</p><button type="button" className={button} onClick={() => refresh(0)}>Coba lagi</button></div>;
  }

  return (
    <main lang="id" className="section-container min-h-screen py-8" aria-busy={busy}>
      <div className="flex justify-between items-center mb-8"><a href="/" className="font-bold hover:text-accent">Portofolio</a><ThemeToggle /></div>
      {content}
    </main>
  );
}
