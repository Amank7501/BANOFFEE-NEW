import { FaInstagram } from "react-icons/fa";
import { INSTAGRAM_URL } from "../lib/constants";
import Reveal from "./Reveal";
import Magnetic from "./Magnetic";

const MOMENTS = [
  {
    label: "Mixing Batter",
    gradient: "linear-gradient(160deg, #e9d9b8 0%, #c9a86a 55%, #97713a 100%)",
    ratio: "aspect-[3/4]",
  },
  {
    label: "Decorating Cakes",
    gradient: "linear-gradient(160deg, #f1e3d2 0%, #d4a87c 55%, #9c6342 100%)",
    ratio: "aspect-square",
  },
  {
    label: "Freshly Baked Brownies",
    gradient: "linear-gradient(160deg, #6a4226 0%, #45291a 60%, #241710 100%)",
    ratio: "aspect-[3/4]",
  },
  {
    label: "Packaging With Care",
    gradient: "linear-gradient(160deg, #ddc9a6 0%, #b08d56 55%, #7a552c 100%)",
    ratio: "aspect-square",
  },
  {
    label: "Kitchen Moments",
    gradient: "linear-gradient(160deg, #c8a378 0%, #8e6238 55%, #543317 100%)",
    ratio: "aspect-[3/4]",
  },
  {
    label: "More Moments Soon",
    gradient: "linear-gradient(160deg, #3c2818 0%, #2a1a0e 60%, #1c110a 100%)",
    ratio: "aspect-square",
    comingSoon: true,
  },
];

export default function BehindKitchen() {
  return (
    <section id="behind-the-kitchen" className="bg-espresso-950 py-24 md:py-36">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Sticky header rail */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <Reveal>
                <h2 className="font-display text-[clamp(2rem,5vw,3.8rem)] font-bold uppercase leading-[0.92] text-ivory">
                  Behind
                  <span
                    className="block text-transparent"
                    style={{ WebkitTextStroke: "1.5px rgba(201,143,74,0.9)" }}
                  >
                    The Kitchen
                  </span>
                </h2>
                <p className="mt-6 font-serif text-2xl italic text-toffee">
                  Every dessert has a journey before it reaches your table.
                </p>
                <p className="mt-5 max-w-[40ch] leading-relaxed text-ivory/60">
                  From mixing and baking to decorating and packaging, every step
                  is done with care in our Bengaluru kitchen.
                </p>
                <Magnetic className="mt-9 inline-block">
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 border border-toffee px-7 py-3.5 text-[12px] font-bold uppercase tracking-[0.16em] text-toffee transition-colors duration-300 hover:bg-toffee hover:text-espresso-950 active:scale-[0.97]"
                  >
                    <FaInstagram className="h-4 w-4" aria-hidden="true" />
                    Follow on Instagram
                  </a>
                </Magnetic>
              </Reveal>
            </div>
          </div>

          {/* Offset two-column moment grid */}
          <div className="grid grid-cols-2 gap-4 md:gap-6 lg:col-span-8">
            <div className="flex flex-col gap-4 md:gap-6">
              {MOMENTS.filter((_, i) => i % 2 === 0).map((moment, i) => (
                <Moment key={moment.label} moment={moment} delay={i * 0.08} />
              ))}
            </div>
            <div className="mt-10 flex flex-col gap-4 md:mt-20 md:gap-6">
              {MOMENTS.filter((_, i) => i % 2 === 1).map((moment, i) => (
                <Moment key={moment.label} moment={moment} delay={0.06 + i * 0.08} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Moment({ moment, delay }) {
  return (
    <Reveal delay={delay}>
      <figure
        data-cursor
        className={`group relative overflow-hidden ${moment.ratio}`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
          style={{ background: moment.gradient }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-espresso-950/75 via-transparent to-transparent"
        />
        {moment.comingSoon && (
          <span className="absolute right-4 top-4 rotate-[6deg] border border-toffee px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-toffee">
            Coming Soon
          </span>
        )}
        <figcaption className="absolute inset-x-0 bottom-0 p-5">
          <span className="font-display text-lg font-medium text-ivory md:text-xl">
            {moment.label}
          </span>
        </figcaption>
      </figure>
    </Reveal>
  );
}
