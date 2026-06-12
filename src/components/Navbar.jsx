import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import logo from "../assets/logo/logo.png";
import { NAV_LINKS, WHATSAPP_BASE } from "../lib/constants";
import { EASE } from "./Reveal";
import Magnetic from "./Magnetic";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 32);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        solid
          ? "border-b border-ivory/10 bg-espresso-950/90 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-[72px] max-w-[1500px] items-center justify-between px-5 sm:px-10"
      >
        <a href="#home" className="flex items-center gap-3" aria-label="Banoffee — home">
          <img
            src={logo}
            alt="Banoffee logo — circular stamp badge with a slice of banoffee pie"
            className="h-11 w-11"
            width="44"
            height="44"
          />
          <span className="font-display text-lg font-bold uppercase tracking-[0.22em] text-ivory">
            Banoffee
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="ed-link text-[12px] font-bold uppercase tracking-[0.18em] text-ivory/75 hover:text-ivory"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <Magnetic className="hidden sm:block">
            <a
              href={WHATSAPP_BASE}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 border border-toffee bg-transparent px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.14em] text-toffee transition-colors duration-300 hover:bg-toffee hover:text-espresso-950 active:scale-[0.97]"
            >
              <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
              Order on WhatsApp
            </a>
          </Magnetic>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="relative flex h-11 w-11 items-center justify-center text-ivory lg:hidden"
          >
            <span
              className={`absolute h-[2px] w-6 bg-current transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                open ? "rotate-45" : "-translate-y-1"
              }`}
            />
            <span
              className={`absolute h-[2px] w-6 bg-current transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                open ? "-rotate-45" : "translate-y-1"
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="fixed inset-0 top-[72px] z-30 bg-espresso-950 lg:hidden"
          >
            <ul className="flex flex-col px-7 pt-6">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.05 + i * 0.06, ease: EASE }}
                >
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="group flex items-baseline gap-4 border-b border-ivory/10 py-5"
                  >
                    <span className="font-serif text-sm text-toffee">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-3xl font-semibold text-ivory transition-colors group-hover:text-toffee">
                      {link.label}
                    </span>
                  </a>
                </motion.li>
              ))}
              <motion.li
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.05 + NAV_LINKS.length * 0.06,
                  ease: EASE,
                }}
                className="pt-8"
              >
                <a
                  href={WHATSAPP_BASE}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="flex w-full items-center justify-center gap-2 border border-toffee px-6 py-4 text-sm font-bold uppercase tracking-[0.14em] text-toffee active:scale-[0.97]"
                >
                  <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                  Order on WhatsApp
                </a>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
