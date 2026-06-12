import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { WA_CUSTOM_CAKE, WHATSAPP_BASE } from "../lib/constants";
import Reveal from "./Reveal";
import Magnetic from "./Magnetic";

const OCCASIONS = [
  "Birthday",
  "Anniversary",
  "Wedding",
  "Baby Shower",
  "Engagement",
  "Corporate Event",
  "Other",
];

const FLAVORS = [
  "Classic Chocolate Truffle",
  "Chocolate Hazelnut",
  "Red Velvet",
  "Vanilla Bean",
  "Biscoff",
  "Mango",
  "Lemon Blueberry",
  "Custom Flavor",
];

const STEPS = [
  {
    title: "Share Your Vision",
    description: "Fill in the form with your occasion, flavour, and ideas.",
  },
  {
    title: "We Connect",
    description: "Our team reaches out via WhatsApp to plan the details.",
  },
  {
    title: "Your Cake is Made",
    description: "Handcrafted in our kitchen and delivered fresh.",
  },
];

const inputClass =
  "w-full border border-ink/20 bg-ivory px-4 py-3.5 text-ink placeholder:text-ink/45 transition-[border-color,box-shadow] duration-200 focus:border-toffee-deep focus:outline-none focus:ring-2 focus:ring-toffee-deep/25";

export default function CustomCakes() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    occasion: "",
    flavor: "",
    description: "",
  });

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const lines = [
      "Hi Banoffee! I'd like a custom cake.",
      "",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      form.email ? `Email: ${form.email}` : null,
      `Occasion: ${form.occasion}`,
      `Cake Flavor: ${form.flavor}`,
      form.description ? `Details: ${form.description}` : null,
    ].filter(Boolean);
    const url = `${WHATSAPP_BASE}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="custom-cakes" className="bg-cream py-24 md:py-36">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-10">
        <Reveal>
          <h2 className="font-display text-[clamp(2rem,5vw,3.8rem)] font-bold uppercase leading-[0.9] text-ink">
            Custom
            <span className="inline-block pl-4 font-script text-[clamp(2rem,5vw,3.8rem)] font-medium normal-case text-toffee-deep md:pl-8">
              Cakes
            </span>
          </h2>
          <p className="mt-4 font-serif text-2xl italic text-ink/70">Made Just For You</p>
          <p className="mt-4 max-w-[55ch] leading-relaxed text-ink/65">
            Every celebration deserves a cake as unique as the moment. Tell us
            your vision and we&rsquo;ll bring it to life.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-16 lg:grid-cols-12 lg:gap-12">
          {/* How it works — a real ordered sequence */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <ol className="space-y-0">
              {STEPS.map((step, i) => (
                <li
                  key={step.title}
                  className="group flex gap-7 border-t border-ink/15 py-9 last:border-b"
                >
                  <span className="font-serif text-6xl font-medium leading-none text-toffee-deep/45 transition-colors duration-500 group-hover:text-toffee-deep">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 max-w-[36ch] leading-relaxed text-ink/65">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-10">
              <p className="font-script text-3xl text-toffee-deep">
                Prefer to talk it through?
              </p>
              <a
                href={WA_CUSTOM_CAKE}
                target="_blank"
                rel="noopener noreferrer"
                className="ed-link mt-4 inline-flex items-center gap-2 font-display text-base font-semibold uppercase tracking-[0.14em] text-ink"
              >
                <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                Chat directly on WhatsApp
              </a>
            </div>
          </Reveal>

          {/* Inquiry form on paper */}
          <Reveal delay={0.14} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="paper rotate-[0.4deg] p-7 shadow-plate ring-1 ring-ink/10 sm:p-10"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="cc-name"
                    className="text-[12px] font-bold uppercase tracking-[0.16em] text-ink"
                  >
                    Name <span className="text-toffee-deep">*</span>
                  </label>
                  <input
                    id="cc-name"
                    type="text"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={set("name")}
                    placeholder="Your name"
                    className={inputClass}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="cc-phone"
                    className="text-[12px] font-bold uppercase tracking-[0.16em] text-ink"
                  >
                    Phone <span className="text-toffee-deep">*</span>
                  </label>
                  <input
                    id="cc-phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    value={form.phone}
                    onChange={set("phone")}
                    placeholder="+91 ..."
                    className={inputClass}
                  />
                </div>
                <div className="flex flex-col gap-2 sm:col-span-2">
                  <label
                    htmlFor="cc-email"
                    className="text-[12px] font-bold uppercase tracking-[0.16em] text-ink"
                  >
                    Email <span className="font-normal normal-case text-ink/50">(optional)</span>
                  </label>
                  <input
                    id="cc-email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={set("email")}
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="cc-occasion"
                    className="text-[12px] font-bold uppercase tracking-[0.16em] text-ink"
                  >
                    Occasion <span className="text-toffee-deep">*</span>
                  </label>
                  <select
                    id="cc-occasion"
                    required
                    value={form.occasion}
                    onChange={set("occasion")}
                    className={`${inputClass} ${form.occasion ? "" : "text-ink/45"}`}
                  >
                    <option value="" disabled>
                      Select an occasion
                    </option>
                    {OCCASIONS.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="cc-flavor"
                    className="text-[12px] font-bold uppercase tracking-[0.16em] text-ink"
                  >
                    Cake Flavor <span className="text-toffee-deep">*</span>
                  </label>
                  <select
                    id="cc-flavor"
                    required
                    value={form.flavor}
                    onChange={set("flavor")}
                    className={`${inputClass} ${form.flavor ? "" : "text-ink/45"}`}
                  >
                    <option value="" disabled>
                      Select a flavour
                    </option>
                    {FLAVORS.map((f) => (
                      <option key={f} value={f}>
                        {f}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col gap-2 sm:col-span-2">
                  <label
                    htmlFor="cc-description"
                    className="text-[12px] font-bold uppercase tracking-[0.16em] text-ink"
                  >
                    Description <span className="font-normal normal-case text-ink/50">(optional)</span>
                  </label>
                  <textarea
                    id="cc-description"
                    rows={4}
                    value={form.description}
                    onChange={set("description")}
                    placeholder="Theme, colours, servings, date — anything that helps us picture it"
                    className={`${inputClass} resize-y`}
                  />
                </div>
                <div className="sm:col-span-2">
                  <Magnetic>
                    <button
                      type="submit"
                      className="flex w-full items-center justify-center gap-3 bg-espresso-950 py-5 text-[13px] font-bold uppercase tracking-[0.16em] text-ivory transition-colors duration-300 hover:bg-toffee-deep active:scale-[0.99]"
                    >
                      <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                      Send Inquiry on WhatsApp
                    </button>
                  </Magnetic>
                  <p className="mt-3.5 text-center text-sm text-ink/55">
                    Opens WhatsApp with your details pre-filled — nothing is sent
                    until you press send.
                  </p>
                </div>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
