import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FiX, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import Reveal, { EASE } from "./Reveal";

/* Placeholder gradients until real food photography is added */
const PIECES = [
  { label: "Banoffee Pie", ratio: "aspect-[3/4]", gradient: "linear-gradient(150deg, #e8c98a, #b07a3f 55%, #6e4520)" },
  { label: "Chocolate Truffle Cake", ratio: "aspect-square", gradient: "linear-gradient(150deg, #4a2c1a, #2a180d 65%, #170d06)" },
  { label: "Biscoff Brownie Batch", ratio: "aspect-[4/5]", gradient: "linear-gradient(150deg, #c98a4b, #8c5e2a 55%, #4e2d14)" },
  { label: "New York Cheesecake", ratio: "aspect-[3/4]", gradient: "linear-gradient(150deg, #f5e9cf, #d9b87e 55%, #a87f48)" },
  { label: "Lemon Tart", ratio: "aspect-square", gradient: "linear-gradient(150deg, #f2e3b6, #d9b96a 55%, #a3823c)" },
  { label: "Classic Tiramisu", ratio: "aspect-[4/5]", gradient: "linear-gradient(150deg, #d8c5a4, #8a6a48 55%, #41281a)" },
  { label: "Red Velvet Cupcakes", ratio: "aspect-[3/4]", gradient: "linear-gradient(150deg, #b2543e, #8a3528 60%, #571d14)" },
  { label: "Mango Tres Leches", ratio: "aspect-square", gradient: "linear-gradient(150deg, #f3d68c, #e0a94e 55%, #b5762c)" },
  { label: "Celebration Cake", ratio: "aspect-[4/5]", gradient: "linear-gradient(150deg, #e9d4c2, #c4936b 55%, #8a5a38)" },
];

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null); // index or null
  const reduce = useReducedMotion();

  const close = useCallback(() => setLightbox(null), []);
  const step = useCallback(
    (dir) =>
      setLightbox((i) => (i === null ? null : (i + dir + PIECES.length) % PIECES.length)),
    []
  );

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, close, step]);

  return (
    <section id="gallery" className="bg-ivory py-24 md:py-36">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-10">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="font-display text-[clamp(2rem,5vw,3.8rem)] font-bold uppercase leading-[0.9] text-ink">
              Gallery
            </h2>
            <p className="mb-3 font-script text-3xl text-toffee-deep">
              Every creation, a little story
            </p>
          </div>
        </Reveal>

        {/* Masonry: 2-col mobile, 3-col desktop */}
        <div className="mt-14 columns-2 gap-4 md:columns-3 md:gap-6">
          {PIECES.map((piece, i) => (
            <Reveal
              key={piece.label}
              delay={(i % 3) * 0.06}
              className="mb-4 break-inside-avoid md:mb-6"
            >
              <button
                type="button"
                onClick={() => setLightbox(i)}
                aria-label={`View ${piece.label}`}
                data-cursor
                className={`group relative block w-full overflow-hidden ${piece.ratio}`}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                  style={{ background: piece.gradient }}
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-espresso-950/65 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
                <span className="absolute inset-x-0 bottom-0 flex translate-y-2 items-baseline justify-between p-4 text-left opacity-0 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="font-display text-base font-medium text-ivory">
                    {piece.label}
                  </span>
                  <span className="font-serif text-sm text-toffee">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={PIECES[lightbox].label}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-espresso-950/92 p-4 backdrop-blur-md"
            onClick={close}
          >
            <motion.figure
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="relative w-full max-w-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="aspect-[4/3] w-full ring-1 ring-ivory/20"
                style={{ background: PIECES[lightbox].gradient }}
              />
              <figcaption className="mt-5 flex items-baseline justify-between">
                <span className="font-display text-2xl font-medium text-ivory">
                  {PIECES[lightbox].label}
                </span>
                <span className="font-serif text-lg text-toffee">
                  {lightbox + 1} / {PIECES.length}
                </span>
              </figcaption>

              <button
                type="button"
                onClick={close}
                aria-label="Close gallery view"
                className="absolute -top-3 right-0 flex h-11 w-11 -translate-y-full items-center justify-center border border-ivory/30 text-ivory transition-colors duration-200 hover:bg-ivory hover:text-espresso-950"
              >
                <FiX className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous item"
                className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-espresso-950/60 text-ivory transition-colors duration-200 hover:bg-toffee hover:text-espresso-950"
              >
                <FiChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next item"
                className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-espresso-950/60 text-ivory transition-colors duration-200 hover:bg-toffee hover:text-espresso-950"
              >
                <FiChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
