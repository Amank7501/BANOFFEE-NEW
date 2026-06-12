import { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import signatures from "../data/signatures.json";
import Reveal from "./Reveal";

function Card({ item, index, isGrid }) {
  return (
    <article
      data-cursor
      className={`group relative flex h-[62vh] min-h-[420px] shrink-0 flex-col justify-end overflow-hidden ${
        isGrid
          ? "w-full"
          : "w-[82vw] snap-center sm:w-[58vw] lg:w-[36vw] lg:min-w-[460px]"
      }`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
        style={{ background: item.gradient }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-espresso-950/85 via-espresso-950/15 to-transparent"
      />
      <span
        aria-hidden="true"
        className="absolute right-4 top-2 font-serif text-[7rem] font-medium leading-none text-ivory/15"
      >
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="absolute left-5 top-5 rotate-[-4deg] border border-ivory/70 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.24em] text-ivory">
        {item.tag}
      </span>
      <div className="relative p-7 md:p-9">
        <h3 className="font-display text-3xl font-semibold text-ivory md:text-4xl">
          {item.name}
        </h3>
        <p className="mt-3 max-w-[44ch] leading-relaxed text-ivory/75">
          {item.description}
        </p>
      </div>
    </article>
  );
}

export default function Signatures() {
  const reduce = useReducedMotion();
  const [pinned, setPinned] = useState(false);
  const [viewGrid, setViewGrid] = useState(false);
  const wrapRef = useRef(null);
  const trackRef = useRef(null);
  const distanceRef = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setPinned(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Keep the exact horizontal travel (track width minus viewport) in a ref.
  // The transform below reads it every frame, so late layout shifts
  // (font loading, resizes) can never bake a stale distance into the motion.
  useEffect(() => {
    if (!pinned || viewGrid || !trackRef.current) return undefined;
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      distanceRef.current = Math.max(0, track.scrollWidth - window.innerWidth);
    };
    measure();
    document.fonts?.ready?.then(measure);
    const ro = new ResizeObserver(measure);
    ro.observe(trackRef.current);
    window.addEventListener("resize", measure);
    window.addEventListener("load", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("load", measure);
    };
  }, [pinned, viewGrid]);

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start start", "end end"],
  });
  // Small flat zones at both ends so the section "settles" before/after the pan
  const x = useTransform(scrollYProgress, (p) => {
    if (reduce) return 0;
    const t = Math.min(1, Math.max(0, (p - 0.04) / 0.92));
    return -t * distanceRef.current;
  });

  const renderHeader = (isGrid) => (
    <div
      className={`flex shrink-0 flex-col justify-center ${
        isGrid
          ? "w-full max-w-2xl mb-12"
          : "pr-10 lg:w-[34vw] lg:min-w-[400px] lg:pl-2"
      }`}
    >
      <Reveal>
        <p className="font-script text-3xl text-toffee">The bakes we&rsquo;re known for</p>
        <h2 className="mt-4 font-display text-[clamp(2rem,5vw,3.8rem)] font-bold uppercase leading-[0.92] text-ivory">
          Signature
          <span
            className="block text-transparent"
            style={{ WebkitTextStroke: "1.5px rgba(247,241,229,0.85)" }}
          >
            Collection
          </span>
        </h2>
        <p className="mt-6 hidden max-w-[36ch] leading-relaxed text-ivory/60 lg:block">
          Six bakes, made by hand, in small batches — the same way every time.
          {isGrid ? "" : " Keep scrolling to meet them."}
        </p>
      </Reveal>
    </div>
  );

  if (!pinned || viewGrid) {
    // Mobile / tablet or Desktop Grid View
    return (
      <section id="signatures" className="relative bg-espresso-950 py-20 overflow-hidden">
        {pinned && (
          <button
            onClick={() => setViewGrid(false)}
            className="absolute right-5 top-5 sm:right-10 sm:top-10 z-50 flex items-center gap-3 border border-toffee/70 bg-espresso-950/80 px-6 py-3 text-[12px] font-bold uppercase tracking-[0.16em] text-toffee backdrop-blur-sm transition-colors duration-300 hover:bg-toffee hover:text-espresso-950 active:scale-[0.97]"
          >
            Show Scroll View
          </button>
        )}
        <div className="px-5 sm:px-10">{renderHeader(viewGrid)}</div>
        {viewGrid ? (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-6 px-5 sm:px-10">
            {signatures.map((item, i) => (
              <Card key={item.name} item={item} index={i} isGrid={true} />
            ))}
          </div>
        ) : (
          <div className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:px-10">
            {signatures.map((item, i) => (
              <Card key={item.name} item={item} index={i} isGrid={false} />
            ))}
          </div>
        )}
      </section>
    );
  }

  // Desktop: pinned section, vertical scroll drives horizontal travel
  return (
    <section id="signatures" ref={wrapRef} className="relative h-[320vh] bg-espresso-950">
      <div className="sticky top-0 flex h-[100dvh] items-center overflow-hidden">
        <button
          onClick={() => setViewGrid(true)}
          className="absolute right-10 top-10 z-50 flex items-center gap-3 border border-toffee/70 bg-espresso-950/80 px-6 py-3 text-[12px] font-bold uppercase tracking-[0.16em] text-toffee backdrop-blur-sm transition-colors duration-300 hover:bg-toffee hover:text-espresso-950 active:scale-[0.97]"
        >
          View All Images
        </button>
        <motion.div
          ref={trackRef}
          style={{ x }}
          className="flex items-center gap-6 pl-[6vw] pr-[6vw]"
        >
          {renderHeader(false)}
          {signatures.map((item, i) => (
            <Card key={item.name} item={item} index={i} isGrid={false} />
          ))}
          {/* End cap */}
          <div className="flex w-[30vw] shrink-0 items-center justify-center">
            <a
              href="#menu"
              className="ed-link font-display text-2xl font-semibold uppercase tracking-[0.18em] text-toffee"
            >
              See the full menu
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
