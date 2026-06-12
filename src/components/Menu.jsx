import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import menu from "../data/menu.json";
import { WA_GENERAL_ORDER } from "../lib/constants";
import Reveal, { EASE } from "./Reveal";
import Magnetic from "./Magnetic";

export default function Menu() {
  const [active, setActive] = useState(menu.categories[0].id);
  const reduce = useReducedMotion();
  const category = menu.categories.find((c) => c.id === active);

  return (
    <section id="menu" className="bg-ivory py-24 md:py-36">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-10">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="font-display text-[clamp(2rem,5vw,3.8rem)] font-bold uppercase leading-[0.9] text-ink">
              The Menu
            </h2>
            <p className="mb-2 max-w-[34ch] leading-relaxed text-ink/60">
              Everything is baked fresh to order. Ask us about flavours, packs,
              and availability on WhatsApp.
            </p>
          </div>
        </Reveal>

        {/* Category tabs — an editorial index, not pills */}
        <Reveal delay={0.08}>
          <div
            role="tablist"
            aria-label="Menu categories"
            className="mt-14 flex flex-wrap gap-x-10 gap-y-4 border-y border-ink/15 py-6"
          >
            {menu.categories.map((cat, i) => {
              const selected = active === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  id={`tab-${cat.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${cat.id}`}
                  onClick={() => setActive(cat.id)}
                  className="group relative flex items-baseline gap-2.5 active:scale-[0.98]"
                >
                  <span
                    className={`font-serif text-sm transition-colors duration-300 ${
                      selected ? "text-toffee-deep" : "text-ink/40"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`font-display text-xl font-semibold uppercase tracking-[0.06em] transition-colors duration-300 md:text-2xl ${
                      selected ? "text-ink" : "text-ink/35 group-hover:text-ink/70"
                    }`}
                  >
                    {cat.name}
                  </span>
                  {selected && (
                    <motion.span
                      layoutId="menu-tab-underline"
                      className="absolute -bottom-2 left-0 h-[3px] w-full bg-toffee-deep"
                      transition={{ duration: 0.45, ease: EASE }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={category.id}
            role="tabpanel"
            id={`panel-${category.id}`}
            aria-labelledby={`tab-${category.id}`}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="mt-14 grid gap-x-20 gap-y-14 md:grid-cols-2"
          >
            {category.groups.map((group, gi) => (
              <motion.div
                key={group.name}
                initial={reduce ? {} : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08 + gi * 0.07, ease: EASE }}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="font-display text-3xl font-semibold text-ink">
                    {group.name}
                  </h3>
                  {group.note && (
                    <p className="font-serif text-lg italic text-toffee-deep">
                      {group.note}
                    </p>
                  )}
                </div>
                <ul className="mt-6">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="group/item flex items-center gap-4 border-t border-ink/10 py-4 transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] last:border-b hover:translate-x-2"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-toffee-deep/40 transition-[transform,background-color] duration-300 group-hover/item:scale-[1.8] group-hover/item:bg-toffee-deep"
                      />
                      <span className="font-serif text-[1.4rem] text-ink/85 transition-colors duration-300 group-hover/item:text-ink">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        <Reveal delay={0.05}>
          <div className="mt-20 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-script text-3xl text-toffee-deep">
              Tell us what the occasion calls for — we&rsquo;ll bake it fresh.
            </p>
            <Magnetic>
              <a
                href={WA_GENERAL_ORDER}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-espresso-950 px-8 py-4 text-[13px] font-bold uppercase tracking-[0.14em] text-ivory transition-colors duration-300 hover:bg-toffee-deep active:scale-[0.97]"
              >
                <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                Order on WhatsApp
              </a>
            </Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
