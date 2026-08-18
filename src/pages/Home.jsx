import { useState, useEffect } from "react";
import { useReveal } from "../hooks/useReveal";
import { Link } from "react-router-dom";
import { openContact } from "../lib/contact";
import { SponsorBadge } from "./NextTrip";

const copy = {
  fr: {
    meta: "Voyages de luxe & expériences privées",
    title: "Où le luxe, le désir et l’évasion se rencontrent.",
    introTag: "Présentation",
    introTitle: "Une signature d’élégance, de discrétion et d’évasion.",
    introText:
      "Velvet Escapes crée des voyages premium et exclusifs en Europe et au Brésil. Chaque séjour est conçu comme une expérience sensorielle : intérieurs raffinés, atmosphère confidentielle et destinations choisies pour leur rareté.",
    destinationsTag: "Destinations",
    destinationsTitle: "Quatre expériences exclusives.",
    discover: "Découvrir",
    featuredTag: "Prochain voyage",
    featuredTitle: "Carnaval libertin au Brésil 2027",
    featuredText:
      "Du 5 au 12 février 2027 · 7 nuits au Villamor Prime · près de 90 couples internationaux.",
    featuredCta: "Découvrir le voyage",
    featured2Tag: "Prochain voyage confirmé",
    featured2Title: "Cap d’Agde, France — Été 2027",
    featured2Text:
      "Du 13 au 20 juillet 2027 · le plus grand village naturiste du monde · en partenariat avec Villamor Prime.",
    featured2Cta: "Découvrir le voyage",
    featured2Flyer: "/public_html/flyers/cap-dagde-2027-fr-recto.jpg",
    bannerTitle: "Avant même que vous ne pensiez à le demander, tout est déjà prêt.",
    contact: "Nous contacter",
    cardTags: [
      "Brésil — Paraíba",
      "Brésil — Pará",
      "Brésil — Santa Catarina",
      "France — Méditerranée",
    ],
    filterAll: "Toutes les destinations",
    filterBrazil: "Brésil",
    filterFrance: "France",
    heroHighlight: "4 Destinations Privées · 2 Événements 2027 · Europe & Brésil",
    // socialProof: "+90 couples nous font déjà confiance pour 2027",
    socialProof: "Voyages de luxe & expériences privées",
    heroSteps: [
      { num: "01", title: "Destinations", subtitle: "Brésil & France" },
      { num: "02", title: "Événements 2027", subtitle: "Carnaval & Cap d'Agde" },
      { num: "03", title: "Confidentialité", subtitle: "Atmosphère Privée VIP" },
      { num: "04", title: "Sur-Mesure", subtitle: "Organisation Clé en Main" },
    ],
    exploreBtn: "Explorer nos séjours",
    pillarsTitle: "L'art du voyage d'exception",
    pillarsSubtitle: "Une promesse de luxe, d'exclusivité et de moments inoubliables.",
    pillars: [
      {
        number: "01",
        title: "Confidentialité & Prestige",
        desc: "Une atmosphère intime et confidentielle pour des séjours en toute liberté.",
      },
      {
        number: "02",
        title: "Destinations Rares",
        desc: "Du sud de la France aux plages sauvages du Brésil, des lieux sélectionnés avec soin.",
      },
      {
        number: "03",
        title: "Service Sur-Mesure",
        desc: "Une organisation clé en main pour que chaque instant soit parfait et sans contrainte.",
      },
    ],
  },
  pt: {
    meta: "Viagens de luxo & experiências privadas",
    title: "Onde luxo, desejo e escape se encontram.",
    introTag: "Apresentação",
    introTitle: "Uma assinatura de elegância, discrição e escape.",
    introText:
      "Velvet Escapes cria viagens premium e exclusivas na Europa e no Brasil. Cada estadia é concebida como uma experiência sensorial: interiores refinados, atmosfera confidencial e destinos escolhidos por sua raridade.",
    destinationsTag: "Destinos",
    destinationsTitle: "Quatro experiências exclusivas.",
    discover: "Descobrir",
    featuredTag: "Próxima viagem",
    featuredTitle: "Carnaval libertino no Brasil 2027",
    featuredText:
      "De 5 a 12 de fevereiro de 2027 · 7 noites no Villamor Prime · quase 90 casais internacionais.",
    featuredCta: "Descobrir a viagem",
    featured2Tag: "Próxima viagem confirmada",
    featured2Title: "Cap d’Agde, França — Verão 2027",
    featured2Text:
      "De 13 a 20 de julho de 2027 · a maior vila naturista do mundo · em parceria com Villamor Prime.",
    featured2Cta: "Descobrir a viagem",
    featured2Flyer: "/public_html/flyers/cap-dagde-2027-pt-recto.jpg",
    bannerTitle: "Antes mesmo de você pensar em pedir, tudo já está pronto.",
    contact: "Fale conosco",
    cardTags: [
      "Brasil — Paraíba",
      "Brasil — Pará",
      "Brasil — Santa Catarina",
      "França — Mediterrâneo",
    ],
    filterAll: "Todos os destinos",
    filterBrazil: "Brasil",
    filterFrance: "França",
    heroHighlight: "4 Destinos Privados · 2 Eventos 2027 · Europa & Brasil",
    socialProof: "+90 casais já confiam em nós para 2027",
    heroSteps: [
      { num: "01", title: "Destinos", subtitle: "Brasil & França" },
      { num: "02", title: "Eventos 2027", subtitle: "Carnaval & Cap d'Agde" },
      { num: "03", title: "Confidencialidade", subtitle: "Ambiente Privado VIP" },
      { num: "04", title: "Sob Medida", subtitle: "Organização Completa" },
    ],
    exploreBtn: "Explorar viagens",
    pillarsTitle: "A arte da viagem excepcional",
    pillarsSubtitle: "Uma promessa de luxo, exclusividade e momentos inesquecíveis.",
    pillars: [
      {
        number: "01",
        title: "Confidencialidade & Prestígio",
        desc: "Uma atmosfera íntima e confidencial para estadias com total liberdade.",
      },
      {
        number: "02",
        title: "Destinos Raros",
        desc: "Do sul da França às praias preservadas do Brasil, locais selecionados com esmero.",
      },
      {
        number: "03",
        title: "Serviço Sob Medida",
        desc: "Organização completa para que cada momento seja perfeito e sem preocupações.",
      },
    ],
  },
  en: {
    meta: "Luxury travel & private experiences",
    title: "Where luxury, desire and escape meet.",
    introTag: "Presentation",
    introTitle: "A signature of elegance, discretion and escape.",
    introText:
      "Velvet Escapes creates premium, exclusive journeys across Europe and Brazil. Every stay is designed as a sensory experience: refined interiors, a confidential atmosphere and destinations chosen for their rarity.",
    destinationsTag: "Destinations",
    destinationsTitle: "Four exclusive experiences.",
    discover: "Discover",
    featuredTag: "Next trip",
    featuredTitle: "Libertine Carnival in Brazil 2027",
    featuredText:
      "From 5 to 12 February 2027 · 7 nights at Villamor Prime · nearly 90 international couples.",
    featuredCta: "Discover the trip",
    featured2Tag: "Next trip confirmed",
    featured2Title: "Cap d’Agde, France — Summer 2027",
    featured2Text:
      "July 13 to 20, 2027 · the world’s largest naturist village · in partnership with Villamor Prime.",
    featured2Cta: "Discover the trip",
    featured2Flyer: "/public_html/flyers/cap-dagde-2027-en-recto.jpg",
    bannerTitle: "Before you even think to ask, everything is already done.",
    contact: "Contact us",
    cardTags: [
      "Brazil — Paraíba",
      "Brazil — Pará",
      "Brazil — Santa Catarina",
      "France — Mediterranean",
    ],
    filterAll: "All destinations",
    filterBrazil: "Brazil",
    filterFrance: "France",
    heroHighlight: "4 Private Destinations · 2 Events 2027 · Europe & Brazil",
    socialProof: "+90 couples already trust us for 2027",
    heroSteps: [
      { num: "01", title: "Destinations", subtitle: "Brazil & France" },
      { num: "02", title: "Events 2027", subtitle: "Carnival & Cap d'Agde" },
      { num: "03", title: "Privacy", subtitle: "VIP Confidential Stays" },
      { num: "04", title: "Tailor-Made", subtitle: "Turnkey Organization" },
    ],
    exploreBtn: "Explore our stays",
    pillarsTitle: "The art of exceptional travel",
    pillarsSubtitle: "A promise of luxury, exclusivity and unforgettable moments.",
    pillars: [
      {
        number: "01",
        title: "Confidentiality & Prestige",
        desc: "An intimate and discreet atmosphere for stays in total freedom.",
      },
      {
        number: "02",
        title: "Rare Destinations",
        desc: "From the South of France to Brazil's pristine beaches, carefully handpicked locations.",
      },
      {
        number: "03",
        title: "Tailor-Made Service",
        desc: "Turnkey planning so that every single moment is smooth and effortless.",
      },
    ],
  },
};

const heroSlides = [
  // {
  //   src: "/public_html/ft2.jpg",
  //   alt: "Plage & Évasion Velvet Escapes",
  // },
  // {
  //   src: "/public_html/villamor-piscines.jpg",
  //   alt: "Piscines & Resort Villamor Prime",
  // },
  {
    src: "/public_html/alter-sunset.jpg",
    alt: "Coucher de Soleil Alter do Chão",
  },
  {
    src: "/public_html/ft1.jpg",
    alt: "Atmosphère Confidentielle Velvet Escapes",
  },
  {
    src: "/public_html/balneario-hero.jpg",
    alt: "Panorama Balneário Camboriú",
  },
];

const destinations = [
  {
    to: "/villamor-prime",
    region: "brazil",
    tagIndex: 0,
    tag: "Brésil — Paraíba",
    title: "Villamor Prime",
    img: "/public_html/villamore%201.JPG",
    alt: "Suite Villamor Prime",
    badge: "Brésil",
  },
  {
    to: "/alter-do-chao",
    region: "brazil",
    tagIndex: 1,
    tag: "Brésil — Pará",
    title: "Alter do Chão",
    img: "/public_html/WhatsApp%20Image%202026-07-01%20at%2000.48.33.jpeg",
    alt: "Vue aérienne d’Alter do Chão",
    badge: "Brésil",
  },
  {
    to: "/balneario-camboriu",
    region: "brazil",
    tagIndex: 2,
    tag: "Brésil — Santa Catarina",
    title: "Balneário Camboriú",
    img: "/public_html/bc.jpg",
    alt: "Beach club Balneário Camboriú",
    badge: "Brésil",
  },
  {
    to: "/cap-dagde",
    region: "france",
    tagIndex: 3,
    tag: "France — Méditerranée",
    title: "Cap d’Agde",
    img: "/public_html/cap1.jpg",
    alt: "Resort Cap d'Agde",
    badge: "France",
  },
];

export default function Home({ locale }) {
  const text = copy[locale] || copy.fr;
  const [activeFilter, setActiveFilter] = useState("all");
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  const filteredDestinations = destinations.filter((dest) => {
    if (activeFilter === "brazil") return dest.region === "brazil";
    if (activeFilter === "france") return dest.region === "france";
    return true;
  });

  return (
    <main ref={useReveal()} className="text-[#141414] bg-white overflow-hidden">
      {/* =========================================================================
          HERO SECTION (Luxury Editorial Magazine Cover with Background Slide)
         ========================================================================= */}
      <section className="relative h-[100dvh] min-h-[640px] w-full overflow-hidden bg-[#0c1f1e]">
        {/* Background Cover Slideshow with Smooth Crossfade & Slow Zoom */}
        {heroSlides.map((slide, index) => (
          <div
            key={slide.src}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? "opacity-100 z-0" : "opacity-0 -z-10 pointer-events-none"
            }`}
          >
            <img
              src={slide.src}
              alt={slide.alt}
              className={`h-full w-full object-cover transition-transform duration-[6000ms] ease-out ${
                index === currentSlide ? "scale-105" : "scale-100"
              }`}
            />
          </div>
        ))}

        {/* Ambient Gradient Overlays for High Contrast & Luxury Atmosphere */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/65 via-black/35 to-[#0c1f1e] z-10" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(12,31,30,0.5)_100%)] z-10" />

        {/* Desktop Prev / Next Slide Controls */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous slide"
          className="absolute left-6 top-1/2 -translate-y-1/2 z-30 hidden lg:flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white/80 backdrop-blur-md transition hover:bg-black/60 hover:text-white hover:border-[#c5a059]"
        >
          ←
        </button>
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="absolute right-6 top-1/2 -translate-y-1/2 z-30 hidden lg:flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white/80 backdrop-blur-md transition hover:bg-black/60 hover:text-white hover:border-[#c5a059]"
        >
          →
        </button>

        {/* Hero Central Content */}
        <div className="relative z-20 flex h-full flex-col items-center justify-center px-6 text-center max-w-5xl mx-auto pt-10 pb-28 md:pb-32">
          {/* Pure, clean eyebrow text without images, border, or background color */}
          <p className="animate-appeared eyebrow text-[10px] sm:text-[11px] tracking-[0.32em] text-[#c5a059] uppercase font-medium">
            {text.socialProof}
          </p>

          <h1 className="animate-appeared a-delay-1 mt-6 font-display text-4xl leading-[1.1] text-white sm:text-6xl lg:text-7xl tracking-tight text-balance">
            {text.title}
          </h1>

          <div className="animate-appeared a-delay-2 my-5 rule-bronze w-24" />

          {/* Action CTAs */}
          <div className="animate-appeared a-delay-3 flex flex-wrap items-center justify-center gap-4 mt-2">
            <a
              href="#destinations"
              className="btn-gold h-12 px-7 text-[11px] font-medium tracking-[0.2em] uppercase inline-flex items-center justify-center gap-2 shadow-[0_10px_30px_-5px_rgba(197,160,89,0.35)]"
            >
              <span>{text.exploreBtn}</span>
              <span className="text-xs">✦</span>
            </a>
            <button
              type="button"
              onClick={openContact}
              className="btn-outline-light h-12 px-7 text-[11px] font-medium tracking-[0.2em] uppercase inline-flex items-center justify-center"
            >
              {text.contact}
            </button>
          </div>
        </div>

        {/* Bottom Translucent 4-Step Glass Cards Bar (Nestive Mockup Style) */}
        <div className="animate-appeared a-delay-4 absolute bottom-8 inset-x-6 z-20 hidden md:block">
          <div className="mx-auto max-w-6xl grid grid-cols-4 gap-3.5">
            {text.heroSteps.map((step) => (
              <div
                key={step.num}
                className="flex items-center gap-3.5 rounded-2xl border border-white/20 bg-black/40 p-3.5 backdrop-blur-xl transition-all duration-300 hover:border-[#c5a059]/60 hover:bg-black/60 shadow-2xl group"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 font-display text-xs text-[#c5a059] border border-white/20 group-hover:bg-[#c5a059] group-hover:text-[#0c1f1e] transition-all">
                  {step.num}
                </span>
                <div className="min-w-0 text-left">
                  <p className="eyebrow text-[9px] text-white/95 truncate tracking-wider">
                    {step.title}
                  </p>
                  <p className="text-[10px] text-white/60 font-light truncate mt-0.5">
                    {step.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Slide Navigation Dots (Mobile / Desktop Bottom Indicator) */}
        <div className="animate-appeared a-delay-4 absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setCurrentSlide(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-1.5 transition-all duration-500 rounded-full ${
                i === currentSlide ? "w-8 bg-[#c5a059]" : "w-2 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>

        {/* Scroll Indicator */}
        <a
          href="#presentation"
          aria-label="Scroll down"
          className="animate-appeared a-delay-4 absolute inset-x-0 bottom-3 flex justify-center text-white/70 hover:text-white transition z-20"
        >
          <svg
            width="18"
            height="26"
            viewBox="0 0 18 26"
            fill="none"
            className="animate-bounce"
          >
            <path d="M2 16l7 7 7-7M9 22V1" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </a>
      </section>

      {/* =========================================================================
          EDITORIAL INTRO SECTION (Inspired by Business/Real Estate Reference 3)
         ========================================================================= */}
      <section id="presentation" className="relative bg-white px-6 py-28 sm:py-36 scroll-mt-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-16 lg:grid-cols-12">
            {/* Left Content Showcase */}
            <div className="lg:col-span-7 flex flex-col items-start" data-reveal>
              <div className="flex items-center gap-3">
                <span className="font-display text-xs tracking-[0.3em] text-[#a58a52] uppercase">
                  Velvet Escapes
                </span>
                <span className="h-px w-8 bg-[#a58a52]" />
                <p className="eyebrow text-[10px] text-[#3c3c3c]">
                  {text.introTag}
                </p>
              </div>

              <h2 className="mt-6 font-display text-3xl leading-[1.18] text-[#141414] sm:text-5xl lg:text-5xl text-balance">
                {text.introTitle}
              </h2>

              <p className="mt-8 text-base font-light leading-8 text-[#3c3c3c] sm:text-lg">
                {text.introText}
              </p>

              <div className="mt-10 flex items-center gap-8 border-t border-[#e8e5de] pt-8 w-full">
                <div>
                  <span className="font-display text-2xl text-[#0c1f1e]">02</span>
                  <span className="block eyebrow text-[9px] text-[#a58a52] mt-1">Continents</span>
                </div>
                <div className="h-8 w-px bg-[#e8e5de]" />
                <div>
                  <span className="font-display text-2xl text-[#0c1f1e]">04</span>
                  <span className="block eyebrow text-[9px] text-[#a58a52] mt-1">Destinations</span>
                </div>
                <div className="h-8 w-px bg-[#e8e5de]" />
                <div>
                  <span className="font-display text-2xl text-[#0c1f1e]">VIP</span>
                  <span className="block eyebrow text-[9px] text-[#a58a52] mt-1">Expériences</span>
                </div>
              </div>
            </div>

            {/* Right Dual Image Composition */}
            <div className="lg:col-span-5 relative" data-reveal>
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Primary Card Image */}
                <div className="overflow-hidden rounded-xl shadow-2xl border border-black/5 aspect-[4/5] group">
                  <img
                    src="/public_html/ft1.jpg"
                    alt="Velvet Escapes Atmosphere"
                    className="img-zoom h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />
                </div>

                {/* Overlapping Secondary Card */}
                <div className="absolute -bottom-8 -left-8 sm:-left-12 w-2/3 overflow-hidden rounded-lg shadow-2xl border-2 border-white bg-white p-2 hidden sm:block">
                  <div className="overflow-hidden rounded aspect-[4/3] group">
                    <img
                      src="/public_html/ft3.jpg"
                      alt="Velvet Luxury Details"
                      className="img-zoom h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-3 text-center bg-[#0c1f1e] text-white rounded-b">
                    <span className="eyebrow text-[8px] tracking-[0.25em] text-[#c5a059]">
                      Discrétion &amp; Élégance
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          FEATURED CONTENT / PROCHAINS VOYAGES (Inspired by Classified Ads Reference 1)
         ========================================================================= */}
      <section className="relative bg-[#0c1f1e] px-6 py-28 text-white sm:py-36 overflow-hidden">
        {/* Background Subtle Luxury Patterns */}
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#c5a059]/10 blur-3xl" />
        <div className="pointer-events-none absolute -left-24 -bottom-24 h-96 w-96 rounded-full bg-[#0c1f1e]/80 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          {/* Section Header */}
          <div className="flex flex-col items-center text-center" data-reveal>
            <span className="eyebrow text-[10px] text-[#c5a059]">
              Événements de Prestige
            </span>
            <h2 className="mt-4 font-display text-3xl leading-[1.15] text-white sm:text-5xl text-balance">
              Prochains Voyages Exclusifs
            </h2>
            <div className="mt-6 rule-bronze w-20" />
          </div>

          {/* Dual Side-by-Side Featured Cards */}
          <div className="mt-16 grid gap-10 lg:grid-cols-2 lg:gap-12">
            {/* FEATURED CARD 1: Carnaval Brésil 2027 */}
            <article
              data-reveal
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/15 bg-white/5 backdrop-blur-md transition-all duration-500 hover:border-[#c5a059]/50 hover:bg-white/[0.08] hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-black/30">
                <img
                  src="/public_html/WhatsApp%20Image%202026-07-02%20at%2014.57.52.jpeg"
                  alt={text.featuredTitle}
                  className="img-zoom h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c1f1e] via-black/20 to-transparent" />
                <span className="absolute top-4 left-4 rounded-full bg-black/60 px-3.5 py-1.5 text-[9px] font-medium tracking-widest text-[#c5a059] backdrop-blur-md border border-[#c5a059]/30 uppercase">
                  {text.featuredTag}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-8 sm:p-10">
                <div>
                  <h3 className="font-display text-2xl text-white sm:text-3xl">
                    {text.featuredTitle}
                  </h3>
                  <p className="mt-4 text-sm font-light leading-7 text-white/70">
                    {text.featuredText}
                  </p>
                </div>

                <div className="mt-8 border-t border-white/10 pt-6 flex flex-wrap items-center justify-between gap-4">
                  <SponsorBadge className="!items-start" />
                  <Link
                    to="/carnaval-2027"
                    className="btn-gold !py-3 !px-6 text-[10px]"
                  >
                    {text.featuredCta} →
                  </Link>
                </div>
              </div>
            </article>

            {/* FEATURED CARD 2: Cap d'Agde 2027 */}
            <article
              data-reveal
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/15 bg-white/5 backdrop-blur-md transition-all duration-500 hover:border-[#c5a059]/50 hover:bg-white/[0.08] hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-black/30">
                <img
                  src={text.featured2Flyer}
                  alt={text.featured2Title}
                  className="img-zoom h-full w-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c1f1e] via-black/20 to-transparent" />
                <span className="absolute top-4 left-4 rounded-full bg-[#c5a059] px-3.5 py-1.5 text-[9px] font-medium tracking-widest text-[#0c1f1e] backdrop-blur-md uppercase">
                  {text.featured2Tag}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-8 sm:p-10">
                <div>
                  <h3 className="font-display text-2xl text-white sm:text-3xl">
                    {text.featured2Title}
                  </h3>
                  <p className="mt-4 text-sm font-light leading-7 text-white/70">
                    {text.featured2Text}
                  </p>
                </div>

                <div className="mt-8 border-t border-white/10 pt-6 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <span className="eyebrow text-[9px] text-white/60">Partenariat</span>
                    <span className="font-display text-xs text-[#c5a059]">Velvet × Villamor</span>
                  </div>
                  <Link
                    to="/cap-dagde-2027"
                    className="btn-outline-light !py-3 !px-6 text-[10px]"
                  >
                    {text.featured2Cta} →
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* =========================================================================
          DESTINATIONS SHOWCASE (Inspired by Travel Agency Reference 2)
         ========================================================================= */}
      <section id="destinations" className="bg-[#f7f5f0] px-6 py-28 sm:py-36 scroll-mt-24">
        <div className="mx-auto max-w-7xl">
          {/* Header & Filter Controls */}
          <div className="flex flex-col items-center text-center" data-reveal>
            <span className="eyebrow text-[10px] text-[#a58a52]">
              {text.destinationsTag}
            </span>
            <h2 className="mt-4 font-display text-3xl leading-[1.18] text-[#141414] sm:text-5xl text-balance">
              {text.destinationsTitle}
            </h2>

            {/* Region Filter Buttons */}
            <div className="mt-8 flex flex-wrap justify-center gap-2 rounded-full bg-white/80 p-1.5 shadow-sm border border-[#e8e5de]">
              <button
                type="button"
                onClick={() => setActiveFilter("all")}
                className={`label-caps rounded-full px-5 py-2 transition-all duration-300 ${
                  activeFilter === "all"
                    ? "bg-[#0c1f1e] text-white shadow-md"
                    : "text-[#3c3c3c] hover:text-[#0c1f1e]"
                }`}
              >
                {text.filterAll}
              </button>
              <button
                type="button"
                onClick={() => setActiveFilter("brazil")}
                className={`label-caps rounded-full px-5 py-2 transition-all duration-300 ${
                  activeFilter === "brazil"
                    ? "bg-[#0c1f1e] text-white shadow-md"
                    : "text-[#3c3c3c] hover:text-[#0c1f1e]"
                }`}
              >
                {text.filterBrazil}
              </button>
              <button
                type="button"
                onClick={() => setActiveFilter("france")}
                className={`label-caps rounded-full px-5 py-2 transition-all duration-300 ${
                  activeFilter === "france"
                    ? "bg-[#0c1f1e] text-white shadow-md"
                    : "text-[#3c3c3c] hover:text-[#0c1f1e]"
                }`}
              >
                {text.filterFrance}
              </button>
            </div>
          </div>

          {/* Cards Grid */}
          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {filteredDestinations.map((destination) => (
              <Link
                key={destination.to}
                to={destination.to}
                data-reveal
                className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl border border-black/5"
              >
                {/* Image Container */}
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#0c1f1e]">
                  <img
                    src={destination.img}
                    alt={destination.alt}
                    className="img-zoom h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                  {/* Region Badge Pill */}
                  <span className="absolute top-4 left-4 rounded-full bg-black/40 px-3 py-1 text-[9px] font-medium tracking-widest text-white backdrop-blur-md border border-white/20 uppercase">
                    {destination.badge}
                  </span>
                </div>

                {/* Card Content Overlay */}
                <div className="absolute bottom-0 inset-x-0 p-6 text-white flex flex-col justify-end">
                  <p className="eyebrow text-[9px] text-[#e5d3ab]">
                    {text.cardTags?.[destination.tagIndex] || destination.tag}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl text-white">
                    {destination.title}
                  </h3>

                  <div className="mt-4 flex items-center justify-between border-t border-white/20 pt-3">
                    <span className="link-caps text-white text-[10px] flex items-center gap-2">
                      {text.discover}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 backdrop-blur-md text-white transition-all duration-300 group-hover:bg-[#c5a059] group-hover:text-[#0c1f1e] group-hover:translate-x-1">
                      →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          BRAND PILLARS / EXPERIENCE FEATURES
         ========================================================================= */}
      <section className="bg-white px-6 py-28 sm:py-36 border-t border-[#e8e5de]">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto" data-reveal>
            <span className="eyebrow text-[10px] text-[#a58a52]">
              {text.pillarsTitle}
            </span>
            <h2 className="mt-4 font-display text-3xl leading-[1.18] text-[#141414] sm:text-5xl text-balance">
              {text.pillarsSubtitle}
            </h2>
            <div className="mt-6 rule-bronze w-20" />
          </div>

          <div className="mt-20 grid gap-12 md:grid-cols-3 md:gap-10">
            {text.pillars.map((pillar) => (
              <div
                key={pillar.number}
                data-reveal
                className="flex flex-col items-start p-8 rounded-2xl bg-[#f7f5f0] border border-[#e8e5de] transition-all duration-300 hover:shadow-xl hover:border-[#c5a059]/40"
              >
                <span className="font-display text-3xl text-[#a58a52]">
                  {pillar.number}
                </span>
                <h3 className="mt-6 font-display text-2xl text-[#141414]">
                  {pillar.title}
                </h3>
                <p className="mt-4 text-sm font-light leading-7 text-[#3c3c3c]">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          EDITORIAL IMMERSION BANNER
         ========================================================================= */}
      <section className="relative overflow-hidden bg-[#0c1f1e]">
        <img
          src="/public_html/ft2.jpg"
          alt="Velvet Escapes Experience"
          className="absolute inset-0 h-full w-full object-cover scale-105"
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/80" />
        <div className="relative z-10 flex min-h-[50vh] flex-col items-center justify-center px-6 py-24 text-center md:min-h-[65vh]">
          <span data-reveal className="eyebrow text-[10px] text-[#c5a059]">
            Velvet Escapes
          </span>

          <h2
            data-reveal
            className="mt-6 max-w-4xl font-display text-3xl leading-[1.2] text-white sm:text-5xl lg:text-6xl text-balance"
          >
            {text.bannerTitle}
          </h2>

          <div data-reveal className="mt-8 rule-bronze w-24" />

          <button
            type="button"
            onClick={openContact}
            data-reveal
            className="btn-gold mt-10 shadow-2xl"
          >
            {text.contact}
          </button>
        </div>
      </section>
    </main>
  );
}
