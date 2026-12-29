// HP 3D (three.js) yang menggulir situs-situs yang saya kerjakan. Setiap ganti proyek badannya
// berputar sambil memuntir: ujung bawah berangkat dulu, ujung atas menyusul seperti pegas.
// Bisa diputar sendiri dengan seretan atau tombol panah.
import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion } from "framer-motion";
import { useLanguage } from "../../../lib/language";
import projects from "../../../data/projects";

// tangkapan panjangnya ada di public/projects/phone/<id>.webp
const ON_SCREEN = ["hi-institute", "aqiqah-berbagi", "human-initiative", "harmony", "simamang", "simas", "casheye"];
const START = { x: 6, y: -24 };
const TILT = 14;
const REST = 1500; // jeda setelah disentuh sebelum HP boleh berputar sendiri lagi
const STIFFNESS = 34; // pegas ujung atas: makin kecil makin lentur
const DAMPING = 7;
const MAX_BEND = 150; // selisih sudut ujung atas dan bawah
const clamp = (value, limit) => Math.min(Math.max(value, -limit), limit);
const clampTilt = (value) => clamp(value, 50);

export default function PhoneModel() {
  const { t } = useLanguage();
  const still = useReducedMotion();
  const phoneRef = useRef(null);
  const canvasRef = useRef(null);
  const held = useRef(false);
  const lastTouch = useRef(-REST);
  const [ready, setReady] = useState(false);
  const [shownId, setShownId] = useState(ON_SCREEN[0]);
  const shown = projects.find((project) => project.id === shownId);
  const rotateX = useMotionValue(START.x);
  const rotateY = useMotionValue(START.y); // ujung bawah; ujung atas menyusul di tick

  useEffect(() => {
    const stage = phoneRef.current;
    let view;
    let cancelled = false;
    let frame = 0;
    let last = 0;
    let visible = false;
    let top = START.y;
    let speed = 0;
    let swapAt = null; // sudut saat layar membelakangi pengunjung: di situ proyek diganti

    const spin = () => {
      const target = START.y + 360 * (Math.round((rotateY.get() - START.y) / 360) + 1);
      swapAt = target - 180;
      animate(rotateY, target, { duration: 1.5, ease: [0.5, 0, 0.2, 1] });
      animate(rotateX, START.x, { duration: 1.5 });
    };
    const swap = () => {
      swapAt = null;
      setShownId(view.screen.next());
    };

    const tick = (now) => {
      // jeda panjang (tab tidak aktif, HP di luar layar) tidak melompatkan gerak
      const elapsed = Math.min(now - last, 50);
      last = now;
      const bottom = rotateY.get();
      if (still) top = bottom;
      else {
        const step = elapsed / 2000;
        for (let i = 0; i < 2; i++) {
          speed += ((bottom - top) * STIFFNESS - speed * DAMPING) * step;
          top += speed * step;
        }
        top = bottom + clamp(top - bottom, MAX_BEND);
        if (swapAt !== null) {
          if (held.current || (top + bottom) / 2 >= swapAt) swap();
        } else if (view.screen.advance(elapsed) && !held.current && now - lastTouch.current > REST) spin();
      }
      const sway = still ? 0 : Math.sin(now / 1100);
      view.render({
        x: rotateX.get() + sway * 2,
        top: top + sway * 7,
        bottom: bottom + sway * 7,
        z: TILT + sway * 1.5,
      });
      frame = requestAnimationFrame(tick);
    };
    const run = () => {
      cancelAnimationFrame(frame);
      if (view && visible) frame = requestAnimationFrame(tick);
    };
    const load = () =>
      import("./phoneScene")
        .then(({ createPhoneScene }) => createPhoneScene(canvasRef.current, ON_SCREEN))
        .then((scene) => {
          if (cancelled) return scene.dispose();
          view = scene;
          view.resize(stage.clientWidth, stage.clientHeight);
          view.render({ x: START.x, top, bottom: top, z: TILT });
          setReady(true);
          run();
        })
        .catch(() => {}); // tanpa WebGL: gambar diam tetap tampil

    // dimuat jauh sebelum terlihat supaya sudah siap saat pengunjung sampai
    const approach = new IntersectionObserver((entries) => {
      if (!entries.at(-1).isIntersecting) return;
      approach.disconnect();
      load();
    }, { rootMargin: "3000px" });
    approach.observe(stage);
    // digambar hanya saat terlihat
    const visibility = new IntersectionObserver((entries) => {
      visible = entries.at(-1).isIntersecting;
      run();
    });
    visibility.observe(stage);
    const size = new ResizeObserver(() => view?.resize(stage.clientWidth, stage.clientHeight));
    size.observe(stage);

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      approach.disconnect();
      visibility.disconnect();
      size.disconnect();
      view?.dispose();
    };
  }, [still, rotateX, rotateY]);

  const announce = (angle) => {
    lastTouch.current = performance.now();
    const turned = ((((angle + 180) % 360) + 360) % 360) - 180;
    phoneRef.current?.setAttribute("aria-valuenow", Math.round(turned));
  };
  const turnTo = (x, y) => {
    const spring = still ? { duration: 0 } : { type: "spring", stiffness: 160, damping: 22 };
    animate(rotateX, clampTilt(x), spring);
    animate(rotateY, y, spring);
    announce(y);
  };

  // begitu disentuh, HP berhenti berputar sendiri sampai dilepas
  const onPointerDown = () => {
    held.current = true;
    rotateX.stop();
    rotateY.stop();
    const release = () => {
      held.current = false;
      lastTouch.current = performance.now();
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
    };
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
  };
  const onPan = (_, info) => {
    rotateY.set(rotateY.get() + info.delta.x * 0.5);
    rotateX.set(clampTilt(rotateX.get() + info.delta.y * 0.4));
  };
  const onPanEnd = (_, info) => {
    announce(rotateY.get());
    if (still) return;
    animate(rotateY, rotateY.get(), {
      type: "inertia", velocity: info.velocity.x * 0.5, power: 0.5, timeConstant: 350,
      onComplete: () => announce(rotateY.get()),
    });
  };
  const onKeyDown = (event) => {
    const step = { ArrowLeft: [0, -30], ArrowRight: [0, 30], ArrowUp: [-10, 0], ArrowDown: [10, 0] }[event.key];
    if (event.key === "Home") turnTo(START.x, START.y);
    else if (step) turnTo(rotateX.get() + step[0], rotateY.get() + step[1]);
    else return;
    event.preventDefault();
  };

  return (
    <section className="phone-section">
      <div className="wrap phone-layout">
        <div className="phone-copy">
          <h2>{t("Shipped, online, and responsive")}</h2>
          <p className="cover-lead">
            {t("Learning platforms, online payment, government correspondence, and public websites, all running in production. I am used to building responsive pages that stay comfortable on phones, tablets, and desktops.")}
          </p>
          <a className="button" href={`/projects/${shown.id}`}>{t("View")} {shown.name}</a>
          <p className="phone-credit">
            {t("3D model")}: <a href="https://sketchfab.com/3d-models/iphone-18-pro-max-00c7189b1cb84cc79dc4d919400f3f03" target="_blank" rel="noopener noreferrer">iPhone 18 Pro Max</a>, <a href="https://sketchfab.com/Ranguel" target="_blank" rel="noopener noreferrer">Ranguel</a>, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a> ({t("screen replaced")})
          </p>
        </div>
        <motion.div
          ref={phoneRef}
          className="phone-stage"
          role="slider"
          tabIndex={0}
          aria-label={t("Turn the phone")}
          aria-valuemin={-180}
          aria-valuemax={180}
          aria-valuenow={START.y}
          data-ready={ready}
          onPointerDown={onPointerDown}
          onPan={onPan}
          onPanEnd={onPanEnd}
          onKeyDown={onKeyDown}
        >
          <canvas ref={canvasRef} aria-hidden="true" />
          <img src="/projects/phone.webp" alt="" draggable={false} loading="lazy" />
        </motion.div>
      </div>
    </section>
  );
}
