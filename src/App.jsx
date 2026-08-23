import { useEffect, useRef, useState } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import { openContact } from "./lib/contact";
import Home from "./pages/Home";
import VillamorPrime from "./pages/VillamorPrime";
import VillamorTambaba from "./pages/VillamorTambaba";
import AlterDoChao from "./pages/AlterDoChao";
import BalnearioCamboriu from "./pages/BalnearioCamboriu";
import CapDAgde from "./pages/CapDAgde";
import NextTrip from "./pages/NextTrip";
import CapDAgde2027 from "./pages/CapDAgde2027";
import Footer from "./components/Footer";
import ContactModal from "./components/ContactModal";

const nav = {
  fr: {
    menu: "Destinations",
    contact: "Contact",
    book: "Réserver",
    home: "Accueil",
    close: "Fermer",
    nextTrip: "Prochains voyages",
    trips: [
      { to: "/carnaval-2027", label: "Carnaval Brésil", badge: "Fév. 2027" },
      { to: "/cap-dagde-2027", label: "Cap d’Agde", badge: "Juil. 2027" },
    ],
  },
  pt: {
    menu: "Destinos",
    contact: "Contato",
    book: "Reservar",
    home: "Início",
    close: "Fechar",
    nextTrip: "Próximas viagens",
    trips: [
      { to: "/carnaval-2027", label: "Carnaval Brasil", badge: "Fev. 2027" },
      { to: "/cap-dagde-2027", label: "Cap d’Agde", badge: "Jul. 2027" },
    ],
  },
  en: {
    menu: "Destinations",
    contact: "Contact",
    book: "Book now",
    home: "Home",
    close: "Close",
    nextTrip: "Next trips",
    trips: [
      { to: "/carnaval-2027", label: "Brazil Carnival", badge: "Feb 2027" },
      { to: "/cap-dagde-2027", label: "Cap d’Agde", badge: "Jul 2027" },
    ],
  },
};
const seo = {
  fr: {
    title: "Velvet Escapes | Voyages premium et expériences exclusives",
    description:
      "Velvet Escapes propose des voyages premium en Europe et au Brésil, avec des destinations exclusives, des hébergements haut de gamme et des expériences VIP.",
  },
  pt: {
    title: "Velvet Escapes | Viagens premium e experiências exclusivas",
    description:
      "A Velvet Escapes propõe viagens premium na Europa e no Brasil, com destinos exclusivos, hospedagens de alto padrão e experiências VIP.",
  },
  en: {
    title: "Velvet Escapes | Premium travel and exclusive experiences",
    description:
      "Velvet Escapes offers premium journeys across Europe and Brazil, with exclusive destinations, high-end accommodation and VIP experiences.",
  },
};
const languages = [
  {
    code: "fr",
    name: "Français",
  },
  {
    code: "pt",
    name: "Português",
  },
  {
    code: "en",
    name: "English",
  },
];

function Flag({ code, className = "" }) {
  const cls = `inline-block shrink-0 rounded-[2px] shadow-[0_0_0_1px_rgba(0,0,0,0.12)] ${className}`;
  return code === "fr" ? (
    <svg viewBox="0 0 60 40" className={cls} aria-hidden="true">
      <rect width="20" height="40" fill="#0055A4" />
      <rect x="20" width="20" height="40" fill="#fff" />
      <rect x="40" width="20" height="40" fill="#EF4135" />
    </svg>
  ) : code === "pt" ? (
    <svg viewBox="0 0 60 40" className={cls} aria-hidden="true">
      <rect width="60" height="40" fill="#009C3B" />
      <path d="M30 6 53 20 30 34 7 20Z" fill="#FFDF00" />
      <circle cx="30" cy="20" r="8.5" fill="#002776" />
    </svg>
  ) : (
    <svg viewBox="0 0 60 40" className={cls} aria-hidden="true">
      <rect width="60" height="40" fill="#012169" />
      <path d="M0 0 60 40M60 0 0 40" stroke="#fff" strokeWidth="8" />
      <path d="M0 0 60 40M60 0 0 40" stroke="#C8102E" strokeWidth="4" />
      <path d="M30 0v40M0 20h60" stroke="#fff" strokeWidth="13" />
      <path d="M30 0v40M0 20h60" stroke="#C8102E" strokeWidth="8" />
    </svg>
  );
}
export default function App() {
  const [locale, setLocale] = useState("fr");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef(null);
  const location = useLocation();
  const transparentHeaderPage = ![
    "/villamor-prime",
    "/villamor-tambaba-resort",
    "/alter-do-chao",
    "/balneario-camboriu",
    "/cap-dagde",
    "/carnaval-2027",
    "/cap-dagde-2027",
  ].includes(location.pathname);
  const [prevPath, setPrevPath] = useState(location.pathname);
  prevPath !== location.pathname &&
    (setPrevPath(location.pathname), setMenuOpen(false), setLangOpen(false));
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);
  useEffect(() => {
    const meta = seo[locale] || seo.fr;
    document.title = meta.title;
    document.documentElement.lang = locale;
    const descriptionTag = document.querySelector('meta[name="description"]');
    descriptionTag && descriptionTag.setAttribute("content", meta.description);
  }, [locale]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, {
      passive: true,
    });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (!langOpen) return;
    const onClickOutside = (event) => {
      langRef.current && !langRef.current.contains(event.target) && setLangOpen(false);
    };
    document.addEventListener("click", onClickOutside);
    return () => document.removeEventListener("click", onClickOutside);
  }, [langOpen]);
  const labels = nav[locale];
  const destinations = [
    {
      to: "/villamor-prime",
      label: "Villamor Prime",
    },
    {
      to: "/villamor-tambaba-resort",
      label: "Villamor Tambaba Resort",
    },
    {
      to: "/alter-do-chao",
      label: "Alter do Chão",
    },
    {
      to: "/balneario-camboriu",
      label: "Balneário Camboriú",
    },
    {
      to: "/cap-dagde",
      label: "Cap d’Agde",
    },
  ];

  const transparent = (transparentHeaderPage || !scrolled) && !menuOpen;
  const barColor = transparent ? "bg-white" : "bg-[#141414]";
  const textColor = transparent ? "text-white" : "text-[#141414]";
  return (
    <div className="min-h-screen">
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${transparent ? "bg-gradient-to-b from-black/45 to-transparent" : "border-b hairline bg-white"}`}
      >
        <div className="mx-auto grid h-[64px] max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center px-4 sm:h-[84px] sm:px-8">
          <button
            type="button"
            aria-label={menuOpen ? labels.close : labels.menu}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className={`group flex items-center justify-self-start gap-3 ${textColor}`}
          >
            <span className="relative flex h-[11px] w-6 flex-col justify-between">
              <span
                className={`h-px w-full transition-all duration-300 ${barColor} ${menuOpen ? "translate-y-[5px] rotate-45" : ""}`}
              />

              <span
                className={`h-px w-full transition-all duration-300 ${barColor} ${menuOpen ? "opacity-0" : ""}`}
              />

              <span
                className={`h-px w-full transition-all duration-300 ${barColor} ${menuOpen ? "-translate-y-[5px] -rotate-45" : ""}`}
              />
            </span>
            <span className="label-caps hidden sm:inline">{labels.menu}</span>
          </button>
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className={`px-3 text-center ${textColor}`}
          >
            <span className="font-display block text-[18px] uppercase leading-none tracking-[0.3em] sm:text-[26px] sm:tracking-[0.38em]">
              Velvet
            </span>
            <span className="eyebrow mt-1 block text-[8px] opacity-85 sm:mt-1.5 sm:text-[9px]">
              Escapes
            </span>
          </Link>
          <div className="flex items-center justify-self-end gap-3 sm:gap-6">
            <div className="relative" ref={langRef}>
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={langOpen}
                onClick={() => setLangOpen((open) => !open)}
                className={`label-caps flex items-center gap-2 ${textColor}`}
              >
                <Flag code={locale} className="h-[12px] w-[18px] sm:h-[13px] sm:w-5" />
                <span className="hidden sm:inline">{locale}</span>
                <svg
                  width="9"
                  height="6"
                  viewBox="0 0 10 6"
                  fill="none"
                  className={`transition-transform duration-300 ${langOpen ? "rotate-180" : ""}`}
                >
                  <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1" />
                </svg>
              </button>
              <div
                className={`absolute right-0 top-full mt-4 w-44 border hairline bg-white py-2 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.25)] transition-all duration-300 ${langOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"}`}
              >
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => {
                      setLocale(lang.code);
                      setLangOpen(false);
                    }}
                    className={`flex w-full items-center gap-3 px-5 py-2.5 text-left text-sm font-light text-[#3c3c3c] transition hover:bg-[#f7f5f0] ${locale === lang.code ? "underline underline-offset-4" : ""}`}
                  >
                    <Flag code={lang.code} className="h-[13px] w-5" />
                    {lang.name}
                  </button>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={openContact}
              className={`label-caps hidden md:inline ${textColor}`}
            >
              {labels.contact}
            </button>
            <button
              type="button"
              onClick={openContact}
              className={`hidden sm:inline-flex ${transparent ? "btn-outline-light" : "btn-filled"} !px-4 !py-2 !text-[10px] !tracking-[0.16em]`}
            >
              {labels.book}
            </button>
          </div>
        </div>
      </header>
      <div
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-500 ${menuOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={() => setMenuOpen(false)}
      />

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-full max-w-[440px] flex-col overflow-y-auto bg-white pt-[88px] transition-transform duration-700 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] sm:pt-[110px] ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <nav className="flex flex-col px-10 sm:px-14">
          <p className="eyebrow mb-8 text-[10px] text-[#3c3c3c]">{labels.menu}</p>
          {[
            {
              to: "/",
              label: labels.home,
            },
            ...destinations,
          ].map((item, index) => {
            const active = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                style={{
                  transitionDelay: menuOpen ? `${180 + index * 70}ms` : "0ms",
                }}
                className={`font-display border-b hairline py-5 text-[26px] leading-none transition-all duration-700 ${menuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"} ${active ? "text-[#0c1f1e]" : "text-[#3c3c3c] hover:text-[#0c1f1e]"}`}
              >
                {item.label}
              </Link>
            );
          })}
          <p
            className={`eyebrow mt-6 text-[9px] text-[#a58a52] transition-all duration-700 ${menuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
            style={{ transitionDelay: menuOpen ? "500ms" : "0ms" }}
          >
            {labels.nextTrip}
          </p>
          {labels.trips.map((trip, index) => (
            <Link
              key={trip.to}
              to={trip.to}
              onClick={() => setMenuOpen(false)}
              style={{
                transitionDelay: menuOpen ? `${530 + index * 70}ms` : "0ms",
              }}
              className={`flex items-center gap-3 border-b hairline py-5 font-display text-[26px] leading-none transition-all duration-700 ${menuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"} ${location.pathname === trip.to ? "text-[#a58a52]" : "text-[#a58a52] hover:text-[#0c1f1e]"}`}
            >
              {trip.label}
              <span className="eyebrow rounded-full border border-[#a58a52] px-2.5 py-1 text-[8px] text-[#a58a52]">
                {trip.badge}
              </span>
            </Link>
          ))}
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              openContact();
            }}
            className={`btn-filled mt-10 self-start transition-all delay-500 duration-700 ${menuOpen ? "opacity-100" : "opacity-0"}`}
          >
            {labels.book}
          </button>
        </nav>
      </aside>
      <Routes>
        <Route path="/" element={<Home locale={locale} />} />
        <Route path="/villamor-prime" element={<VillamorPrime locale={locale} />} />
        <Route path="/villamor-tambaba-resort" element={<VillamorTambaba locale={locale} />} />
        <Route path="/alter-do-chao" element={<AlterDoChao locale={locale} />} />
        <Route path="/balneario-camboriu" element={<BalnearioCamboriu locale={locale} />} />
        <Route path="/cap-dagde" element={<CapDAgde locale={locale} />} />
        <Route path="/carnaval-2027" element={<NextTrip locale={locale} />} />
        <Route path="/cap-dagde-2027" element={<CapDAgde2027 locale={locale} />} />
        <Route path="*" element={<Home locale={locale} />} />
      </Routes>
      <Footer locale={locale} destinations={destinations} />
      <ContactModal locale={locale} />
    </div>
  );
}
