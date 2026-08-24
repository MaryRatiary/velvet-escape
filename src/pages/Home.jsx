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
    villamorTag: "Projet en développement — Ouverture fin 2027",
    villamorTitle: "Villamor Tambaba Resort",
    villamorText:
      "Le premier resort naturiste d’Amérique du Sud, en cours de développement aux portes de Tambaba, au Brésil. Luxe, liberté, nature et expériences exclusives — des appartements sont encore disponibles à la vente.",
    villamorCta: "Découvrir le projet",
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
    villamorTag: "Projeto em desenvolvimento — Abertura no fim de 2027",
    villamorTitle: "Villamor Tambaba Resort",
    villamorText:
      "O primeiro resort naturista da América do Sul, em desenvolvimento às portas de Tambaba, no Brasil. Luxo, liberdade, natureza e experiências exclusivas — ainda há apartamentos disponíveis para venda.",
    villamorCta: "Descobrir o projeto",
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
    villamorTag: "Project under development — Opening late 2027",
    villamorTitle: "Villamor Tambaba Resort",
    villamorText:
      "South America’s first naturist resort, under development at the gates of Tambaba, Brazil. Luxury, freedom, nature and exclusive experiences — apartments are still available for sale.",
    villamorCta: "Discover the project",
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
  {
    src: "/public_html/balneario-skyline.jpg",
    alt: "Plage & Évasion Velvet Escapes",
  },
  {
    src: "/public_html/Spiaggia-Nudista.jpg",
    alt: "Piscines & Resort Villamor Prime",
  },
  {
    src: "/public_html/hero.jpeg",
    alt: "Coucher de Soleil Alter do Chão",
  },
  {
    src: "/public_html/WhatsApp Image 2026-08-18 at 19.49.17.jpeg",
    alt: "Piscines & Resort Villamor Prime",
  },
  {
    src: "/public_html/ft1.jpg",
    alt: "Atmosphère Confidentielle Velvet Escapes",
  },
  {
    src: "/public_html/balneario-hero.jpg",
    alt: "Panorama Balneário Camboriú",
  },
  //azerty
  {
    src: "/public_html/image_hero.jpeg",
    alt: "Panorama Balneário Camboriú",
  },
  {
    src: "/public_html/WhatsApp Image 2026-08-18 at 19.49.19.jpeg",
    alt: "Panorama Balneário Camboriú",
  },
  {
    src: "/public_html/WhatsApp Image 2026-07-01 at 00.48.33.jpeg",
    alt: "Panorama Balneário Camboriú",
  },
  {
    src: "/public_html/WhatsApp Image 2026-08-18 at 19.43.13.jpeg",
    alt: "Panorama Balneário Camboriú",
  },
  {
    src: "/public_html/villamore3.jpg",
    alt: "Panorama Balneário Camboriú",
  },
];

const heroVideo = "/video%20page%20d'acceuil.mp4";
const villamorBase = "/public_html/villamor-tambaba";
const villamorMarquee = [1, 3, 5, 6, 7, 8, 12, 13, 14, 15].map(
  (n) => `${villamorBase}/photo-${String(n).padStart(2, "0")}.jpg`,
);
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
  const [destIndex, setDestIndex] = useState(0);
  const [isDestAutoPlaying, setIsDestAutoPlaying] = useState(true);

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

  useEffect(() => {
    if (!isDestAutoPlaying || filteredDestinations.length <= 1) return;
    const timer = setInterval(() => {
      setDestIndex((prev) => (prev + 1) % filteredDestinations.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isDestAutoPlaying, filteredDestinations.length]);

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

        {/* Hero Central Content */}
        <div className="relative z-20 flex h-full flex-col items-start justify-center px-8 sm:px-14 lg:px-20 xl:px-24 text-left max-w-[1600px] mx-auto w-full pt-30 pb-20">
          {/* Pure, clean eyebrow text without images, border, or background color */}
          <p className="animate-appeared eyebrow text-[10px] sm:text-[11px] tracking-[0.32em] text-[#c5a059] uppercase font-medium">
            {text.socialProof}
          </p>

          <h1 className="animate-appeared a-delay-1 mt-6 max-w-4xl font-display text-3xl sm:text-5xl lg:text-6xl leading-[1.15] text-white tracking-tight text-balance">
            {text.title}
          </h1>

          <div className="animate-appeared a-delay-2 my-5 h-[1px] w-24 bg-gradient-to-r from-[#c5a059] via-[#a58a52] to-transparent" />

          {/* Action CTAs */}
          <div className="animate-appeared a-delay-3 flex flex-wrap items-center justify-start gap-4 mt-2">
            <a
              href="#destinations"
              className="btn-gold rounded-lg h-12 px-7 text-[11px] font-medium tracking-[0.2em] uppercase inline-flex items-center justify-center gap-2 shadow-[0_10px_30px_-5px_rgba(197,160,89,0.35)]"
            >
              <span>{text.exploreBtn}</span>
              <span className="text-xs">✦</span>
            </a>
            <button
              type="button"
              onClick={openContact}
              className="btn-outline-light rounded-lg h-12 px-7 text-[10px] font-medium tracking-[0.2em] uppercase inline-flex items-center justify-center"
            >
              {text.contact}
            </button>
          </div>
        </div>

        {/* Slide Navigation Dots (Mobile / Desktop Bottom Indicator) */}
        <div className="animate-appeared a-delay-4 absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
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
      <section id="presentation" className="relative bg-white px-6 sm:px-14 lg:px-20 xl:px-24 py-20 sm:py-36 scroll-mt-20">
        <div className="mx-auto max-w-[1600px]">
          <div className="grid items-center gap-12 lg:gap-16 lg:grid-cols-12">
            {/* Left Content Showcase */}
            <div className="lg:col-span-7 flex flex-col items-start" data-reveal>
              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                <span className="font-display text-[11px] sm:text-xs tracking-[0.25em] sm:tracking-[0.3em] text-[#a58a52] uppercase">
                  Velvet Escapes
                </span>
                <span className="h-px w-6 sm:w-8 bg-[#a58a52]" />
                <p className="eyebrow text-[10px] text-[#3c3c3c]">
                  {text.introTag}
                </p>
              </div>

              <h2 className="mt-6 font-display text-3xl leading-[1.18] text-[#141414] sm:text-5xl lg:text-5xl text-balance">
                {text.introTitle}
              </h2>

              <p className="mt-6 sm:mt-8 text-base font-light leading-8 text-[#3c3c3c] sm:text-lg">
                {text.introText}
              </p>

              <div className="mt-8 sm:mt-10 grid grid-cols-3 gap-2 sm:flex sm:items-center sm:gap-8 border-t border-[#e8e5de] pt-8 w-full">
                <div>
                  <span className="font-display text-xl sm:text-2xl text-[#0c1f1e]">02</span>
                  <span className="block eyebrow text-[8.5px] sm:text-[9px] tracking-[0.15em] sm:tracking-[0.25em] text-[#a58a52] mt-1 truncate">Continents</span>
                </div>
                <div className="hidden sm:block h-8 w-px bg-[#e8e5de]" />
                <div className="border-l sm:border-l-0 border-[#e8e5de] pl-2 sm:pl-0">
                  <span className="font-display text-xl sm:text-2xl text-[#0c1f1e]">04</span>
                  <span className="block eyebrow text-[8.5px] sm:text-[9px] tracking-[0.15em] sm:tracking-[0.25em] text-[#a58a52] mt-1 truncate">Destinations</span>
                </div>
                <div className="hidden sm:block h-8 w-px bg-[#e8e5de]" />
                <div className="border-l sm:border-l-0 border-[#e8e5de] pl-2 sm:pl-0">
                  <span className="font-display text-xl sm:text-2xl text-[#0c1f1e]">VIP</span>
                  <span className="block eyebrow text-[8.5px] sm:text-[9px] tracking-[0.15em] sm:tracking-[0.25em] text-[#a58a52] mt-1 truncate">Expériences</span>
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
      <section className="relative bg-white px-8 sm:px-14 lg:px-20 xl:px-24 py-24 sm:py-32 overflow-hidden">
        <div className="relative mx-auto max-w-[1600px]">
          {/* Section Header Container with Dedicated Luxury Background */}
          <div
            className="relative overflow-hidden rounded-3xl bg-[#0c1f1e] px-8 py-12 sm:py-16 text-center border border-[#c5a059]/30 shadow-2xl"
            data-reveal
          >
            {/* Background Subtle Luxury Glows */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#c5a059]/15 blur-3xl" />
            <div className="pointer-events-none absolute -left-20 -bottom-20 h-72 w-72 rounded-full bg-[#c5a059]/10 blur-3xl" />

            <div className="relative z-10 flex flex-col items-center">
              <span className="eyebrow text-[10px] text-[#c5a059]">
                Événements de Prestige
              </span>
              <h2 className="mt-4 font-display text-3xl leading-[1.15] text-white sm:text-5xl text-balance">
                Prochains Voyages Exclusifs
              </h2>
              <div className="mt-6 rule-bronze w-20" />
            </div>
          </div>

          {/* Featured Cards Stacked in Column Layout (Matching Reference Design) */}
          <div className="mt-14 flex flex-col gap-12 sm:gap-16">
            {/* FEATURED CARD 1: Carnaval Brésil 2027 */}
            <article
              data-reveal
              className="group relative flex flex-col lg:flex-row items-center gap-10 lg:gap-14 rounded-3xl border border-[#e8e5de] bg-white p-6 sm:p-10 lg:p-12 shadow-xl transition-all duration-500 hover:border-[#c5a059]/60 hover:shadow-2xl"
            >
              {/* Left Side: Overlapping Multi-Photo Composition */}
              <div className="relative w-full lg:w-1/2 flex items-center justify-center min-h-[380px] sm:min-h-[440px] py-4">
                {/* Main Central Image */}
                <div className="relative z-10 w-[230px] sm:w-[280px] h-[320px] sm:h-[380px] overflow-hidden rounded-3xl shadow-2xl border-4 border-white">
                  <img
                    src="/public_html/WhatsApp%20Image%202026-07-02%20at%2014.57.52.jpeg"
                    alt={text.featuredTitle}
                    className="img-zoom h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                </div>

                {/* Overlapping Top-Left Small Photo */}
                <div className="absolute top-0 left-2 sm:left-6 z-20 w-28 h-28 sm:w-36 sm:h-36 overflow-hidden rounded-2xl shadow-xl border-4 border-white group-hover:scale-105 transition-transform duration-500">
                  <img
                    src="/public_html/image_hero.jpeg"
                    alt="Resort Villamor Prime"
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Overlapping Bottom-Right Small Photo */}
                <div className="absolute bottom-0 right-2 sm:right-6 z-20 w-32 h-32 sm:w-40 sm:h-40 overflow-hidden rounded-2xl shadow-xl border-4 border-white group-hover:scale-105 transition-transform duration-500">
                  <img
                    src="/public_html/villamore2.JPG"
                    alt="Piscines & Ambiance"
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Floating Badge Bottom-Left */}
                <div className="absolute -bottom-2 left-4 sm:left-8 z-30 flex items-center gap-3.5 rounded-2xl bg-[#0c1f1e] text-white px-5 py-3.5 shadow-2xl border border-[#c5a059]/40">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#c5a059] text-[#0c1f1e] font-display text-lg font-bold">
                    90+
                  </div>
                  <div>
                    <p className="font-display text-sm font-semibold text-white leading-tight">Couples VIP</p>
                    <p className="text-[10px] text-[#c5a059] uppercase tracking-wider font-medium">Carnaval 2027</p>
                  </div>
                </div>
              </div>

              {/* Right Side: Editorial Text & Feature Highlight Cards */}
              <div className="w-full lg:w-1/2 flex flex-col justify-between">
                <div>
                  <span className="eyebrow text-[10px] tracking-[0.25em] text-[#a58a52] uppercase font-medium">
                    {text.featuredTag}
                  </span>

                  <h3 className="mt-3 font-display text-3xl sm:text-4xl text-[#0c1f1e] leading-[1.18]">
                    {text.featuredTitle}
                  </h3>

                  <p className="mt-4 text-sm sm:text-base font-light leading-7 text-[#4a4a4a]">
                    {text.featuredText}
                  </p>

                  {/* Feature Highlight Card 1 */}
                  <div className="mt-6 flex items-start gap-4 rounded-2xl bg-[#f7f5f0] p-4.5 sm:p-5 border border-[#e8e5de]">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0c1f1e] text-[#c5a059] shadow-sm">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-display text-base font-medium text-[#0c1f1e]">
                        Resort Villamor Prime & Plage de Tambaba
                      </h4>
                      <p className="mt-1 text-xs font-light leading-5 text-[#666666]">
                        7 nuits en hébergement premium avec demi-pension, piscine privative et accès quotidien à la plage naturiste.
                      </p>
                    </div>
                  </div>

                  {/* Feature Highlight Card 2 */}
                  <div className="mt-3.5 flex items-start gap-4 rounded-2xl bg-[#f7f5f0] p-4.5 sm:p-5 border border-[#e8e5de]">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#c5a059] text-[#0c1f1e] shadow-sm">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-display text-base font-medium text-[#0c1f1e]">
                        Catamaran Privatisé & Ambiance DJ D.Ross
                      </h4>
                      <p className="mt-1 text-xs font-light leading-5 text-[#666666]">
                        Après-midi exclusif en mer avec musique, cocktails raffinés et rencontres internationales dans un cadre glamour.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Bottom Row: Sponsor Badge & CTA */}
                <div className="mt-8 border-t border-[#e8e5de] pt-6 flex flex-wrap items-center justify-between gap-4">
                  <SponsorBadge light={false} className="!items-start" />
                  <Link
                    to="/carnaval-2027"
                    className="btn-gold rounded-full !py-3.5 !px-7 text-[11px] font-medium uppercase shadow-md hover:shadow-xl transition-all"
                  >
                    {text.featuredCta} →
                  </Link>
                </div>
              </div>
            </article>

            {/* FEATURED CARD 2: Cap d'Agde 2027 (Matching Reference Image 2 Design) */}
            <article
              data-reveal
              className="group relative flex flex-col lg:flex-row items-center gap-10 lg:gap-14 rounded-3xl border border-[#e8e5de] bg-white p-6 sm:p-10 lg:p-12 shadow-xl transition-all duration-500 hover:border-[#c5a059]/60 hover:shadow-2xl"
            >
              {/* Left Side: Clean Editorial Text, Eyebrow & Gold CTA */}
              <div className="w-full lg:w-5/12 flex flex-col justify-between">
                <div>
                  <span className="eyebrow text-[10px] tracking-[0.25em] text-[#a58a52] uppercase font-medium">
                    {text.featured2Tag}
                  </span>

                  <h3 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl text-[#0c1f1e] leading-[1.15]">
                    {text.featured2Title}
                  </h3>

                  <p className="mt-5 text-sm sm:text-base font-light leading-8 text-[#4a4a4a]">
                    {text.featured2Text}
                  </p>

                  {/* Feature Bullet Badges */}
                  <div className="mt-6 flex flex-col gap-3">
                    <div className="flex items-center gap-3 text-xs text-[#3c3c3c]">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0c1f1e] text-[#c5a059] text-[10px]">✦</span>
                      <span>Le plus grand village naturiste du monde sur la Méditerranée</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-[#3c3c3c]">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#c5a059] text-[#0c1f1e] text-[10px]">✦</span>
                      <span>Partenariat exclusif Velvet Escapes × Villamor Prime</span>
                    </div>
                  </div>
                </div>

                {/* CTA Button Row */}
                <div className="mt-8 pt-4">
                  <Link
                    to="/cap-dagde-2027"
                    className="btn-gold inline-flex items-center gap-2 rounded-xl !py-3.5 !px-7 text-[11px] font-medium uppercase shadow-md hover:shadow-xl transition-all"
                  >
                    <span>{text.featured2Cta}</span>
                    <span>→</span>
                  </Link>
                </div>
              </div>

              {/* Right Side: 3-Column Multi-Photo Collage with Floating Pill Badges (Exact Reference 2 Layout) */}
              <div className="w-full lg:w-7/12 grid grid-cols-12 gap-3 sm:gap-4 items-center relative py-4">
                {/* Column 1: Main Tall Card (5 cols) */}
                <div className="col-span-5 relative group/card">
                  {/* Floating Pill Badge Top-Left */}
                  <div className="absolute -top-3 -left-2 z-30 flex items-center gap-1.5 rounded-xl bg-[#0c1f1e] text-[#c5a059] px-3.5 py-1.5 text-[9px] font-medium tracking-wider uppercase shadow-xl border border-[#c5a059]/40">
                    <span>✦</span>
                    <span>Village Naturiste</span>
                  </div>

                  <div className="relative overflow-hidden rounded-3xl shadow-xl aspect-[3/4.2] w-full border-2 border-white bg-[#0c1f1e]">
                    <img
                      src={text.featured2Flyer}
                      alt={text.featured2Title}
                      className="img-zoom h-full w-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  </div>

                  {/* Floating Pill Badge Bottom-Left */}
                  <div className="absolute -bottom-3 -left-2 z-30 flex items-center gap-1.5 rounded-xl bg-[#0c1f1e] text-white px-3.5 py-1.5 text-[9px] font-medium tracking-wider uppercase shadow-xl border border-[#c5a059]/40">
                    <span className="text-[#c5a059]">✦</span>
                    <span>Villamor × Velvet</span>
                  </div>
                </div>

                {/* Column 2: Secondary Tall Card (4 cols) */}
                <div className="col-span-4 relative group/card">
                  <div className="relative overflow-hidden rounded-3xl shadow-xl aspect-[3/4] w-full border-2 border-white bg-[#0c1f1e]">
                    <img
                      src="/public_html/cap1.jpg"
                      alt="Cap d'Agde Resort"
                      className="img-zoom h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  </div>
                </div>

                {/* Column 3: Accent Card (3 cols) + Overlapping Pill Badge */}
                <div className="col-span-3 relative group/card">
                  {/* Floating Pill Badge Overlapping Between Col 2 & Col 3 */}
                  <div className="absolute top-1/2 -left-8 -translate-y-1/2 z-30 flex items-center gap-1.5 rounded-xl bg-[#0c1f1e] text-[#c5a059] px-3.5 py-1.5 text-[9px] font-medium tracking-wider uppercase shadow-2xl border border-[#c5a059]/50 whitespace-nowrap">
                    <span>✦</span>
                    <span>Événement VIP</span>
                  </div>

                  <div className="relative overflow-hidden rounded-3xl shadow-xl aspect-[3/3.8] w-full border-2 border-white bg-[#0c1f1e]">
                    <img
                      src="/public_html/ft1.jpg"
                      alt="Atmosphère"
                      className="img-zoom h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* =========================================================================
          DESTINATIONS SHOWCASE (Inspired by Travel Agency Reference 2)
         ========================================================================= */}
      <section id="destinations" className="bg-[#f7f5f0] py-28 sm:py-36 scroll-mt-24 overflow-hidden relative">
        <div className="mx-auto max-w-[1600px] px-8 sm:px-14 lg:px-20 xl:px-24">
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
        </div>

        {/* 3D Glassmorphic Cover Flow Stage (Full-Width Viewport Container) */}
        <div
          className="relative mt-10 flex h-[520px] sm:h-[580px] w-full items-center justify-center py-8 [perspective:1400px]"
          onMouseEnter={() => setIsDestAutoPlaying(false)}
          onMouseLeave={() => setIsDestAutoPlaying(true)}
        >
          <div className="relative z-10 flex h-full w-full items-center justify-center">
            {filteredDestinations.map((destination, i) => {
              const total = filteredDestinations.length;
              const current = destIndex % total;
              let diff = i - current;

              if (total > 2) {
                if (diff > total / 2) diff -= total;
                if (diff < -total / 2) diff += total;
              }

              const isActive = diff === 0;

              // 3D Transform & Elegant Soft Blur calculations (Non-blurry, perfectly framed)
              let transformStr = "translateX(0%) scale(1) rotateY(0deg)";
              let zIndexVal = 30;
              let opacityVal = 1;
              let filterVal = "blur(0px) brightness(1)";

              if (diff === 0) {
                // Active Center Card: 100% Crisp, Clear & Sharp (blur-0)
                transformStr = "translateX(0%) scale(1.05) rotateY(0deg)";
                zIndexVal = 30;
                opacityVal = 1;
                filterVal = "blur(0px) brightness(1)";
              } else if (diff === 1) {
                // Right Side Card: Subtly Softened (2px blur)
                transformStr = "translateX(52%) scale(0.85) rotateY(-18deg)";
                zIndexVal = 20;
                opacityVal = 0.85;
                filterVal = "blur(2px) brightness(0.92)";
              } else if (diff === -1) {
                // Left Side Card: Subtly Softened (2px blur)
                transformStr = "translateX(-52%) scale(0.85) rotateY(18deg)";
                zIndexVal = 20;
                opacityVal = 0.85;
                filterVal = "blur(2px) brightness(0.92)";
              } else if (diff >= 2) {
                // Far Right Card: Soft Depth-of-Field (3.5px blur)
                transformStr = "translateX(92%) scale(0.72) rotateY(-28deg)";
                zIndexVal = 10;
                opacityVal = 0.45;
                filterVal = "blur(3.5px) brightness(0.8)";
              } else if (diff <= -2) {
                // Far Left Card: Soft Depth-of-Field (3.5px blur)
                transformStr = "translateX(-92%) scale(0.72) rotateY(28deg)";
                zIndexVal = 10;
                opacityVal = 0.45;
                filterVal = "blur(3.5px) brightness(0.8)";
              }

                return (
                  <div
                    key={destination.to}
                    onClick={() => setDestIndex(i)}
                    style={{
                      transform: transformStr,
                      zIndex: zIndexVal,
                      opacity: opacityVal,
                      filter: filterVal,
                    }}
                    className="absolute w-[280px] sm:w-[350px] lg:w-[380px] h-[410px] sm:h-[480px] cursor-pointer transition-all duration-700 ease-out"
                  >
                    <div className="relative h-full w-full overflow-hidden rounded-[32px] border border-white/30 bg-[#0c1f1e] shadow-[0_25px_60px_rgba(0,0,0,0.45)] group">
                      {/* Destination Image */}
                      <img
                        src={destination.img}
                        alt={destination.alt}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />

                      {/* Dark & Glass Overlay Gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/20" />

                      {/* Top Glass Badge (Matching Reference 1) */}
                      <div className="absolute top-4 inset-x-4 flex items-center justify-between z-20">
                        <span className="flex items-center gap-1.5 rounded-full bg-black/40 backdrop-blur-md px-3.5 py-1 text-[9px] font-medium tracking-widest text-[#c5a059] border border-white/20 uppercase">
                          <span>✦</span>
                          <span>{destination.badge}</span>
                        </span>

                        <span className="rounded-full bg-black/40 backdrop-blur-md px-3 py-1 text-[10px] text-white/80 font-mono border border-white/15">
                          0{i + 1} / 0{total}
                        </span>
                      </div>

                      {/* Bottom Content Overlay (Matching Reference 1) */}
                      <div className="absolute bottom-0 inset-x-0 p-6 sm:p-7 text-white z-20 flex flex-col justify-end">
                        <p className="eyebrow text-[9px] text-[#c5a059] tracking-widest uppercase">
                          {text.cardTags?.[destination.tagIndex] || destination.tag}
                        </p>
                        <h3 className="mt-1.5 font-display text-2xl sm:text-3xl text-white leading-tight">
                          {destination.title}
                        </h3>

                        {isActive && (
                          <p className="mt-2 text-xs font-light text-white/80 line-clamp-2 leading-relaxed">
                            Une immersion exclusive et haut de gamme conçue par Velvet Escapes.
                          </p>
                        )}

                        <div className="mt-5 flex items-center justify-between border-t border-white/20 pt-4">
                          <Link
                            to={destination.to}
                            className="link-caps text-white text-[11px] font-medium tracking-widest uppercase flex items-center gap-2 hover:text-[#c5a059] transition-colors"
                          >
                            <span>{text.discover}</span>
                          </Link>
                          <Link
                            to={destination.to}
                            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 backdrop-blur-md text-white transition-all duration-300 group-hover:bg-[#c5a059] group-hover:text-[#0c1f1e] group-hover:scale-110 shadow-lg"
                          >
                            →
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Glassmorphic Pill Control Bar (Matching Reference Image 1) */}
          <div className="mt-4 flex flex-col items-center gap-4 z-40 relative">
            <div className="flex items-center gap-4 sm:gap-6 rounded-full bg-[#0c1f1e]/90 backdrop-blur-xl border border-[#c5a059]/40 p-2.5 pl-4 pr-4 shadow-[0_20px_50px_rgba(0,0,0,0.4)] text-white">
              {/* Left Arrow Button */}
              <button
                type="button"
                onClick={() => setDestIndex((prev) => (prev - 1 + filteredDestinations.length) % filteredDestinations.length)}
                aria-label="Destination précédente"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#c5a059] hover:text-[#0c1f1e] transition-all duration-300 shadow-md text-lg font-bold"
              >
                ‹
              </button>

              {/* Center Active Item Preview */}
              <div className="flex items-center gap-3 px-2 sm:px-4 py-1">
                <img
                  src={filteredDestinations[destIndex % filteredDestinations.length]?.img}
                  alt="Active preview"
                  className="h-10 w-10 rounded-full object-cover border border-[#c5a059]"
                />
                <div className="text-left hidden sm:block">
                  <h4 className="font-display text-sm text-white font-semibold leading-tight">
                    {filteredDestinations[destIndex % filteredDestinations.length]?.title}
                  </h4>
                  <p className="text-[9px] text-[#c5a059] tracking-wider uppercase font-medium">
                    {filteredDestinations[destIndex % filteredDestinations.length]?.tag}
                  </p>
                </div>
              </div>

              {/* Right Arrow Button */}
              <button
                type="button"
                onClick={() => setDestIndex((prev) => (prev + 1) % filteredDestinations.length)}
                aria-label="Destination suivante"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#c5a059] hover:text-[#0c1f1e] transition-all duration-300 shadow-md text-lg font-bold"
              >
                ›
              </button>
            </div>

            {/* Pagination Indicator Dots */}
            <div className="flex items-center gap-2 mt-1">
              {filteredDestinations.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setDestIndex(idx)}
                  aria-label={`Aller à la slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === (destIndex % filteredDestinations.length)
                      ? "w-7 bg-[#c5a059]"
                      : "w-2 bg-[#0c1f1e]/30 hover:bg-[#0c1f1e]/60"
                  }`}
                />
              ))}
            </div>
          </div>
        </section>

      {/* =========================================================================
          BRAND PILLARS / EXPERIENCE FEATURES
         ========================================================================= */}
      <section className="bg-white px-8 sm:px-14 lg:px-20 xl:px-24 py-28 sm:py-36 border-t border-[#e8e5de]">
        <div className="mx-auto max-w-[1600px]">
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
          VILLAMOR TAMBABA RESORT (Luxury Dark Showcase & Interactive Card Marquee)
         ========================================================================= */}
      <section className="relative overflow-hidden bg-[#0c1f1e] py-28 sm:py-36 text-white border-t border-b border-[#c5a059]/25">
        {/* Subtle Luxury Glow Accents */}
        <div className="pointer-events-none absolute -left-28 top-1/2 -translate-y-1/2 h-[420px] w-[420px] rounded-full bg-[#c5a059]/10 blur-[100px]" />
        <div className="pointer-events-none absolute -right-28 top-1/2 -translate-y-1/2 h-[420px] w-[420px] rounded-full bg-[#c5a059]/10 blur-[100px]" />

        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
          {/* Eyebrow Gold Badge */}
          <span
            data-reveal
            className="eyebrow text-[10px] sm:text-[11px] tracking-[0.28em] text-[#c5a059] uppercase font-medium bg-[#c5a059]/10 px-5 py-2 rounded-full border border-[#c5a059]/30 shadow-lg"
          >
            {text.villamorTag}
          </span>

          {/* Glassmorphic Logo Container */}
          <div data-reveal className="mt-8 flex items-center justify-center gap-6 sm:gap-8">
            <div className="p-2.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-xl transition-all duration-500 hover:border-[#c5a059]/60 hover:scale-105">
              <img
                src={`${villamorBase}/logo-square.jpg`}
                alt="Villamor Tambaba Resort"
                className="h-12 w-12 sm:h-14 sm:w-14 object-contain rounded-xl"
              />
            </div>
            <div className="p-2.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-xl transition-all duration-500 hover:border-[#c5a059]/60 hover:scale-105">
              <img
                src={`${villamorBase}/logo-dark.jpg`}
                alt="Villamor Tambaba Resort"
                className="h-12 w-12 sm:h-14 sm:w-14 object-cover rounded-xl"
              />
            </div>
          </div>

          {/* Section Title */}
          <h2
            data-reveal
            className="mt-7 font-display text-3xl leading-[1.18] text-white sm:text-5xl lg:text-6xl text-balance drop-shadow-md"
          >
            {text.villamorTitle}
          </h2>

          {/* Decorative Gold Line */}
          <div className="mt-5 h-[1px] w-24 bg-gradient-to-r from-transparent via-[#c5a059] to-transparent" />

          {/* Description */}
          <p
            data-reveal
            className="mt-6 max-w-2xl text-sm sm:text-base font-light leading-8 text-white/80"
          >
            {text.villamorText}
          </p>
        </div>

        {/* Structured Luxury Card Marquee (Interactive & Auto-pauses on hover) */}
        <div data-reveal className="mt-14 overflow-hidden py-4">
          <div className="animate-marquee flex w-max gap-6 sm:gap-8 px-4">
            {[...villamorMarquee, ...villamorMarquee].map((src, index) => (
              <Link
                key={`${src}-${index}`}
                to="/villamor-tambaba-resort"
                className="group relative block shrink-0 cursor-pointer overflow-hidden rounded-2xl sm:rounded-3xl border border-white/15 bg-[#0c1f1e] shadow-2xl transition-all duration-500 hover:border-[#c5a059] hover:shadow-[0_20px_50px_rgba(197,160,89,0.35)] hover:-translate-y-2.5 w-[300px] sm:w-[400px] lg:w-[450px] aspect-[16/10]"
              >
                {/* Photo with zoom effect */}
                <img
                  src={src}
                  alt="Villamor Tambaba Resort Experience"
                  loading="lazy"
                  className="img-zoom h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />

                {/* Ambient Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent transition-opacity duration-500 group-hover:opacity-60" />

                {/* Top Glass Badge */}
                <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5 rounded-full bg-black/40 backdrop-blur-md px-3.5 py-1 text-[9px] font-medium tracking-widest text-[#c5a059] border border-white/20 uppercase shadow-md">
                  <span>✦</span>
                  <span>Villamor Tambaba</span>
                </div>

                {/* Bottom Left Title & Location Pill */}
                <div className="absolute bottom-4 left-4 right-16 z-10 text-left">
                  <p className="font-display text-base sm:text-xl text-white font-medium drop-shadow-md leading-tight group-hover:text-[#c5a059] transition-colors duration-300">
                    Resort &amp; Stays VIP
                  </p>
                  <p className="text-[10px] text-white/70 tracking-wider uppercase font-light mt-0.5">
                    Paraíba — Brésil
                  </p>
                </div>

                {/* Interactive Floating Arrow Badge (Bottom-Right) */}
                <div className="absolute bottom-4 right-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-[#c5a059] text-[#0c1f1e] shadow-xl transition-all duration-500 group-hover:scale-115 group-hover:bg-white group-hover:shadow-[0_0_25px_rgba(255,255,255,0.75)]">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom CTA Button */}
        <div data-reveal className="mt-12 flex justify-center px-6">
          <Link
            to="/villamor-tambaba-resort"
            className="btn-gold rounded-full !py-4 !px-9 text-[11px] font-medium tracking-[0.2em] uppercase inline-flex items-center gap-3 shadow-[0_10px_30px_rgba(197,160,89,0.35)] hover:scale-105 transition-all duration-300"
          >
            <span>{text.villamorCta}</span>
            <span className="text-sm">→</span>
          </Link>
        </div>
      </section>

      {/* =========================================================================
          EDITORIAL IMMERSION BANNER (Framed Card with Background Image)
         ========================================================================= */}
      <section className="bg-[#f7f5f0] py-20 sm:py-28 border-t border-[#e8e5de]">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-12 lg:px-16 text-center">
          {/* Framed Card Container with Background Image & Border Radius */}
          <div
            data-reveal
            className="group relative flex flex-col items-center justify-center overflow-hidden rounded-[36px] border border-[#c5a059]/40 p-10 sm:p-16 lg:p-20 shadow-[0_30px_80px_rgba(0,0,0,0.65)]"
          >
            {/* Background Image scoped inside the rounded card */}
            <img
              src="/public_html/ft2.jpg"
              alt="Velvet Escapes Experience"
              className="absolute inset-0 h-full w-full object-cover filter brightness-[0.75] transition-transform duration-1000 group-hover:scale-105"
            />

            {/* Dark & Ambient Radial Overlays inside the card */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0c1f1e]/90 via-black/50 to-[#0c1f1e]/80" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(197,160,89,0.22)_0%,transparent_75%)]" />

            {/* Eyebrow Badge */}
            <span className="relative z-10 inline-flex items-center gap-2 rounded-full bg-black/40 backdrop-blur-md px-5 py-1.5 text-[10px] font-medium tracking-[0.25em] text-[#c5a059] border border-[#c5a059]/50 uppercase shadow-lg">
              <span>✦</span>
              <span>Velvet Escapes</span>
              <span>✦</span>
            </span>

            {/* Editorial Title */}
            <h2 className="relative z-10 mt-8 max-w-3xl font-display text-3xl leading-[1.18] text-white sm:text-5xl lg:text-6xl text-balance drop-shadow-2xl font-light">
              {text.bannerTitle}
            </h2>

            {/* Subtitle / Promise */}
            <p className="relative z-10 mt-6 max-w-xl text-sm sm:text-base font-light text-white/90 leading-relaxed font-sans">
              Une conciergerie privée et des séjours sur-mesure conçus avec une discrétion absolue et un raffinement sans compromis.
            </p>

            {/* Decorative Gold Line with Sparkle */}
            <div className="relative z-10 mt-8 flex items-center gap-4">
              <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#c5a059]" />
              <span className="text-[#c5a059] text-xs">✦</span>
              <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#c5a059]" />
            </div>

            {/* Premium Interactive CTA Button */}
            <button
              type="button"
              onClick={openContact}
              className="relative z-10 group/btn mt-10 inline-flex items-center justify-center overflow-hidden rounded-full bg-gradient-to-r from-[#c5a059] via-[#e5d3ab] to-[#c5a059] bg-[length:200%_auto] px-9 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#0c1f1e] shadow-[0_15px_35px_rgba(197,160,89,0.35)] transition-all duration-500 hover:bg-right hover:scale-105 hover:shadow-[0_20px_45px_rgba(197,160,89,0.5)] border border-white/40"
            >
              <span>{text.contact}</span>
              <span className="ml-3 text-sm transition-transform duration-300 group-hover/btn:translate-x-1.5">
                →
              </span>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
