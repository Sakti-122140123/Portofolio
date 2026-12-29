// Sertifikat tersusun melengkung di roda besar: seret, tekan panah, atau klik kartu di sampingnya.
// Rodanya tidak berujung: setelah sertifikat terakhir kembali ke yang pertama.
import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useSpring, useTransform, useVelocity } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLanguage } from "../../lib/language";
import { certificates } from "../../data/certificates";
import { toPhoto, toViewLink } from "../../lib/certificates";

const categories = [...new Set(certificates.map((c) => c.category))];
const STEP = 8.4; // derajat antarkartu; jari-jari roda diatur di CSS
const NEARBY = 4; // hanya kartu di sekitar posisi aktif yang digambar

// sertifikat baru yang belum punya foto tampil dengan namanya
function CertificatePhoto({ name }) {
  const [missing, setMissing] = useState(false);
  if (missing) return <strong>{name}</strong>;
  return <img src={toPhoto(name)} alt="" draggable={false} onError={() => setMissing(true)} />;
}

function Wheel({ items }) {
  const { t } = useLanguage();
  const still = useReducedMotion();
  // posisi boleh negatif atau melewati jumlah sertifikat; `wrap` mengubahnya jadi nomor sertifikat
  const [active, setActive] = useState(0);
  const position = useMotionValue(0);
  const dragged = useRef(false);
  const byKeyboard = useRef(false);
  const stageRef = useRef(null);
  const wrap = (slot) => ((slot % items.length) + items.length) % items.length;
  const shown = wrap(active);

  const rotate = useTransform(position, (value) => -value * STEP);
  // kartu condong mengikuti laju geseran
  const lean = useTransform(useVelocity(position), [-8, 8], [9, -9]);
  const skewX = useSpring(lean, { stiffness: 260, damping: 28 });

  useMotionValueEvent(position, "change", (value) => setActive(Math.round(value)));

  // kartu yang jauh dilepas dari halaman, jadi fokus keyboard dipindah ke kartu aktif
  useEffect(() => {
    if (byKeyboard.current) stageRef.current.querySelector('[data-active="true"]').focus({ preventScroll: true });
  }, [active]);

  const goTo = (index) =>
    animate(position, index, still ? { duration: 0 } : { type: "spring", stiffness: 140, damping: 24 });

  // lebar satu langkah di layar: jarak antarpusat kartu
  const stepWidth = () => stageRef.current.querySelector(".cert-card").offsetWidth * 1.17;

  const onPan = (_, info) => position.set(position.get() - info.delta.x / stepWidth());
  const onKeyDown = (event) => {
    const target = { ArrowLeft: active - 1, ArrowRight: active + 1, Home: active - shown, End: active - shown + items.length - 1 }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    byKeyboard.current = Boolean(event.target.closest(".cert-card"));
    goTo(target);
  };
  const onCardClick = (event, index) => {
    if (dragged.current) event.preventDefault();
    else if (index !== active) {
      event.preventDefault();
      goTo(index);
    }
  };

  return (
    <div onKeyDown={onKeyDown}>
      <motion.div
        ref={stageRef}
        className="cert-stage"
        onPointerDownCapture={() => { dragged.current = false; byKeyboard.current = false; }}
        onPanStart={() => { dragged.current = true; position.stop(); }}
        onPan={onPan}
        onPanEnd={(_, info) => {
          goTo(Math.round(position.get() - (info.velocity.x * 0.15) / stepWidth()));
          // klik bawaan seretan sudah lewat; setelah ini tautan boleh dibuka lagi
          setTimeout(() => { dragged.current = false; }, 50);
        }}
      >
        <motion.ul className="cert-wheel" style={{ rotate }}>
          {Array.from({ length: NEARBY * 2 + 1 }, (_, n) => active - NEARBY + n).map((i) => {
            const cert = items[wrap(i)];
            return (
              <li key={i} style={{ transform: `rotate(${i * STEP}deg)` }}>
                <motion.a
                  className="cert-card"
                  data-active={i === active}
                  href={toViewLink(cert.path)}
                  target="_blank"
                  rel="noopener noreferrer"
                  draggable={false}
                  tabIndex={i === active ? 0 : -1}
                  aria-hidden={i !== active}
                  aria-label={`${t("Open certificate")}: ${cert.name}`}
                  onClick={(event) => onCardClick(event, i)}
                  style={still ? undefined : { skewX }}
                >
                  <CertificatePhoto name={cert.name} />
                </motion.a>
              </li>
            );
          })}
        </motion.ul>
      </motion.div>
      <div className="wrap cert-controls">
        <button type="button" className="icon-button" onClick={() => goTo(active - 1)} aria-label={t("Previous certificate")}>
          <ArrowLeft size={22} aria-hidden="true" />
        </button>
        <div className="cert-caption">
          {/* semua nama ditumpuk tak terlihat, jadi tingginya selalu setinggi nama terpanjang dan halaman tidak bergeser */}
          {certificates.map(({ name }) => <p key={name} className="cert-spacer" aria-hidden="true"><strong>{name}</strong> 0 / 0</p>)}
          <p aria-live="polite">
            <strong>{items[shown].name}</strong> {shown + 1} / {items.length}
          </p>
        </div>
        <button type="button" className="icon-button" onClick={() => goTo(active + 1)} aria-label={t("Next certificate")}>
          <ArrowRight size={22} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export default function CertificateWheel() {
  const { t } = useLanguage();
  const [category, setCategory] = useState(categories[0]);
  return (
    <section className="section cert-section" id="certificates">
      <div className="wrap">
        <h2>{t("Certified across web, cloud, and AI")}</h2>
        <div className="filters" role="group" aria-label={t("Filter certificates by category")}>
          {categories.map((name) => (
            <button key={name} type="button" aria-pressed={category === name} onClick={() => setCategory(name)}>
              {t(name)} <span>{certificates.filter((c) => c.category === name).length}</span>
            </button>
          ))}
        </div>
      </div>
      <Wheel key={category} items={certificates.filter((c) => c.category === category)} />
    </section>
  );
}
