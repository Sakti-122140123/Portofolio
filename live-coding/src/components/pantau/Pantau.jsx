// Halaman /pantau (admin): siapa yang berkunjung, dari mana, pakai apa, berapa lama, dan membuka apa.
import { useCallback, useEffect, useState } from "react";
import { ChevronRight, Eye, EyeOff, Laptop, LogOut, RefreshCw, Smartphone } from "lucide-react";
import ThemeToggle from "../common/ThemeToggle";
import { SKIP } from "../../lib/track";
import "./pantau.css";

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

// hiasan: kursor pengunjung berpindah dan membuka halaman, waktunya diatur di pantau.css
function Visitors() {
  return (
    <div className="visitors" aria-hidden="true">
      {[["10cqw", "12cqh", "0s"], ["60cqw", "14cqh", "-6s"], ["10cqw", "80cqh", "-3s"], ["60cqw", "82cqh", "-9s"]].map(([x, y, delay]) => (
        <div key={x + y} className="visitor-page" style={{ "--x": x, "--y": y, "--delay": delay }}><i /><i /><i /></div>
      ))}
      {["visitor-top", "visitor-bottom"].map((name) => (
        <div key={name} className={`visitor-cursor ${name}`}><svg viewBox="0 0 24 24"><path d="M3 2l7.5 19 2.8-8 8-2.8z" fill="currentColor" stroke="var(--theme-surface)" strokeWidth="1.5" strokeLinejoin="round" /></svg></div>
      ))}
    </div>
  );
}

function Login({ error, onSubmit }) {
  const [shown, setShown] = useState(false);
  const [sending, setSending] = useState(false);
  const Icon = shown ? EyeOff : Eye;
  return (
    <main lang="id" className="min-h-screen grid grid-rows-[38svh_1fr] lg:grid-rows-1 lg:grid-cols-[5fr_7fr]">
      <div className="login-photo lg:order-last lg:h-screen lg:sticky lg:top-0">
        <img src="/foto/pantau-kerja.webp" alt="Sakti bekerja di depan laptop pada malam hari" />
        <img src="/foto/pantau-sapa.webp" alt="Sakti tersenyum sambil menunjuk ke arah dirinya" />
      </div>
      <div className="relative flex flex-col px-6 sm:px-12 pb-8">
        <Visitors />
        <div className="relative flex justify-between items-center py-5 max-lg:order-last max-lg:mt-auto"><a href="/" className="inline-flex items-center min-h-11 font-bold hover:text-accent">Portofolio</a><ThemeToggle /></div>
        <form
          className="relative w-full max-w-sm mx-auto lg:my-auto max-lg:pt-9"
          onSubmit={async (event) => {
            event.preventDefault();
            setSending(true);
            await onSubmit(new FormData(event.target).get("password"));
            setSending(false);
          }}
        >
          <h1 className="text-3xl font-bold tracking-tight">Masuk ke Pantau</h1>
          <p className="mt-2 mb-7 text-text-secondary">Lihat siapa saja yang membuka portofolio ini.</p>
          <label htmlFor="password" className="block text-sm font-semibold mb-1.5">Kata sandi</label>
          <div className="relative">
            <input id="password" name="password" type={shown ? "text" : "password"} required autoFocus autoComplete="current-password" autoCapitalize="none" spellCheck="false" aria-invalid={error === "password"} aria-describedby="password-message" className="w-full min-h-12 pl-3.5 pr-13 rounded-lg border border-border bg-surface focus-visible:outline-2 focus-visible:outline-accent aria-invalid:border-[light-dark(#DC2626,#F87171)]" />
            <button type="button" aria-label="Tampilkan kata sandi" aria-pressed={shown} aria-controls="password" onClick={() => setShown(!shown)} className="absolute inset-y-0 right-0 w-12 grid place-items-center rounded-lg text-text-secondary hover:text-accent transition-colors cursor-pointer"><Icon size={20} aria-hidden="true" /></button>
          </div>
          <p id="password-message" role="alert" className="min-h-6 mt-1.5 text-sm text-[light-dark(#DC2626,#F87171)]">{MESSAGES[error]}</p>
          <button type="submit" disabled={sending} className="w-full min-h-12 mt-2 rounded-lg bg-[#2563EB] text-white font-semibold hover:bg-[#1D4ED8] transition-colors cursor-pointer disabled:opacity-60">{sending ? "Memeriksa…" : "Masuk"}</button>
        </form>
      </div>
    </main>
  );
}

// kolom daftar kunjungan di layar lebar, dipakai judul kolom dan setiap baris
const columns = "lg:grid-cols-[4rem_1.5fr_1.5fr_1fr_6rem_5rem_1.25rem]";

function Visit({ visit }) {
  const { ip, device = "Tidak diketahui", screen, start, last, seconds, from, ref, opened } = visit;
  const Device = /iPhone|Android|iPad/.test(device) ? Smartphone : Laptop;
  return (
    <li className="border-t border-border first:border-t-0">
      <details className="group">
        <summary className={`grid grid-cols-[3.5rem_1fr_auto] ${columns} gap-x-4 gap-y-1 items-center px-4 sm:px-5 py-3.5 cursor-pointer list-none [&::-webkit-details-marker]:hidden hover:bg-bg-alt focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent transition-colors`}>
          <span className="font-semibold tabular-nums">{clock(start)}</span>
          <span className="font-semibold min-w-0 break-words">{ref && <span className="mr-2 px-2 py-0.5 rounded bg-accent-light text-sm">{ref}</span>}{placeOf(visit)}</span>
          <span className="max-lg:col-start-2 inline-flex items-center gap-2 text-text-secondary"><Device size={16} className="shrink-0" aria-hidden="true" />{device}</span>
          <span className="max-lg:col-start-2 text-text-secondary tabular-nums break-all">{ip}</span>
          <span className="max-lg:row-start-1 max-lg:col-start-3 lg:text-right tabular-nums">{duration(Number(seconds))}</span>
          <span className="max-lg:col-start-2 lg:text-right text-text-secondary tabular-nums">{opened.length} dibuka</span>
          <ChevronRight size={18} className="max-lg:row-start-2 max-lg:col-start-3 justify-self-end text-text-secondary transition-transform group-open:rotate-90" aria-hidden="true" />
        </summary>
        <div className="px-4 sm:px-5 lg:pl-25 pt-1 pb-6 text-sm">
          <p className="text-text-secondary mb-3">
            Terakhir aktif {clock(last)}{screen && `, layar ${screen}`}{from && `, datang dari ${from}`}
          </p>
          <ol className="space-y-2">
            {opened.map((item, i) => (
              <li key={i} className="grid grid-cols-[3rem_4rem_1fr] gap-x-3">
                <span className="tabular-nums text-text-secondary">{clock(item.at)}</span>
                <span className="text-text-secondary">{item.type === "page" ? "Halaman" : "Klik"}</span>
                <span className="min-w-0 break-words"><strong>{item.label}</strong> {item.url && <span className="text-text-secondary break-all">{item.url}</span>}</span>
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
    else await load();
  };
  const signOut = async () => {
    await call("", { method: "DELETE" });
    setData(null);
    setError("login");
  };
  const refresh = (skip) => { setBusy(true); load(skip); };

  let content = null;
  if (error === "setup") content = <Setup />;
  else if (["login", "password", "limit"].includes(error)) return <Login error={error} onSubmit={signIn} />;
  else if (data) {
    const average = Math.round(data.visits.reduce((sum, { seconds }) => sum + Number(seconds), 0) / (data.visits.length || 1));
    content = (
      <>
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <h1 className="text-2xl font-bold tracking-tight">Pantau pengunjung</h1>
          <button type="button" className={button} disabled={busy} onClick={() => refresh(0)}><RefreshCw size={16} className={busy ? "animate-spin motion-reduce:animate-none" : ""} aria-hidden="true" /> Muat ulang</button>
        </div>
        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-px mb-10 rounded-xl border border-border bg-border overflow-hidden">
          {[["Hari ini", data.today], ["7 hari terakhir", data.week], ["90 hari terakhir", data.total], [`Rata-rata lama, ${data.visits.length} terakhir`, duration(average)]].map(([label, value]) => (
            <div key={label} className="flex flex-col justify-between gap-1 bg-surface px-4 sm:px-5 py-4"><dt className="text-sm text-text-secondary">{label}</dt><dd className="text-2xl font-bold tabular-nums">{value}</dd></div>
          ))}
        </dl>
        {data.visits.length === 0 && <p className="rounded-xl border border-border bg-surface px-5 py-8 text-text-secondary">Belum ada kunjungan. Kunjungan dari browser ini tidak dicatat karena Anda admin. Buka portofolio dari HP lain untuk mencobanya.</p>}
        {Object.entries(Object.groupBy(data.visits, ({ start }) => day(start))).map(([date, visits]) => (
          <section key={date} className="mb-8">
            <h2 className="mb-3 text-base font-bold">{date} <span className="ml-1 font-normal text-text-secondary">{visits.length} kunjungan</span></h2>
            <div className="rounded-xl border border-border bg-surface overflow-hidden">
              <div aria-hidden="true" className={`hidden lg:grid ${columns} gap-x-4 px-5 py-2.5 border-b border-border bg-bg-alt text-sm text-text-secondary`}>
                <span>Jam</span><span>Lokasi</span><span>Perangkat</span><span>Alamat IP</span><span className="text-right">Lama</span><span className="text-right">Aktivitas</span>
              </div>
              <ul>{visits.map((visit) => <Visit key={visit.id} visit={visit} />)}</ul>
            </div>
          </section>
        ))}
        {data.visits.length < data.total && <button type="button" className={button} disabled={busy} onClick={() => refresh(data.visits.length)}>Muat lebih banyak</button>}
        <p className="mt-10 max-w-[70ch] text-sm text-text-secondary">Lokasi diperkirakan dari IP dan bisa meleset ke kota lain. Untuk tahu siapa yang membuka tautan Anda, beri tanda berbeda untuk tiap penerima. Contoh: kirim <code>sakti-mujahid.vercel.app/?ref=PT-Contoh</code>, lalu kunjungannya muncul di sini dengan tanda PT-Contoh.</p>
      </>
    );
  } else if (error) {
    content = <div><p role="alert" className="mb-4">{MESSAGES[error] ?? MESSAGES.offline}</p><button type="button" className={button} onClick={() => refresh(0)}>Coba lagi</button></div>;
  } else {
    content = <p role="status" className="text-text-secondary">Memuat data…</p>;
  }

  return (
    <main lang="id" className="section-container min-h-screen pb-12" aria-busy={busy}>
      <div className="flex justify-between items-center gap-4 mb-8 py-4 border-b border-border">
        <a href="/" className="inline-flex items-center min-h-11 font-bold hover:text-accent">Portofolio</a>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          {data && <button type="button" className={button} onClick={signOut}><LogOut size={16} aria-hidden="true" /> Keluar</button>}
        </div>
      </div>
      {content}
    </main>
  );
}
