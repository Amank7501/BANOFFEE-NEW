import Reveal from "./Reveal";

const REASONS = [
  {
    title: "Small Batch Baking",
    description:
      "We bake in small batches to ensure every dessert receives the attention it deserves.",
  },
  {
    title: "Premium Ingredients",
    description:
      "Carefully selected ingredients for rich flavours and consistent quality.",
  },
  {
    title: "Handcrafted Daily",
    description: "Every brownie, tart, cupcake, and cake is made entirely by hand.",
  },
  {
    title: "Made With Care",
    description:
      "Good baking isn't rushed. Every bake is prepared with patience, intention, and love.",
  },
];

export default function WhyBanoffee() {
  return (
    <section id="why-banoffee" className="bg-cream py-24 md:py-36">
      <div className="mx-auto grid max-w-[1500px] gap-14 px-5 sm:px-10 lg:grid-cols-12">
        {/* Sticky editorial header */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <h2 className="font-display text-[clamp(2rem,5vw,3.8rem)] font-bold uppercase leading-[0.92] text-ink">
                Why
                <span className="block text-toffee-deep">Banoffee</span>
              </h2>
              <p className="mt-6 font-serif text-2xl italic text-ink/75">
                Freshly made. Never mass produced.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Numbered ledger — physical hover */}
        <ol className="lg:col-span-7">
          {REASONS.map((reason, i) => (
            <Reveal as="li" key={reason.title} delay={i * 0.06}>
              <div className="group flex gap-7 border-t border-ink/15 py-10 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] last:border-b hover:translate-x-3 md:gap-10 md:py-12">
                <span
                  aria-hidden="true"
                  className="font-serif text-6xl font-medium leading-none text-toffee-deep/45 transition-colors duration-500 group-hover:text-toffee-deep md:text-7xl"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-semibold text-ink md:text-3xl">
                    {reason.title}
                  </h3>
                  <p className="mt-3 max-w-[44ch] text-base leading-relaxed text-ink/70 md:text-lg">
                    {reason.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
