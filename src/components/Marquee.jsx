/**
 * Infinite marquee strip. The track holds two copies of the phrase list
 * and slides -50% on a loop, so the seam is invisible.
 */
export default function Marquee({
  items = ["Handcrafted", "Small Batch", "Bengaluru"],
  dark = false,
  className = "",
}) {
  const row = [...items, ...items, ...items, ...items];
  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden border-y py-4 ${
        dark
          ? "border-ivory/10 bg-espresso-950 text-ivory"
          : "border-ink/10 bg-cream text-ink"
      } ${className}`}
    >
      <div className="animate-marquee flex w-max items-center">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex w-max items-center">
            {row.map((item, i) => (
              <span
                key={`${copy}-${i}`}
                className="flex items-center font-display text-lg font-semibold uppercase tracking-[0.3em] md:text-xl"
              >
                <span className="px-6">{item}</span>
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    dark ? "bg-toffee" : "bg-toffee-deep"
                  }`}
                />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
