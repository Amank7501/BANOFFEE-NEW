/**
 * Curved section transition. Sits at the TOP of the next section and
 * is filled with that section's background, drawn over the previous one.
 * direction="up" arcs upward (cup curve), "down" arcs downward (dome).
 */
export default function Divider({ fill = "#f7f1e5", flip = false, className = "" }) {
  return (
    <div aria-hidden="true" className={`relative -mb-px h-12 w-full md:h-20 ${className}`}>
      <svg
        className={`absolute inset-0 h-full w-full ${flip ? "rotate-180" : ""}`}
        viewBox="0 0 1440 96"
        preserveAspectRatio="none"
      >
        <path d="M0,96 L0,64 Q720,-32 1440,64 L1440,96 Z" fill={fill} />
      </svg>
    </div>
  );
}
