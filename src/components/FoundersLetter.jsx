import { motion, useReducedMotion } from "framer-motion";
import { FiMapPin } from "react-icons/fi";
import Reveal, { EASE } from "./Reveal";

const LETTER_PARAGRAPHS = [
  "A few years ago, while traveling through the hills of Himachal, I tasted a dessert called Banoffee. It was simple, comforting, and unforgettable.",
  "I didn't know it then, but that single bite would inspire something much bigger.",
  "What started as curiosity slowly turned into a love for baking, experimenting, and creating desserts that bring people together.",
  "Today, Banoffee is the result of that journey.",
  "Every brownie, tart, cupcake, cheesecake, and celebration cake is handcrafted with care from our kitchen in Bengaluru.",
  "Thank you for visiting, supporting, and becoming part of our story.",
];

/* The signature writes itself in, letter by letter */
function AnimatedSignature() {
  const reduce = useReducedMotion();
  const letters = "Neha".split("");
  return (
    <motion.p
      aria-label="Neha"
      className="mt-2 font-script text-5xl text-toffee-deep sm:text-6xl"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.8 }}
    >
      {letters.map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="inline-block"
          variants={{
            hidden: reduce
              ? { opacity: 0 }
              : { opacity: 0, y: 14, rotate: -8, filter: "blur(3px)" },
            visible: {
              opacity: 1,
              y: 0,
              rotate: 0,
              filter: "blur(0px)",
              transition: { duration: 0.55, delay: 0.25 + i * 0.16, ease: EASE },
            },
          }}
        >
          {ch}
        </motion.span>
      ))}
    </motion.p>
  );
}

export default function FoundersLetter() {
  return (
    <section id="founders-letter" className="relative bg-ivory pb-28 pt-20 md:pb-40 md:pt-28">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-10">
        {/* Oversized editorial section marker */}
        <Reveal>
          <h2 className="font-display text-[clamp(2rem,5vw,3.8rem)] font-bold uppercase leading-[0.9] text-ink">
            A letter
            <span className="block pl-[8vw] font-serif font-medium italic normal-case text-toffee-deep">
              from our kitchen
            </span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-16 lg:grid-cols-12 lg:gap-10">
          {/* The letter — real paper */}
          <Reveal className="lg:col-span-7">
            <article className="paper relative -rotate-[0.6deg] px-7 py-12 shadow-plate ring-1 ring-ink/10 sm:px-14 sm:py-16">
              {/* Stamp corner */}
              <span
                aria-hidden="true"
                className="absolute right-6 top-6 hidden rotate-[8deg] border-2 border-toffee-deep/40 px-3 py-1.5 font-display text-[11px] font-bold uppercase tracking-[0.26em] text-toffee-deep/60 sm:block"
              >
                Bengaluru · India
              </span>
              <p className="font-script text-4xl text-toffee-deep">Hi, I&rsquo;m Neha.</p>
              <div className="mt-9 space-y-6">
                {LETTER_PARAGRAPHS.map((para) => (
                  <p
                    key={para.slice(0, 24)}
                    className="max-w-[56ch] font-serif text-[1.35rem] leading-relaxed text-ink/90"
                  >
                    {para}
                  </p>
                ))}
              </div>
              <div className="mt-11">
                <p className="font-serif text-xl italic text-ink/75">With love,</p>
                <AnimatedSignature />
                <p className="mt-2 text-[12px] font-bold uppercase tracking-[0.22em] text-ink/55">
                  Founder, Banoffee
                </p>
              </div>
            </article>
          </Reveal>

          {/* Sticky rail: identity + pull quote */}
          <div className="lg:col-span-5">
            <div className="flex flex-col gap-12 lg:sticky lg:top-32">
              <Reveal delay={0.15}>
                <div className="border-l-2 border-toffee pl-7">
                  <p className="font-display text-[clamp(1.4rem,2.5vw,2rem)] font-semibold italic leading-tight text-ink">
                    &ldquo;One bite of Banoffee changed everything.&rdquo;
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.22}>
                <div className="flex items-center gap-6 border-t border-ink/15 pt-9">
                  <span
                    aria-hidden="true"
                    className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-espresso-950 font-display text-2xl font-bold text-toffee"
                  >
                    N
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-ink">Neha</h3>
                    <p className="mt-0.5 text-[12px] font-bold uppercase tracking-[0.18em] text-toffee-deep">
                      Founder, Banoffee
                    </p>
                    <p className="mt-1.5 flex items-center gap-1.5 text-sm text-ink/60">
                      <FiMapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      Bengaluru, India
                    </p>
                  </div>
                </div>
                <p className="mt-6 font-script text-2xl text-toffee-deep">
                  Where every bite begins a story
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
