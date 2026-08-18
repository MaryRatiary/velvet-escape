import { useEffect, useRef, useState } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import { openContact } from "./lib/contact";
import Home from "./pages/Home";
import VillamorPrime from "./pages/VillamorPrime";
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
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef(null);
  const location = useLocation();
  const transparentHeaderPage = ![
    "/villamor-prime",
    "/alter-do-chao",
    "/balneario-camboriu",
    "/cap-dagde",
    "/carnaval-2027",
    "/cap-dagde-2027",
  ].includes(location.pathname);
  const [prevPath, setPrevPath] = useState(location.pathname);
  if (prevPath !== location.pathname) {
    setPrevPath(location.pathname);
    setLangOpen(false);
  }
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

  const transparent = transparentHeaderPage && !scrolled;
  const textColor = "text-white";
  return (
    <div className="min-h-screen">
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          transparent
            ? "bg-gradient-to-b from-black/70 via-black/30 to-transparent"
            : "bg-gradient-to-b from-[#0c1f1e]/85 via-[#0c1f1e]/50 to-transparent backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1600px] items-center justify-between px-4 sm:h-[84px] sm:px-8">
          {/* Left: Brand Monogram + Title */}
          <Link to="/" className={`flex items-center gap-3 ${textColor} group`}>
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-current/30 font-display text-[11px] font-semibold tracking-widest text-[#c5a059] group-hover:scale-105 group-hover:border-[#c5a059] transition-all">
              VE
            </span>
            <div>
              <span className="font-display block text-[18px] uppercase leading-none tracking-[0.38em] sm:text-[22px]">
                Velvet
              </span>
              <span className="eyebrow mt-0.5 block text-[7.5px] opacity-85 sm:text-[8.5px] tracking-[0.28em]">
                Escapes
              </span>
            </div>
          </Link>

          {/* Center: Dropdown Navbar (Accueil, Destinations, Prochains Voyages) */}
          <nav className="flex items-center gap-5 sm:gap-8 text-[11px] font-medium tracking-[0.2em] uppercase">
            {/* Accueil */}
            <Link
              to="/"
              className={`transition hover:text-[#c5a059] ${textColor} ${
                location.pathname === "/" ? "text-[#c5a059] font-semibold" : "opacity-90"
              }`}
            >
              {labels.home}
            </Link>

            {/* Destinations Dropdown */}
            <div className="relative group py-2">
              <button
                type="button"
                className={`flex items-center gap-1.5 transition hover:text-[#c5a059] ${textColor} opacity-90`}
              >
                <span>{labels.menu}</span>
                <svg
                  width="8"
                  height="5"
                  viewBox="0 0 10 6"
                  fill="none"
                  className="transition-transform duration-300 group-hover:rotate-180"
                >
                  <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              </button>

              {/* Dropdown Menu Box */}
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                <div className="w-56 rounded-2xl border border-white/20 bg-[#0c1f1e]/95 p-2 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                  {destinations.map((dest) => (
                    <Link
                      key={dest.to}
                      to={dest.to}
                      className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-[11px] tracking-wider transition ${
                        location.pathname === dest.to
                          ? "bg-[#c5a059]/20 text-[#c5a059] font-semibold"
                          : "text-white/80 hover:bg-white/10 hover:text-[#c5a059]"
                      }`}
                    >
                      <span>{dest.label}</span>
                      <span className="text-[10px] opacity-60">→</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Prochains Voyages Dropdown */}
            <div className="relative group py-2">
              <button
                type="button"
                className={`flex items-center gap-1.5 transition hover:text-[#c5a059] ${textColor} opacity-90`}
              >
                <span>{labels.nextTrip}</span>
                <svg
                  width="8"
                  height="5"
                  viewBox="0 0 10 6"
                  fill="none"
                  className="transition-transform duration-300 group-hover:rotate-180"
                >
                  <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              </button>

              {/* Dropdown Menu Box */}
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                <div className="w-64 rounded-2xl border border-white/20 bg-[#0c1f1e]/95 p-2 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                  {labels.trips.map((trip) => (
                    <Link
                      key={trip.to}
                      to={trip.to}
                      className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-[11px] tracking-wider transition ${
                        location.pathname === trip.to
                          ? "bg-[#c5a059]/20 text-[#c5a059] font-semibold"
                          : "text-white/80 hover:bg-white/10 hover:text-[#c5a059]"
                      }`}
                    >
                      <span>{trip.label}</span>
                      <span className="rounded-full bg-[#c5a059]/20 px-2 py-0.5 text-[9px] text-[#c5a059] font-medium border border-[#c5a059]/30">
                        {trip.badge}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </nav>

          {/* Right: Language Selector + Enhanced Contact & Reserve Buttons */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Language Selector */}
            <div className="relative" ref={langRef}>
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={langOpen}
                onClick={() => setLangOpen((open) => !open)}
                className={`label-caps flex items-center gap-2 ${textColor} hover:text-[#c5a059] transition`}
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
                className={`absolute right-0 top-full mt-4 w-44 border hairline bg-white py-2 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.25)] transition-all duration-300 z-50 ${
                  langOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
                }`}
              >
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => {
                      setLocale(lang.code);
                      setLangOpen(false);
                    }}
                    className={`flex w-full items-center gap-3 px-5 py-2.5 text-left text-sm font-light text-[#3c3c3c] transition hover:bg-[#f7f5f0] ${
                      locale === lang.code ? "underline underline-offset-4 font-medium text-[#c5a059]" : ""
                    }`}
                  >
                    <Flag code={lang.code} className="h-[13px] w-5" />
                    {lang.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Contact Button (Matching Magazine Rectangular Style) */}
            <button
              type="button"
              onClick={openContact}
              className="btn-outline-light h-9 px-4 text-[10px] sm:text-[11px] tracking-[0.18em] font-medium uppercase inline-flex items-center justify-center transition-all duration-300 !py-0"
            >
              {labels.contact}
            </button>

            {/* Réserver CTA Button (Matching Magazine Gold Style) */}
            <button
              type="button"
              onClick={openContact}
              className="btn-gold h-9 px-4 text-[10px] sm:text-[11px] tracking-[0.18em] font-semibold uppercase inline-flex items-center justify-center gap-1.5 shadow-[0_4px_15px_rgba(197,160,89,0.3)] transition-all duration-300"
            >
              <span>{labels.book}</span>
              <span className="text-[9px]">✦</span>
            </button>
          </div>
        </div>
      </header>
      <Routes>
        <Route path="/" element={<Home locale={locale} />} />
        <Route path="/villamor-prime" element={<VillamorPrime locale={locale} />} />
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
