import { useReveal } from "../hooks/useReveal";
import { openContact } from "../lib/contact";
import { Link } from "react-router-dom";

const sponsorImg = "/public_html/WhatsApp%20Image%202026-07-02%20at%2014.57.52.jpeg";
const wyyldeLogo = "/public_html/wyylde.jpg";

export function SponsorBadge({ light = true, className = "" }) {
  return (
    <div className={`flex flex-col items-start gap-2 ${className}`}>
      <span className={`eyebrow text-[9px] uppercase tracking-[0.25em] ${light ? "text-white/70" : "text-[#777]"}`}>
        Sponsor officiel × Official Sponsor
      </span>
      <span className="inline-flex items-center rounded-lg bg-white/95 px-4 py-2 shadow-[0_8px_20px_-6px_rgba(0,0,0,0.3)]">
        <img src={wyyldeLogo} alt="WYYLDE" className="h-5.5 w-auto object-contain" />
      </span>
    </div>
  );
}

const copy = {
  fr: {
    tag: "Prochain voyage exclusif",
    dates: "Du 5 au 12 février 2027",
    resort: "Villamor Prime · Nordeste Brésil",
    title: "Carnaval libertin au Brésil 2027",
    subtitle:
      "Une semaine exceptionnelle d’immersion, entre fête, soleil, liberté et rencontres internationales.",
    lead: "Rejoignez une aventure unique au cœur du Nordeste brésilien : 7 jours / 7 nuits au Villamor Prime, près de 90 couples internationaux venus d’Europe, des USA et du Brésil, et une ambiance festive, glamour et totalement libérée pendant la semaine du Carnaval.",
    statsBanner: [
      { number: "90", label: "Couples internationaux" },
      { number: "7 / 7", label: "Jours & Nuits de fête" },
      { number: "100%", label: "Privatisé & Securisé" },
    ],
    programTitle: "Votre programme d'exception",
    programSub: "Une semaine rythmée par la fête, le soleil et l'élégance",
    program: [
      {
        num: "01",
        t: "Plage naturiste de Tambaba",
        d: "Tous les après-midis : soleil, mer chaude et ambiance unique sur l’une des plus belles plages naturistes du pays.",
      },
      {
        num: "02",
        t: "Catamaran privatisé",
        d: "Un événement exclusif en mer avec DJ, musique, cocktails, rencontres et une atmosphère festive inoubliable.",
      },
      {
        num: "03",
        t: "D.Ross aux platines",
        d: "Le DJ vous accompagne et fait monter la température tout au long de cette semaine mythique.",
      },
      {
        num: "04",
        t: "Rencontres internationales",
        d: "Une expérience pensée pour favoriser les échanges entre couples du monde entier dans une ambiance chic et libre.",
      },
    ],
    includedTitle: "Inclus dans votre séjour",
    includedSub: "Tout est pensé pour votre sérénité et votre confort absolu",
    included: [
      "Hébergement en appartement au Villamor Prime",
      "Petit-déjeuner buffet complet inclus chaque matin",
      "Demi-pension gastronomique incluse",
      "Transferts aéroport ↔ lieu de vacances pris en charge",
      "Accompagnement VIP du groupe pendant tout le séjour",
      "Organisation exclusive et assistance dédiée sur place",
    ],
    pricingTitle: "Tarifs par personne",
    pricingSub: "Choisissez la suite ou l'appartement qui correspond à vos exigences",
    pricingHead: ["Type d’hébergement", "Prix par personne"],
    pricing: [
      ["Appartement de luxe ou Studio", "2 238 €"],
      ["Confort ou Master", "2 538 €"],
      ["Duplex ou Suite Villa", "2 921 €"],
      ["Suite Duplex", "3 048 €"],
    ],
    note: "✦ Nombre de places très limité — Réservations ouvertes auprès de Velvet Escapes.",
    immersionTitle: "Une expérience inédite au Brésil",
    stats: "90 couples • 1 semaine • Le Brésil comme vous ne l’avez jamais vécu.",
    cta: "Réserver ma place",
    contactUs: "Nous contacter",
    back: "Retour à l’accueil",
  },
  pt: {
    tag: "Próxima viagem exclusiva",
    dates: "De 5 a 12 de fevereiro de 2027",
    resort: "Villamor Prime · Nordeste Brasil",
    title: "Carnaval libertino no Brasil 2027",
    subtitle:
      "Uma semana excepcional de imersão, entre festa, sol, liberdade e encontros internacionais.",
    lead: "Junte-se a uma aventura única no coração do Nordeste brasileiro: 7 dias / 7 noites no Villamor Prime, quase 90 casais internacionais vindos da Europa, dos EUA e do Brasil, e um clima festivo, glamouroso e totalmente livre durante a semana do Carnaval.",
    statsBanner: [
      { number: "90", label: "Casais internacionais" },
      { number: "7 / 7", label: "Dias & Noites de festa" },
      { number: "100%", label: "Privativo & Seguro" },
    ],
    programTitle: "Seu programa exclusivo",
    programSub: "Uma semana ritmada por festa, sol e elegância",
    program: [
      {
        num: "01",
        t: "Praia naturista de Tambaba",
        d: "Todas as tardes: sol, mar quente e um clima único em uma das mais belas praias naturistas do país.",
      },
      {
        num: "02",
        t: "Catamarã privativo",
        d: "Um evento exclusivo no mar com DJ, música, coquetéis, encontros e uma atmosfera festiva inesquecível.",
      },
      {
        num: "03",
        t: "D.Ross nas pick-ups",
        d: "O DJ acompanha você e faz a temperatura subir durante toda a semana mítica.",
      },
      {
        num: "04",
        t: "Encontros internacionais",
        d: "Uma experiência pensada para favorecer encontros entre casais do mundo inteiro, em uma atmosfera chique e livre.",
      },
    ],
    includedTitle: "Incluído na sua estadia",
    includedSub: "Tudo pensado para o seu conforto e tranquilidade absoluta",
    included: [
      "Hospedagem em apartamento no Villamor Prime",
      "Café da manhã buffet completo incluído todas as manhãs",
      "Meia pensão gastronômica incluída",
      "Transfers aeroporto ↔ resort incluídos",
      "Acompanhamento VIP do grupo durante toda a estadia",
      "Organização exclusiva e assistência dedicada no local",
    ],
    pricingTitle: "Preços por pessoa",
    pricingSub: "Escolha a acomodação ideal para os seus desejos",
    pricingHead: ["Tipo de hospedagem", "Preço por pessoa"],
    pricing: [
      ["Apartamento de luxo ou Studio", "€ 2.238"],
      ["Conforto ou Master", "€ 2.538"],
      ["Duplex ou Suíte Villa", "€ 2.921"],
      ["Suíte Duplex", "€ 3.048"],
    ],
    note: "✦ Número de lugares limitado — Reservas abertas com a Velvet Escapes.",
    immersionTitle: "Uma experiência inédita no Brasil",
    stats: "90 casais • 1 semana • O Brasil como você nunca viveu.",
    cta: "Reservar meu lugar",
    contactUs: "Fale conosco",
    back: "Voltar ao início",
  },
  en: {
    tag: "Exclusive next trip",
    dates: "From 5 to 12 February 2027",
    resort: "Villamor Prime · Nordeste Brazil",
    title: "Libertine Carnival in Brazil 2027",
    subtitle:
      "One exceptional week of immersion — celebration, sunshine, freedom and international encounters.",
    lead: "Join a unique adventure in the heart of Brazil’s Nordeste: 7 days / 7 nights at Villamor Prime, nearly 90 international couples from Europe, the USA and Brazil, and a festive, glamorous and totally free-spirited atmosphere throughout Carnival week.",
    statsBanner: [
      { number: "90", label: "International couples" },
      { number: "7 / 7", label: "Days & Nights of celebration" },
      { number: "100%", label: "Private & Secure" },
    ],
    programTitle: "Your exclusive programme",
    programSub: "A week filled with celebration, sunshine and elegance",
    program: [
      {
        num: "01",
        t: "Tambaba naturist beach",
        d: "Every afternoon: sun, warm sea and a unique vibe on one of the country’s most breathtaking naturist beaches.",
      },
      {
        num: "02",
        t: "Private Catamaran Party",
        d: "An exclusive event at sea with DJ, music, cocktails, encounters and an unforgettable festive atmosphere.",
      },
      {
        num: "03",
        t: "D.Ross on the decks",
        d: "The DJ keeps the energy high and raises the temperature all week long.",
      },
      {
        num: "04",
        t: "International encounters",
        d: "An experience designed to spark connections between couples from around the world in a chic and open vibe.",
      },
    ],
    includedTitle: "Included in your stay",
    includedSub: "Everything curated for your ultimate peace of mind and luxury comfort",
    included: [
      "Apartment accommodation at Villamor Prime",
      "Full gourmet breakfast buffet included every morning",
      "Gourmet half board included",
      "Airport ↔ resort private transfers included",
      "VIP group host throughout the stay",
      "On-site dedicated organisation and concierge assistance",
    ],
    pricingTitle: "Prices per person",
    pricingSub: "Select the suite or apartment matching your preferences",
    pricingHead: ["Accommodation type", "Price per person"],
    pricing: [
      ["Luxury Apartment or Studio", "€2,238"],
      ["Comfort or Master", "€2,538"],
      ["Duplex or Villa Suite", "€2,921"],
      ["Duplex Suite", "€3,048"],
    ],
    note: "✦ Very limited capacity — Bookings now open with Velvet Escapes.",
    immersionTitle: "An unprecedented experience in Brazil",
    stats: "90 couples • 1 week • Brazil as you’ve never experienced it.",
    cta: "Book my place",
    contactUs: "Contact us",
    back: "Back to home",
  },
};

export default function NextTrip({ locale }) {
  const text = copy[locale] || copy.fr;

  return (
    <main ref={useReveal()} className="bg-[#faf8f5] text-[#141414]">
      {/* =========================================================================
          HERO SECTION (Strictly aligned with Home.jsx Hero layout & button styles)
         ========================================================================= */}
      <section className="relative h-[100dvh] min-h-[640px] w-full overflow-hidden bg-[#0c1f1e]">
        {/* Background Cover Image with subtle zoom */}
        <img
          src={sponsorImg}
          alt={text.title}
          className="animate-hero-zoom absolute inset-0 h-full w-full object-cover filter brightness-[0.7] scale-105"
        />

        {/* Ambient Dark & Gradient Overlays matching Home.jsx */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/65 via-black/35 to-[#0c1f1e] z-10" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(12,31,30,0.5)_100%)] z-10" />

        {/* Hero Left-aligned Content matching Home.jsx */}
        <div className="relative z-20 flex h-full flex-col items-start justify-center px-8 sm:px-14 lg:px-20 xl:px-24 text-left max-w-[1600px] mx-auto w-full pt-28 pb-20">
          {/* Clean Eyebrow Text (NO pill border/bg, exact same color/tracking as Home.jsx) */}
          <p className="animate-appeared eyebrow text-[10px] sm:text-[11px] tracking-[0.32em] text-[#c5a059] uppercase font-medium">
            {text.tag}
          </p>

          {/* Title */}
          <h1 className="animate-appeared a-delay-1 mt-4 max-w-4xl font-display text-3xl sm:text-5xl lg:text-6xl leading-[1.15] text-white tracking-tight text-balance">
            {text.title}
          </h1>

          {/* Gold Gradient Line matching Home.jsx */}
          <div className="animate-appeared a-delay-2 my-5 h-[1px] w-24 bg-gradient-to-r from-[#c5a059] via-[#a58a52] to-transparent" />

          {/* Dates & Location */}
          <p className="animate-appeared a-delay-2 text-xs sm:text-sm uppercase tracking-[0.28em] text-white/85 font-light mb-6">
            {text.dates} <span className="text-[#c5a059] mx-1.5">•</span> {text.resort}
          </p>

          {/* Action CTAs (Exact same button size, font, tracking, & rounded-lg radius as Home.jsx) */}
          <div className="animate-appeared a-delay-3 flex flex-wrap items-center justify-start gap-4">
            <button
              type="button"
              onClick={openContact}
              className="btn-gold rounded-lg h-12 px-7 text-[11px] font-medium tracking-[0.2em] uppercase inline-flex items-center justify-center gap-2 shadow-[0_10px_30px_-5px_rgba(197,160,89,0.35)]"
            >
              <span>{text.cta}</span>
              <span className="text-xs">✦</span>
            </button>
            <button
              type="button"
              onClick={openContact}
              className="btn-outline-light rounded-lg h-12 px-7 text-[10px] font-medium tracking-[0.2em] uppercase inline-flex items-center justify-center"
            >
              {text.contactUs}
            </button>
          </div>

          {/* Sponsor Badge (Aligned left at bottom) */}
          <SponsorBadge className="animate-appeared a-delay-4 mt-8" />
        </div>
      </section>

      {/* =========================================================================
          STATS BANNER BAR (Luxury Key Figures)
         ========================================================================= */}
      <section className="bg-[#0c1f1e] border-y border-[#c5a059]/30 py-8 px-8 sm:px-14 lg:px-20 xl:px-24 text-white">
        <div className="mx-auto max-w-[1600px] grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          {text.statsBanner.map((item, index) => (
            <div
              key={index}
              data-reveal
              className="flex flex-col items-center justify-center sm:border-r sm:last:border-r-0 border-white/15 px-4"
            >
              <span className="font-display text-3xl sm:text-4xl text-[#c5a059] font-light">
                {item.number}
              </span>
              <span className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/75 font-medium">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          EDITORIAL INTRO SECTION (Standardized padding px-8 sm:px-14 lg:px-20 xl:px-24)
         ========================================================================= */}
      <section className="bg-[#f7f5f0] px-8 sm:px-14 lg:px-20 xl:px-24 py-20 sm:py-28">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <span data-reveal className="eyebrow text-[10px] text-[#a58a52] uppercase tracking-[0.25em]">
            Velvet Escapes × Carnaval 2027
          </span>

          <h2
            data-reveal
            className="mt-4 font-display text-3xl leading-[1.2] text-[#141414] sm:text-4xl lg:text-5xl font-light text-balance"
          >
            {text.subtitle}
          </h2>

          <div data-reveal className="my-6 h-[1px] w-20 bg-[#c5a059]/40" />

          <p data-reveal className="text-base font-light leading-8 text-[#3c3c3c] sm:text-lg max-w-3xl">
            {text.lead}
          </p>
        </div>
      </section>

      {/* =========================================================================
          PROGRAM CARDS SECTION (Matching Home.jsx Framed Cards & rounded-2xl)
         ========================================================================= */}
      <section className="bg-white px-8 sm:px-14 lg:px-20 xl:px-24 py-20 sm:py-28 border-t border-[#e8e5de]">
        <div className="mx-auto max-w-[1600px]">
          <div className="flex flex-col items-center text-center" data-reveal>
            <span className="eyebrow text-[10px] text-[#a58a52] uppercase tracking-[0.25em]">
              {text.programTitle}
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl text-[#141414] font-light">
              {text.programSub}
            </h2>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {text.program.map((step) => (
              <article
                key={step.t}
                data-reveal
                className="group relative flex flex-col justify-between rounded-2xl border border-[#e4e0d7] bg-[#fcfbf9] p-7 shadow-xs transition-all duration-500 hover:-translate-y-1 hover:border-[#c5a059]/60 hover:shadow-[0_20px_50px_rgba(197,160,89,0.12)] hover:bg-white"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-2xl font-light text-[#c5a059]">
                      {step.num}
                    </span>
                    <span className="text-[9px] uppercase tracking-widest text-[#a58a52] font-semibold">
                      ✦ Exclusive
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl text-[#141414] group-hover:text-[#c5a059] transition-colors leading-snug">
                    {step.t}
                  </h3>
                  <p className="mt-3 text-xs font-light leading-relaxed text-[#555]">
                    {step.d}
                  </p>
                </div>
                <div className="mt-6 pt-3 border-t border-[#e8e5de] flex items-center justify-end text-xs text-[#c5a059]">
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          INCLUDED SERVICES SECTION
         ========================================================================= */}
      <section className="bg-[#f7f5f0] px-8 sm:px-14 lg:px-20 xl:px-24 py-20 sm:py-28 border-t border-[#e8e5de]">
        <div className="mx-auto max-w-4xl">
          <div className="flex flex-col items-center text-center" data-reveal>
            <span className="eyebrow text-[10px] text-[#a58a52] uppercase tracking-[0.25em]">
              {text.includedTitle}
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl text-[#141414] font-light">
              {text.includedSub}
            </h2>
          </div>

          <div className="mt-12 rounded-2xl border border-[#e4e0d7] bg-white p-8 sm:p-12 shadow-xs" data-reveal>
            <div className="grid gap-6 sm:grid-cols-2">
              {text.included.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3.5 p-2">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#c5a059]/15 text-[#c5a059] text-[11px] font-bold mt-0.5">
                    ✓
                  </span>
                  <span className="text-sm font-light leading-relaxed text-[#3c3c3c]">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          PRICING TABLE SECTION (Matching Home.jsx Dark Section & Button Styling)
         ========================================================================= */}
      <section className="bg-[#0c1f1e] px-8 sm:px-14 lg:px-20 xl:px-24 py-20 sm:py-28 text-white relative overflow-hidden">
        {/* Subtle Ambient Radial Overlay */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(197,160,89,0.15)_0%,transparent_70%)]" />

        <div className="mx-auto max-w-4xl relative z-10">
          <div className="flex flex-col items-center text-center" data-reveal>
            <span className="eyebrow text-[10px] text-[#c5a059] uppercase tracking-[0.25em]">
              {text.pricingTitle}
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl text-white font-light">
              {text.pricingSub}
            </h2>
          </div>

          <div className="mt-12 rounded-2xl border border-[#c5a059]/30 bg-black/30 backdrop-blur-md p-6 sm:p-10 shadow-[0_30px_80px_rgba(0,0,0,0.5)]" data-reveal>
            {/* Table Header */}
            <div className="flex items-center justify-between border-b border-white/20 pb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c5a059]">
              <span>{text.pricingHead[0]}</span>
              <span>{text.pricingHead[1]}</span>
            </div>

            {/* Table Rows */}
            <div className="divide-y divide-white/10">
              {text.pricing.map(([label, price], index) => (
                <div
                  key={index}
                  className="flex items-center justify-between py-5 transition hover:bg-white/5 px-2 rounded-xl"
                >
                  <span className="font-display text-base sm:text-xl font-light text-white/90">
                    {label}
                  </span>
                  <span className="font-display text-lg sm:text-2xl font-normal text-[#c5a059]">
                    {price}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <p
            data-reveal
            className="mt-8 text-center text-xs sm:text-sm font-light text-white/70 tracking-wide"
          >
            {text.note}
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4" data-reveal>
            <button
              type="button"
              onClick={openContact}
              className="btn-gold rounded-lg h-12 px-7 text-[11px] font-medium tracking-[0.2em] uppercase inline-flex items-center justify-center gap-2 shadow-[0_10px_30px_-5px_rgba(197,160,89,0.35)]"
            >
              <span>{text.cta}</span>
              <span className="text-xs">✦</span>
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          EDITORIAL IMMERSION BANNER CTA (Framed Glass Card like Home.jsx)
         ========================================================================= */}
      <section className="bg-[#faf8f5] py-20 sm:py-28 border-t border-[#e8e5de]">
        <div className="mx-auto max-w-[1600px] px-8 sm:px-14 lg:px-20 xl:px-24 text-center">
          <div
            data-reveal
            className="group relative flex flex-col items-center justify-center overflow-hidden rounded-[36px] border border-[#c5a059]/40 p-10 sm:p-16 lg:p-20 shadow-[0_30px_80px_rgba(0,0,0,0.4)]"
          >
            {/* Background Image scoped inside card */}
            <img
              src={sponsorImg}
              alt={text.title}
              className="absolute inset-0 h-full w-full object-cover filter brightness-[0.6] transition-transform duration-1000 group-hover:scale-105"
            />

            {/* Overlays */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0c1f1e]/95 via-black/50 to-[#0c1f1e]/80" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(197,160,89,0.22)_0%,transparent_75%)]" />

            {/* Content inside framed card */}
            <div className="relative z-10 max-w-3xl flex flex-col items-center">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md px-4 py-1.5 text-[10px] font-medium tracking-[0.25em] text-[#c5a059] border border-[#c5a059]/40 uppercase mb-6">
                ✦ {text.immersionTitle}
              </span>

              <h2 className="font-display text-3xl sm:text-5xl text-white font-light leading-tight">
                {text.stats}
              </h2>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={openContact}
                  className="btn-gold rounded-lg h-12 px-7 text-[11px] font-medium tracking-[0.2em] uppercase inline-flex items-center justify-center gap-2 shadow-[0_10px_30px_-5px_rgba(197,160,89,0.35)]"
                >
                  <span>{text.cta}</span>
                  <span className="text-xs">✦</span>
                </button>
                <Link
                  to="/"
                  className="btn-outline-light rounded-lg h-12 px-7 text-[10px] font-medium tracking-[0.2em] uppercase inline-flex items-center justify-center"
                >
                  {text.back}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
