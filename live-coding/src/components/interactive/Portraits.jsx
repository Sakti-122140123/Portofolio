// Foto bergantian otomatis (wipe); di layar sentuh bisa juga digeser
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { useLanguage } from "../../lib/language";

const PHOTOS = ["casual", "arms", "shirt", "badge"]; // public/foto/portrait-<nama>.webp
const INTERVAL = 5000;
const SWIPE_DISTANCE = 40;

export default function Portraits({ name }) {
  const { t } = useLanguage();
  const still = useReducedMotion();
  const [active, setActive] = useState(0);
  const startX = useRef(null);

  const move = (step) => setActive((i) => (i + step + PHOTOS.length) % PHOTOS.length);

  // hitungan mulai lagi setiap foto berganti, termasuk setelah digeser
  useEffect(() => {
    if (still) return;
    const timer = setTimeout(() => move(1), INTERVAL);
    return () => clearTimeout(timer);
  }, [active, still]);

  // foto yang baru lewat menunggu di kiri, sisanya di kanan, supaya arah sapuan selalu benar
  const placeOf = (i) => {
    if (i === active) return "active";
    return (i - active + PHOTOS.length) % PHOTOS.length === PHOTOS.length - 1 ? "before" : "after";
  };

  const endSwipe = (event) => {
    if (startX.current === null) return;
    const distance = event.clientX - startX.current;
    startX.current = null;
    if (Math.abs(distance) > SWIPE_DISTANCE) move(distance < 0 ? 1 : -1);
  };

  return (
    <div
      className="portraits"
      role="img"
      aria-label={`${t("Photos of")} ${name}`}
      onPointerDown={(event) => { startX.current = event.clientX; }}
      onPointerUp={endSwipe}
      onPointerCancel={() => { startX.current = null; }}
    >
      {PHOTOS.map((photo, i) => (
        <img
          key={photo}
          data-place={placeOf(i)}
          src={`/foto/portrait-${photo}.webp`}
          width="1200"
          height="1440"
          alt=""
          loading="lazy"
          draggable={false}
        />
      ))}
    </div>
  );
}
