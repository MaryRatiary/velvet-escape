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
        /* HERO CÔTÉ À CÔTÉ (SPLIT LAYOUT) */
        <section className="relative min-h-[85dvh] md:min-h-[90dvh] overflow-hidden rounded-b-[2.5rem] sm:rounded-b-[3rem] bg-[#0c1f1e] flex items-center px-4 sm:px-8 py-16 md:py-24">
          {/* Fond global flouté (Image ou poster) */}
          <img
            src={data.heroImg}
            alt=""
            className="absolute inset-0 h-full w-full object-cover blur-2xl scale-110 opacity-30 pointer-events-none"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />

          {/* Grille côte à côte : Texte à gauche, Vidéo à droite */}
          <div className="relative z-10 mx-auto max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 items-center justify-between gap-10 lg:gap-16">
            {/* Colonne gauche : Titre & CTA */}
            <div className="flex flex-col items-start text-left">
              {data.logoImg ? (
                <img
                  src={data.logoImg}
                  alt="Velvet Escapes"
                  className="animate-appeared a-delay-1 h-16 w-16 object-contain mix-blend-screen sm:h-24 sm:w-24"
                />
              ) : (
                <span className="animate-appeared a-delay-1 eyebrow text-[10px] tracking-[0.28em] text-[#e8d5ae]/90 sm:text-[11px]">
                  Velvet Escapes
                </span>
              )}
              <h1 className="animate-appeared a-delay-2 mt-4 sm:mt-6 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-tight text-white text-balance">
                {data.name}
              </h1>
              <p className="animate-appeared a-delay-3 mt-4 text-sm sm:text-base text-white/80 font-light max-w-lg leading-relaxed">
                {text.introTitle}
              </p>

              <div className="animate-appeared a-delay-4 mt-8 flex items-center gap-3">
                <button
                  type="button"
                  onClick={openContact}
                  className="rounded-full bg-[#c5a880] px-6 py-3 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#141414] transition-colors duration-500 hover:bg-white min-h-[44px] inline-flex items-center justify-center shadow-lg"
                >
                  {labels.contact}
                </button>
              </div>
            </div>

            {/* Colonne droite : TiltedCard avec vidéo ou image */}
            <div id="hero-video-container" className="flex items-center justify-center w-full">
              {data.heroVideo ? (
                <TiltedCard
                  containerWidth="100%"
                  containerHeight="340px"
                  imageWidth="100%"
                  imageHeight="340px"
                  scaleOnHover={1.08}
                  rotateAmplitude={12}
                  showMobileWarning={false}
                  showTooltip={false}
                >
                  <motion.video
                    autoPlay
                    muted
                    loop
                    playsInline
                    poster={data.heroImg}
                    className="absolute top-0 left-0 w-full h-full object-cover rounded-[15px] will-change-transform [transform:translateZ(0)] shadow-2xl border border-white/15"
                  >
                    <source src={data.heroVideo} type="video/mp4" />
                  </motion.video>
                </TiltedCard>
              ) : (
                <TiltedCard
                  imageSrc={data.heroImg}
                  altText={data.heroAlt}
                  containerWidth="100%"
                  containerHeight="340px"
                  imageWidth="100%"
                  imageHeight="340px"
                  scaleOnHover={1.08}
                  rotateAmplitude={12}
                  showMobileWarning={false}
                  showTooltip={false}
                />
              )}
            </div>
          </div>
        </section>
      ) : (
        /* HERO FULLSCREEN CLASSIQUE (PAR DÉFAUT POUR TOUTES LES AUTRES PAGES) */
        <section className="relative h-[72dvh] min-h-[460px] overflow-hidden rounded-b-[2.5rem] bg-[#0c1f1e] sm:h-[80dvh] sm:min-h-[500px] sm:rounded-b-[3rem] md:h-[100dvh] md:min-h-[560px]">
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

          <div className="relative flex h-full flex-col items-center justify-center px-4 sm:px-6 text-center max-md:-translate-y-4 sm:max-md:-translate-y-6">
            {data.logoImg ? (
              <img
                src={data.logoImg}
                alt="Velvet Escapes"
                className="animate-appeared a-delay-1 h-20 w-20 object-contain mix-blend-screen sm:h-32 sm:w-32"
              />
            ) : (
              <span className="animate-appeared a-delay-1 eyebrow text-[10px] tracking-[0.28em] text-[#e8d5ae]/90 sm:text-[11px]">
                Velvet Escapes
              </span>
            )}
            <h1 className="animate-appeared a-delay-2 mt-4 sm:mt-6 max-w-4xl font-display text-4xl sm:text-6xl lg:text-7xl leading-[1.06] tracking-tight text-white text-balance break-words">
              {data.name}
            </h1>

            <div className="animate-appeared a-delay-3 mt-6 sm:mt-10 flex max-w-full items-center gap-2 sm:gap-4 rounded-full border border-white/25 bg-white/10 p-1.5 pl-4 sm:pl-6 backdrop-blur-md">
              <span className="hidden text-[11px] uppercase tracking-[0.22em] text-white/75 sm:inline">
                {data.name}
              </span>
              <span className="hidden h-4 w-px bg-white/25 sm:inline-block" />
              <button
                type="button"
                onClick={openContact}
                className="rounded-full bg-[#c5a880] px-5 py-2.5 sm:px-7 sm:py-3 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.2em] text-[#141414] transition-colors duration-500 hover:bg-white min-h-[40px] inline-flex items-center justify-center"
              >
                {labels.contact}
              </button>
            </div>
          </div>

          <div className="animate-appeared a-delay-4 absolute inset-x-0 bottom-6 sm:bottom-8 flex justify-center">
            <svg width="18" height="26" viewBox="0 0 18 26" fill="none" className="animate-bounce text-white/80">
              <path d="M2 16l7 7 7-7M9 22V1" stroke="currentColor" strokeWidth="1" />
            </svg>
          </div>
        </section>
      )}

      {/* PRESENTATION */}
      <section className="border-b border-[#141414]/8 bg-white px-4 py-16 sm:px-6 sm:py-24 lg:py-32">
        <div className="mx-auto grid max-w-6xl items-center justify-center gap-8 sm:gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
          <div data-reveal>
            <p className="eyebrow text-[10px] font-semibold uppercase tracking-[0.28em] text-[#a58a52]">
              {labels.presentation}
            </p>
            <h2 className="mt-4 sm:mt-6 font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.15] tracking-tight text-[#141414] text-balance">
              {introTitle}
            </h2>
            <div className="mt-6 sm:mt-8 h-px w-14 bg-[#a58a52]" />
          </div>
          <p data-reveal className="max-w-2xl text-base font-light leading-7 text-[#3c3c3c] sm:text-lg sm:leading-8 min-w-0 w-full">
            {text.description}
          </p>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="bg-white px-4 py-16 sm:px-6 sm:py-24 lg:py-32">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 sm:gap-10 md:gap-14">
          {highlights.map((highlight, index) => {
            const imageFirst = index % 2 === 1;
            return (
              <article
                key={highlight.title}
                data-reveal
                className="group grid items-center gap-6 sm:gap-8 rounded-[1.75rem] sm:rounded-[2rem] border border-[#141414]/8 bg-white p-5 sm:p-8 shadow-[0_25px_70px_-45px_rgba(20,20,20,0.35)] transition-all duration-500 hover:shadow-[0_35px_90px_-40px_rgba(165,138,82,0.25)] hover:-translate-y-1.5 hover:scale-[1.015] md:grid-cols-2 md:gap-14 md:p-10"
              >
                <div
                  className={`relative overflow-hidden rounded-[1.25rem] sm:rounded-[1.5rem] w-full min-w-0 ${imageFirst ? "md:order-1" : "md:order-2"}`}
                >
                  <img
                    src={(data.gallery[index] || data.gallery[0]).src}
                    alt={(data.gallery[index] || data.gallery[0]).alt}
                    className={`aspect-[4/3] w-full object-cover ${IMG_HOVER_ZOOM} group-hover:scale-105`}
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
                  <h3 className="mt-3 font-display text-xl sm:text-2xl md:text-[28px] text-[#141414]">
                    {highlight.title}
                  </h3>
                  <div className="mt-4 h-px w-10 bg-[#141414]/10" />
                  <p className="mt-4 text-[14px] sm:text-[15px] font-light leading-7 text-[#3c3c3c]">
                    {highlight.text}
                  </p>
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-caps mt-5 sm:mt-7 inline-flex w-fit items-center gap-2 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.18em] text-[#141414] transition-colors duration-300 hover:text-[#a58a52] min-h-[40px] py-1"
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

      {/* STORY SECTION */}
      {story && (
        <section
          ref={storySectionRef}
          className="scroll-mt-10 bg-[#f7f5f0] px-4 py-16 sm:px-6 sm:py-24 lg:py-32"
        >
          <div className="w-full">
            <div
              className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                storyOpen ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100"
              }`}
              inert={storyOpen}
            >
              <div className="min-h-0 overflow-hidden">
                <div className="mx-auto max-w-4xl cursor-pointer px-4 sm:px-6" onClick={handleOpenStory}>
                  <GlareHover
                    width="100%"
                    height="auto"
                    background="#a58a52"
                    borderRadius="2rem"
                    borderColor="rgba(165, 138, 82, 0.4)"
                    glareColor="#ffffff"
                    glareOpacity={0.6}
                    glareAngle={-45}
                    glareSize={250}
                    transitionDuration={650}
                    className="p-6 sm:p-12 lg:p-16 text-center text-white shadow-2xl transition-transform duration-500 hover:scale-[1.01]"
                  >
                    <div className="flex flex-col items-center gap-4 sm:gap-6">
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-3.5 py-1.5 text-[8.5px] sm:text-[9px] font-semibold uppercase tracking-[0.25em] sm:tracking-[0.3em] text-white backdrop-blur-md">
                        N°01 — {labels.experience}
                      </span>

                      {story.subtitle && (
                        <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl leading-[1.25] tracking-tight text-white text-balance">
                          {story.subtitle}
                        </h2>
                      )}

                      <div className="h-px w-16 bg-white/40" />

                      <div className="inline-flex items-center gap-2.5 sm:gap-3 rounded-full bg-white px-6 py-3 sm:px-8 sm:py-3.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#141414] shadow-lg transition-transform duration-300 hover:scale-105 min-h-[44px]">
                        <span>Découvrir l'expérience</span>
                        <span>↓</span>
                      </div>
                    </div>
                  </GlareHover>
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
                  <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-col items-start justify-between gap-4 border-b border-[#141414]/8 pb-6 sm:flex-row sm:items-center sm:pb-8">
                    <div>
                      <p className="eyebrow text-[10px] font-semibold uppercase tracking-[0.28em] text-[#a58a52]">
                        {labels.experience}
                      </p>
                      {story.subtitle && (
                        <h2 className="mt-2 sm:mt-3 font-display text-xl sm:text-2xl md:text-3xl text-[#141414]">
                          {story.subtitle}
                        </h2>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={handleCloseStory}
                      className="rounded-full border border-[#a58a52]/30 bg-[#f7f5f0] px-5 py-2 sm:px-6 sm:py-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#a58a52] transition-all duration-500 hover:bg-[#a58a52] hover:text-white hover:-translate-y-1 hover:scale-[1.015] whitespace-nowrap min-h-[40px] inline-flex items-center justify-center flex-shrink-0"
                    >
                      Fermer ↑
                    </button>
                  </div>

                  <div className={`mt-8 sm:mt-12 mx-auto max-w-7xl px-4 sm:px-6 grid gap-6 sm:gap-8 ${getParagraphGridClass()} lg:gap-12 ${getParagraphContainerClass()}`}>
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

                  <div className="mt-8 sm:mt-12 mx-auto max-w-7xl px-4 sm:px-6 flex justify-center border-t border-[#141414]/8 pt-6 sm:pt-8">
                    <button
                      type="button"
                      onClick={handleCloseStory}
                      className="rounded-full bg-[#141414] px-6 py-3 sm:px-8 sm:py-3.5 text-[10px] font-medium uppercase tracking-[0.2em] sm:tracking-[0.22em] text-white transition-all duration-500 hover:bg-[#a58a52] hover:-translate-y-1.5 hover:scale-[1.015] min-h-[44px] inline-flex items-center justify-center"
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
      <section className="bg-white px-4 py-16 sm:px-6 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-3xl">
          <div className="flex flex-col items-center text-center" data-reveal>
            <p className="eyebrow text-[10px] font-semibold uppercase tracking-[0.28em] text-[#a58a52]">
              {labels.highlights}
            </p>
          </div>
          <div className="mt-8 sm:mt-10 flex flex-col gap-3 sm:gap-3.5" data-reveal>
            {(text.features || []).map((feature) => (
              <div
                key={feature}
                className="group relative flex items-center justify-between rounded-2xl border border-[#141414]/8 bg-white px-4 py-4 sm:px-8 sm:py-5.5 text-center transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:scale-[1.015] hover:border-[#a58a52]/50 hover:bg-[#fcfbf9] hover:shadow-[0_20px_45px_-15px_rgba(165,138,82,0.2)] cursor-default min-w-0"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#a58a52] opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:scale-125 shrink-0" />

                <span className="font-display text-lg sm:text-xl md:text-[22px] text-[#141414] transition-all duration-500 group-hover:translate-x-1 group-hover:text-[#a58a52] break-words text-center px-2 min-w-0">
                  {feature}
                </span>

                <span className="text-xs text-[#a58a52] opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:translate-x-1 shrink-0">
                  ✦
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MOSAIC GALLERY */}
      {data.mosaic && data.mosaic.length > 0 && (
        <section className="bg-[#f7f5f0] px-4 py-16 sm:px-6 sm:py-24 lg:py-28 overflow-hidden">
          <div className="mx-auto max-w-5xl">
            <div className="flex flex-col items-center text-center" data-reveal>
              <p className="eyebrow text-[10px] font-semibold uppercase tracking-[0.28em] text-[#a58a52]">
                {labels.gallery}
              </p>
              <h2 className="mt-3 font-display text-2xl sm:text-3xl md:text-4xl text-[#141414]">
                {data.name}
              </h2>
              <div className="mt-6 h-px w-14 bg-[#a58a52]" />
            </div>

            <ScrollStack useWindowScroll={true} className="mt-6 sm:mt-8">
              {data.mosaic.map((tile, index) => (
                <ScrollStackItem key={`${data.name}-mosaic-${index}`}>
                  <div className="pointer-events-none relative h-full w-full overflow-hidden">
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
                      <span className="font-display text-xl sm:text-2xl md:text-3xl leading-tight text-white">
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

      {/* BANNER CTA */}
      <section className="bg-white px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[1.75rem] sm:rounded-[2.5rem]">
          <img
            src={data.bannerImg || data.heroImg}
            alt={data.heroAlt}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/55" />
          <div className="relative flex min-h-[48vh] sm:min-h-[55vh] md:min-h-[60vh] flex-col items-center justify-center px-4 py-16 sm:px-6 sm:py-24 text-center">
            <h2
              data-reveal
              className="max-w-3xl font-display text-2xl sm:text-4xl md:text-5xl leading-[1.15] tracking-tight text-white text-balance"
            >
              {text.title}
            </h2>
            <div data-reveal className="mt-4 sm:mt-6 h-px w-14 bg-[#c5a880]" />
            <button
              type="button"
              onClick={openContact}
              data-reveal
              className="mt-8 sm:mt-12 rounded-full bg-[#c5a880] px-7 py-3 sm:px-9 sm:py-3.5 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.2em] text-[#141414] transition-all duration-500 hover:bg-white hover:-translate-y-1.5 hover:scale-[1.015] min-h-[44px] inline-flex items-center justify-center"
            >
              {labels.contact}
            </button>
          </div>
        </div>
      </section>

      {/* PREV / NEXT NAV */}
      <nav className="grid gap-3 bg-white px-4 pb-6 sm:px-6 sm:pb-8 sm:grid-cols-2 sm:gap-4">
        <Link
          to={data.prev.to}
          className="group flex flex-col items-center gap-2.5 sm:gap-3 rounded-[1.5rem] sm:rounded-[1.75rem] border border-[#141414]/8 px-4 py-10 sm:px-6 sm:py-14 text-center transition-all duration-500 hover:bg-[#f7f5f0] hover:-translate-y-1 hover:scale-[1.015] min-w-0 w-full"
        >
          <span className="eyebrow text-[9px] font-semibold uppercase tracking-[0.24em] text-[#a58a52]">
            {"← "}
            {labels.previous}
          </span>
          <span className="font-display text-xl sm:text-2xl md:text-3xl text-[#141414] transition-colors duration-300 group-hover:text-[#a58a52] break-words text-center max-w-full">
            {data.prev.label}
          </span>
        </Link>
        <Link
          to={data.next.to}
          className="group flex flex-col items-center gap-2.5 sm:gap-3 rounded-[1.5rem] sm:rounded-[1.75rem] border border-[#141414]/8 px-4 py-10 sm:px-6 sm:py-14 text-center transition-all duration-500 hover:bg-[#f7f5f0] hover:-translate-y-1 hover:scale-[1.015] min-w-0 w-full"
        >
          <span className="eyebrow text-[9px] font-semibold uppercase tracking-[0.24em] text-[#a58a52]">
            {labels.next}
            {" →"}
          </span>
          <span className="font-display text-xl sm:text-2xl md:text-3xl text-[#141414] transition-colors duration-300 group-hover:text-[#a58a52] break-words text-center max-w-full">
            {data.next.label}
          </span>
        </Link>
      </nav>
    </main>
  );
}