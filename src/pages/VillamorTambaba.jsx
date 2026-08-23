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
  return (
    <main ref={useReveal()} className="text-[#141414]">
      <section className="relative h-[60dvh] min-h-[420px] overflow-hidden bg-[#0c1f1e] md:h-[100dvh] md:min-h-[560px]">
        <img
          src={`${BASE}/photo-05.jpg`}
          alt="Villamor Tambaba Resort"
          className="animate-hero-zoom absolute inset-0 h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-black/35" />
        <div className="relative flex h-full flex-col items-center justify-center px-6 text-center max-md:-translate-y-8">
          <img
            src={`${BASE}/logo-dark.jpg`}
            alt="Villamor Tambaba Resort"
            className="animate-appeared a-delay-1 h-20 w-20 rounded-sm object-cover shadow-[0_10px_30px_-12px_rgba(0,0,0,0.6)] sm:h-24 sm:w-24"
          />
          <h1 className="animate-appeared a-delay-2 mt-7 max-w-4xl font-display text-4xl leading-[1.1] text-white sm:text-6xl lg:text-7xl text-balance">
            Villamor Tambaba Resort
          </h1>
          <p className="animate-appeared a-delay-3 eyebrow mt-6 text-[10px] text-white/85 sm:text-[11px]">
            {text.meta}
          </p>
          <span className="animate-appeared a-delay-3 eyebrow mt-4 rounded-full border border-[#a58a52] px-4 py-2 text-[9px] text-[#e8d5ac]">
            {text.badge}
          </span>
          <button
            type="button"
            onClick={openContact}
            className="animate-appeared a-delay-4 btn-outline-light mt-10"
          >
            {text.contact}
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
            {text.introTag}
          </p>
          <h2
            data-reveal
            className="mt-8 font-display text-4xl leading-[1.18] text-[#141414] sm:text-5xl text-balance"
          >
            {text.introTitle}
          </h2>
          <div className="mt-9 space-y-6 text-left sm:text-center">
            {text.introParagraphs.map((paragraph, index) => (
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
      <section className="bg-white px-6 pb-24 sm:pb-32">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-col items-center text-center" data-reveal>
            <p className="eyebrow text-[10px] text-[#a58a52]">{text.videoTag}</p>
          </div>
          <div data-reveal className="mt-10 overflow-hidden bg-[#0c1f1e]">
            <video
              className="h-auto w-full"
              poster={`${BASE}/photo-01.jpg`}
              controls
              playsInline
              preload="metadata"
            >
              <source src={`${BASE}/video-1.mp4`} type="video/mp4" />
            </video>
          </div>
        </div>
      </section>
      <section className="bg-[#f7f5f0] px-6 py-24 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <p data-reveal className="eyebrow text-[10px] text-[#3c3c3c]">
              {text.libertyTag}
            </p>
            <h2
              data-reveal
              className="mt-8 font-display text-3xl leading-[1.2] text-[#141414] sm:text-4xl text-balance"
            >
              {text.libertyTitle}
            </h2>
            <p
              data-reveal
              className="mt-8 text-[15px] font-light leading-8 text-[#3c3c3c] sm:text-base"
            >
              {text.libertyLead}
            </p>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-3 sm:gap-6">
            {[
              { src: `${BASE}/photo-06.jpg`, alt: "Rooftop lounge Villamor Tambaba Resort" },
              { src: `${BASE}/photo-08.jpg`, alt: "Piscines Villamor Tambaba Resort" },
              { src: `${BASE}/photo-09.jpg`, alt: "Restaurant Villamor Tambaba Resort" },
            ].map((img) => (
              <div key={img.src} data-reveal className="group overflow-hidden">
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="img-zoom aspect-[4/3] w-full object-cover"
                />
              </div>
            ))}
          </div>
          <div className="mx-auto mt-14 max-w-3xl" data-reveal>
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
      <section className="bg-[#0c1f1e] px-6 py-24 text-white sm:py-28">
        <div className="mx-auto max-w-5xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div data-reveal className="group order-2 overflow-hidden lg:order-1">
              <img
                src={`${BASE}/photo-03.jpg`}
                alt="Boate Boeing — Villamor Tambaba Resort"
                loading="lazy"
                className="img-zoom h-auto w-full object-cover"
              />
            </div>
            <div data-reveal className="order-1 lg:order-2">
              <p className="eyebrow text-[10px] text-[#a58a52]">{text.boeingTag}</p>
              <h2 className="mt-6 font-display text-3xl leading-[1.15] text-white sm:text-4xl text-balance">
                {text.boeingTitle}
              </h2>
              <p className="mt-6 text-[15px] font-light leading-8 text-white/70">
                {text.boeingText}
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-white px-6 py-24 sm:py-28">
        <div className="mx-auto max-w-5xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div data-reveal>
              <p className="eyebrow text-[10px] text-[#a58a52]">{text.tambabaTag}</p>
              <h2 className="mt-6 font-display text-3xl leading-[1.15] text-[#141414] sm:text-4xl text-balance">
                {text.tambabaTitle}
              </h2>
              <div className="mt-6 space-y-5">
                {text.tambabaParagraphs.map((paragraph, index) => (
                  <p key={index} className="text-[15px] font-light leading-8 text-[#3c3c3c]">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
            <div data-reveal className="group overflow-hidden">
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
      <section className="bg-[#f7f5f0] px-6 py-24 sm:py-28">
        <div className="mx-auto max-w-5xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div data-reveal className="group order-2 overflow-hidden lg:order-1">
              <img
                src={`${BASE}/photo-15.jpg`}
                alt="Espace nature du Villamor Tambaba Resort"
                loading="lazy"
                className="img-zoom h-auto w-full object-cover"
              />
            </div>
            <div data-reveal className="order-1 lg:order-2">
              <p className="eyebrow text-[10px] text-[#a58a52]">{text.natureTag}</p>
              <h2 className="mt-6 font-display text-3xl leading-[1.15] text-[#141414] sm:text-4xl text-balance">
                {text.natureTitle}
              </h2>
              <div className="mt-6 space-y-5">
                {text.natureParagraphs.map((paragraph, index) => (
                  <p key={index} className="text-[15px] font-light leading-8 text-[#3c3c3c]">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-white px-6 py-24 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col items-center text-center" data-reveal>
            <p className="eyebrow text-[10px] text-[#a58a52]">{text.galleryTag}</p>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-3 [grid-auto-rows:150px] sm:gap-4 sm:[grid-auto-rows:190px] md:grid-cols-6 md:[grid-auto-rows:220px] lg:[grid-auto-rows:260px]">
            {photos.map((tile, index) => (
              <div
                key={tile}
                data-reveal
                className={`group overflow-hidden ${gridSpans[index % gridSpans.length]}`}
              >
                <img
                  src={tile}
                  alt={`Villamor Tambaba Resort ${index + 1}`}
                  loading="lazy"
                  className="img-zoom h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
          <div data-reveal className="mt-10 overflow-hidden bg-[#0c1f1e]">
            <video
              className="h-auto w-full"
              poster={`${BASE}/photo-07.jpg`}
              controls
              playsInline
              preload="metadata"
            >
              <source src={`${BASE}/video-2.mp4`} type="video/mp4" />
            </video>
          </div>
        </div>
      </section>
      <section className="bg-[#0c1f1e] px-6 py-24 text-white sm:py-28">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <p data-reveal className="eyebrow text-[10px] text-[#a58a52]">
            {text.immoTag}
          </p>
          <h2
            data-reveal
            className="mt-8 font-display text-3xl leading-[1.2] text-white sm:text-4xl text-balance"
          >
            {text.immoTitle}
          </h2>
          <div className="mt-9 space-y-6">
            {text.immoParagraphs.map((paragraph, index) => (
              <p
                key={index}
                data-reveal
                className="text-[15px] font-light leading-8 text-white/70 sm:text-base"
              >
                {paragraph}
              </p>
            ))}
          </div>
          <button type="button" onClick={openContact} data-reveal className="btn-filled-light mt-12">
            {text.immoCta}
          </button>
        </div>
      </section>
      <section className="bg-white px-6 py-24 sm:py-28">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <p data-reveal className="eyebrow text-[10px] text-[#a58a52]">
            {text.partnerTag}
          </p>
          <h2
            data-reveal
            className="mt-8 font-display text-3xl leading-[1.2] text-[#141414] sm:text-4xl text-balance"
          >
            {text.partnerTitle}
          </h2>
          <div data-reveal className="mt-10 flex items-center gap-8">
            <img
              src="/public_html/velvet-logo.jpg"
              alt="Velvet Escapes"
              className="h-16 w-16 rounded-full object-cover sm:h-20 sm:w-20"
            />
            <span className="font-display text-2xl text-[#a58a52]">×</span>
            <img
              src={`${BASE}/logo-square.jpg`}
              alt="Villamor Tambaba Resort"
              className="h-16 w-16 object-contain sm:h-20 sm:w-20"
            />
          </div>
          <div className="mt-10 space-y-6">
            {text.partnerParagraphs.map((paragraph, index) => (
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
      <section className="relative overflow-hidden">
        <img
          src={`${BASE}/photo-06.jpg`}
          alt="Villamor Tambaba Resort"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="pointer-events-none absolute inset-0 bg-black/45" />
        <div className="relative flex min-h-[60vh] flex-col items-center justify-center px-6 py-24 text-center">
          <h2
            data-reveal
            className="max-w-3xl font-display text-3xl leading-[1.2] text-white sm:text-5xl text-balance"
          >
            {text.bannerTitle}
          </h2>
          <p data-reveal className="mt-7 max-w-2xl text-[15px] font-light leading-8 text-white/80">
            {text.bannerText}
          </p>
          <button
            type="button"
            onClick={openContact}
            data-reveal
            className="btn-filled-light mt-12"
          >
            {text.contact}
          </button>
        </div>
      </section>
      <nav className="grid sm:grid-cols-2">
        <Link
          to="/villamor-prime"
          className="group flex flex-col items-center gap-3 border-b hairline px-6 py-14 text-center transition-colors duration-500 hover:bg-[#f7f5f0] sm:border-b-0 sm:border-r"
        >
          <span className="eyebrow text-[9px] text-[#3c3c3c]">
            {"← "}
            {text.previous}
          </span>
          <span className="font-display text-2xl text-[#141414] sm:text-3xl">Villamor Prime</span>
        </Link>
        <Link
          to="/cap-dagde-2027"
          className="group flex flex-col items-center gap-3 px-6 py-14 text-center transition-colors duration-500 hover:bg-[#f7f5f0]"
        >
          <span className="eyebrow text-[9px] text-[#3c3c3c]">
            {text.next}
            {" →"}
          </span>
          <span className="font-display text-2xl text-[#141414] sm:text-3xl">Cap d’Agde 2027</span>
        </Link>
      </nav>
    </main>
  );
}
