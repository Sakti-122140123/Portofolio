// Catatan yang jatuh dan bisa diangkat, digeser, atau dilempar (fisika: matter-js).
// Tanpa animasi (reduced motion) catatan tetap tampil sebagai daftar biasa.
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { useLanguage } from "../../lib/language";
import { skills } from "../../data/skills";
import projects from "../../data/projects";
import { loaderGone } from "../../lib/loader";

// semua keahlian, ditambah teknologi dari proyek yang belum tersebut di dalamnya
const listed = skills.flatMap((group) => group.items);
const used = [...new Set(projects.flatMap((project) => project.techStack))];
const notes = [...listed, ...used.filter((tech) => !listed.some((item) => item.toLowerCase().includes(tech.toLowerCase())))];
const WALL = 400;
const STEP = 1000 / 60;

function startPhysics(Matter, stage) {
  const { Engine, Bodies, Body, Composite, Constraint, Sleeping } = Matter;
  // kelas ini melepas catatan dari alur halaman, jadi ukur panggung sesudahnya
  stage.classList.add("is-live");
  const width = stage.clientWidth;
  const height = stage.clientHeight;
  const engine = Engine.create({ enableSleeping: true, positionIterations: 20, velocityIterations: 12 });

  const wall = (x, y, w, h) => Bodies.rectangle(x, y, w, h, { isStatic: true });
  Composite.add(engine.world, [
    wall(width / 2, height + WALL / 2, width + WALL * 2, WALL),
    wall(-WALL / 2, 0, WALL, height * 8),
    wall(width + WALL / 2, 0, WALL, height * 8),
  ]);

  // di layar kecil sebagian catatan disembunyikan CSS
  const items = [...stage.querySelectorAll(".note")].filter((element) => element.offsetWidth).map((element, i) => {
    const w = element.offsetWidth;
    const h = element.offsetHeight;
    const x = w / 2 + Math.random() * (width - w);
    const body = Bodies.rectangle(x, -h - i * h * 0.8, w, h, {
      angle: (Math.random() - 0.5) * 0.9,
      restitution: 0.25,
      friction: 0.4,
      frictionAir: 0.015,
    });
    Composite.add(engine.world, body);
    return { element, body, w, h };
  });

  const paint = () => {
    for (const { element, body, w, h } of items) {
      element.style.transform = `translate(${body.position.x - w / 2}px, ${body.position.y - h / 2}px) rotate(${body.angle}rad)`;
    }
  };
  paint();

  let grip = null;
  const pointIn = (event) => {
    const box = stage.getBoundingClientRect();
    return {
      x: Math.min(Math.max(event.clientX - box.left, 0), width),
      y: Math.min(Math.max(event.clientY - box.top, 0), height),
    };
  };
  const release = () => {
    if (!grip) return;
    Composite.remove(engine.world, grip.constraint);
    grip.element.classList.remove("is-held");
    grip = null;
  };
  const onDown = (event) => {
    const item = items.find(({ element }) => element === event.target.closest(".note"));
    if (!item || event.button !== 0 || grip) return;
    const point = pointIn(event);
    const constraint = Constraint.create({
      pointA: point,
      bodyB: item.body,
      pointB: { x: point.x - item.body.position.x, y: point.y - item.body.position.y },
      length: 0,
      stiffness: 0.12,
      damping: 0.1,
    });
    Sleeping.set(item.body, false);
    Composite.add(engine.world, constraint);
    item.element.setPointerCapture(event.pointerId);
    item.element.classList.add("is-held");
    grip = { constraint, element: item.element, body: item.body, pointerId: event.pointerId };
  };
  const onMove = (event) => {
    if (grip?.pointerId !== event.pointerId) return;
    grip.constraint.pointA = pointIn(event);
  };
  const onUp = (event) => {
    if (grip?.pointerId === event.pointerId) release();
  };
  stage.addEventListener("pointerdown", onDown);
  stage.addEventListener("pointermove", onMove);
  stage.addEventListener("pointerup", onUp);
  stage.addEventListener("pointercancel", onUp);

  let frame = 0;
  let last = 0;
  let pending = 0;
  const tick = (now) => {
    // catatan yang ditarik atau tertindih tidak boleh "tidur" selama ada yang dipegang
    if (grip) items.forEach(({ body }) => Sleeping.set(body, false));
    // langkah waktu tetap: kecepatan jatuh sama di layar 60 Hz maupun 144 Hz
    pending = Math.min(pending + Math.max(now - last, 0), STEP * 3);
    last = now;
    for (; pending >= STEP; pending -= STEP) Engine.update(engine, STEP);
    for (const { body } of items) {
      // batasi laju supaya lemparan keras tidak menembus dinding
      if (body.speed > 45) Body.setSpeed(body, 45);
    }
    paint();
    frame = requestAnimationFrame(tick);
  };
  // hemat baterai: berhenti menghitung saat panggung tidak terlihat
  const visibility = new IntersectionObserver((entries) => {
    cancelAnimationFrame(frame);
    if (!entries.at(-1).isIntersecting) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  });
  visibility.observe(stage);

  return () => {
    visibility.disconnect();
    cancelAnimationFrame(frame);
    release();
    stage.removeEventListener("pointerdown", onDown);
    stage.removeEventListener("pointermove", onMove);
    stage.removeEventListener("pointerup", onUp);
    stage.removeEventListener("pointercancel", onUp);
    stage.classList.remove("is-live");
    items.forEach(({ element }) => { element.style.transform = ""; });
    Engine.clear(engine);
  };
}

export default function FallingNotes() {
  const { t, lang } = useLanguage();
  const still = useReducedMotion();
  const stageRef = useRef(null);
  const [round, setRound] = useState(0);
  const [ready, setReady] = useState(false);

  // lebar panggung berubah (putar layar, ubah ukuran jendela): jatuhkan ulang
  useEffect(() => {
    let width = stageRef.current.clientWidth;
    let timer;
    const observer = new ResizeObserver(([entry]) => {
      if (Math.round(entry.contentRect.width) === width) return;
      width = Math.round(entry.contentRect.width);
      clearTimeout(timer);
      timer = setTimeout(() => setRound((n) => n + 1), 200);
    });
    observer.observe(stageRef.current);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (still) return;
    let stop;
    let cancelled = false;
    // matter-js dimuat hanya di halaman ini; kalau gagal, catatan tetap jadi daftar biasa
    // jatuhnya menunggu layar pembuka selesai supaya terlihat
    Promise.all([import("matter-js"), document.fonts.ready, loaderGone])
      .then(([module]) => {
        if (cancelled) return;
        stop = startPhysics(module.default, stageRef.current);
        setReady(true);
      })
      .catch(() => setReady(true));
    return () => {
      cancelled = true;
      stop?.();
    };
  }, [still, round, lang]);

  return (
    <section className="notes-stage" ref={stageRef}>
      <div className="wrap notes-intro">
        <h1>{t("I build web systems people rely on")}</h1>
        <p className="cover-lead">{t("Web developer at Human Initiative. I build systems from scratch, improve the ones already in use, and test them before release, including a campus system with 11,000+ users.")}</p>
        <a className="button" href="#projects">{t("See my projects")}</a>
      </div>
      <ul className="notes" data-waiting={!still && !ready} aria-label={t("Skills")}>
        {notes.map((note) => (
          <li key={note} className="note">{t(note)}</li>
        ))}
      </ul>
    </section>
  );
}
