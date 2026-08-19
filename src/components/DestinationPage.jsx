import { useEffect, useState } from "react";
import { useReveal } from "../hooks/useReveal";
import { WHATSAPP_NUMBER, openContact } from "../lib/contact";
import { Link } from "react-router-dom";

const MOBILE_QUERY = "(max-width: 767px), (orientation: portrait)";
const ui = {
  fr: {
    home: "Accueil",
    contact: "Nous contacter",
    discover: "Découvrir",
    highlights: "Points forts",
    presentation: "Présentation",
    experience: "L’expérience",
    previous: "Destination précédente",
    next: "Destination suivante",
    waOffer: "Je veux une offre pour",
    gallery: "La galerie",
  },
  pt: {
    home: "Início",
    contact: "Fale conosco",
    discover: "Descobrir",
    highlights: "Destaques",
    presentation: "Apresentação",
    experience: "A experiência",
    previous: "Destino anterior",
    next: "Próximo destino",
    waOffer: "Quero uma oferta para",
    gallery: "A galeria",
  },
  en: {
    home: "Home",
    contact: "Contact us",
    discover: "Discover",
    highlights: "Highlights",
    presentation: "Presentation",
    experience: "The experience",
    previous: "Previous destination",
    next: "Next destination",
    waOffer: "I would like an offer for",
    gallery: "The gallery",
  },
};

const gridSpans = [
  "col-span-2 row-span-2 md:col-span-4 md:row-span-2",
  "col-span-1 md:col-span-2",
  "col-span-1 md:col-span-2",
  "col-span-1 md:col-span-3",
  "col-span-1 md:col-span-3",
];

/** Petite icône circulaire qui apparaît au survol des visuels (clin d’œil à l’icône ronde de l’inspiration) */
function HoverCircle() {
  return (
    <span className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-500 group-hover:opacity-100">
      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/70 bg-white/10 backdrop-blur-sm">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M1 7h12M7 1l6 6-6 6" stroke="#fff" strokeWidth="1.3" />
        </svg>
      </span>
    </span>
  );
}

export default function DestinationPage({ locale, data }) {
  const text = data.copy[locale] || data.copy.fr;
  const labels = ui[locale] || ui.fr;
  const revealRef = useReveal();
  const [isMobile, setIsMobile] = useState(() => window.matchMedia(MOBILE_QUERY).matches);

  useEffect(() => {
    const mediaQuery = window.matchMedia(MOBILE_QUERY);
    const onChange = (event) => setIsMobile(event.matches);
    mediaQuery.addEventListener("change", onChange);
    return () => mediaQuery.removeEventListener("change", onChange);
  }, []);

  const showHeroVideo = data.heroVideo && isMobile;
  const story = text.story || data.copy.fr.story;
  const introTitle = text.introTitle || data.intro?.title;
  const highlights = text.highlights || data.highlights || [];
  const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`${labels.waOffer} ${data.name}`)}`;

  return (
    <main ref={revealRef} className="bg-white text-[#141414]">
      {/* ---------- HERO ---------- */}
      <section className="relative h-[62dvh] min-h-[440px] overflow-hidden rounded-b-[2.5rem] bg-[#0c1f1e] sm:rounded-b-[3rem] md:h-[100dvh] md:min-h-[560px]">
        {showHeroVideo ? (
          <video
            className="animate-fade-in absolute inset-0 h-full w-full object-cover"
            poster={data.heroImg}
            autoPlay
            muted
            loop
            playsInline
          >
            <source src={data.heroVideo} type="video/mp4" />
          </video>
        ) : data.heroVideo ? (
          <>
            <img
              src={data.heroImg}
              alt={data.heroAlt}
              className="absolute inset-0 h-full w-full scale-110 object-cover blur-lg"
            />
            <div className="pointer-events-none absolute inset-0 bg-black/30" />
            <video
              className="animate-fade-in absolute left-1/2 top-0 h-full -translate-x-1/2 object-contain"
              poster={data.heroImg}
              autoPlay
              muted
              loop
              playsInline
            >
              <source src={data.heroVideo} type="video/mp4" />
            </video>
          </>
        ) : (
          <img
            src={data.heroImg}
            alt={data.heroAlt}
            className="animate-hero-zoom absolute inset-0 h-full w-full object-cover"
          />
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/35 via-black/10 to-black/55" />

        <div className="relative flex h-full flex-col items-center justify-center px-6 text-center max-md:-translate-y-6">
          {data.logoImg ? (
            <img
              src={data.logoImg}
              alt="Velvet Escapes"
              className="animate-appeared a-delay-1 h-24 w-24 object-contain mix-blend-screen sm:h-32 sm:w-32"
            />
          ) : (
            <span className="animate-appeared a-delay-1 eyebrow text-[10px] tracking-[0.28em] text-[#e8d5ae]/90 sm:text-[11px]">
              Velvet Escapes
            </span>
          )}
          <h1 className="animate-appeared a-delay-2 mt-6 max-w-4xl font-display text-5xl leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-7xl text-balance">
            {data.name}
          </h1>

          {/* pastille pill façon "barre" flottante, sans faux champs de réservation */}
          <div className="animate-appeared a-delay-3 mt-10 flex items-center gap-4 rounded-full border border-white/25 bg-white/10 p-1.5 pl-6 backdrop-blur-md">
            <span className="hidden text-[11px] uppercase tracking-[0.22em] text-white/75 sm:inline">
              {data.name}
            </span>
            <span className="hidden h-4 w-px bg-white/25 sm:inline-block" />
            <button
              type="button"
              onClick={openContact}
              className="rounded-full bg-[#c5a880] px-7 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#141414] transition-colors duration-500 hover:bg-white"
            >
              {labels.contact}
            </button>
          </div>
        </div>

        <div className="animate-appeared a-delay-4 absolute inset-x-0 bottom-8 flex justify-center">
          <svg width="18" height="26" viewBox="0 0 18 26" fill="none" className="animate-bounce text-white/80">
            <path d="M2 16l7 7 7-7M9 22V1" stroke="currentColor" strokeWidth="1" />
          </svg>
        </div>
      </section>

      {/* ---------- PRESENTATION (mise en page éditoriale asymétrique) ---------- */}
      <section className="border-b border-[#141414]/8 bg-white px-6 py-24 sm:py-32">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
          <div data-reveal>
            <p className="eyebrow text-[10px] font-semibold uppercase tracking-[0.28em] text-[#a58a52]">
              {labels.presentation}
            </p>
            <h2 className="mt-6 font-display text-4xl leading-[1.15] tracking-tight text-[#141414] sm:text-5xl text-balance">
              {introTitle}
            </h2>
            <div className="mt-8 h-px w-14 bg-[#a58a52]" />
          </div>
          <p data-reveal className="max-w-2xl text-base font-light leading-8 text-[#3c3c3c] sm:text-lg">
            {text.description}
          </p>
        </div>
      </section>

      {/* ---------- HIGHLIGHTS — cartes façon "suite", empilées et alternées ---------- */}
      <section className="bg-white px-6 py-24 sm:py-32">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 md:gap-14">
          {highlights.map((highlight, index) => {
            const imageFirst = index % 2 === 1;
            return (
              <article
                key={highlight.title}
                data-reveal
                className="group grid items-center gap-8 rounded-[2rem] border border-[#141414]/8 bg-white p-6 shadow-[0_25px_70px_-45px_rgba(20,20,20,0.35)] transition-shadow duration-500 hover:shadow-[0_35px_90px_-40px_rgba(165,168,80,0.25)] md:grid-cols-2 md:gap-14 md:p-10"
              >
                <div className={`relative overflow-hidden rounded-[1.5rem] ${imageFirst ? "md:order-1" : "md:order-2"}`}>
                  <img
                    src={(data.gallery[index] || data.gallery[0]).src}
                    alt={(data.gallery[index] || data.gallery[0]).alt}
                    className="img-zoom aspect-[4/3] w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/15" />
                  <HoverCircle />
                </div>
                <div className={`flex flex-col justify-center ${imageFirst ? "md:order-2" : "md:order-1"}`}>
                  <span className="font-display text-lg italic text-[#a58a52]">
                    {String(index + 1).padStart(2, "0")}.
                  </span>
                  <p className="eyebrow mt-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#a58a52]">
                    {highlight.tag}
                  </p>
                  <h3 className="mt-3 font-display text-2xl text-[#141414] sm:text-[28px]">
                    {highlight.title}
                  </h3>
                  <div className="mt-4 h-px w-10 bg-[#141414]/10" />
                  <p className="mt-4 text-[15px] font-light leading-7 text-[#3c3c3c]">
                    {highlight.text}
                  </p>
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-caps mt-7 inline-flex w-fit items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#141414] transition-colors duration-300 hover:text-[#a58a52]"
                  >
                    {labels.discover}
                    <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ---------- STORY ---------- */}
      {story && (
        <section className="bg-[#f7f5f0] px-6 py-24 sm:py-32">
          <div className="mx-auto max-w-3xl rounded-[2.5rem] border border-[#141414]/8 bg-white px-6 py-14 sm:px-14 sm:py-20">
            <div className="flex flex-col items-center text-center">
              <p data-reveal className="eyebrow text-[10px] font-semibold uppercase tracking-[0.28em] text-[#a58a52]">
                {labels.experience}
              </p>
              {story.subtitle && (
                <h2
                  data-reveal
                  className="mt-7 font-display text-3xl leading-[1.2] tracking-tight text-[#141414] sm:text-4xl text-balance"
                >
                  {story.subtitle}
                </h2>
              )}
              <div data-reveal className="mt-7 h-px w-14 bg-[#a58a52]" />
            </div>
            <div className="mt-11 space-y-6">
              {story.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  data-reveal
                  className="text-[15px] font-light leading-8 text-[#3c3c3c] sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------- FEATURES LIST ---------- */}
      <section className="bg-white px-6 py-24 sm:py-28">
        <div className="mx-auto max-w-3xl">
          <div className="flex flex-col items-center text-center" data-reveal>
            <p className="eyebrow text-[10px] font-semibold uppercase tracking-[0.28em] text-[#a58a52]">
              {labels.highlights}
            </p>
          </div>
          <div className="mt-10 flex flex-col gap-3" data-reveal>
            {(text.features || []).map((feature) => (
              <div
                key={feature}
                className="group rounded-2xl border border-[#141414]/8 px-6 py-5 text-center transition-all duration-300 hover:border-[#a58a52]/40 hover:bg-[#f7f5f0]"
              >
                <span className="font-display text-xl text-[#141414] transition-colors duration-300 group-hover:text-[#a58a52] sm:text-[22px]">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- MOSAIC GALLERY ---------- */}
      {data.mosaic && (
        <section className="bg-[#f7f5f0] px-6 py-24 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col items-center text-center" data-reveal>
              <p className="eyebrow text-[10px] font-semibold uppercase tracking-[0.28em] text-[#a58a52]">
                {labels.gallery}
              </p>
            </div>
            <div className="mt-12 grid grid-cols-2 gap-3 [grid-auto-rows:150px] sm:gap-4 sm:[grid-auto-rows:190px] md:grid-cols-6 md:[grid-auto-rows:220px] lg:[grid-auto-rows:260px]">
              {data.mosaic.map((tile, index) => (
                <div
                  key={tile}
                  data-reveal
                  className={`group relative overflow-hidden rounded-[1.25rem] ${gridSpans[index % gridSpans.length]}`}
                >
                  <img
                    src={tile}
                    alt={`${data.name} ${index + 1}`}
                    loading="lazy"
                    className="img-zoom h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/20" />
                  <HoverCircle />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------- BANNER CTA — carte flottante façon "More than a stay" ---------- */}
      <section className="bg-white px-6 py-16 sm:py-20">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem]">
          <img
            src={data.bannerImg || data.heroImg}
            alt={data.heroAlt}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/55" />
          <div className="relative flex min-h-[60vh] flex-col items-center justify-center px-6 py-24 text-center">
            <h2
              data-reveal
              className="max-w-3xl font-display text-4xl leading-[1.15] tracking-tight text-white sm:text-5xl text-balance"
            >
              {text.title}
            </h2>
            <div data-reveal className="mt-6 h-px w-14 bg-[#c5a880]" />
            <button
              type="button"
              onClick={openContact}
              data-reveal
              className="mt-12 rounded-full bg-[#c5a880] px-9 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#141414] transition-all duration-500 hover:bg-white"
            >
              {labels.contact}
            </button>
          </div>
        </div>
      </section>

      {/* ---------- PREV / NEXT NAV ---------- */}
      <nav className="grid gap-3 bg-white px-6 pb-6 sm:grid-cols-2 sm:gap-4">
        <Link
          to={data.prev.to}
          className="group flex flex-col items-center gap-3 rounded-[1.75rem] border border-[#141414]/8 px-6 py-14 text-center transition-colors duration-500 hover:bg-[#f7f5f0]"
        >
          <span className="eyebrow text-[9px] font-semibold uppercase tracking-[0.24em] text-[#a58a52]">
            {"← "}
            {labels.previous}
          </span>
          <span className="font-display text-2xl text-[#141414] transition-colors duration-300 group-hover:text-[#a58a52] sm:text-3xl">
            {data.prev.label}
          </span>
        </Link>
        <Link
          to={data.next.to}
          className="group flex flex-col items-center gap-3 rounded-[1.75rem] border border-[#141414]/8 px-6 py-14 text-center transition-colors duration-500 hover:bg-[#f7f5f0]"
        >
          <span className="eyebrow text-[9px] font-semibold uppercase tracking-[0.24em] text-[#a58a52]">
            {labels.next}
            {" →"}
          </span>
          <span className="font-display text-2xl text-[#141414] transition-colors duration-300 group-hover:text-[#a58a52] sm:text-3xl">
            {data.next.label}
          </span>
        </Link>
      </nav>
    </main>
  );
}