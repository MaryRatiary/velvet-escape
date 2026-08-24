import { useRef, useState, useEffect, useMemo } from "react";
import { useReveal } from "../hooks/useReveal";
import { Link } from "react-router-dom";
import { openContact } from "../lib/contact";
import { motion, AnimatePresence } from "motion/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import TiltedCard from "../components/TiltedCard";
import SplitText from "../components/SplitText";
import ScrollStack, { ScrollStackItem } from "../components/ScrollStack";
import GlareHover from "../components/GlareHover";
import ImageCarousel from "../components/ImageCarousel";

gsap.registerPlugin(ScrollTrigger);

const BASE = "/public_html/villamor-tambaba";

// Photo gallery array
const photos = Array.from({ length: 15 }, (_, i) => `${BASE}/photo-${String(i + 1).padStart(2, "0")}.jpg`);

// Nombre d'images affichées par groupe dans le ScrollStack
const GROUP_SIZE = 5;

// Tailwind utility constants
const IMG_HOVER_ZOOM =
  "transform-gpu backface-hidden will-change-transform [transform:translateZ(0)] transition-transform duration-700 ease-out";

const copy = {
  fr: {
    meta: "Paraíba • Brésil — Projet en développement",
    badge: "Ouverture prévue fin 2027",
    introTag: "Le projet",
    introTitle: "Une future destination d'exception au Brésil.",
    introParagraphs: [
      "Actuellement en cours de développement dans l'État de Paraíba, dans le Nordeste du Brésil, à proximité de la célèbre plage naturiste de Tambaba, le Villamor Tambaba Resort est un ambitieux projet de resort haut de gamme consacré à l'univers naturiste et libertin.",
      "Avec une ouverture prévue pour la fin de l'année 2027, le Villamor Tambaba Resort ambitionne de devenir une nouvelle destination internationale réunissant luxe, liberté, nature, bien-être et expériences exclusives au cœur d'un environnement tropical exceptionnel.",
      "Présenté par ses promoteurs comme le premier resort nudiste d'Amérique du Sud, le projet est actuellement en phase de développement et prévoit la création d'un véritable complexe touristique pensé comme une destination à part entière.",
    ],
    libertyTag: "L'expérience",
    libertyTitle: "Une future expérience pensée pour la liberté.",
    libertyLead:
      "Le Villamor Tambaba Resort a été imaginé pour aller bien au-delà d'un simple établissement hôtelier. À son ouverture, le complexe prévoit de proposer différents espaces consacrés à la détente, aux rencontres, au divertissement et au bien-être, dans un environnement privilégiant la liberté, la discrétion, le respect et la sécurité.",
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
      "Parmi les concepts les plus originaux annoncés figure la Boate Boeing, un espace festif aménagé autour d'un avion avec piste de danse, DJ, bar et espaces lounge.",
    tambabaTag: "Localisation",
    tambabaTitle: "Aux portes de Tambaba.",
    tambabaParagraphs: [
      "Le futur resort bénéficie d'une localisation privilégiée à proximité de Tambaba, l'une des plages naturistes les plus emblématiques du Brésil.",
      "Cette région du littoral de Paraíba est entourée de paysages tropicaux et de plages réputées telles que Coqueirinho, Tabatinga, Carapibus et Praia Bela. Le Villamor Tambaba Resort ambitionne ainsi d'associer une expérience haut de gamme à l'environnement naturel exceptionnel du Nordeste brésilien.",
    ],
    natureTag: "Engagements",
    natureTitle: "Luxe, nature & innovation.",
    natureParagraphs: [
      "Le projet prévoit différentes initiatives destinées à favoriser son intégration dans son environnement, notamment l'utilisation de l'énergie solaire, la récupération des eaux et des mesures de préservation de la végétation locale.",
      "L'objectif est de développer une destination moderne et innovante tout en conservant une relation privilégiée avec la nature qui entoure Tambaba.",
    ],
    videoTag: "Le projet en images",
    galleryTag: "La galerie",
    immoTag: "Opportunité immobilière",
    immoTitle: "Des appartements sont encore disponibles à la vente.",
    immoParagraphs: [
      "Le Villamor Tambaba Resort possède également une importante dimension immobilière. Des lots d'appartements sont encore disponibles à la vente au sein du projet, offrant la possibilité de devenir propriétaire dans cette future destination naturiste et libertine du Nordeste brésilien.",
      "Les disponibilités, catégories d'appartements, conditions d'acquisition et tarifs pouvant évoluer au fur et à mesure de l'avancement et de la commercialisation du projet, nous vous invitons à prendre directement contact avec Velvet Escapes pour obtenir les informations actualisées.",
      "Notre équipe pourra vous renseigner sur le projet et vous mettre en relation avec les interlocuteurs Villamor chargés de la commercialisation.",
    ],
    immoCta: "Contacter Velvet Escapes",
    partnerTag: "Velvet Escapes × Villamor",
    partnerTitle: "Un partenariat tourné vers l'avenir.",
    partnerParagraphs: [
      "Velvet Escapes accompagne le développement international de l'univers Villamor et participe à faire connaître cette future destination auprès des marchés européens et internationaux.",
      "Notre ambition est de créer un véritable pont entre les grandes destinations libertines et naturistes européennes et le Brésil, en faisant découvrir à notre communauté des lieux, des projets et des expériences d'exception.",
      "Le Villamor Tambaba Resort représente l'une des futures destinations que Velvet Escapes souhaite proposer à ses voyageurs à partir de son ouverture prévue fin 2027.",
    ],
    bannerTitle: "Luxe • Liberté • Nature • Expériences",
    bannerText:
      "Pour connaître les disponibilités, les tarifs et recevoir davantage d'informations sur le projet, n'hésitez pas à contacter Velvet Escapes.",
    contact: "Nous contacter",
    previous: "Destination précédente",
    next: "Destination suivante",
    groupLabel: "Groupe",
    prevGroup: "Groupe précédent",
    nextGroup: "Groupe suivant",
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
    groupLabel: "Grupo",
    prevGroup: "Grupo anterior",
    nextGroup: "Próximo grupo",
  },
  en: {
    meta: "Paraíba • Brazil — Project under development",
    badge: "Opening planned for late 2027",
    introTag: "The project",
    introTitle: "A future destination of exception in Brazil.",
    introParagraphs: [
      "Currently under development in the state of Paraíba, in Brazil's Nordeste, close to the famous naturist beach of Tambaba, the Villamor Tambaba Resort is an ambitious high-end resort project devoted to the naturist and libertine universe.",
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
      "The future resort enjoys a privileged location close to Tambaba, one of Brazil's most iconic naturist beaches.",
      "This stretch of the Paraíba coast is surrounded by tropical landscapes and renowned beaches such as Coqueirinho, Tabatinga, Carapibus and Praia Bela. The Villamor Tambaba Resort thus aims to pair a high-end experience with the exceptional natural environment of Brazil's Nordeste.",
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
      "The Villamor Tambaba Resort also has a significant real-estate dimension. Apartment lots are still available for sale within the project, offering the chance to become an owner in this future naturist and libertine destination of Brazil's Nordeste.",
      "As availability, apartment categories, purchase conditions and prices may evolve as the project progresses and is marketed, we invite you to contact Velvet Escapes directly for up-to-date information.",
      "Our team will inform you about the project and put you in touch with the Villamor representatives in charge of sales.",
    ],
    immoCta: "Contact Velvet Escapes",
    partnerTag: "Velvet Escapes × Villamor",
    partnerTitle: "A partnership focused on the future.",
    partnerParagraphs: [
      "Velvet Escapes supports the international development of the Villamor universe and helps introduce this future destination to European and international markets.",
      "Our ambition is to build a genuine bridge between Europe's great libertine and naturist destinations and Brazil, letting our community discover exceptional places, projects and experiences.",
      "The Villamor Tambaba Resort is one of the future destinations Velvet Escapes intends to offer its travellers from its planned opening in late 2027.",
    ],
    bannerTitle: "Luxury • Freedom • Nature • Experiences",
    bannerText:
      "To learn about availability and prices, or to receive more information about the project, do not hesitate to contact Velvet Escapes.",
    contact: "Contact us",
    previous: "Previous destination",
    next: "Next destination",
    groupLabel: "Group",
    prevGroup: "Previous group",
    nextGroup: "Next group",
  },
};

export default function VillamorTambaba({ locale }) {
  const text = copy[locale] || copy.fr;
  const revealRef = useReveal();

  // --- Galerie ScrollStack paginée par groupes de 5 images, avec transition slide ---
  const photoGroups = useMemo(() => {
    const groups = [];
    for (let i = 0; i < photos.length; i += GROUP_SIZE) {
      groups.push(photos.slice(i, i + GROUP_SIZE));
    }
    return groups;
  }, []);
  const totalGroups = photoGroups.length;
  const [activeGroup, setActiveGroup] = useState(0);
  const [direction, setDirection] = useState(0);

  const handlePrevGroup = () => {
    if (activeGroup === 0) return;
    setDirection(-1);
    setActiveGroup((prev) => prev - 1);
  };

  const handleNextGroup = () => {
    if (activeGroup === totalGroups - 1) return;
    setDirection(1);
    setActiveGroup((prev) => prev + 1);
  };

  useEffect(() => {
    const refreshTimeout = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 500);
    return () => window.clearTimeout(refreshTimeout);
  }, [activeGroup]);

  return (
    <main ref={revealRef} className="bg-white text-[#141414]">
      {/* HERO SECTION */}
      <section className="relative min-h-[85dvh] md:min-h-[100dvh] overflow-hidden rounded-b-[2.5rem] sm:rounded-b-[3rem] bg-[#0c1f1e] flex items-center px-4 sm:px-8 py-16 md:py-24">
        <img
          src={`${BASE}/photo-05.jpg`}
          alt="Villamor Tambaba Resort"
          className="absolute inset-0 h-full w-full object-cover blur-2xl scale-110 opacity-25 pointer-events-none"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />

        <div className="relative z-10 mx-auto max-w-5xl w-full flex flex-col items-center justify-center text-center px-4">
          <img
            src={`${BASE}/logo-dark.jpg`}
            alt="Villamor Tambaba Resort"
            className="animate-appeared a-delay-1 h-20 w-20 sm:h-24 sm:w-24 rounded-sm object-cover shadow-[0_10px_30px_-12px_rgba(0,0,0,0.6)]"
          />
          <h1 className="animate-appeared a-delay-2 mt-6 sm:mt-8 max-w-4xl font-display text-4xl sm:text-6xl lg:text-7xl leading-[1.08] tracking-tight text-white text-balance">
            Villamor Tambaba Resort
          </h1>
          <p className="animate-appeared a-delay-3 mt-4 sm:mt-6 eyebrow text-[10px] sm:text-[11px] tracking-[0.28em] text-white/80">
            {text.meta}
          </p>
          <span className="animate-appeared a-delay-3 mt-4 inline-flex items-center gap-2 rounded-full border border-[#a58a52]/50 bg-white/10 px-4 py-2 backdrop-blur-md text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.24em] text-[#e8d5ac]">
            {text.badge}
          </span>

          <div className="animate-appeared a-delay-4 mt-8 sm:mt-10 flex items-center gap-3">
            <button
              type="button"
              onClick={openContact}
              className="rounded-full bg-[#c5a880] px-6 py-3 sm:px-8 sm:py-3.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#141414] transition-all duration-500 hover:bg-white hover:-translate-y-1.5 hover:scale-[1.015] min-h-[44px] inline-flex items-center justify-center shadow-lg"
            >
              {text.contact}
            </button>
          </div>
        </div>

        <div className="animate-appeared a-delay-4 absolute inset-x-0 bottom-6 sm:bottom-8 flex justify-center">
          <svg width="18" height="26" viewBox="0 0 18 26" fill="none" className="animate-bounce text-white/80">
            <path d="M2 16l7 7 7-7M9 22V1" stroke="currentColor" strokeWidth="1" />
          </svg>
        </div>
      </section>

      {/* INTRODUCTION SECTION */}
      <section className="border-b border-[#141414]/8 bg-white px-4 py-16 sm:px-6 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-4xl">
          <div className="flex flex-col items-center text-center mb-12" data-reveal>
            <p className="eyebrow text-[10px] font-semibold uppercase tracking-[0.28em] text-[#a58a52]">
              {text.introTag}
            </p>
            <h2 className="mt-6 sm:mt-8 font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.15] tracking-tight text-[#141414] text-balance">
              {text.introTitle}
            </h2>
            <div className="mt-8 h-px w-14 bg-[#a58a52]" />
          </div>

          <div className="space-y-6 sm:space-y-8">
            {text.introParagraphs.map((paragraph, index) => (
              <p
                key={index}
                data-reveal
                className="text-[15px] sm:text-base font-light leading-8 text-[#3c3c3c]"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* VIDEO SECTION 1 */}
      <section className="bg-white px-4 py-16 sm:px-6 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col items-center text-center mb-12" data-reveal>
            <p className="eyebrow text-[10px] font-semibold uppercase tracking-[0.28em] text-[#a58a52]">
              {text.videoTag}
            </p>
          </div>

          <div data-reveal className="flex justify-center">
            <TiltedCard
              containerWidth="100%"
              containerHeight="360px"
              imageWidth="100%"
              imageHeight="360px"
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
                poster={`${BASE}/photo-01.jpg`}
                className="absolute top-0 left-0 w-full h-full object-cover rounded-[15px] will-change-transform [transform:translateZ(0)] shadow-2xl border border-white/15"
              >
                <source src={`${BASE}/video-1.mp4`} type="video/mp4" />
              </motion.video>
            </TiltedCard>
          </div>
        </div>
      </section>

      {/* EXPERIENCE SECTION - ALIGNEMENT CENTRÉ + LISTE EN BAS AU CENTRE */}
      <section className="bg-[#f7f5f0] px-4 py-16 sm:px-6 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-7xl">

          {/* Bloc supérieur : Texte à gauche & Carrousel 3D à droite */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center justify-between mb-16 lg:mb-24">

            {/* Colonne gauche : Titre & Paragraphe */}
            <div data-reveal className="flex flex-col items-start text-left">
              <p className="eyebrow text-[10px] font-semibold uppercase tracking-[0.28em] text-[#a58a52]">
                {text.libertyTag}
              </p>
              <h2 className="mt-4 sm:mt-6 font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.15] tracking-tight text-[#141414] text-balance">
                {text.libertyTitle}
              </h2>
              <div className="mt-6 h-px w-14 bg-[#a58a52]" />

              <p className="mt-6 text-[15px] sm:text-base font-light leading-8 text-[#3c3c3c]">
                {text.libertyLead}
              </p>
            </div>

            {/* Colonne droite : Carrousel 3D avec flèches externes */}
            <div data-reveal className="flex justify-center w-full">
              <ImageCarousel
                items={[
                  { src: `${BASE}/photo-06.jpg`, alt: "Rooftop lounge Villamor Tambaba Resort" },
                  { src: `${BASE}/photo-08.jpg`, alt: "Piscines Villamor Tambaba Resort" },
                  { src: `${BASE}/photo-09.jpg`, alt: "Restaurant Villamor Tambaba Resort" },
                ]}
                baseWidth={500}
                loop={false}
              />
            </div>

          </div>

          {/* Bloc inférieur : Liste des caractéristiques */}
          <div className="mx-auto max-w-3xl mt-8 sm:mt-10 flex flex-col gap-3 sm:gap-3.5" data-reveal>
            {text.features.map((feature) => (
              <div
                key={feature}
                className="group relative flex items-center justify-between rounded-2xl border border-[#141414]/8 bg-white px-4 py-4 sm:px-8 sm:py-5.5 text-center transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:scale-[1.015] hover:border-[#a58a52]/50 hover:bg-[#fcfbf9] hover:shadow-[0_20px_45px_-15px_rgba(165,138,82,0.2)] cursor-default min-w-0"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#a58a52] opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:scale-125 shrink-0" />

                <span className="font-display text-lg sm:text-xl md:text-[22px] text-[#141414] transition-all duration-500 group-hover:translate-x-1 group-hover:text-[#a58a52] break-words text-center px-2 min-w-0 flex-1">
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

      {/* BOEING SECTION */}
      <section className="bg-[#0c1f1e] px-4 py-16 sm:px-6 sm:py-24 lg:py-32 text-white">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div data-reveal className="group order-2 lg:order-1 overflow-hidden rounded-[1.5rem] border border-white/10">
              <img
                src={`${BASE}/photo-03.jpg`}
                alt="Boate Boeing — Villamor Tambaba Resort"
                loading="lazy"
                className={`h-auto w-full object-cover ${IMG_HOVER_ZOOM} group-hover:scale-105`}
              />
            </div>
            <div data-reveal className="order-1 lg:order-2">
              <p className="eyebrow text-[10px] font-semibold uppercase tracking-[0.28em] text-[#a58a52]">
                {text.boeingTag}
              </p>
              <h2 className="mt-6 sm:mt-8 font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.15] tracking-tight text-white text-balance">
                {text.boeingTitle}
              </h2>
              <div className="mt-6 h-px w-12 bg-[#a58a52]" />
              <p className="mt-8 text-[15px] sm:text-base font-light leading-8 text-white/75">
                {text.boeingText}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LOCATION SECTION */}
      <section className="bg-white px-4 py-16 sm:px-6 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div data-reveal>
              <p className="eyebrow text-[10px] font-semibold uppercase tracking-[0.28em] text-[#a58a52]">
                {text.tambabaTag}
              </p>
              <h2 className="mt-6 sm:mt-8 font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.15] tracking-tight text-[#141414] text-balance">
                {text.tambabaTitle}
              </h2>
              <div className="mt-6 h-px w-12 bg-[#a58a52]" />
              <div className="mt-8 space-y-6">
                {text.tambabaParagraphs.map((paragraph, index) => (
                  <p key={index} className="text-[15px] sm:text-base font-light leading-8 text-[#3c3c3c]">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
            <div data-reveal className="group overflow-hidden rounded-[1.5rem] border border-[#141414]/8">
              <img
                src={`${BASE}/photo-01.jpg`}
                alt="Jardins tropicaux du Villamor Tambaba Resort"
                loading="lazy"
                className={`h-auto w-full object-cover ${IMG_HOVER_ZOOM} group-hover:scale-105`}
              />
            </div>
          </div>
        </div>
      </section>

      {/* NATURE & SUSTAINABILITY SECTION */}
      <section className="bg-[#f7f5f0] px-4 py-16 sm:px-6 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div data-reveal className="group order-2 lg:order-1 overflow-hidden rounded-[1.5rem] border border-[#141414]/8">
              <img
                src={`${BASE}/photo-15.jpg`}
                alt="Espace nature du Villamor Tambaba Resort"
                loading="lazy"
                className={`h-auto w-full object-cover ${IMG_HOVER_ZOOM} group-hover:scale-105`}
              />
            </div>
            <div data-reveal className="order-1 lg:order-2">
              <p className="eyebrow text-[10px] font-semibold uppercase tracking-[0.28em] text-[#a58a52]">
                {text.natureTag}
              </p>
              <h2 className="mt-6 sm:mt-8 font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.15] tracking-tight text-[#141414] text-balance">
                {text.natureTitle}
              </h2>
              <div className="mt-6 h-px w-12 bg-[#a58a52]" />
              <div className="mt-8 space-y-6">
                {text.natureParagraphs.map((paragraph, index) => (
                  <p key={index} className="text-[15px] sm:text-base font-light leading-8 text-[#3c3c3c]">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MOSAIC GALLERY SECTION (STYLE SCROLL STACK) — Navigation séparée au-dessus */}
      <section className="relative bg-[#f7f5f0] px-4 py-16 sm:px-6 sm:py-24 lg:py-28 overflow-hidden">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-col items-center text-center" data-reveal>
            <p className="eyebrow text-[10px] font-semibold uppercase tracking-[0.28em] text-[#a58a52]">
              {text.galleryTag}
            </p>

            <h2 className="mt-3 font-display text-2xl sm:text-3xl md:text-4xl text-[#141414]">
              Villamor Tambaba Resort
            </h2>

            <div className="mt-6 h-px w-14 bg-[#a58a52]" />
          </div>

          {/* Barre de navigation fixe au-dessus du ScrollStack */}
          <div className="mt-8 mb-6 flex items-center justify-center gap-6" data-reveal>
            <button
              type="button"
              onClick={handlePrevGroup}
              disabled={activeGroup === 0}
              aria-label={text.prevGroup}
              className="w-11 h-11 bg-[#141414] text-white hover:bg-[#a58a52] transition-all rounded-full shadow-lg flex items-center justify-center disabled:opacity-20 disabled:pointer-events-none"
            >
              ←
            </button>

            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#a58a52]">
              {text.groupLabel} {String(activeGroup + 1).padStart(2, "0")} / {String(totalGroups).padStart(2, "0")}
            </span>

            <button
              type="button"
              onClick={handleNextGroup}
              disabled={activeGroup === totalGroups - 1}
              aria-label={text.nextGroup}
              className="w-11 h-11 bg-[#141414] text-white hover:bg-[#a58a52] transition-all rounded-full shadow-lg flex items-center justify-center disabled:opacity-20 disabled:pointer-events-none"
            >
              →
            </button>
          </div>

          {/* Galerie ScrollStack */}
          <div className="w-full overflow-hidden" data-reveal>
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={activeGroup}
                custom={direction}
                initial={{ opacity: 0, x: direction >= 0 ? 50 : -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction >= 0 ? -50 : 50 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <ScrollStack useWindowScroll={true}>
                  {photoGroups[activeGroup].map((tile, localIndex) => {
                    const globalIndex = activeGroup * GROUP_SIZE + localIndex;

                    return (
                      <ScrollStackItem key={`villamor-mosaic-${globalIndex}`}>
                        <div className="pointer-events-none relative h-full w-full overflow-hidden">
                          <img
                            src={tile}
                            alt={`Villamor Tambaba Resort — ${text.galleryTag} ${globalIndex + 1}`}
                            loading="lazy"
                            className={`pointer-events-none h-full w-full object-cover ${IMG_HOVER_ZOOM} group-hover:scale-105`}
                          />

                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/0 to-black/15" />

                          <div className="pointer-events-none absolute inset-0 bg-black/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                          {/* Badge image */}
                          <div className="pointer-events-none absolute left-4 top-4 sm:left-6 sm:top-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/30 px-3 py-1 sm:px-4 sm:py-1.5 text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.22em] text-white backdrop-blur-md">
                            {String(globalIndex + 1).padStart(2, "0")} / {text.galleryTag}
                          </div>

                          {/* Bandeau inférieur */}
                          <div className="pointer-events-none absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6 flex items-end justify-between gap-4">
                            <span className="font-display text-xl sm:text-2xl md:text-3xl leading-tight text-white">
                              Villamor Tambaba Resort
                            </span>

                            <span className="hidden shrink-0 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[10px] font-medium tracking-[0.18em] text-white/85 backdrop-blur-md sm:inline-block">
                              {String(globalIndex + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
                            </span>
                          </div>
                        </div>
                      </ScrollStackItem>
                    );
                  })}
                </ScrollStack>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* REAL ESTATE OPPORTUNITY SECTION */}
      <section className="bg-[#0c1f1e] px-4 py-16 sm:px-6 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <div data-reveal className="mx-auto max-w-4xl mb-12">
            <GlareHover
              width="100%"
              height="auto"
              background="rgba(165, 138, 82, 0.15)"
              borderRadius="2.5rem"
              borderColor="rgba(165, 138, 82, 0.3)"
              glareColor="#ffffff"
              glareOpacity={0.4}
              glareAngle={-35}
              glareSize={300}
              transitionDuration={700}
              className="p-8 sm:p-12 lg:p-16 text-center text-white rounded-[2.5rem] backdrop-blur-sm"
            >
              <p className="eyebrow text-[10px] font-semibold uppercase tracking-[0.28em] text-[#a58a52] mb-4">
                {text.immoTag}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.15] tracking-tight text-white text-balance">
                {text.immoTitle}
              </h2>
            </GlareHover>
          </div>

          <div className="mx-auto max-w-4xl space-y-8">
            {text.immoParagraphs.map((paragraph, index) => (
              <p
                key={index}
                data-reveal
                className="text-[15px] sm:text-base font-light leading-8 text-white/75 text-center"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div data-reveal className="mt-12 sm:mt-16 flex justify-center">
            <button
              type="button"
              onClick={openContact}
              className="rounded-full bg-[#c5a880] px-8 py-3 sm:px-10 sm:py-4 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#141414] transition-all duration-500 hover:bg-white hover:-translate-y-1.5 hover:scale-[1.015] min-h-[44px] inline-flex items-center justify-center shadow-lg"
            >
              {text.immoCta}
            </button>
          </div>
        </div>
      </section>

      {/* PARTNERSHIP SECTION */}
      <section className="bg-white px-4 py-16 sm:px-6 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-12" data-reveal>
            <p className="eyebrow text-[10px] font-semibold uppercase tracking-[0.28em] text-[#a58a52]">
              {text.partnerTag}
            </p>
            <h2 className="mt-6 sm:mt-8 font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.15] tracking-tight text-[#141414] text-balance">
              {text.partnerTitle}
            </h2>
            <div className="mt-8 h-px w-14 bg-[#a58a52] mx-auto" />
          </div>

          <div data-reveal className="mt-10 sm:mt-12 flex items-center justify-center gap-6 sm:gap-8 mb-12">
            <img
              src="/public_html/velvet-logo.jpg"
              alt="Velvet Escapes"
              className="h-16 w-16 sm:h-20 sm:w-20 rounded-full object-cover shadow-lg"
            />
            <span className="font-display text-2xl sm:text-3xl text-[#a58a52]">×</span>
            <img
              src={`${BASE}/logo-square.jpg`}
              alt="Villamor Tambaba Resort"
              className="h-16 w-16 sm:h-20 sm:w-20 object-contain"
            />
          </div>

          <div className="space-y-8">
            {text.partnerParagraphs.map((paragraph, index) => (
              <p
                key={index}
                data-reveal
                className="text-[15px] sm:text-base font-light leading-8 text-[#3c3c3c] text-center"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* BANNER CTA SECTION */}
      <section className="relative overflow-hidden px-4 py-16 sm:px-6 sm:py-24 lg:py-32">
        <img
          src={`${BASE}/photo-06.jpg`}
          alt="Villamor Tambaba Resort"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-black/25 to-black/60" />

        <div className="relative mx-auto max-w-5xl flex flex-col items-center text-center">
          <h2
            data-reveal
            className="max-w-3xl font-display text-3xl sm:text-5xl lg:text-6xl leading-[1.15] tracking-tight text-white text-balance"
          >
            {text.bannerTitle}
          </h2>
          <p data-reveal className="mt-6 sm:mt-8 max-w-2xl text-[15px] sm:text-base font-light leading-8 text-white/80">
            {text.bannerText}
          </p>
          <button
            type="button"
            onClick={openContact}
            data-reveal
            className="mt-10 sm:mt-12 rounded-full bg-[#c5a880] px-8 py-3 sm:px-10 sm:py-4 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#141414] transition-all duration-500 hover:bg-white hover:-translate-y-1.5 hover:scale-[1.015] min-h-[44px] inline-flex items-center justify-center shadow-lg"
          >
            {text.contact}
          </button>
        </div>
      </section>

      {/* NAVIGATION SECTION */}
      <nav className="grid gap-3 bg-white px-4 pb-6 sm:px-6 sm:pb-8 sm:grid-cols-2 sm:gap-4">
        <Link
          to="/villamor-prime"
          className="group flex flex-col items-center gap-2.5 sm:gap-3 rounded-[1.5rem] sm:rounded-[1.75rem] border border-[#141414]/8 px-4 py-10 sm:px-6 sm:py-14 text-center transition-all duration-500 hover:bg-[#f7f5f0] hover:-translate-y-1 hover:scale-[1.015] min-w-0 w-full"
        >
          <span className="eyebrow text-[9px] font-semibold uppercase tracking-[0.24em] text-[#a58a52]">
            {"← "}
            {text.previous}
          </span>
          <span className="font-display text-xl sm:text-2xl md:text-3xl text-[#141414] transition-colors duration-300 group-hover:text-[#a58a52] break-words text-center max-w-full">
            Villamor Prime
          </span>
        </Link>
        <Link
          to="/cap-dagde-2027"
          className="group flex flex-col items-center gap-2.5 sm:gap-3 rounded-[1.5rem] sm:rounded-[1.75rem] border border-[#141414]/8 px-4 py-10 sm:px-6 sm:py-14 text-center transition-all duration-500 hover:bg-[#f7f5f0] hover:-translate-y-1 hover:scale-[1.015] min-w-0 w-full"
        >
          <span className="eyebrow text-[9px] font-semibold uppercase tracking-[0.24em] text-[#a58a52]">
            {text.next}
            {" →"}
          </span>
          <span className="font-display text-xl sm:text-2xl md:text-3xl text-[#141414] transition-colors duration-300 group-hover:text-[#a58a52] break-words text-center max-w-full">
            Cap d'Agde 2027
          </span>
        </Link>
      </nav>
    </main>
  );
}