import { useEffect, useState, useRef } from "react";
import { useReveal } from "../hooks/useReveal";
import { WHATSAPP_NUMBER, openContact } from "../lib/contact";
import { Link } from "react-router-dom";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import { motion } from "motion/react";
import GlareHover from "./GlareHover";
import SplitText from "./SplitText";
import ScrollStack, { ScrollStackItem } from "./ScrollStack";
import TiltedCard from "./TiltedCard";

const MOBILE_QUERY = "(max-width: 767px), (orientation: portrait)";

const IMG_HOVER_ZOOM =
  "transform-gpu backface-hidden will-change-transform [transform:translateZ(0)] transition-transform duration-700 ease-out";

const STORY_TEXT_FADE_MS = 300;
const STORY_MORPH_MS = 700;

const ui = {
  fr: {
    home: "Accueil",
    contact: "Nous contacter",
    discover: "Découvrir",
    highlights: "Points forts",
    presentation: "Présentation",
    experience: "L'expérience",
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

function StoryParagraph({ paragraph, index, shouldAnimate, resetKey }) {
  const paragraphRef = useRef(null);

  useEffect(() => {
    if (!paragraphRef.current || !shouldAnimate) return;
    gsap.to(paragraphRef.current, {
      opacity: 1,
      duration: 0,
      overwrite: "auto",
    });
  }, [shouldAnimate, resetKey]);

  return (
    <div
      ref={paragraphRef}
      className="flex gap-3 sm:gap-4 min-w-0 opacity-100"
    >
      <span className="font-display text-lg italic text-[#a58a52]/60 select-none flex-shrink-0">
        {String(index + 1).padStart(2, "0")}.
      </span>
      <SplitText
        key={`${resetKey}-${index}`}
        text={paragraph}
        className="text-[14px] sm:text-[15px] font-light leading-7 sm:leading-8 text-[#3c3c3c] md:text-base min-w-0"
        delay={20}
        duration={0.7}
        ease="power2.out"
        splitType="words"
        from={{ opacity: 0, y: 8 }}
        to={{ opacity: 1, y: 0 }}
        threshold={0.1}
        rootMargin="0px 0px -30px 0px"
        textAlign="left"
        shouldAnimateImmediately={shouldAnimate}
        staggerDelay={index * 80}
      />
    </div>
  );
}

export default function DestinationPage({ locale, data }) {
  const text = data.copy[locale] || data.copy.fr;
  const labels = ui[locale] || ui.fr;
  const revealRef = useReveal();
  const [isMobile, setIsMobile] = useState(() => window.matchMedia(MOBILE_QUERY).matches);

  const [storyPhase, setStoryPhase] = useState("collapsed");
  const [storyContentVisible, setStoryContentVisible] = useState(false);
  const [storyResetKey, setStoryResetKey] = useState(0);
  const storySectionRef = useRef(null);
  const storyTimeoutsRef = useRef([]);

  useEffect(() => {
    const mediaQuery = window.matchMedia(MOBILE_QUERY);
    const onChange = (event) => setIsMobile(event.matches);
    mediaQuery.addEventListener("change", onChange);
    return () => mediaQuery.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    return () => {
      storyTimeoutsRef.current.forEach((id) => window.clearTimeout(id));
      storyTimeoutsRef.current = [];
    };
  }, []);

  useEffect(() => {
    if (storyPhase === "expanded" && storyContentVisible) {
      const refreshTimeout = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 50);
      return () => window.clearTimeout(refreshTimeout);
    }
  }, [storyPhase, storyContentVisible]);

  const handleOpenStory = () => {
    if (storyPhase !== "collapsed") return;
    setStoryPhase("expanding");
    const growTimeout = window.setTimeout(() => {
      setStoryPhase("expanded");
      setStoryContentVisible(true);
    }, STORY_MORPH_MS);
    storyTimeoutsRef.current.push(growTimeout);
  };

  const handleCloseStory = () => {
    if (storyPhase !== "expanded") return;

    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }

    setStoryContentVisible(false);
    const shrinkTimeout = window.setTimeout(() => {
      setStoryPhase("collapsing");
      if (storySectionRef.current) {
        storySectionRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      const settleTimeout = window.setTimeout(() => {
        setStoryPhase("collapsed");
        setStoryResetKey((prev) => prev + 1);
      }, STORY_MORPH_MS);
      storyTimeoutsRef.current.push(settleTimeout);
    }, STORY_TEXT_FADE_MS);
    storyTimeoutsRef.current.push(shrinkTimeout);
  };

  const storyOpen = storyPhase === "expanding" || storyPhase === "expanded";
  const showHeroVideo = data.heroVideo && isMobile;
  const story = text.story || data.copy.fr.story;
  const introTitle = text.introTitle || data.intro?.title;
  const highlights = text.highlights || data.highlights || [];
  const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`${labels.waOffer} ${data.name}`)}`;

  const getParagraphGridClass = () => {
    if (!story || !story.paragraphs) return "grid-cols-1";
    const paragraphCount = story.paragraphs.length;
    if (paragraphCount === 1) return "grid-cols-1";
    if (paragraphCount === 2) return "md:grid-cols-2";
    return "md:grid-cols-2 lg:grid-cols-3";
  };

  const getParagraphContainerClass = () => {
    if (!story || !story.paragraphs) return "mx-auto max-w-7xl";
    return story.paragraphs.length === 1 ? "mx-auto max-w-3xl" : "mx-auto max-w-7xl";
  };

  const isSplitHero = data.heroLayout === "split";

  return (
    <main ref={revealRef} className="bg-white text-[#141414]">
      {/* HERO SECTION */}
      {isSplitHero ? (
        /* HERO CÔTÉ À CÔTÉ (SPLIT LAYOUT - LUXURY EDITORIAL STANDARDS) */
        <section className="relative min-h-[100dvh] w-full overflow-hidden bg-[#0c1f1e] flex items-center pt-28 pb-20 px-8 sm:px-14 lg:px-20 xl:px-24">
          {/* Background image & overlays */}
          <img
            src={data.heroImg}
            alt=""
            className="absolute inset-0 h-full w-full object-cover blur-xl scale-110 opacity-30 pointer-events-none filter brightness-[0.7]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-[#0c1f1e] z-10" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(12,31,30,0.6)_100%)] z-10" />

          {/* Main Grid: Left Column Content + Right Column Media Showcase */}
          <div className="relative z-20 mx-auto max-w-[1600px] w-full grid grid-cols-1 lg:grid-cols-12 items-center justify-between gap-12 lg:gap-16">
            {/* Left Column: Eyebrow, Title, Divider, Intro Subtitle & CTAs */}
            <div className="lg:col-span-6 flex flex-col items-start text-left">
              {/* Eyebrow Badge */}
              <p className="animate-appeared eyebrow text-[10px] sm:text-[11px] tracking-[0.32em] text-[#c5a059] uppercase font-medium">
                Velvet Escapes <span className="mx-2 opacity-60">•</span> {data.heroTag || text.title || "Destination Exclusive"}
              </p>

              {/* Title */}
              <h1 className="animate-appeared a-delay-1 mt-4 max-w-2xl font-display text-4xl sm:text-6xl lg:text-7xl leading-[1.1] text-white tracking-tight text-balance break-words drop-shadow-md">
                {data.name}
              </h1>

              {/* Gold Gradient Line */}
              <div className="animate-appeared a-delay-2 my-5 h-[1px] w-24 bg-gradient-to-r from-[#c5a059] via-[#a58a52] to-transparent" />

              {/* Subtitle / Intro */}
              <p className="animate-appeared a-delay-2 text-sm sm:text-base text-white/85 font-light max-w-xl leading-relaxed">
                {text.introTitle || text.title}
              </p>

              {/* Action CTAs */}
              <div className="animate-appeared a-delay-3 mt-8 flex flex-wrap items-center justify-start gap-4">
                <button
                  type="button"
                  onClick={openContact}
                  className="btn-gold rounded-lg h-12 px-7 text-[11px] font-medium tracking-[0.2em] uppercase inline-flex items-center justify-center gap-2 shadow-[0_10px_30px_-5px_rgba(197,160,89,0.35)] hover:scale-105 transition-all"
                >
                  <span>{labels.contact}</span>
                  <span className="text-xs">✦</span>
                </button>
                <a
                  href="#presentation-section"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById("presentation-section")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="btn-outline-light rounded-lg h-12 px-7 text-[10px] font-medium tracking-[0.2em] uppercase inline-flex items-center justify-center hover:scale-105 transition-all"
                >
                  {labels.discover}
                </a>
              </div>
            </div>

            {/* Right Column: Glassmorphic Video / Image Showcase Frame */}
            <div id="hero-video-container" className="lg:col-span-6 flex items-center justify-center w-full">
              <div className="relative w-full max-w-2xl group">
                {/* Ambient gold glow behind card */}
                <div className="absolute -inset-1 rounded-[30px] bg-gradient-to-r from-[#c5a059]/40 via-[#a58a52]/20 to-transparent opacity-75 blur-xl transition-all duration-500 group-hover:opacity-100" />

                <div className="relative overflow-hidden rounded-[24px] border border-[#c5a059]/40 bg-black/50 shadow-[0_25px_70px_rgba(0,0,0,0.6)] backdrop-blur-md">
                  {data.heroVideo ? (
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <motion.video
                        autoPlay
                        muted
                        loop
                        playsInline
                        poster={data.heroImg}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      >
                        <source src={data.heroVideo} type="video/mp4" />
                      </motion.video>
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
                      <div className="absolute left-4 bottom-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/40 px-3.5 py-1.5 text-[10px] font-medium tracking-[0.2em] uppercase text-white backdrop-blur-md">
                        <span className="text-[#c5a059]">✦</span>
                        <span>{data.name}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={data.heroImg}
                        alt={data.heroAlt || data.name}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
                      <div className="absolute left-4 bottom-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/40 px-3.5 py-1.5 text-[10px] font-medium tracking-[0.2em] uppercase text-white backdrop-blur-md">
                        <span className="text-[#c5a059]">✦</span>
                        <span>{data.name}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Scroll Down Bounce Indicator */}
          <div className="animate-appeared a-delay-4 absolute inset-x-0 bottom-6 z-20 flex justify-center">
            <svg width="18" height="26" viewBox="0 0 18 26" fill="none" className="animate-bounce text-[#c5a059]">
              <path d="M2 16l7 7 7-7M9 22V1" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </div>
        </section>
      ) : (
        /* HERO FULLSCREEN (ALIGNED WITH HOME.JSX & NEXTTRIP.JSX STRUCTURE) */
        <section className="relative h-[100dvh] min-h-[640px] w-full overflow-hidden bg-[#0c1f1e]">
          {showHeroVideo ? (
            <video
              className="animate-fade-in absolute inset-0 h-full w-full object-cover filter brightness-[0.72] scale-105"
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
                alt={data.heroAlt || data.name}
                className="absolute inset-0 h-full w-full scale-110 object-cover blur-lg opacity-40"
              />
              <div className="pointer-events-none absolute inset-0 bg-black/40" />
              <video
                className="animate-fade-in absolute left-1/2 top-0 h-full -translate-x-1/2 object-contain filter brightness-[0.8]"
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
              alt={data.heroAlt || data.name}
              className="animate-hero-zoom absolute inset-0 h-full w-full object-cover filter brightness-[0.72] scale-105"
            />
          )}

          {/* Ambient Dark & Radial Overlays matching Home.jsx & NextTrip.jsx */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-black/35 to-[#0c1f1e] z-10" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(12,31,30,0.55)_100%)] z-10" />

          {/* Hero Content Container (Left-aligned matching Home.jsx & NextTrip.jsx) */}
          <div className="relative z-20 flex h-full flex-col items-start justify-center text-left px-8 sm:px-14 lg:px-20 xl:px-24 max-w-[1600px] mx-auto w-full pt-28 pb-20">
            {/* Eyebrow Badge */}
            <p className="animate-appeared eyebrow text-[10px] sm:text-[11px] tracking-[0.32em] text-[#c5a059] uppercase font-medium">
              Velvet Escapes <span className="mx-2 opacity-60">•</span> {data.heroTag || text.title || "Destination Exclusive"}
            </p>

            {/* Title */}
            <h1 className="animate-appeared a-delay-1 mt-4 max-w-4xl font-display text-4xl sm:text-6xl lg:text-7xl leading-[1.12] text-white tracking-tight text-balance break-words drop-shadow-md">
              {data.name}
            </h1>

            {/* Gold Gradient Line */}
            <div className="animate-appeared a-delay-2 my-5 h-[1px] w-24 bg-gradient-to-r from-[#c5a059] via-[#a58a52] to-transparent" />

            {/* Subtitle / Intro */}
            <p className="animate-appeared a-delay-2 text-sm sm:text-base text-white/85 font-light max-w-2xl leading-relaxed">
              {text.introTitle || text.title}
            </p>

            {/* Action CTAs (Matching Home.jsx & NextTrip.jsx left-aligned button styling) */}
            <div className="animate-appeared a-delay-3 mt-8 flex flex-wrap items-center justify-start gap-4">
              <button
                type="button"
                onClick={openContact}
                className="btn-gold rounded-lg h-12 px-7 text-[11px] font-medium tracking-[0.2em] uppercase inline-flex items-center justify-center gap-2 shadow-[0_10px_30px_-5px_rgba(197,160,89,0.35)] hover:scale-105 transition-all"
              >
                <span>{labels.contact}</span>
                <span className="text-xs">✦</span>
              </button>
              <a
                href="#presentation-section"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("presentation-section")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="btn-outline-light rounded-lg h-12 px-7 text-[10px] font-medium tracking-[0.2em] uppercase inline-flex items-center justify-center hover:scale-105 transition-all"
              >
                {labels.discover}
              </a>
            </div>
          </div>

          {/* Scroll Down Bounce Indicator */}
          <div className="animate-appeared a-delay-4 absolute inset-x-0 bottom-8 z-20 flex justify-center">
            <svg width="18" height="26" viewBox="0 0 18 26" fill="none" className="animate-bounce text-[#c5a059]">
              <path d="M2 16l7 7 7-7M9 22V1" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </div>
        </section>
      )}

      {/* PRESENTATION / EDITORIAL INTRO */}
      <section id="presentation-section" className="relative bg-[#f7f5f0] border-b border-[#e8e5de] px-8 sm:px-14 lg:px-20 xl:px-24 py-24 sm:py-32 scroll-mt-20">
        <div className="mx-auto max-w-[1600px]">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Header */}
            <div className="lg:col-span-6 flex flex-col items-start" data-reveal>
              <div className="flex items-center gap-3">
                <span className="font-display text-xs tracking-[0.3em] text-[#c5a059] uppercase font-medium">
                  Velvet Escapes
                </span>
                <span className="h-px w-8 bg-[#c5a059]" />
                <p className="eyebrow text-[10px] text-[#3c3c3c] uppercase tracking-[0.25em]">
                  {labels.presentation}
                </p>
              </div>

              <h2 className="mt-6 font-display text-3xl leading-[1.18] text-[#141414] sm:text-5xl lg:text-5xl text-balance font-light">
                {introTitle}
              </h2>

              <div className="my-6 h-[1px] w-20 bg-gradient-to-r from-[#c5a059] to-transparent" />
            </div>

            {/* Right Paragraph */}
            <div className="lg:col-span-6 flex flex-col items-start justify-center" data-reveal>
              <p className="text-base sm:text-lg font-light leading-8 sm:leading-9 text-[#3c3c3c]">
                {text.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS / FEATURED SHOWCASE */}
      <section className="bg-white px-8 sm:px-14 lg:px-20 xl:px-24 py-24 sm:py-32 border-b border-[#e8e5de]">
        <div className="mx-auto max-w-[1600px] flex flex-col gap-12 sm:gap-16">
          {highlights.map((highlight, index) => {
            const imageFirst = index % 2 === 1;
            return (
              <article
                key={highlight.title}
                data-reveal
                className="group grid items-center gap-8 sm:gap-12 rounded-2xl sm:rounded-3xl border border-[#e4e0d7] bg-[#fcfbf9] p-6 sm:p-10 shadow-xs transition-all duration-500 hover:shadow-[0_25px_60px_rgba(197,160,89,0.15)] hover:border-[#c5a059] hover:bg-white md:grid-cols-2 md:gap-16"
              >
                <div
                  className={`relative overflow-hidden rounded-xl sm:rounded-2xl w-full min-w-0 ${imageFirst ? "md:order-1" : "md:order-2"}`}
                >
                  <img
                    src={(data.gallery[index] || data.gallery[0]).src}
                    alt={(data.gallery[index] || data.gallery[0]).alt}
                    className={`aspect-[16/11] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105`}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-black/10 transition-colors duration-500 group-hover:bg-black/20" />
                  <HoverCircle />
                </div>
                <div className={`flex flex-col justify-center items-start ${imageFirst ? "md:order-2" : "md:order-1"}`}>
                  <span className="font-display text-2xl font-light text-[#c5a059]">
                    {String(index + 1).padStart(2, "0")}.
                  </span>
                  <p className="eyebrow mt-3 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#a58a52]">
                    {highlight.tag}
                  </p>
                  <h3 className="mt-3 font-display text-2xl sm:text-3xl lg:text-4xl text-[#141414] font-light leading-snug group-hover:text-[#c5a059] transition-colors">
                    {highlight.title}
                  </h3>
                  <div className="my-5 h-[1px] w-12 bg-gradient-to-r from-[#c5a059] to-transparent" />
                  <p className="text-sm sm:text-base font-light leading-8 text-[#555]">
                    {highlight.text}
                  </p>
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#c5a059] transition-all duration-300 hover:text-[#141414]"
                  >
                    <span>{labels.discover}</span>
                    <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* STORY SECTION */}
      {story && (
        <section
          ref={storySectionRef}
          className="scroll-mt-10 bg-[#0c1f1e] px-8 sm:px-14 lg:px-20 xl:px-24 py-24 sm:py-32 text-white border-y border-[#c5a059]/30 relative overflow-hidden"
        >
          {/* Subtle Ambient Radial Overlay */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(197,160,89,0.12)_0%,transparent_70%)]" />

          <div className="mx-auto max-w-[1600px] relative z-10 w-full">
            <div
              className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                storyOpen ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100"
              }`}
              inert={storyOpen}
            >
              <div className="min-h-0 overflow-hidden">
                <div className="mx-auto max-w-4xl cursor-pointer" onClick={handleOpenStory}>
                  <div
                    className="p-8 sm:p-14 lg:p-16 text-center text-white rounded-3xl border border-[#c5a059]/40 bg-black/40 backdrop-blur-md shadow-[0_25px_60px_rgba(0,0,0,0.5)] transition-all duration-500 hover:scale-[1.01] hover:border-[#c5a059]"
                  >
                    <div className="flex flex-col items-center gap-5 sm:gap-6">
                      <span className="inline-flex items-center gap-2 rounded-full border border-[#c5a059]/40 bg-[#c5a059]/15 px-4 py-1.5 text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.28em] text-[#c5a059] backdrop-blur-md">
                        ✦ N°01 — {labels.experience}
                      </span>

                      {story.subtitle && (
                        <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl leading-[1.25] tracking-tight text-white text-balance font-light">
                          {story.subtitle}
                        </h2>
                      )}

                      <div className="h-px w-16 bg-gradient-to-r from-transparent via-[#c5a059] to-transparent" />

                      <div className="btn-gold rounded-full px-8 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#0c1f1e] inline-flex items-center gap-2 shadow-lg transition-transform duration-300 hover:scale-105">
                        <span>Découvrir l'expérience</span>
                        <span>↓</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div
              className={`grid overflow-visible transition-[grid-template-rows,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                storyOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
              inert={!storyOpen}
            >
              <div className="min-h-0 overflow-visible">
                <div
                  className={`w-full transition-opacity ease-out ${
                    storyContentVisible
                      ? "opacity-100 duration-500"
                      : "opacity-0 duration-300"
                  }`}
                >
                  <div className="mx-auto max-w-7xl flex flex-col items-start justify-between gap-4 border-b border-white/20 pb-6 sm:flex-row sm:items-center sm:pb-8">
                    <div>
                      <p className="eyebrow text-[10px] font-semibold uppercase tracking-[0.28em] text-[#c5a059]">
                        {labels.experience}
                      </p>
                      {story.subtitle && (
                        <h2 className="mt-2 sm:mt-3 font-display text-xl sm:text-2xl md:text-3xl text-white font-light">
                          {story.subtitle}
                        </h2>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={handleCloseStory}
                      className="rounded-full border border-[#c5a059]/40 bg-white/10 px-6 py-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#c5a059] transition-all duration-500 hover:bg-[#c5a059] hover:text-[#0c1f1e] min-h-[40px] inline-flex items-center justify-center flex-shrink-0"
                    >
                      Fermer ↑
                    </button>
                  </div>

                  <div className={`mt-8 sm:mt-12 mx-auto max-w-7xl grid gap-6 sm:gap-8 ${getParagraphGridClass()} lg:gap-12 ${getParagraphContainerClass()}`}>
                    {story.paragraphs.map((paragraph, index) => (
                      <StoryParagraph
                        key={`para-${storyResetKey}-${index}`}
                        paragraph={paragraph}
                        index={index}
                        shouldAnimate={storyContentVisible}
                        resetKey={storyResetKey}
                      />
                    ))}
                  </div>

                  <div className="mt-8 sm:mt-12 mx-auto max-w-7xl flex justify-center border-t border-white/20 pt-6 sm:pt-8">
                    <button
                      type="button"
                      onClick={handleCloseStory}
                      className="btn-gold rounded-full px-8 py-3.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#0c1f1e] transition-all duration-500 min-h-[44px] inline-flex items-center justify-center"
                    >
                      Réduire le récit ↑
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* FEATURES LIST */}
      <section className="bg-[#faf8f5] px-8 sm:px-14 lg:px-20 xl:px-24 py-24 sm:py-32 border-b border-[#e8e5de]">
        <div className="mx-auto max-w-[1600px]">
          <div className="flex flex-col items-center text-center" data-reveal>
            <p className="eyebrow text-[10px] font-semibold uppercase tracking-[0.28em] text-[#a58a52]">
              {labels.highlights}
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl text-[#141414] font-light">
              Prestations &amp; Services VIP
            </h2>
            <div className="my-5 h-[1px] w-20 bg-gradient-to-r from-transparent via-[#c5a059] to-transparent" />
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-reveal>
            {(text.features || []).map((feature) => (
              <div
                key={feature}
                className="group relative flex items-center gap-4 rounded-2xl border border-[#e4e0d7] bg-white p-6 shadow-xs transition-all duration-500 hover:-translate-y-1 hover:border-[#c5a059] hover:shadow-xl hover:bg-[#fcfbf9]"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#c5a059]/15 text-[#c5a059] text-xs font-bold transition-transform group-hover:scale-110">
                  ✦
                </span>
                <span className="font-display text-base sm:text-lg text-[#141414] transition-colors group-hover:text-[#c5a059] font-light leading-snug">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MOSAIC GALLERY */}
      {data.mosaic && data.mosaic.length > 0 && (
        <section className="bg-white px-8 sm:px-14 lg:px-20 xl:px-24 py-24 sm:py-32 border-b border-[#e8e5de] overflow-hidden">
          <div className="mx-auto max-w-[1600px]">
            <div className="flex flex-col items-center text-center" data-reveal>
              <p className="eyebrow text-[10px] font-semibold uppercase tracking-[0.28em] text-[#a58a52]">
                {labels.gallery}
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl text-[#141414] font-light">
                {data.name}
              </h2>
              <div className="my-5 h-[1px] w-20 bg-gradient-to-r from-transparent via-[#c5a059] to-transparent" />
            </div>

            <ScrollStack useWindowScroll={true} className="mt-8 sm:mt-12">
              {data.mosaic.map((tile, index) => (
                <ScrollStackItem key={`${data.name}-mosaic-${index}`}>
                  <div className="pointer-events-none relative h-full w-full overflow-hidden rounded-2xl sm:rounded-3xl border border-[#e4e0d7] shadow-xl">
                    <img
                      src={tile}
                      alt={`${data.name} — ${labels.gallery} ${index + 1}`}
                      loading="lazy"
                      className={`pointer-events-none h-full w-full object-cover ${IMG_HOVER_ZOOM} group-hover:scale-105`}
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/0 to-black/15" />
                    <div className="pointer-events-none absolute inset-0 bg-black/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <div className="pointer-events-none absolute left-4 top-4 sm:left-6 sm:top-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/30 px-3 py-1 sm:px-4 sm:py-1.5 text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.22em] text-white backdrop-blur-md">
                      {String(index + 1).padStart(2, "0")} / {labels.gallery}
                    </div>
                    <div className="pointer-events-none absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6 flex items-end justify-between gap-4">
                      <span className="font-display text-xl sm:text-2xl md:text-3xl leading-tight text-white font-light">
                        {data.name}
                      </span>
                      <span className="hidden shrink-0 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[10px] font-medium tracking-[0.18em] text-white/85 backdrop-blur-md sm:inline-block">
                        {String(index + 1).padStart(2, "0")} / {String(data.mosaic.length).padStart(2, "0")}
                      </span>
                    </div>
                  </div>
                </ScrollStackItem>
              ))}
            </ScrollStack>
          </div>
        </section>
      )}

      {/* EDITORIAL IMMERSION BANNER CTA (Framed Card matching Home.jsx & NextTrip.jsx) */}
      <section className="bg-[#faf8f5] py-24 sm:py-32 border-b border-[#e8e5de]">
        <div className="mx-auto max-w-[1600px] px-8 sm:px-14 lg:px-20 xl:px-24 text-center">
          <div
            data-reveal
            className="group relative flex flex-col items-center justify-center overflow-hidden rounded-[36px] border border-[#c5a059]/40 p-10 sm:p-16 lg:p-20 shadow-[0_30px_80px_rgba(0,0,0,0.4)]"
          >
            {/* Background Image scoped inside card */}
            <img
              src={data.bannerImg || data.heroImg}
              alt={data.heroAlt}
              className="absolute inset-0 h-full w-full object-cover filter brightness-[0.6] transition-transform duration-1000 group-hover:scale-105"
            />

            {/* Overlays */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0c1f1e]/95 via-black/50 to-[#0c1f1e]/80" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(197,160,89,0.22)_0%,transparent_75%)]" />

            {/* Content inside framed card */}
            <div className="relative z-10 max-w-3xl flex flex-col items-center">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md px-4 py-1.5 text-[10px] font-medium tracking-[0.25em] text-[#c5a059] border border-[#c5a059]/40 uppercase mb-6">
                ✦ EXPÉRIENCE PRIVÉE VELVET
              </span>

              <h2 className="font-display text-3xl sm:text-5xl text-white font-light leading-tight text-balance">
                {text.title}
              </h2>

              <div className="my-6 h-[1px] w-20 bg-gradient-to-r from-transparent via-[#c5a059] to-transparent" />

              <button
                type="button"
                onClick={openContact}
                className="btn-gold rounded-lg h-12 px-8 text-[11px] font-medium tracking-[0.2em] uppercase inline-flex items-center justify-center gap-2 shadow-[0_10px_30px_-5px_rgba(197,160,89,0.35)] hover:scale-105 transition-all"
              >
                <span>{labels.contact}</span>
                <span className="text-xs">✦</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* PREV / NEXT NAVIGATION */}
      <section className="bg-white px-8 sm:px-14 lg:px-20 xl:px-24 py-16">
        <nav className="mx-auto max-w-[1600px] grid gap-6 sm:grid-cols-2">
          <Link
            to={data.prev.to}
            className="group flex flex-col items-center justify-center text-center rounded-2xl border border-[#e4e0d7] bg-[#fcfbf9] p-8 shadow-xs transition-all duration-500 hover:border-[#c5a059] hover:bg-white hover:shadow-xl hover:-translate-y-1"
          >
            <span className="eyebrow text-[9.5px] font-semibold uppercase tracking-[0.26em] text-[#c5a059] flex items-center justify-center gap-2">
              <span>←</span>
              <span>{labels.previous}</span>
            </span>
            <span className="mt-4 font-display text-2xl sm:text-3xl text-[#141414] font-light transition-colors group-hover:text-[#c5a059]">
              {data.prev.label}
            </span>
          </Link>
          <Link
            to={data.next.to}
            className="group flex flex-col items-center justify-center text-center rounded-2xl border border-[#e4e0d7] bg-[#fcfbf9] p-8 shadow-xs transition-all duration-500 hover:border-[#c5a059] hover:bg-white hover:shadow-xl hover:-translate-y-1"
          >
            <span className="eyebrow text-[9.5px] font-semibold uppercase tracking-[0.26em] text-[#c5a059] flex items-center justify-center gap-2">
              <span>{labels.next}</span>
              <span>→</span>
            </span>
            <span className="mt-4 font-display text-2xl sm:text-3xl text-[#141414] font-light transition-colors group-hover:text-[#c5a059]">
              {data.next.label}
            </span>
          </Link>
        </nav>
      </section>
    </main>
  );
}