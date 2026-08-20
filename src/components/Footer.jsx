import { Link } from "react-router-dom";
import { WHATSAPP_NUMBER } from "../lib/contact";

const copy = {
  fr: {
    tagline: "Voyages premium & expériences exclusives",
    destinations: "Destinations",
    contact: "Contact",
    whatsapp: "WhatsApp",
    email: "hello@velvet-escapes.com",
    home: "Accueil",
    waText: "Je souhaite recevoir des informations sur Velvet Escapes",
    region: "Europe & Brésil",
    partners: "Partenaires",
  },
  pt: {
    tagline: "Viagens premium & experiências exclusivas",
    destinations: "Destinos",
    contact: "Contato",
    whatsapp: "WhatsApp",
    email: "hello@velvet-escapes.com",
    home: "Início",
    waText: "Quero receber informações sobre a Velvet Escapes",
    region: "Europa & Brasil",
    partners: "Parceiros",
  },
  en: {
    tagline: "Premium travel & exclusive experiences",
    destinations: "Destinations",
    contact: "Contact",
    whatsapp: "WhatsApp",
    email: "hello@velvet-escapes.com",
    home: "Home",
    waText: "I would like to receive information about Velvet Escapes",
    region: "Europe & Brazil",
    partners: "Partners",
  },
};
const partners = [
  {
    href: "https://opiumclubsp.com.br",
    logo: "/public_html/opium-logo.png",
    label: "Opium Club SP",
  },
  {
    href: "https://www.villamorpousada.com.br/site/",
    logo: "/public_html/villamor-logo.jpg",
    label: "Villamor Pousada",
  },
  {
    href: "https://libertyclub.com.br",
    logo: "/public_html/liberty-logo.jpg",
    label: "Liberty Club",
  },
  {
    href: "https://af.uppromote.com/svakom-store/register",
    logo: "/public_html/svakom_logo.jpg",
    label: "SVAKOM",
  },
  {
    href: "https://www.sdc.com?ref=38923",
    logo: "/public_html/sdc-logo.png",
    label: "SDC",
  },
];

export default function Footer({ locale, destinations = [] }) {
  const text = copy[locale] || copy.fr;
  return (
    <footer className="bg-[#0c1f1e] text-white border-t border-[#c5a059]/20">
      <div className="mx-auto max-w-[1600px] px-8 py-16 sm:px-14 sm:py-24 lg:px-20 xl:px-24">
        {/* Partner Logos Strip */}
        <div className="mb-16 flex flex-col items-center gap-8 border-b border-white/10 pb-12">
          <p className="eyebrow text-[10px] text-[#c5a059] tracking-[0.3em]">
            {text.partners}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            {partners.map((partner) => (
              <a
                key={partner.href}
                href={partner.href}
                target="_blank"
                rel="noopener noreferrer"
                title={partner.label}
                className="inline-flex items-center rounded-xl bg-white/95 px-5 py-3 transition-all duration-300 hover:bg-white hover:scale-105 hover:shadow-[0_10px_25px_rgba(197,160,89,0.3)] border border-white/20"
              >
                <img
                  src={partner.logo}
                  alt={partner.label}
                  className="h-6 w-auto object-contain sm:h-7"
                />
              </a>
            ))}
          </div>
        </div>

        {/* Footer Main Links */}
        <div className="grid gap-14 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-[26px] uppercase leading-none tracking-[0.38em] text-white">
              Velvet
            </p>
            <p className="eyebrow mt-2 text-[9px] text-[#c5a059]">Escapes</p>
            <p className="mt-6 max-w-xs text-sm font-light leading-7 text-white/60">
              {text.tagline}
            </p>
          </div>
          <div>
            <p className="eyebrow text-[10px] text-[#c5a059] tracking-[0.25em]">{text.destinations}</p>
            <ul className="mt-6 space-y-3.5">
              <li>
                <Link
                  to="/"
                  className="text-[15px] font-light text-white/80 transition hover:text-[#c5a059]"
                >
                  {text.home}
                </Link>
              </li>
              {destinations.map((destination) => (
                <li key={destination.to}>
                  <Link
                    to={destination.to}
                    className="text-[15px] font-light text-white/80 transition hover:text-[#c5a059]"
                  >
                    {destination.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-[10px] text-[#c5a059] tracking-[0.25em]">{text.contact}</p>
            <ul className="mt-6 space-y-3.5">
              <li>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text.waText)}`}
                  className="text-[15px] font-light text-white/80 transition hover:text-[#c5a059] flex items-center gap-2"
                >
                  <span>WhatsApp</span>
                  <span className="text-xs text-[#c5a059]">↗</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${text.email}`}
                  className="text-[15px] font-light text-white/80 transition hover:text-[#c5a059]"
                >
                  {text.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="label-caps text-white/40 text-[10px]">
            {"© "}
            {new Date().getFullYear()}
            {" Velvet Escapes — "}
            {text.region}
            {" · by Bafana Bafana ©"}
          </p>
        </div>
      </div>
    </footer>
  );
}
