// Halaman /interactive — keahlian, proyek, HP, dan sertifikat yang bisa digerakkan.
import { useEffect } from "react";
import Shell from "./Shell";
import FallingNotes from "./FallingNotes";
import ProjectShowcase from "./ProjectShowcase";
import PhoneModel from "./phone/PhoneModel";
import CertificateWheel from "./CertificateWheel";
import Contact from "./Contact";
import InspiredBy from "./InspiredBy";

export default function Interactive() {
  // halaman ini dimuat belakangan, jadi browser belum menemukan tujuan #projects saat pertama dibuka
  useEffect(() => {
    if (window.location.hash === "#projects") document.getElementById("projects").scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <Shell backTo="/" backLabel="Portfolio">
      <FallingNotes />
      <ProjectShowcase />
      <PhoneModel />
      <CertificateWheel />
      <Contact />
      <InspiredBy />
    </Shell>
  );
}
