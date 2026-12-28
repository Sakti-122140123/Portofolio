// file UTAMA — mengatur halaman mana yang tampil
import { lazy, Suspense, useState, useEffect } from "react";

// import semua bagian halaman
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import RoleFit from "./components/sections/RoleFit";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Experience from "./components/sections/Experience";
import Education from "./components/sections/Education";
import Certificates from "./components/sections/Certificates";
import Contact from "./components/sections/Contact";
import DeckWebdev from "./components/deck/DeckWebdev";
import DeckQa from "./components/deck/DeckQa";
import DeckJp from "./components/deck/DeckJp";

// dimuat hanya saat /interactive atau /projects/<id> dibuka
const Interactive = lazy(() => import("./components/interactive/Interactive"));
const ProjectDetail = lazy(() => import("./components/interactive/ProjectDetail"));

// halaman utama — semua section berurutan dari atas ke bawah
function MainSite() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <RoleFit />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

function App() {
  // ini untuk routing halaman /deck-webdev, /deck-qa vs halaman utama /
  const [route, setRoute] = useState(window.location.pathname);

  // backward compat: /deck lama redirect ke /deck-webdev
  useEffect(() => {
    if (window.location.pathname === "/deck") {
      window.location.replace("/deck-webdev");
    }
  }, []);

  // kalau user klik tombol back/forward browser, route ikut berubah
  useEffect(() => {
    const handlePopState = () => setRoute(window.location.pathname);
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const renderContent = () => {
    // routing untuk kedua deck
    if (route === "/deck-webdev") {
      return <DeckWebdev />;
    }
    if (route === "/deck-qa") {
      return <DeckQa />;
    }
    if (route === "/deck-jp") {
      return <DeckJp />;
    }
    if (route === "/interactive") {
      return <Suspense fallback={null}><Interactive /></Suspense>;
    }

    const projectId = route.match(/^\/projects\/([^/]+)\/?$/)?.[1];
    if (projectId) {
      return <Suspense fallback={null}><ProjectDetail id={projectId} /></Suspense>;
    }

    // selain itu, tampilkan halaman utama
    return <MainSite />;
  };

  return renderContent();
}

export default App;
