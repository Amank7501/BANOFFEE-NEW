import { FaWhatsapp, FaInstagram } from "react-icons/fa";
import { FiMapPin, FiMail, FiClock, FiExternalLink } from "react-icons/fi";
import {
  CITY,
  EMAIL,
  HOURS,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  MAPS_URL,
  PHONE_DISPLAY,
  SUNDAY,
  WHATSAPP_BASE,
} from "../lib/constants";
import Reveal from "./Reveal";

const ROWS = [
  { icon: FiMapPin, label: "City", value: CITY },
  { icon: FaWhatsapp, label: "WhatsApp", value: PHONE_DISPLAY, href: WHATSAPP_BASE },
  { icon: FaInstagram, label: "Instagram", value: INSTAGRAM_HANDLE, href: INSTAGRAM_URL },
  { icon: FiMail, label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
  { icon: FiClock, label: "Hours", value: HOURS },
  { icon: FiClock, label: "Sunday", value: SUNDAY },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-espresso-950 py-24 md:py-36">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-10">
        <Reveal>
          <h2 className="font-display text-[clamp(2rem,5vw,3.8rem)] font-bold uppercase leading-[0.9] text-ivory">
            Get in
            <span
              className="pl-4 text-transparent md:pl-8"
              style={{ WebkitTextStroke: "1.5px rgba(201,143,74,0.9)" }}
            >
              Touch
            </span>
          </h2>
          <p className="mt-5 max-w-[55ch] leading-relaxed text-ivory/60">
            For orders, questions, or custom cake plans — WhatsApp is the fastest
            way to reach us.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal delay={0.08}>
            <dl>
              {ROWS.map((row) => (
                <div
                  key={row.label + row.value}
                  className="group flex items-center gap-6 border-t border-ivory/12 py-6 transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] last:border-b hover:translate-x-2"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-ivory/20 text-toffee transition-colors duration-300 group-hover:border-toffee">
                    <row.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="flex flex-1 flex-wrap items-baseline justify-between gap-x-6">
                    <dt className="text-[11px] font-bold uppercase tracking-[0.22em] text-ivory/45">
                      {row.label}
                    </dt>
                    <dd>
                      {row.href ? (
                        <a
                          href={row.href}
                          target={row.href.startsWith("mailto") ? undefined : "_blank"}
                          rel="noopener noreferrer"
                          className="font-serif text-2xl text-ivory transition-colors duration-200 hover:text-toffee"
                        >
                          {row.value}
                        </a>
                      ) : (
                        <span className="font-serif text-2xl text-ivory">{row.value}</span>
                      )}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* Map placeholder linking to Google Maps */}
          <Reveal delay={0.14}>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Bengaluru, Karnataka in Google Maps"
              data-cursor
              className="group relative flex min-h-[340px] flex-col justify-end overflow-hidden border border-ivory/12 transition-colors duration-500 hover:border-toffee/50 lg:min-h-full"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-espresso-900 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 65% 35%, rgba(201,143,74,0.3), transparent 45%), linear-gradient(rgba(247,241,229,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(247,241,229,0.05) 1px, transparent 1px)",
                  backgroundSize: "auto, 44px 44px, 44px 44px",
                }}
              />
              <span
                aria-hidden="true"
                className="absolute left-[62%] top-[32%] flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-toffee text-espresso-950"
              >
                <FiMapPin className="h-6 w-6" />
              </span>
              <span className="relative flex items-center justify-between gap-4 p-7">
                <span>
                  <span className="block font-display text-2xl font-semibold text-ivory">
                    {CITY}
                  </span>
                  <span className="mt-1 block text-sm text-ivory/55">
                    Home kitchen · orders by WhatsApp
                  </span>
                </span>
                <span className="flex items-center gap-2 border border-ivory/25 px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-ivory transition-colors duration-300 group-hover:bg-toffee group-hover:text-espresso-950">
                  Open in Maps
                  <FiExternalLink className="h-4 w-4" aria-hidden="true" />
                </span>
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
