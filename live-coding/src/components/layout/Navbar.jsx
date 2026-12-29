// Navbar responsif — navigasi halaman utama, pilihan bahasa, dan tema
import { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import LanguageToggle from "../common/LanguageToggle";
import ThemeToggle from "../common/ThemeToggle";
import { useLanguage } from "../../lib/language";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Strengths", href: "#role-fit" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const languageToggle =
  "h-8 sm:h-8.5 px-2.5 rounded-lg bg-surface hover:bg-bg border border-border hover:border-accent/40 shadow-2xs inline-flex items-center gap-1.5 text-xs font-medium text-text-muted transition-colors cursor-pointer shrink-0 [&_[data-active=true]]:font-bold [&_[data-active=true]]:text-accent";

export default function Navbar() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = () => setIsOpen(false);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-surface/90 backdrop-blur-md border-b border-border shadow-xs"
          : "bg-transparent"
      }`}
    >
      <div className="section-container">
        <div className="flex items-center justify-between h-16">
          {/* Logo Brand */}
          <a
            href="#"
            className="text-lg font-black text-text tracking-tight hover:text-accent transition-colors flex items-center gap-1 shrink-0"
          >
            <span>SMI</span>
            <span className="text-accent text-xl leading-none">.</span>
          </a>

          {/* Desktop Navigation (> md) */}
          <div className="hidden md:flex items-center gap-5 lg:gap-7">
            <div className="flex items-center gap-5 lg:gap-7">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-xs lg:text-sm text-text-secondary hover:text-accent transition-colors font-medium py-1"
                >
                  {t(link.label)}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-2 pl-2 border-l border-border">
              <LanguageToggle className={languageToggle} />

              {/* Theme Toggle (Sejajar sempurna dalam flexbox) */}
              <ThemeToggle />
            </div>
          </div>

          {/* Mobile Action Area: Hamburger Button & Theme Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <LanguageToggle className={languageToggle} />
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg bg-surface/80 border border-border text-text-secondary hover:text-accent hover:bg-bg transition-colors cursor-pointer"
              aria-label={t(isOpen ? "Close navigation menu" : "Open navigation menu")}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="md:hidden bg-surface/95 backdrop-blur-md border-b border-border shadow-lg overflow-hidden"
          >
            <div className="section-container py-4 flex flex-col gap-1.5">
              {/* Section Links */}
              <div className="grid grid-cols-2 gap-1 mb-2">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={handleLinkClick}
                    className="text-xs sm:text-sm text-text-secondary hover:text-accent hover:bg-bg font-medium py-2 px-3 rounded-lg transition-colors flex items-center justify-between"
                  >
                    <span>{t(link.label)}</span>
                    <span className="text-[10px] text-text-muted opacity-60">#</span>
                  </a>
                ))}
              </div>

              <a
                href="/interactive"
                className="p-3 rounded-xl bg-accent-lighter border border-accent/25 flex items-center justify-between text-xs font-bold text-accent hover:bg-accent hover:text-white transition-colors"
              >
                {t("Interactive Version")}
                <ArrowRight size={14} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
