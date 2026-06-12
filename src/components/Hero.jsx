import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import logo from "../assets/logo/logo.png";
import { EASE } from "./Reveal";

export default function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Parallax layers — type drifts at different speeds as you scroll away
  const yTitleA = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-18%"]);
  const yTitleB = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "22%"]);
  const yBadge = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "55%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const enter = (delay, yFrom = 40) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: yFrom },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, delay, ease: EASE },
  });

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex min-h-[100dvh] flex-col justify-between overflow-hidden bg-espresso-950 pt-24"
    >
      {/* Oven-light glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 55% at 70% 30%, rgba(201,143,74,0.22), transparent 70%), radial-gradient(ellipse 50% 40% at 10% 85%, rgba(138,90,36,0.18), transparent 70%)",
        }}
      />

      <motion.div style={{ opacity: fade }} className="relative flex flex-1 flex-col justify-center px-5 sm:px-10">
        <div className="relative mx-auto flex w-full max-w-[1500px] flex-col items-center pt-8 md:pt-12">
          {/* Spinning stamp badge, now stacked above the word */}
          <motion.div
            {...enter(0.1)}
            style={{ y: yBadge }}
            className="z-20 mb-8 sm:mb-12 md:mb-14"
          >
            <div className="relative">
              <img
                src={logo}
                alt=""
                aria-hidden="true"
                className="h-28 w-28 drop-shadow-[0_12px_32px_rgba(0,0,0,0.45)] sm:h-36 sm:w-36 md:h-44 md:w-44"
                width="176"
                height="176"
              />
              <svg
                aria-hidden="true"
                viewBox="0 0 100 100"
                className="animate-spin-slow absolute -inset-5 h-[calc(100%+2.5rem)] w-[calc(100%+2.5rem)]"
              >
                <defs>
                  <path id="ring" d="M50,50 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
                </defs>
                <text className="fill-toffee text-[7.5px] font-bold uppercase tracking-[0.32em]">
                  <textPath href="#ring">
                    · handcrafted · small batch · bengaluru · est. with love
                  </textPath>
                </text>
              </svg>
            </div>
          </motion.div>

          {/* Single display type */}
          <motion.h1 className="relative z-10 flex w-full justify-center font-display font-bold uppercase leading-[0.82] text-ivory">
            <motion.span
              {...enter(0.3)}
              style={{ y: yTitleA }}
              className="block text-[clamp(2.5rem,10vw,8rem)] tracking-[0.05em]"
            >
              Banoffee
            </motion.span>
          </motion.h1>

          {/* Script tagline slashing across */}
          <motion.p
            {...enter(0.5)}
            className="pointer-events-none z-30 mt-4 -rotate-[3deg] self-center pr-[5%] font-script text-[clamp(1.5rem,3.5vw,2.8rem)] text-toffee sm:mt-6 md:pr-[10%]"
          >
            Where every bite begins a story
          </motion.p>
        </div>

        {/* Asymmetric bottom row: supporting text left, editorial CTAs right */}
        <div className="mx-auto mt-16 flex w-full max-w-[1500px] flex-col gap-8 pb-10 sm:mt-20 md:flex-row md:items-end md:justify-between">
          <motion.p
            {...enter(0.8, 20)}
            className="max-w-xs text-sm font-light leading-relaxed text-ivory/65 md:text-base"
          >
            Handcrafted brownies, cakes, cheesecakes, tarts, and desserts made
            with love in Bengaluru.
          </motion.p>
          <motion.div {...enter(0.9, 20)} className="flex items-center gap-10">
            <a
              href="#menu"
              className="ed-link font-display text-lg font-semibold uppercase tracking-[0.18em] text-ivory"
            >
              Explore Menu
            </a>
            <a
              href="#founders-letter"
              className="ed-link font-display text-lg font-semibold uppercase tracking-[0.18em] text-toffee"
            >
              Our Story
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="relative mx-auto mb-4 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-ivory/40">
          Scroll
        </span>
        <span className="relative h-12 w-px overflow-hidden bg-ivory/15">
          <motion.span
            className="absolute left-0 top-0 h-4 w-px bg-toffee"
            animate={reduce ? {} : { y: [-16, 48] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.div>
    </section>
  );
}
