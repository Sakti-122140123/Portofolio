// HP 3D dari CSS: seret untuk memutar, atau pakai tombol panah.
import { useRef } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useLanguage } from "./language";

// lapisan bertumpuk di antara muka depan dan belakang membentuk tebal bodi
const LAYERS = [-10, -8, -6, -4, -2, 0, 2, 4, 6, 8, 10];
const START = { x: 8, y: -28 };
const clampTilt = (value) => Math.min(Math.max(value, -50), 50);

export default function PhoneModel() {
  const { t } = useLanguage();
  const still = useReducedMotion();
  const sectionRef = useRef(null);
  const phoneRef = useRef(null);
  const rotateX = useMotionValue(START.x);
  const rotateY = useMotionValue(START.y);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  // gambar layar lebih tinggi dari layarnya; ikut bergeser saat halaman digulir
  const screenY = useTransform(scrollYProgress, [0.5, 0.95], ["0%", "-50%"]);

  const announce = (angle) => {
    const turned = ((((angle + 180) % 360) + 360) % 360) - 180;
    phoneRef.current?.setAttribute("aria-valuenow", Math.round(turned));
  };
  const turnTo = (x, y) => {
    const spring = still ? { duration: 0 } : { type: "spring", stiffness: 160, damping: 22 };
    animate(rotateX, clampTilt(x), spring);
    animate(rotateY, y, spring);
    announce(y);
  };

  const onPanStart = () => {
    rotateX.stop();
    rotateY.stop();
  };
  const onPan = (_, info) => {
    rotateY.set(rotateY.get() + info.delta.x * 0.5);
    rotateX.set(clampTilt(rotateX.get() - info.delta.y * 0.4));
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
    const step = { ArrowLeft: [0, -30], ArrowRight: [0, 30], ArrowUp: [10, 0], ArrowDown: [-10, 0] }[event.key];
    if (event.key === "Home") turnTo(START.x, START.y);
    else if (step) turnTo(rotateX.get() + step[0], rotateY.get() + step[1]);
    else return;
    event.preventDefault();
  };

  return (
    <section className="phone-section" ref={sectionRef}>
      <div className="wrap phone-layout">
        <div className="phone-copy">
          <h2>{t("This site, in your hand")}</h2>
          <p className="cover-lead">{t("Drag the phone to turn it around. The page on its screen follows your scroll.")}</p>
          <button type="button" className="button" onClick={() => turnTo(START.x, START.y)}>{t("Face the front")}</button>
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
          onPanStart={onPanStart}
          onPan={onPan}
          onPanEnd={onPanEnd}
          onKeyDown={onKeyDown}
        >
          <motion.div className="phone" style={{ rotateX, rotateY }}>
            {LAYERS.map((z) => <span key={z} className="phone-layer" style={{ transform: `translateZ(${z}px)` }} />)}
            <div className="phone-face phone-front">
              <motion.div className="phone-screen" style={still ? undefined : { y: screenY }}>
                <img className="phone-light" src="/projects/site-phone-light.webp" alt="" draggable={false} />
                <img className="phone-dark" src="/projects/site-phone-dark.webp" alt="" draggable={false} />
              </motion.div>
            </div>
            <div className="phone-face phone-back">
              <span className="phone-camera" />
              <span className="phone-mark">SMI</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
