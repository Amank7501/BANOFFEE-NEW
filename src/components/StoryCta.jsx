import { FaWhatsapp } from "react-icons/fa";
import { WA_GENERAL_INQUIRY } from "../lib/constants";
import Reveal from "./Reveal";
import Magnetic from "./Magnetic";

export default function StoryCta() {
  return (
    <section
      className="relative overflow-hidden py-28 md:py-40"
      style={{
        background:
          "linear-gradient(135deg, #8a5a24 0%, #a06b2d 50%, #7d4f1e 100%)",
      }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 90% at 80% 10%, rgba(247,241,229,0.14), transparent 60%)",
        }}
      />
      {/* Ghost word floating behind */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-display text-[24vw] font-bold uppercase leading-none text-ivory/8"
      >
        Story
      </span>

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <Reveal>
          <p className="font-script text-3xl text-ivory/90 md:text-4xl">
            one bake at a time
          </p>
          <h2 className="mt-4 font-display text-[clamp(2rem,5vw,3.8rem)] font-bold uppercase leading-[0.95] text-ivory">
            Be Part Of
            <span className="block italic normal-case">Our Story</span>
          </h2>
          <p className="mx-auto mt-8 max-w-[40ch] font-serif text-2xl leading-relaxed text-ivory/90">
            Banoffee is just getting started. Thank you for supporting a dream
            that&rsquo;s turning into something real, one bake at a time.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-12 flex flex-col items-center justify-center gap-5 sm:flex-row">
            <Magnetic>
              <a
                href="#menu"
                className="block bg-espresso-950 px-9 py-4 text-[13px] font-bold uppercase tracking-[0.16em] text-ivory transition-colors duration-300 hover:bg-ivory hover:text-espresso-950 active:scale-[0.97]"
              >
                Explore Menu
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={WA_GENERAL_INQUIRY}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 border border-ivory/70 px-8 py-4 text-[13px] font-bold uppercase tracking-[0.16em] text-ivory transition-colors duration-300 hover:bg-ivory hover:text-espresso-950 active:scale-[0.97]"
              >
                <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                Chat on WhatsApp
              </a>
            </Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
