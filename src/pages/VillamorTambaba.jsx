import { useEffect, useState } from "react";
import { useReveal } from "../hooks/useReveal";
import { Link } from "react-router-dom";
import { openContact } from "../lib/contact";

const BASE = "/public_html/villamor-tambaba";
const photos = Array.from({ length: 15 }, (_, i) => `${BASE}/photo-${String(i + 1).padStart(2, "0")}.jpg`);
const gridSpans = [
  "col-span-2 row-span-2 md:col-span-4 md:row-span-2",
  "col-span-1 md:col-span-2",
  "col-span-1 md:col-span-2",
  "col-span-1 md:col-span-3",
  "col-span-1 md:col-span-3",
];

const experienceItems = [
  {
    id: 1,
    title: "Rooftop Lounge & Bar",
    category: "Ambiance & Vue Panoramique",
    src: `${BASE}/photo-06.jpg`,
  },
  {
    id: 2,
    title: "Piscines & Infinity Pool",
    category: "Détente & Baignade",
    src: `${BASE}/photo-08.jpg`,
  },
  {
    id: 3,
    title: "Restaurant Gastronomique",
    category: "Saveurs Raffinées",
    src: `${BASE}/photo-09.jpg`,
  },
];

const copy = {
  fr: {
    meta: "Paraíba • Brésil — Projet en développement",
    badge: "Ouverture prévue fin 2027",
    introTag: "Le projet",
    introTitle: "Une future destination d’exception au Brésil.",
    introParagraphs: [
      "Actuellement en cours de développement dans l’État de Paraíba, dans le Nordeste du Brésil, à proximité de la célèbre plage naturiste de Tambaba, le Villamor Tambaba Resort est un ambitieux projet de resort haut de gamme consacré à l’univers naturiste et libertin.",
      "Avec une ouverture prévue pour la fin de l’année 2027, le Villamor Tambaba Resort ambitionne de devenir une nouvelle destination internationale réunissant luxe, liberté, nature, bien-être et expériences exclusives au cœur d’un environnement tropical exceptionnel.",
      "Présenté par ses promoteurs comme le premier resort nudiste d’Amérique du Sud, le projet est actuellement en phase de développement et prévoit la création d’un véritable complexe touristique pensé comme une destination à part entière.",
    ],
    libertyTag: "L’expérience",
    libertyTitle: "Une future expérience pensée pour la liberté.",
    libertyLead:
      "Le Villamor Tambaba Resort a été imaginé pour aller bien au-delà d’un simple établissement hôtelier. À son ouverture, le complexe prévoit de proposer différents espaces consacrés à la détente, aux rencontres, au divertissement et au bien-être, dans un environnement privilégiant la liberté, la discrétion, le respect et la sécurité.",
    features: [
      "Piscines et piscine à débordement avec vue sur la mer",
      "Spa, sauna, espace bien-être et salle de sport",
      "Rooftop lounge",
      "Bars et espaces de restauration",
      "Discothèque et espaces dédiés aux spectacles",
      "Soirées et événements thématiques",
      "Espaces de détente et de rencontres",
    ],
    boeingTag: "Concept signature",
    boeingTitle: "La Boate Boeing",
    boeingText:
      "Parmi les concepts les plus originaux annoncés figure la Boate Boeing, un espace festif aménagé autour d’un avion avec piste de danse, DJ, bar et espaces lounge.",
    tambabaTag: "Localisation",
    tambabaTitle: "Aux portes de Tambaba.",
    tambabaParagraphs: [
      "Le futur resort bénéficie d’une localisation privilégiée à proximité de Tambaba, l’une des plages naturistes les plus emblématiques du Brésil.",
      "Cette région du littoral de Paraíba est entourée de paysages tropicaux et de plages réputées telles que Coqueirinho, Tabatinga, Carapibus et Praia Bela. Le Villamor Tambaba Resort ambitionne ainsi d’associer une expérience haut de gamme à l’environnement naturel exceptionnel du Nordeste brésilien.",
    ],
    natureTag: "Engagements",
    natureTitle: "Luxe, nature & innovation.",
    natureParagraphs: [
      "Le projet prévoit différentes initiatives destinées à favoriser son intégration dans son environnement, notamment l’utilisation de l’énergie solaire, la récupération des eaux et des mesures de préservation de la végétation locale.",
      "L’objectif est de développer une destination moderne et innovante tout en conservant une relation privilégiée avec la nature qui entoure Tambaba.",
    ],
    videoTag: "Le projet en images",
    galleryTag: "La galerie",
    immoTag: "Opportunité immobilière",
    immoTitle: "Des appartements sont encore disponibles à la vente.",
    immoParagraphs: [
      "Le Villamor Tambaba Resort possède également une importante dimension immobilière. Des lots d’appartements sont encore disponibles à la vente au sein du projet, offrant la possibilité de devenir propriétaire dans cette future destination naturiste et libertine du Nordeste brésilien.",
      "Les disponibilités, catégories d’appartements, conditions d’acquisition et tarifs pouvant évoluer au fur et à mesure de l’avancement et de la commercialisation du projet, nous vous invitons à prendre directement contact avec Velvet Escapes pour obtenir les informations actualisées.",
      "Notre équipe pourra vous renseigner sur le projet et vous mettre en relation avec les interlocuteurs Villamor chargés de la commercialisation.",
    ],
    immoCta: "Contacter Velvet Escapes",
    partnerTag: "Velvet Escapes × Villamor",
    partnerTitle: "Un partenariat tourné vers l’avenir.",
    partnerParagraphs: [
      "Velvet Escapes accompagne le développement international de l’univers Villamor et participe à faire connaître cette future destination auprès des marchés européens et internationaux.",
      "Notre ambition est de créer un véritable pont entre les grandes destinations libertines et naturistes européennes et le Brésil, en faisant découvrir à notre communauté des lieux, des projets et des expériences d’exception.",
      "Le Villamor Tambaba Resort représente l’une des futures destinations que Velvet Escapes souhaite proposer à ses voyageurs à partir de son ouverture prévue fin 2027.",
    ],
    bannerTitle: "Luxe • Liberté • Nature • Expériences",
    bannerText:
      "Pour connaître les disponibilités, les tarifs et recevoir davantage d’informations sur le projet, n’hésitez pas à contacter Velvet Escapes.",
    contact: "Nous contacter",
    previous: "Destination précédente",
    next: "Destination suivante",
  },
  pt: {
    meta: "Paraíba • Brasil — Projeto em desenvolvimento",
    badge: "Abertura prevista para o fim de 2027",
    introTag: "O projeto",
    introTitle: "Um futuro destino de exceção no Brasil.",
    introParagraphs: [
      "Atualmente em desenvolvimento no estado da Paraíba, no Nordeste do Brasil, próximo à famosa praia naturista de Tambaba, o Villamor Tambaba Resort é um ambicioso projeto de resort de alto padrão dedicado ao universo naturista e liberal.",
      "Com abertura prevista para o fim de 2027, o Villamor Tambaba Resort pretende se tornar um novo destino internacional reunindo luxo, liberdade, natureza, bem-estar e experiências exclusivas no coração de um ambiente tropical excepcional.",
      "Apresentado por seus idealizadores como o primeiro resort nudista da América do Sul, o projeto está em fase de desenvolvimento e prevê a criação de um verdadeiro complexo turístico pensado como um destino completo.",
    ],
    libertyTag: "A experiência",
    libertyTitle: "Uma futura experiência pensada para a liberdade.",
    libertyLead:
      "O Villamor Tambaba Resort foi imaginado para ir muito além de um simples hotel. Na abertura, o complexo prevê diferentes espaços dedicados ao relaxamento, aos encontros, ao entretenimento e ao bem-estar, em um ambiente que privilegia a liberdade, a discrição, o respeito e a segurança.",
    features: [
      "Piscinas e piscina de borda infinita com vista para o mar",
      "Spa, sauna, espaço de bem-estar e academia",
      "Rooftop lounge",
      "Bares e espaços gastronômicos",
      "Discoteca e espaços dedicados a espetáculos",
      "Festas e eventos temáticos",
      "Espaços de relaxamento e encontros",
    ],
    boeingTag: "Conceito assinatura",
    boeingTitle: "A Boate Boeing",
    boeingText:
      "Entre os conceitos mais originais anunciados está a Boate Boeing, um espaço festivo montado em torno de um avião, com pista de dança, DJ, bar e espaços lounge.",
    tambabaTag: "Localização",
    tambabaTitle: "Às portas de Tambaba.",
    tambabaParagraphs: [
      "O futuro resort conta com uma localização privilegiada próxima a Tambaba, uma das praias naturistas mais emblemáticas do Brasil.",
      "Essa região do litoral da Paraíba é cercada por paisagens tropicais e praias famosas como Coqueirinho, Tabatinga, Carapibus e Praia Bela. O Villamor Tambaba Resort pretende assim unir uma experiência de alto padrão ao ambiente natural excepcional do Nordeste brasileiro.",
    ],
    natureTag: "Compromissos",
    natureTitle: "Luxo, natureza & inovação.",
    natureParagraphs: [
      "O projeto prevê diferentes iniciativas para favorecer sua integração ao meio ambiente, como o uso de energia solar, o reaproveitamento de água e medidas de preservação da vegetação local.",
      "O objetivo é desenvolver um destino moderno e inovador mantendo uma relação privilegiada com a natureza que envolve Tambaba.",
    ],
    videoTag: "O projeto em imagens",
    galleryTag: "A galeria",
    immoTag: "Oportunidade imobiliária",
    immoTitle: "Ainda há apartamentos disponíveis para venda.",
    immoParagraphs: [
      "O Villamor Tambaba Resort também possui uma importante dimensão imobiliária. Ainda há lotes de apartamentos disponíveis para venda dentro do projeto, oferecendo a possibilidade de se tornar proprietário neste futuro destino naturista e liberal do Nordeste brasileiro.",
      "Como as disponibilidades, categorias de apartamentos, condições de aquisição e preços podem evoluir conforme o avanço e a comercialização do projeto, convidamos você a entrar em contato diretamente com a Velvet Escapes para obter informações atualizadas.",
      "Nossa equipe poderá informá-lo sobre o projeto e colocá-lo em contato com os responsáveis Villamor pela comercialização.",
    ],
    immoCta: "Falar com a Velvet Escapes",
    partnerTag: "Velvet Escapes × Villamor",
    partnerTitle: "Uma parceria voltada para o futuro.",
    partnerParagraphs: [
      "A Velvet Escapes acompanha o desenvolvimento internacional do universo Villamor e participa da divulgação deste futuro destino junto aos mercados europeus e internacionais.",
      "Nossa ambição é criar uma verdadeira ponte entre os grandes destinos liberais e naturistas europeus e o Brasil, apresentando à nossa comunidade lugares, projetos e experiências de exceção.",
      "O Villamor Tambaba Resort representa um dos futuros destinos que a Velvet Escapes deseja propor aos seus viajantes a partir de sua abertura prevista para o fim de 2027.",
    ],
    bannerTitle: "Luxo • Liberdade • Natureza • Experiências",
    bannerText:
      "Para conhecer as disponibilidades, os preços e receber mais informações sobre o projeto, não hesite em contatar a Velvet Escapes.",
    contact: "Fale conosco",
    previous: "Destino anterior",
    next: "Próximo destino",
  },
  en: {
    meta: "Paraíba • Brazil — Project under development",
    badge: "Opening planned for late 2027",
    introTag: "The project",
    introTitle: "A future destination of exception in Brazil.",
    introParagraphs: [
      "Currently under development in the state of Paraíba, in Brazil’s Nordeste, close to the famous naturist beach of Tambaba, the Villamor Tambaba Resort is an ambitious high-end resort project devoted to the naturist and libertine universe.",
      "With an opening planned for late 2027, the Villamor Tambaba Resort aims to become a new international destination bringing together luxury, freedom, nature, well-being and exclusive experiences in the heart of an exceptional tropical environment.",
      "Presented by its developers as the first nudist resort in South America, the project is currently in its development phase and plans the creation of a genuine tourist complex designed as a destination in its own right.",
    ],
    libertyTag: "The experience",
    libertyTitle: "A future experience designed for freedom.",
    libertyLead:
      "The Villamor Tambaba Resort was imagined to go far beyond a simple hotel. Upon opening, the complex plans to offer a range of spaces devoted to relaxation, encounters, entertainment and well-being, in an environment that prioritises freedom, discretion, respect and safety.",
    features: [
      "Pools and an infinity pool overlooking the sea",
      "Spa, sauna, wellness area and gym",
      "Rooftop lounge",
      "Bars and dining spaces",
      "Nightclub and dedicated show spaces",
      "Themed parties and events",
      "Relaxation and social spaces",
    ],
    boeingTag: "Signature concept",
    boeingTitle: "The Boate Boeing",
    boeingText:
      "Among the most original concepts announced is the Boate Boeing, a festive space built around an aircraft with a dance floor, DJ, bar and lounge areas.",
    tambabaTag: "Location",
    tambabaTitle: "At the gates of Tambaba.",
    tambabaParagraphs: [
      "The future resort enjoys a privileged location close to Tambaba, one of Brazil’s most iconic naturist beaches.",
      "This stretch of the Paraíba coast is surrounded by tropical landscapes and renowned beaches such as Coqueirinho, Tabatinga, Carapibus and Praia Bela. The Villamor Tambaba Resort thus aims to pair a high-end experience with the exceptional natural environment of Brazil’s Nordeste.",
    ],
    natureTag: "Commitments",
    natureTitle: "Luxury, nature & innovation.",
    natureParagraphs: [
      "The project plans several initiatives to help it blend into its environment, including the use of solar energy, water recovery and measures to preserve the local vegetation.",
      "The goal is to develop a modern, innovative destination while keeping a privileged relationship with the nature surrounding Tambaba.",
    ],
    videoTag: "The project in pictures",
    galleryTag: "The gallery",
    immoTag: "Real-estate opportunity",
    immoTitle: "Apartments are still available for sale.",
    immoParagraphs: [
      "The Villamor Tambaba Resort also has a significant real-estate dimension. Apartment lots are still available for sale within the project, offering the chance to become an owner in this future naturist and libertine destination of Brazil’s Nordeste.",
      "As availability, apartment categories, purchase conditions and prices may evolve as the project progresses and is marketed, we invite you to contact Velvet Escapes directly for up-to-date information.",
      "Our team will inform you about the project and put you in touch with the Villamor representatives in charge of sales.",
    ],
    immoCta: "Contact Velvet Escapes",
    partnerTag: "Velvet Escapes × Villamor",
    partnerTitle: "A partnership focused on the future.",
    partnerParagraphs: [
      "Velvet Escapes supports the international development of the Villamor universe and helps introduce this future destination to European and international markets.",
      "Our ambition is to build a genuine bridge between Europe’s great libertine and naturist destinations and Brazil, letting our community discover exceptional places, projects and experiences.",
      "The Villamor Tambaba Resort is one of the future destinations Velvet Escapes intends to offer its travellers from its planned opening in late 2027.",
    ],
    bannerTitle: "Luxury • Freedom • Nature • Experiences",
    bannerText:
      "To learn about availability and prices, or to receive more information about the project, do not hesitate to contact Velvet Escapes.",
    contact: "Contact us",
    previous: "Previous destination",
    next: "Next destination",
  },
};

export default function VillamorTambaba({ locale }) {
  const text = copy[locale] || copy.fr;
  const revealRef = useReveal();
  const [activeExpIndex, setActiveExpIndex] = useState(1);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  useEffect(() => {
    if (!isVideoModalOpen) return;
    const onKeyDown = (event) => {
      event.key === "Escape" && setIsVideoModalOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isVideoModalOpen]);

  return (
    <main ref={revealRef} className="bg-[#faf8f5] text-[#141414]">
      {/* =========================================================================
          HERO SECTION (Inspired by Home.jsx Luxury Editorial Magazine Cover)
         ========================================================================= */}
      <section className="relative h-[100dvh] min-h-[640px] w-full overflow-hidden bg-[#0c1f1e]">
        {/* Background Cover Image with subtle zoom */}
        <img
          src={`${BASE}/photo-05.jpg`}
          alt="Villamor Tambaba Resort"
          className="animate-hero-zoom absolute inset-0 h-full w-full object-cover filter brightness-[0.72] scale-105"
        />

        {/* Ambient Dark & Gradient Overlays matching Home.jsx */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-black/35 to-[#0c1f1e] z-10" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(12,31,30,0.55)_100%)] z-10" />

        {/* Hero Left-aligned Content Container */}
        <div className="relative z-20 flex h-full flex-col items-start justify-center px-8 sm:px-14 lg:px-20 xl:px-24 text-left max-w-[1600px] mx-auto w-full pt-28 pb-20">
          {/* Eyebrow & Brand Logo */}
          <div className="animate-appeared flex flex-wrap items-center gap-3">
            <img
              src={`${BASE}/logo-dark.jpg`}
              alt="Villamor Tambaba Resort"
              className="h-9 w-9 rounded-md object-cover border border-[#c5a059]/50 shadow-md"
            />
            <p className="eyebrow text-[10px] sm:text-[11px] tracking-[0.32em] text-[#c5a059] uppercase font-medium">
              {text.meta}
            </p>
          </div>

          {/* Title */}
          <h1 className="animate-appeared a-delay-1 mt-6 max-w-4xl font-display text-3xl sm:text-5xl lg:text-6xl leading-[1.15] text-white tracking-tight text-balance">
            Villamor Tambaba Resort
          </h1>

          {/* Gold Gradient Line */}
          <div className="animate-appeared a-delay-2 my-5 h-[1px] w-24 bg-gradient-to-r from-[#c5a059] via-[#a58a52] to-transparent" />

          {/* Badge */}
          <div className="animate-appeared a-delay-2 mb-6">
            <span className="rounded-full border border-[#c5a059]/40 bg-white/5 px-4 py-1.5 text-[9.5px] font-medium tracking-[0.22em] uppercase text-[#e8d5ac] backdrop-blur-md inline-flex items-center gap-2">
              <span className="text-[#c5a059]">✦</span>
              <span>{text.badge}</span>
            </span>
          </div>

          {/* Action CTAs */}
          <div className="animate-appeared a-delay-3 flex flex-wrap items-center justify-start gap-4">
            <button
              type="button"
              onClick={openContact}
              className="btn-gold rounded-lg h-12 px-7 text-[11px] font-medium tracking-[0.2em] uppercase inline-flex items-center justify-center gap-2 shadow-[0_10px_30px_-5px_rgba(197,160,89,0.35)] hover:scale-105 transition-all"
            >
              <span>{text.contact}</span>
              <span className="text-xs">✦</span>
            </button>
          </div>
        </div>

        {/* Scroll Down Indicator */}
        <div className="animate-appeared a-delay-4 absolute inset-x-0 bottom-6 z-20 flex justify-center">
          <svg
            width="18"
            height="26"
            viewBox="0 0 18 26"
            fill="none"
            className="animate-bounce text-[#c5a059]"
          >
            <path d="M2 16l7 7 7-7M9 22V1" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </div>
      </section>

      {/* =========================================================================
          EDITORIAL INTRO SECTION (Matching Home.jsx Layout)
         ========================================================================= */}
      <section className="bg-white px-8 sm:px-14 lg:px-20 xl:px-24 py-20 sm:py-32">
        <div className="mx-auto flex max-w-[1600px] flex-col items-center text-center">
          <div className="flex items-center gap-3" data-reveal>
            <span className="font-display text-xs tracking-[0.3em] text-[#a58a52] uppercase">
              Villamor Tambaba
            </span>
            <span className="h-px w-8 bg-[#a58a52]" />
            <p className="eyebrow text-[10px] text-[#3c3c3c]">
              {text.introTag}
            </p>
          </div>

          <h2
            data-reveal
            className="mt-6 max-w-4xl font-display text-3xl sm:text-5xl lg:text-5xl leading-[1.18] text-[#141414] font-light text-balance"
          >
            {text.introTitle}
          </h2>

          <div data-reveal className="my-6 h-[1px] w-20 bg-gradient-to-r from-transparent via-[#c5a059] to-transparent" />

          <div className="mt-4 max-w-3xl space-y-6 text-center">
            {text.introParagraphs.map((paragraph, index) => (
              <p
                key={index}
                data-reveal
                className="text-base sm:text-lg font-light leading-8 text-[#3c3c3c]"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          VIDEO SHOWCASE SECTION — POSTER CARD WITH POPUP MODAL (Refined Mockup Layout)
         ========================================================================= */}
      <section className="bg-white px-8 sm:px-14 lg:px-20 xl:px-24 pb-24 sm:pb-36 relative overflow-hidden">
        <div className="mx-auto max-w-[1200px] relative z-10">
          {/* Header Section */}
          <div className="flex flex-col items-center text-center mb-30" data-reveal>
            <span className="eyebrow text-[10px] sm:text-[14px] tracking-[0.32em] text-[#c5a059] uppercase font-medium">
              {text.videoTag}
            </span>
            <div className="mt-3 h-[1px] w-16 bg-[#c5a059]" />
          </div>

          {/* Graphic Container with Vert-Petrol Shapes & Outline Typography */}
          <div className="relative mx-auto max-w-3xl sm:max-w-4xl py-6 px-4">
            {/* Top-Left Horizontal Watermark Text */}
            <span
              className="pointer-events-none select-none absolute -top-19 -left-2 font-serif text-6xl sm:text-8xl font-normal italic text-transparent z-0 hidden sm:block"
              style={{
                WebkitTextStroke: '1px #c5a059',
              }}
            >
              villamor
            </span>

            {/* Right Vertical Rotated Watermark Text (Matching Mockup "lives") */}
            <span className="pointer-events-none select-none absolute -bottom-1 -right-21 font-display text-6xl sm:text-8xl text-transparent font-light z-0 hidden sm:block [writing-mode:vertical-rl]" style={{
                WebkitTextStroke: '1px #c5a059',
              }}>
              tambaba
            </span>

            {/* Top-Left Vert-Petrol Shape (4 corners rounded) */}
            <div className="pointer-events-none absolute -top-4 -left-4 sm:-top-6 sm:-left-6 h-44 w-44 sm:h-60 sm:w-60 rounded-3xl bg-[#0c1f1e]/70 shadow-lg z-0" />

            {/* Bottom-Right Vert-Petrol Shape (Bottom-left & bottom-right rounded ONLY) */}
            <div className="pointer-events-none absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 h-36 w-36 sm:h-48 sm:w-48 rounded-b-3xl bg-[#0c1f1e]/70 shadow-lg z-0" />

            {/* Poster Card Container (Reduced Size & Reduced Border Radius) */}
            <div
              data-reveal
              onClick={() => setIsVideoModalOpen(true)}
              className="group relative z-10 mx-auto aspect-video cursor-pointer overflow-hidden rounded-xl sm:rounded-2xl border border-[#e4e0d7] bg-[#0c1f1e] shadow-2xl transition-all duration-500 hover:scale-[1.01] hover:shadow-[0_25px_60px_-15px_rgba(12,31,30,0.4)]"
            >
              {/* Poster Image */}
              <img
                src={`${BASE}/photo-01.jpg`}
                alt="Villamor Tambaba Resort Video Showcase"
                className="img-zoom h-full w-full object-cover filter brightness-[0.82] transition-all duration-700 group-hover:brightness-95"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/15" />

              {/* Central Circular Play Button */}
              <div className="absolute inset-0 m-auto flex h-14 w-14 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-[#c5a059] text-white shadow-xl ">
                <svg
                  className="h-6 w-6 sm:h-9 sm:w-9 translate-x-0.5 fill-current"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>

              {/* Poster Card Title & Action Button */}
              <div className="absolute bottom-5 left-5 right-5 sm:bottom-8 sm:left-8 sm:right-8 flex items-end justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/40 px-3.5 py-1 text-[9px] uppercase tracking-[0.2em] text-[#c5a059] backdrop-blur-md">
                    <span>✦</span>
                    <span>Présentation Cinématographique</span>
                  </span>
                  <h3 className="mt-1.5 font-display text-xl sm:text-3xl text-white font-light">
                    Le Resort en mouvement
                  </h3>
                </div>

                <div className="hidden sm:inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs text-white backdrop-blur-md group-hover:bg-[#c5a059] transition-all">
                  <span>Visionner</span>
                  <span className="text-xs">▶</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          POPUP VIDEO MODAL WINDOW — FULLSCREEN SECTION WITH BLUR & PADDING
         ========================================================================= */}
      {isVideoModalOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 lg:p-12 transition-all duration-300 animate-fadeIn"
          role="dialog"
          aria-modal="true"
        >
          <div>
              <div
                
                onClick={() => setIsVideoModalOpen(false)}
                style={{position:'absolute', background:'black', borderRadius:'50%', zIndex:5, top:'50px', right:'50px', display:'flex', alignItems:'center', textAlign:'center', color:'white', padding:'5px 11px', cursor:'pointer'}}
              >
               ✕
              </div>
            </div>
          {/* Fullscreen Backdrop Overlay with 3px Blur (Matching Contact Modal) */}
          <div
            className="absolute inset-0 backdrop-blur-[3px] transition-opacity cursor-pointer"
            onClick={() => setIsVideoModalOpen(false)}
          />

          {/* Modal Container in Center with Outer Margins */}
          <div className="relative z-10 w-full max-w-4xl overflow-hidden rounded-[10px]]  border border-[#c5a059]/40 ring-1 ring-white/10" style={{borderRadius:'15px'}}>
            {/* Modal Header Bar */}
            

            {/* Video Player in Center */}
            <div className="relative aspect-video w-full bg-black">
              <video
                className="h-full w-full object-cover"
                poster={`${BASE}/photo-01.jpg`}
                controls
                autoPlay
                playsInline
              >
                <source src={`${BASE}/video-1.mp4`} type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          THE EXPERIENCE — 3D INTERACTIVE GALLERY COLLECTION CAROUSEL
         ========================================================================= */}
      <section className="bg-[#f5f3ee] border-y border-[#e8e5de] px-8 sm:px-14 lg:px-20 xl:px-24 py-20 sm:py-28 overflow-hidden">
        <div className="mx-auto max-w-[1600px]">
          {/* Header Layout: Title on Left, Description & Pill Button on Right */}
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 flex flex-col items-start" data-reveal>
              <span className="eyebrow text-[10px] sm:text-[11px] tracking-[0.32em] text-[#c5a059] uppercase font-medium">
                {text.libertyTag}
              </span>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-5xl leading-[1.12] text-[#141414] tracking-tight pl-5 pt-10">
                Une future expérience <br />
                <span className="font-serif italic font-normal text-[#c5a059] text-3xl sm:text-4xl lg:text-4xl pl-10">
                  pensée pour la liberté
                </span>
              </h2>
            </div>

            <div className="lg:col-span-5 flex flex-col items-start text-left" data-reveal>
              <p className="text-sm sm:text-base font-light leading-relaxed text-[#555] max-w-md text-left">
                {text.libertyLead}
              </p>
              <button
                type="button"
                onClick={openContact}
                className="mt-6 btn-gold rounded-full h-11 px-8 text-[10.5px] font-medium tracking-[0.18em] uppercase inline-flex items-center justify-center gap-2 shadow-md hover:scale-105 transition-all"
              >
                <span>Explorer la collection</span>
                <span className="text-xs">✦</span>
              </button>
            </div>
          </div>

          {/* 3D Perspective Coverflow Gallery - 3 Cards Side-by-Side in Arc */}
          <div className="mt-14 relative flex flex-col items-center justify-center w-full" data-reveal>
            {/* Active Card Title & Category Header (Above Center Card) */}
            <div className="mb-8 text-center min-h-[56px] flex flex-col items-center justify-center transition-all duration-300">
              <h3 className="font-display text-2xl sm:text-3xl text-[#141414] font-medium tracking-tight">
                {experienceItems[activeExpIndex].title}
              </h3>
              <p className="eyebrow text-[10px] tracking-[0.25em] text-[#c5a059] uppercase mt-1">
                {experienceItems[activeExpIndex].category}
              </p>
            </div>

            {/* 3D Curved Arc Container displaying all 3 cards horizontally side-by-side */}
            <div className="relative flex items-center justify-center w-full max-w-5xl px-2 py-4 gap-4 sm:gap-6 lg:gap-8 [perspective:1200px]">
              {experienceItems.map((item, idx) => {
                const offset = idx - activeExpIndex;
                const isActive = idx === activeExpIndex;

                let transformStyle = "";
                let shadowClass = "";

                if (isActive) {
                  // Center card: facing straight, slightly scaled & elevated
                  transformStyle = "rotateY(0deg) scale(1.04) translateZ(20px)";
                  shadowClass = "border-2 border-[#c5a059] ring-4 ring-[#c5a059]/20 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.3)] z-30";
                } else if (offset < 0) {
                  // Left card: tilted inward ~16deg
                  transformStyle = "rotateY(16deg) scale(0.9) translateZ(-20px)";
                  shadowClass = "border border-[#e4e0d7] shadow-xl opacity-85 hover:opacity-100 z-10";
                } else {
                  // Right card: tilted inward ~-16deg
                  transformStyle = "rotateY(-16deg) scale(0.9) translateZ(-20px)";
                  shadowClass = "border border-[#e4e0d7] shadow-xl opacity-85 hover:opacity-100 z-10";
                }

                return (
                  <div
                    key={item.id}
                    onClick={() => setActiveExpIndex(idx)}
                    className="cursor-pointer transition-all duration-500 ease-out flex-1 max-w-[260px] sm:max-w-[300px] md:max-w-[340px] select-none"
                    style={{
                      transform: transformStyle,
                      transformStyle: "preserve-3d",
                    }}
                  >
                    <div
                      className={`w-full aspect-[3/4] overflow-hidden rounded-3xl transition-all duration-500 bg-white ${shadowClass}`}
                    >
                      <img
                        src={item.src}
                        alt={item.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Controls: Arrows + Dots */}
            <div className="mt-10 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => setActiveExpIndex((prev) => (prev > 0 ? prev - 1 : experienceItems.length - 1))}
                aria-label="Previous card"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#e4e0d7] bg-white text-[#141414] shadow-xs hover:border-[#c5a059] hover:text-[#c5a059] transition-all active:scale-95"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
              </button>

              <div className="flex items-center gap-2 px-3">
                {experienceItems.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveExpIndex(i)}
                    className={`h-2 rounded-full transition-all duration-300 ${i === activeExpIndex ? "w-8 bg-[#c5a059]" : "w-2 bg-[#e4e0d7] hover:bg-[#c5a059]/60"
                      }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => setActiveExpIndex((prev) => (prev < experienceItems.length - 1 ? prev + 1 : 0))}
                aria-label="Next card"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[#c5a059] text-white shadow-md hover:bg-[#b08e49] transition-all active:scale-95"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Key Amenities Framed List */}
          <div className="mx-auto mt-16 max-w-4xl" data-reveal>
            <div className="grid gap-4 sm:grid-cols-2">
              {text.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-4 rounded-2xl border border-[#e4e0d7] bg-white p-5 shadow-xs transition-all duration-300 hover:border-[#c5a059] hover:shadow-md"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f7f5f0] text-xs font-semibold text-[#c5a059]">
                    ✦
                  </span>
                  <span className="font-display text-base text-[#141414] font-light sm:text-lg">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SIGNATURE CONCEPT — BOATE BOEING
         ========================================================================= */}
      <section className="bg-[#0c1f1e] px-8 sm:px-14 lg:px-20 xl:px-24 py-24 text-white relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(197,160,89,0.12)_100%)] z-10" />

        <div className="relative z-20 mx-auto max-w-[1600px]">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div data-reveal className="group order-2 overflow-hidden rounded-2xl border border-white/15 shadow-2xl lg:order-1">
              <img
                src={`${BASE}/photo-03.jpg`}
                alt="Boate Boeing — Villamor Tambaba Resort"
                loading="lazy"
                className="img-zoom h-auto w-full object-cover"
              />
            </div>
            <div data-reveal className="order-1 lg:order-2">
              <p className="eyebrow text-[10px] text-[#c5a059] uppercase tracking-[0.25em] font-medium">
                {text.boeingTag}
              </p>
              <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.15] text-white font-light text-balance">
                {text.boeingTitle}
              </h2>
              <div className="my-5 h-[1px] w-16 bg-[#c5a059]" />
              <p className="text-base font-light leading-8 text-white/80 sm:text-lg">
                {text.boeingText}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          LOCATION — AUX PORTES DE TAMBABA
         ========================================================================= */}
      <section className="bg-white px-8 sm:px-14 lg:px-20 xl:px-24 py-24 sm:py-28">
        <div className="mx-auto max-w-[1600px]">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div data-reveal>
              <p className="eyebrow text-[10px] text-[#c5a059] uppercase tracking-[0.25em] font-medium">
                {text.tambabaTag}
              </p>
              <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.15] text-[#141414] font-light text-balance">
                {text.tambabaTitle}
              </h2>
              <div className="my-5 h-[1px] w-16 bg-[#c5a059]" />
              <div className="space-y-5">
                {text.tambabaParagraphs.map((paragraph, index) => (
                  <p key={index} className="text-base font-light leading-8 text-[#3c3c3c]">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
            <div data-reveal className="group overflow-hidden rounded-2xl border border-[#e4e0d7] shadow-xl">
              <img
                src={`${BASE}/photo-01.jpg`}
                alt="Jardins tropicaux du Villamor Tambaba Resort"
                loading="lazy"
                className="img-zoom h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          ENGAGEMENTS — LUXE, NATURE & INNOVATION
         ========================================================================= */}
      <section className="bg-[#f7f5f0] border-y border-[#e8e5de] px-8 sm:px-14 lg:px-20 xl:px-24 py-24 sm:py-28">
        <div className="mx-auto max-w-[1600px]">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div data-reveal className="group order-2 overflow-hidden rounded-2xl border border-[#e4e0d7] shadow-xl lg:order-1">
              <img
                src={`${BASE}/photo-15.jpg`}
                alt="Espace nature du Villamor Tambaba Resort"
                loading="lazy"
                className="img-zoom h-auto w-full object-cover"
              />
            </div>
            <div data-reveal className="order-1 lg:order-2">
              <p className="eyebrow text-[10px] text-[#c5a059] uppercase tracking-[0.25em] font-medium">
                {text.natureTag}
              </p>
              <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.15] text-[#141414] font-light text-balance">
                {text.natureTitle}
              </h2>
              <div className="my-5 h-[1px] w-16 bg-[#c5a059]" />
              <div className="space-y-5">
                {text.natureParagraphs.map((paragraph, index) => (
                  <p key={index} className="text-base font-light leading-8 text-[#3c3c3c]">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          GALLERY SECTION — ELEGANT BENTO MOSAIC (Inspired by Reference Image 5)
         ========================================================================= */}
      <section className="bg-white px-8 sm:px-14 lg:px-20 xl:px-24 py-24 sm:py-32 overflow-hidden">
        <div className="mx-auto max-w-[1600px]">
          {/* Header */}
          <div className="flex flex-col items-center text-center mb-16" data-reveal>
            <span className="eyebrow text-[10px] sm:text-[11px] tracking-[0.32em] text-[#c5a059] uppercase font-medium">
              {text.galleryTag}
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl lg:text-5xl leading-[1.18] text-[#141414] font-light text-balance">
              Explorez l'univers Villamor
            </h2>
            <div className="mt-4 h-[1px] w-20 bg-gradient-to-r from-transparent via-[#c5a059] to-transparent" />
          </div>

          {/* Dynamic 5-Column Wave Bento Layout (Matching Reference Image 5) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 items-center">
            {/* Column 1 (Left): Stacked small rounded cards */}
            <div className="flex flex-col gap-4 sm:gap-6">
              <div data-reveal className="group overflow-hidden rounded-3xl border border-[#e4e0d7] shadow-md aspect-[4/5]">
                <img src={photos[0]} alt="Villamor Tambaba 1" loading="lazy" className="img-zoom h-full w-full object-cover" />
              </div>
              <div data-reveal className="group overflow-hidden rounded-3xl border border-[#e4e0d7] shadow-md aspect-[4/5]">
                <img src={photos[1]} alt="Villamor Tambaba 2" loading="lazy" className="img-zoom h-full w-full object-cover" />
              </div>
            </div>

            {/* Column 2 (Mid-Left): Tall portrait card */}
            <div className="flex flex-col gap-4 sm:gap-6 sm:-mt-6">
              <div data-reveal className="group overflow-hidden rounded-3xl border border-[#e4e0d7] shadow-lg aspect-[3/5]">
                <img src={photos[2]} alt="Villamor Tambaba 3" loading="lazy" className="img-zoom h-full w-full object-cover" />
              </div>
              <div data-reveal className="group overflow-hidden rounded-3xl border border-[#e4e0d7] shadow-md aspect-[4/5]">
                <img src={photos[3]} alt="Villamor Tambaba 4" loading="lazy" className="img-zoom h-full w-full object-cover" />
              </div>
            </div>

            {/* Column 3 (Center): Tallest central image */}
            <div className="flex flex-col gap-4 sm:gap-6 sm:-mt-12">
              <div data-reveal className="group overflow-hidden rounded-3xl border-2 border-[#c5a059]/60 ring-4 ring-[#c5a059]/15 shadow-2xl aspect-[3/6]">
                <img src={photos[4]} alt="Villamor Tambaba 5" loading="lazy" className="img-zoom h-full w-full object-cover" />
              </div>
              <div data-reveal className="group overflow-hidden rounded-3xl border border-[#e4e0d7] shadow-md aspect-[4/5]">
                <img src={photos[5]} alt="Villamor Tambaba 6" loading="lazy" className="img-zoom h-full w-full object-cover" />
              </div>
            </div>

            {/* Column 4 (Mid-Right): Tall portrait card */}
            <div className="flex flex-col gap-4 sm:gap-6 sm:-mt-6">
              <div data-reveal className="group overflow-hidden rounded-3xl border border-[#e4e0d7] shadow-lg aspect-[3/5]">
                <img src={photos[6]} alt="Villamor Tambaba 7" loading="lazy" className="img-zoom h-full w-full object-cover" />
              </div>
              <div data-reveal className="group overflow-hidden rounded-3xl border border-[#e4e0d7] shadow-md aspect-[4/5]">
                <img src={photos[7]} alt="Villamor Tambaba 8" loading="lazy" className="img-zoom h-full w-full object-cover" />
              </div>
            </div>

            {/* Column 5 (Right): Stacked small rounded cards */}
            <div className="flex flex-col gap-4 sm:gap-6">
              <div data-reveal className="group overflow-hidden rounded-3xl border border-[#e4e0d7] shadow-md aspect-[4/5]">
                <img src={photos[8]} alt="Villamor Tambaba 9" loading="lazy" className="img-zoom h-full w-full object-cover" />
              </div>
              <div data-reveal className="group overflow-hidden rounded-3xl border border-[#e4e0d7] shadow-md aspect-[4/5]">
                <img src={photos[9]} alt="Villamor Tambaba 10" loading="lazy" className="img-zoom h-full w-full object-cover" />
              </div>
            </div>
          </div>

          {/* Secondary Grid Row for remaining gallery photos */}
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-5 gap-4 sm:gap-6">
            {photos.slice(10, 15).map((photo, i) => (
              <div key={photo} data-reveal className="group overflow-hidden rounded-3xl border border-[#e4e0d7] shadow-md aspect-[4/3]">
                <img src={photo} alt={`Villamor Tambaba ${i + 11}`} loading="lazy" className="img-zoom h-full w-full object-cover" />
              </div>
            ))}
          </div>

          {/* Text Banner under gallery matching Image 5 */}
          <div className="mt-16 text-center" data-reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#e4e0d7] bg-[#f7f5f0] px-5 py-2 text-xs uppercase tracking-[0.22em] text-[#a58a52]">
              <span>✦</span>
              <span>Galerie Éphémère</span>
            </span>
            <h3 className="mt-4 font-display text-2xl sm:text-4xl text-[#141414] font-light">
              Une immersion visuelle au cœur de Tambaba
            </h3>
          </div>
        </div>
        <div className="grid items-center gap-12 lg:grid-cols-12 mt-30">
          {/* Left Column: Text Content & Title */}
          <div className="lg:col-span-5 flex flex-col items-start" data-reveal>
            <span className="eyebrow text-[10px] sm:text-[11px] tracking-[0.32em] text-[#c5a059] uppercase font-medium">
              Expérience Vidéo
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.18] text-[#141414] font-light">
              Le resort en vidéo
            </h2>
            <div className="my-5 h-[1px] w-16 bg-[#c5a059]" />
            <p className="text-base font-light leading-relaxed text-[#555]">
              Découvrez les premières séquences immersives et l’atmosphère unique prévues pour le Villamor Tambaba Resort. Une vision architecturale d'exception bordée par l'océan Atlantique.
            </p>
            <button
              type="button"
              onClick={openContact}
              className="mt-8 btn-gold rounded-full h-11 px-8 text-[10.5px] font-medium tracking-[0.18em] uppercase inline-flex items-center justify-center gap-2 shadow-md hover:scale-105 transition-all"
            >
              <span>Demander la présentation</span>
              <span className="text-xs">✦</span>
            </button>
          </div>

          {/* Right Column: Full Video Player */}
          <div className="lg:col-span-7" data-reveal>
            <div className="overflow-hidden rounded-3xl border border-[#e4e0d7] bg-[#0c1f1e] shadow-2xl ring-1 ring-black/5">
              <video
                className="h-auto w-full aspect-video object-cover"
                poster={`${BASE}/photo-07.jpg`}
                controls
                playsInline
                preload="metadata"
              >
                <source src={`${BASE}/video-2.mp4`} type="video/mp4" />
              </video>
            </div>
          </div>
        </div>

      </section>

      {/* =========================================================================
          REAL ESTATE OPPORTUNITY
         ========================================================================= */}
      <section className="bg-[#0c1f1e] px-8 sm:px-14 lg:px-20 xl:px-24 py-24 text-white relative overflow-hidden border-t border-[#c5a059]/30">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(197,160,89,0.12)_100%)] z-10" />

        <div className="relative z-20 mx-auto flex max-w-4xl flex-col items-center text-center">
          <p data-reveal className="eyebrow text-[10px] text-[#c5a059] uppercase tracking-[0.25em] font-medium">
            {text.immoTag}
          </p>
          <h2
            data-reveal
            className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.2] text-white font-light text-balance"
          >
            {text.immoTitle}
          </h2>
          <div data-reveal className="my-6 h-[1px] w-20 bg-gradient-to-r from-transparent via-[#c5a059] to-transparent" />
          <div className="space-y-6 max-w-3xl">
            {text.immoParagraphs.map((paragraph, index) => (
              <p
                key={index}
                data-reveal
                className="text-base font-light leading-8 text-white/80 sm:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </div>
          <button
            type="button"
            onClick={openContact}
            data-reveal
            className="btn-gold rounded-lg h-12 px-8 text-[11px] font-medium tracking-[0.2em] uppercase inline-flex items-center justify-center gap-2 shadow-[0_10px_30px_-5px_rgba(197,160,89,0.35)] hover:scale-105 transition-all mt-10"
          >
            <span>{text.immoCta}</span>
            <span className="text-xs">✦</span>
          </button>
        </div>
      </section>

      {/* =========================================================================
          PARTNERSHIP SECTION
         ========================================================================= */}
      <section className="bg-white px-8 sm:px-14 lg:px-20 xl:px-24 py-24 sm:py-28">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <span data-reveal className="eyebrow text-[10px] text-[#c5a059] uppercase tracking-[0.25em] font-medium">
            {text.partnerTag}
          </span>
          <h2
            data-reveal
            className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.2] text-[#141414] font-light text-balance"
          >
            {text.partnerTitle}
          </h2>
          <div data-reveal className="mt-8 flex items-center justify-center gap-8">
            <img
              src="/public_html/velvet-logo.jpg"
              alt="Velvet Escapes"
              className="h-16 w-16 rounded-full object-cover shadow-md border border-[#c5a059]/40 sm:h-20 sm:w-20"
            />
            <span className="font-display text-2xl text-[#c5a059]">×</span>
            <img
              src={`${BASE}/logo-square.jpg`}
              alt="Villamor Tambaba Resort"
              className="h-16 w-16 object-contain rounded-xl shadow-md border border-[#c5a059]/40 sm:h-20 sm:w-20"
            />
          </div>
          <div className="mt-8 space-y-6 max-w-3xl">
            {text.partnerParagraphs.map((paragraph, index) => (
              <p
                key={index}
                data-reveal
                className="text-base font-light leading-8 text-[#3c3c3c] sm:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          BANNER CALL TO ACTION
         ========================================================================= */}
      <section className="relative overflow-hidden">
        <img
          src={`${BASE}/photo-06.jpg`}
          alt="Villamor Tambaba Resort"
          className="absolute inset-0 h-full w-full object-cover filter brightness-[0.6]"
        />

        <div className="pointer-events-none absolute inset-0 bg-black/40 z-10" />
        <div className="relative z-20 flex min-h-[60vh] flex-col items-center justify-center px-8 sm:px-14 lg:px-20 xl:px-24 py-24 text-center">
          <h2
            data-reveal
            className="max-w-3xl font-display text-3xl sm:text-5xl lg:text-6xl leading-[1.2] text-white font-light text-balance"
          >
            {text.bannerTitle}
          </h2>
          <p data-reveal className="mt-6 max-w-2xl text-base font-light leading-8 text-white/85 sm:text-lg">
            {text.bannerText}
          </p>
          <button
            type="button"
            onClick={openContact}
            data-reveal
            className="btn-gold rounded-lg h-12 px-8 text-[11px] font-medium tracking-[0.2em] uppercase inline-flex items-center justify-center gap-2 shadow-[0_10px_30px_-5px_rgba(197,160,89,0.35)] hover:scale-105 transition-all mt-10"
          >
            <span>{text.contact}</span>
            <span className="text-xs">✦</span>
          </button>
        </div>
      </section>

      {/* =========================================================================
          BOTTOM PREV / NEXT NAVIGATION
         ========================================================================= */}
      <section className="bg-white px-8 sm:px-14 lg:px-20 xl:px-24 py-16">
        <nav className="mx-auto max-w-[1600px] grid gap-6 sm:grid-cols-2">
          <Link
            to="/villamor-prime"
            className="group flex flex-col items-center justify-center text-center rounded-2xl border border-[#e4e0d7] bg-[#fcfbf9] p-8 shadow-xs transition-all duration-500 hover:border-[#c5a059] hover:bg-white hover:shadow-xl hover:-translate-y-1"
          >
            <span className="eyebrow text-[9.5px] font-semibold uppercase tracking-[0.26em] text-[#c5a059] flex items-center justify-center gap-2">
              <span>←</span>
              <span>{text.previous}</span>
            </span>
            <span className="mt-4 font-display text-2xl sm:text-3xl text-[#141414] font-light transition-colors group-hover:text-[#c5a059]">
              Villamor Prime
            </span>
          </Link>
          <Link
            to="/cap-dagde-2027"
            className="group flex flex-col items-center justify-center text-center rounded-2xl border border-[#e4e0d7] bg-[#fcfbf9] p-8 shadow-xs transition-all duration-500 hover:border-[#c5a059] hover:bg-white hover:shadow-xl hover:-translate-y-1"
          >
            <span className="eyebrow text-[9.5px] font-semibold uppercase tracking-[0.26em] text-[#c5a059] flex items-center justify-center gap-2">
              <span>{text.next}</span>
              <span>→</span>
            </span>
            <span className="mt-4 font-display text-2xl sm:text-3xl text-[#141414] font-light transition-colors group-hover:text-[#c5a059]">
              Cap d’Agde 2027
            </span>
          </Link>
        </nav>
      </section>
    </main>
  );
}
