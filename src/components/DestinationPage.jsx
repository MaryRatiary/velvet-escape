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
    <main ref={revealRef} className="text-[#141414]">
      <section className="relative h-[60dvh] min-h-[420px] overflow-hidden bg-[#0c1f1e] md:h-[100dvh] md:min-h-[560px]">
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

            <div className="absolute inset-0 bg-black/35" />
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
        <div className="pointer-events-none absolute inset-0 bg-black/30" />
        <div className="relative flex h-full flex-col items-center justify-center px-6 text-center max-md:-translate-y-8">
          {data.logoImg ? (
            <img
              src={data.logoImg}
              alt="Velvet Escapes"
              className="animate-appeared a-delay-1 h-28 w-28 object-contain mix-blend-screen sm:h-36 sm:w-36"
            />
          ) : (
            <span className="animate-appeared a-delay-1 eyebrow text-[10px] text-white/85 sm:text-[11px]">
              Velvet Escapes
            </span>
          )}
          <h1 className="animate-appeared a-delay-2 mt-7 max-w-4xl font-display text-5xl leading-[1.08] text-white sm:text-6xl lg:text-7xl text-balance">
            {data.name}
          </h1>
          <button
            type="button"
            onClick={openContact}
            className="animate-appeared a-delay-3 btn-outline-light mt-12"
          >
            {labels.contact}
          </button>
        </div>
        <div className="animate-appeared a-delay-4 absolute inset-x-0 bottom-8 flex justify-center">
          <svg
            width="18"
            height="26"
            viewBox="0 0 18 26"
            fill="none"
            className="animate-bounce text-white"
          >
            <path d="M2 16l7 7 7-7M9 22V1" stroke="currentColor" strokeWidth="1" />
          </svg>
        </div>
      </section>
      <section className="bg-white px-6 py-24 sm:py-32">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <p data-reveal className="eyebrow text-[10px] text-[#3c3c3c]">
            {labels.presentation}
          </p>
          <h2
            data-reveal
            className="mt-8 font-display text-4xl leading-[1.18] text-[#141414] sm:text-5xl text-balance"
          >
            {introTitle}
          </h2>
          <p
            data-reveal
            className="mt-9 max-w-2xl text-base font-light leading-8 text-[#3c3c3c] sm:text-lg"
          >
            {text.description}
          </p>
        </div>
      </section>
      <section className="bg-white px-6 pb-24 sm:pb-32">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 md:grid-cols-3 md:gap-8">
            {highlights.map((highlight, index) => (
              <article key={highlight.title} data-reveal className="group flex flex-col">
                <div className="overflow-hidden">
                  <img
                    src={(data.gallery[index] || data.gallery[0]).src}
                    alt={(data.gallery[index] || data.gallery[0]).alt}
                    className="img-zoom aspect-[3/4] w-full object-cover"
                  />
                </div>
                <p className="eyebrow mt-8 text-[10px] text-[#3c3c3c]">{highlight.tag}</p>
                <h3 className="mt-4 font-display text-2xl text-[#141414] sm:text-[26px]">
                  {highlight.title}
                </h3>
                <p className="mt-3 text-[15px] font-light leading-7 text-[#3c3c3c]">
                  {highlight.text}
                </p>
                <a
                  href={waLink}
                  className="link-caps mt-5 inline-flex items-center gap-2 text-[#0c1f1e]"
                >
                  {labels.discover}
                  <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                    →
                  </span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
      {story && (
        <section className="bg-white px-6 pb-24 sm:pb-32">
          <div className="mx-auto max-w-3xl">
            <div className="flex flex-col items-center text-center">
              <p data-reveal className="eyebrow text-[10px] text-[#a58a52]">
                {labels.experience}
              </p>
              {story.subtitle && (
                <h2
                  data-reveal
                  className="mt-8 font-display text-3xl leading-[1.2] text-[#141414] sm:text-4xl text-balance"
                >
                  {story.subtitle}
                </h2>
              )}
            </div>
            <div className="mt-10 space-y-6">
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
      <section className="bg-[#f7f5f0] px-6 py-24 sm:py-28">
        <div className="mx-auto max-w-3xl">
          <div className="flex flex-col items-center text-center" data-reveal>
            <p className="eyebrow text-[10px] text-[#3c3c3c]">{labels.highlights}</p>
          </div>
          <div className="mt-12" data-reveal>
            <div className="rule" />
            {text.features.map((feature) => (
              <div key={feature} className="border-b hairline py-5 text-center">
                <span className="font-display text-xl text-[#141414] sm:text-[22px]">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
      {data.mosaic && (
        <section className="bg-white px-6 py-24 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col items-center text-center" data-reveal>
              <p className="eyebrow text-[10px] text-[#a58a52]">{labels.gallery}</p>
            </div>
            <div className="mt-12 grid grid-cols-2 gap-3 [grid-auto-rows:150px] sm:gap-4 sm:[grid-auto-rows:190px] md:grid-cols-6 md:[grid-auto-rows:220px] lg:[grid-auto-rows:260px]">
              {data.mosaic.map((tile, index) => (
                <div
                  key={tile}
                  data-reveal
                  className={`group overflow-hidden ${gridSpans[index % gridSpans.length]}`}
                >
                  <img
                    src={tile}
                    alt={`${data.name} ${index + 1}`}
                    loading="lazy"
                    className="img-zoom h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
      <section className="relative overflow-hidden">
        <img
          src={data.bannerImg || data.heroImg}
          alt={data.heroAlt}
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="pointer-events-none absolute inset-0 bg-black/40" />
        <div className="relative flex min-h-[70vh] flex-col items-center justify-center px-6 py-24 text-center">
          <h2
            data-reveal
            className="max-w-3xl font-display text-4xl leading-[1.15] text-white sm:text-5xl text-balance"
          >
            {text.title}
          </h2>
          <button
            type="button"
            onClick={openContact}
            data-reveal
            className="btn-filled-light mt-12"
          >
            {labels.contact}
          </button>
        </div>
      </section>
      <nav className="grid sm:grid-cols-2">
        <Link
          to={data.prev.to}
          className="group flex flex-col items-center gap-3 border-b hairline px-6 py-14 text-center transition-colors duration-500 hover:bg-[#f7f5f0] sm:border-b-0 sm:border-r"
        >
          <span className="eyebrow text-[9px] text-[#3c3c3c]">
            {"← "}
            {labels.previous}
          </span>
          <span className="font-display text-2xl text-[#141414] sm:text-3xl">
            {data.prev.label}
          </span>
        </Link>
        <Link
          to={data.next.to}
          className="group flex flex-col items-center gap-3 px-6 py-14 text-center transition-colors duration-500 hover:bg-[#f7f5f0]"
        >
          <span className="eyebrow text-[9px] text-[#3c3c3c]">
            {labels.next}
            {" →"}
          </span>
          <span className="font-display text-2xl text-[#141414] sm:text-3xl">
            {data.next.label}
          </span>
        </Link>
      </nav>
    </main>
  );
}
