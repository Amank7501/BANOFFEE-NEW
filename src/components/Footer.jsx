import { FaWhatsapp, FaInstagram } from "react-icons/fa";
import { FiMail } from "react-icons/fi";
import logo from "../assets/logo/logo.png";
import { EMAIL, INSTAGRAM_URL, WHATSAPP_BASE } from "../lib/constants";

const QUICK_LINKS = [
  { label: "Our Story", href: "#founders-letter" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Custom Cakes", href: "#custom-cakes" },
  { label: "Contact", href: "#contact" },
];

const SOCIALS = [
  { label: "Instagram", href: INSTAGRAM_URL, icon: FaInstagram },
  { label: "WhatsApp", href: WHATSAPP_BASE, icon: FaWhatsapp },
  { label: "Email", href: `mailto:${EMAIL}`, icon: FiMail },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-ivory/10 bg-espresso-950 pb-12 pt-20">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-10">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          <div>
            <img
              src={logo}
              alt="Banoffee logo"
              className="h-20 w-20"
              width="80"
              height="80"
              loading="lazy"
            />
            <p className="mt-6 font-script text-3xl text-toffee">
              Where every bite begins a story
            </p>
            <p className="mt-2 text-sm tracking-wide text-ivory/50">
              Handcrafted with love · Bengaluru
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-col gap-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="ed-link text-[13px] font-bold uppercase tracking-[0.2em] text-ivory/65 hover:text-ivory"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="flex items-center gap-4">
            {SOCIALS.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target={social.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-12 w-12 items-center justify-center border border-ivory/20 text-ivory/80 transition-[background-color,color,border-color] duration-300 hover:border-toffee hover:bg-toffee hover:text-espresso-950 active:scale-[0.95]"
                >
                  <social.icon className="h-5 w-5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Giant outlined wordmark */}
        <p
          aria-hidden="true"
          className="pointer-events-none mt-16 select-none text-center font-display text-[clamp(2.5rem,10vw,8rem)] font-bold uppercase leading-none text-transparent"
          style={{ WebkitTextStroke: "1.5px rgba(247,241,229,0.16)" }}
        >
          Banoffee
        </p>

        <div className="mt-10 border-t border-ivory/10 pt-7 text-center">
          <p className="text-sm text-ivory/40">© 2026 Banoffee. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
