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
  },
};
const heroVideo = "/video%20page%20d'acceuil.mp4";
const villamorBase = "/public_html/villamor-tambaba";
const villamorMarquee = [1, 3, 5, 6, 7, 8, 12, 13, 14, 15].map(
  (n) => `${villamorBase}/photo-${String(n).padStart(2, "0")}.jpg`,
);
const destinations = [
  {
    to: "/villamor-prime",
    tag: "Brésil — Paraíba",
    title: "Villamor Prime",
    img: "/public_html/villamore%201.JPG",
    alt: "Suite Villamor Prime",
  },
  {
    to: "/alter-do-chao",
    tag: "Brésil — Pará",
    title: "Alter do Chão",
    img: "/public_html/WhatsApp%20Image%202026-07-01%20at%2000.48.33.jpeg",
    alt: "Vue aérienne d’Alter do Chão",
  },
  {
    to: "/balneario-camboriu",
    tag: "Brésil — Santa Catarina",
    title: "Balneário Camboriú",
    img: "/public_html/bc.jpg",
    alt: "Beach club Balneário Camboriú",
  },
  {
    to: "/cap-dagde",
    tag: "France — Méditerranée",
    title: "Cap d’Agde",
    img: "/public_html/cap1.jpg",
    alt: "Resort Cap d'Agde",
  },
];

export default function Home({ locale }) {
  const text = copy[locale] || copy.fr;
  return (
    <main ref={useReveal()} className="text-[#141414]">
      <section className="relative h-[60dvh] min-h-[420px] overflow-hidden bg-[#0c1f1e] md:h-[100dvh] md:min-h-[560px]">
        <video
          className="animate-fade-in absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
        <div className="pointer-events-none absolute inset-0 bg-black/25" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center max-md:-translate-y-8">
          <span className="animate-appeared a-delay-1 eyebrow text-[10px] text-white/85 sm:text-[11px]">
            {text.meta}
          </span>
          <h1 className="animate-appeared a-delay-2 mt-7 max-w-4xl font-display text-4xl leading-[1.15] text-white sm:text-5xl lg:text-6xl text-balance">
            {text.title}
          </h1>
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
          <p
            data-reveal
            className="mt-9 max-w-2xl text-base font-light leading-8 text-[#3c3c3c] sm:text-lg"
          >
            {text.introText}
          </p>
        </div>
      </section>
      <section className="bg-white px-6 pb-24 sm:pb-32">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col items-center text-center" data-reveal>
            <p className="eyebrow text-[10px] text-[#3c3c3c]">{text.destinationsTag}</p>
            <h2 className="mt-6 font-display text-3xl leading-[1.18] text-[#141414] sm:text-4xl text-balance">
              {text.destinationsTitle}
            </h2>
          </div>
          <div className="mt-16 grid grid-cols-2 gap-5 sm:gap-12 lg:grid-cols-4 lg:gap-6">
            {destinations.map((destination, index) => (
              <Link
                key={destination.to}
                to={destination.to}
                data-reveal
                className="group flex flex-col"
              >
                <div className="overflow-hidden">
                  <img
                    src={destination.img}
                    alt={destination.alt}
                    className="img-zoom aspect-[3/4] w-full object-cover"
                  />
                </div>
                <p className="eyebrow mt-4 text-[9px] text-[#3c3c3c] sm:mt-7 sm:text-[10px]">
                  {text.cardTags?.[index] || destination.tag}
                </p>
                <h3 className="mt-2 font-display text-lg text-[#141414] sm:mt-3 sm:text-2xl">
                  {destination.title}
                </h3>
                <span className="link-caps mt-4 inline-flex items-center gap-2 text-[#0c1f1e]">
                  {text.discover}
                  <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                    →
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#0c1f1e] px-6 py-24 text-white sm:py-28">
        <div className="mx-auto max-w-5xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Link
              to="/carnaval-2027"
              data-reveal
              className="group order-2 block overflow-hidden lg:order-1"
            >
              <img
                src="/public_html/WhatsApp%20Image%202026-07-02%20at%2014.57.52.jpeg"
                alt={text.featuredTitle}
                className="img-zoom h-auto w-full object-contain max-md:max-h-[340px]"
              />
            </Link>
            <div data-reveal className="order-1 lg:order-2">
              <p className="eyebrow text-[10px] text-[#a58a52]">{text.featuredTag}</p>
              <h2 className="mt-6 font-display text-3xl leading-[1.15] text-white sm:text-4xl text-balance">
                {text.featuredTitle}
              </h2>
              <p className="mt-6 text-[15px] font-light leading-8 text-white/70">
                {text.featuredText}
              </p>
              <Link to="/carnaval-2027" className="btn-filled-light mt-9">
                {text.featuredCta}
              </Link>
              <SponsorBadge className="mt-10 !items-start" />
            </div>
          </div>
        </div>
      </section>
      <section className="bg-[#f7f5f0] px-6 py-24 sm:py-28">
        <div className="mx-auto max-w-5xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div data-reveal>
              <p className="eyebrow text-[10px] text-[#a58a52]">{text.featured2Tag}</p>
              <h2 className="mt-6 font-display text-3xl leading-[1.15] text-[#141414] sm:text-4xl text-balance">
                {text.featured2Title}
              </h2>
              <p className="mt-6 text-[15px] font-light leading-8 text-[#3c3c3c]">
                {text.featured2Text}
              </p>
              <Link to="/cap-dagde-2027" className="btn-filled mt-9">
                {text.featured2Cta}
              </Link>
            </div>
            <Link
              to="/cap-dagde-2027"
              data-reveal
              className="group block overflow-hidden rounded-sm shadow-[0_24px_60px_-30px_rgba(0,0,0,0.5)]"
            >
              <img
                src={text.featured2Flyer}
                alt={text.featured2Title}
                loading="lazy"
                className="img-zoom h-auto w-full object-contain max-md:max-h-[420px]"
              />
            </Link>
          </div>
        </div>
      </section>
      <section className="bg-white py-24 sm:py-28">
        <div className="mx-auto flex max-w-3xl flex-col items-center px-6 text-center">
          <p data-reveal className="eyebrow text-[10px] text-[#a58a52]">
            {text.villamorTag}
          </p>
          <div data-reveal className="mt-8 flex items-center justify-center gap-6 sm:gap-8">
            <img
              src={`${villamorBase}/logo-square.jpg`}
              alt="Villamor Tambaba Resort"
              className="h-14 w-14 object-contain sm:h-16 sm:w-16"
            />
            <img
              src={`${villamorBase}/logo-dark.jpg`}
              alt="Villamor Tambaba Resort"
              className="h-14 w-14 rounded-sm object-cover sm:h-16 sm:w-16"
            />
          </div>
          <h2
            data-reveal
            className="mt-7 font-display text-3xl leading-[1.18] text-[#141414] sm:text-4xl text-balance"
          >
            {text.villamorTitle}
          </h2>
          <p
            data-reveal
            className="mt-6 max-w-2xl text-[15px] font-light leading-8 text-[#3c3c3c] sm:text-base"
          >
            {text.villamorText}
          </p>
        </div>
        <div data-reveal className="mt-14 overflow-hidden">
          <div className="animate-marquee flex w-max gap-3 sm:gap-4">
            {[...villamorMarquee, ...villamorMarquee].map((src, index) => (
              <Link key={`${src}-${index}`} to="/villamor-tambaba-resort" className="group block">
                <img
                  src={src}
                  alt="Villamor Tambaba Resort"
                  loading="lazy"
                  className="img-zoom h-[180px] w-auto object-cover sm:h-[240px]"
                />
              </Link>
            ))}
          </div>
        </div>
        <div data-reveal className="mt-12 flex justify-center px-6">
          <Link to="/villamor-tambaba-resort" className="btn-filled">
            {text.villamorCta}
          </Link>
        </div>
      </section>
      <section className="relative overflow-hidden">
        <img
          src="/public_html/ft2.jpg"
          alt="Velvet Escapes"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="pointer-events-none absolute inset-0 bg-black/40" />
        <div className="relative flex min-h-[45vh] flex-col items-center justify-center px-6 py-16 text-center md:min-h-[70vh] md:py-24">
          <p data-reveal className="eyebrow text-[10px] text-white/80">
            Velvet Escapes
          </p>
          <h2
            data-reveal
            className="mt-7 max-w-3xl font-display text-3xl leading-[1.2] text-white sm:text-5xl text-balance"
          >
            {text.bannerTitle}
          </h2>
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
    </main>
  );
}
