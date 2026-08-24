import { useReveal } from "../hooks/useReveal";
import { openContact, CONTACT_EMAIL } from "../lib/contact";
import { Link } from "react-router-dom";

const heroImg = "/public_html/cap1.jpg";
const flyers = {
  fr: {
    recto: "/public_html/flyers/cap-dagde-2027-fr-recto.jpg",
    verso: "/public_html/flyers/cap-dagde-2027-fr-verso.jpg",
  },
  pt: {
    recto: "/public_html/flyers/cap-dagde-2027-pt-recto.jpg",
    verso: "/public_html/flyers/cap-dagde-2027-pt-verso.jpg",
  },
  en: {
    recto: "/public_html/flyers/cap-dagde-2027-en-recto.jpg",
    verso: "/public_html/flyers/cap-dagde-2027-en-verso.jpg",
  },
};
export const TRIP_PHONE_DISPLAY = "+33 6 51 72 34 50";
export const TRIP_PHONE = "33651723450";
const INSTAGRAM = "velvetxescapes";

const copy = {
  fr: {
    tag: "Prochain voyage confirmé",
    dates: "Du 13 au 20 juillet 2027",
    title: "Cap d’Agde, France — Été 2027",
    subtitle: "Voyage différent. Vivez l’extraordinaire.",
    lead: "Cap d’Agde est un célèbre complexe touristique situé dans le sud de la France, sur la côte de la mer Méditerranée. Surnommée la « perle noire de la Méditerranée » pour ses plages de sable volcanique sombre et ses falaises, la région est reconnue mondialement pour ses infrastructures de loisirs exceptionnelles et sa vaste zone dédiée au nudisme et à la liberté.",
    expectTitle: "Ce qui vous attend",
    expectSub: "Une expérience inédite alliant naturisme, élégance et fête internationale",
    expect: [
      { t: "Le village naturiste", d: "Le plus grand et le plus célèbre du monde !" },
      { t: "Fêtes & événements exclusifs", d: "Ambiances uniques et libertines." },
      { t: "Paysages époustouflants", d: "Plages, falaises et mer cristalline." },
      { t: "Liberté & respect", d: "Vivez la véritable essence du naturisme." },
      { t: "Nouvelles amitiés", d: "Des connexions qui durent toujours." },
    ],
    partnerTag: "Ce voyage est un partenariat à succès !",
    partnerText:
      "L’agence européenne spécialiste des voyages libertins et naturistes, en partenariat avec Villamor Prime, référence en expériences naturistes au Brésil.",
    partnerCountries: ["Brésil", "France"],
    flyerTag: "Le flyer du voyage",
    flyerAlt: "Flyer Cap d’Agde 2027",
    infoTitle: "Réservations & informations",
    infoText:
      "Le programme détaillé et les tarifs sont communiqués sur demande. Nombre de places limité — réservez dès maintenant votre place avec Velvet Escapes.",
    languages: "Disponible en portugais, français et anglais.",
    cta: "Réserver ma place",
    discover: "Découvrir la destination Cap d’Agde",
    tagline: "Luxe • Liberté • Passion • Des expériences qui transforment",
    stats: "Vivez le meilleur du nudisme et de la liberté.",
    back: "Retour à l’accueil",
  },
  pt: {
    tag: "Próxima viagem confirmada",
    dates: "De 13 a 20 de julho de 2027",
    title: "Cap d’Agde, França — Verão 2027",
    subtitle: "Viaje diferente. Viva o extraordinário.",
    lead: "Cap d’Agde é um famoso complexo turístico situado no sul da França, na costa do mar Mediterrâneo. Apelidado de “pérola negra do Mediterrâneo” pelas suas praias de areia vulcânica escura e falésias, a região destaca-se mundialmente pela sua infraestrutura de lazer e pela sua enorme área dedicada ao nudismo e à liberdade.",
    expectTitle: "O que te espera",
    expectSub: "Uma experiência inédita unindo naturismo, elegância e festa internacional",
    expect: [
      { t: "A vila naturista", d: "A maior e mais famosa do mundo!" },
      { t: "Festas e eventos exclusivos", d: "Ambientes únicos e libertinos." },
      { t: "Paisagens deslumbrantes", d: "Praias, falésias e mar cristalino." },
      { t: "Liberdade e respeito", d: "Vivencie a verdadeira essência do naturismo." },
      { t: "Novas amizades", d: "Conexões que ficam para sempre." },
    ],
    partnerTag: "Esta viagem é uma parceria de sucesso!",
    partnerText:
      "A agência europeia especialista em viagens libertinas e naturistas, em parceria com Villamor Prime, referência em experiências naturistas no Brasil.",
    partnerCountries: ["Brasil", "França"],
    flyerTag: "O flyer da viagem",
    flyerAlt: "Flyer Cap d’Agde 2027",
    infoTitle: "Reservas & informações",
    infoText:
      "O programa detalhado e os preços são comunicados sob consulta. Número de lugares limitado — reserve já o seu lugar com a Velvet Escapes.",
    languages: "Disponível em português, francês e inglês.",
    cta: "Reservar meu lugar",
    discover: "Descobrir o destino Cap d’Agde",
    tagline: "Luxo • Liberdade • Paixão • Experiências que transformam",
    stats: "Viva o melhor do nudismo e da liberdade.",
    back: "Voltar ao início",
  },
  en: {
    tag: "Next trip confirmed",
    dates: "July 13 to 20, 2027",
    title: "Cap d’Agde, France — Summer 2027",
    subtitle: "A different trip. Live the extraordinary.",
    lead: "Cap d’Agde is a famous tourist resort located in the South of France, on the coast of the Mediterranean Sea. Nicknamed the “black pearl of the Mediterranean” for its dark volcanic sandy beaches and cliffs, the region is renowned worldwide for its outstanding leisure infrastructure and its huge area dedicated to nudism and freedom.",
    expectTitle: "What to expect",
    expectSub: "An unprecedented experience combining naturism, elegance and international celebration",
    expect: [
      { t: "The naturist village", d: "The most famous and largest in the world!" },
      { t: "Exclusive parties & events", d: "Unique and libertine atmospheres." },
      { t: "Breathtaking landscapes", d: "Beaches, cliffs and crystal-clear sea." },
      { t: "Freedom & respect", d: "Live the true essence of nudism." },
      { t: "New friendships", d: "Connections that last forever." },
    ],
    partnerTag: "This trip is a success partnership!",
    partnerText:
      "The European specialist agency in libertine & naturist travel, in partnership with Villamor Prime, a reference in naturist experiences in Brazil.",
    partnerCountries: ["Brazil", "France"],
    flyerTag: "The trip flyer",
    flyerAlt: "Cap d’Agde 2027 flyer",
    infoTitle: "Bookings & information",
    infoText:
      "The detailed programme and prices are available on request. Limited places — book your spot with Velvet Escapes now.",
    languages: "Available in Portuguese, French and English.",
    cta: "Book my place",
    discover: "Discover the Cap d’Agde destination",
    tagline: "Luxury • Freedom • Passion • Experiences that transform",
    stats: "Live the best of nudism and freedom.",
    back: "Back to home",
  },
};

export default function CapDAgde2027({ locale }) {
  const text = copy[locale] || copy.fr;
  const flyer = flyers[locale] || flyers.fr;
  const revealRef = useReveal();

  return (
    <main ref={revealRef} className="bg-[#faf8f5] text-[#141414]">
      {/* =========================================================================
          HERO SECTION (Aligned with Home.jsx & NextTrip.jsx Hero Layout)
         ========================================================================= */}
      <section className="relative h-[100dvh] min-h-[640px] w-full overflow-hidden bg-[#0c1f1e]">
        {/* Background Cover Image */}
        <img
          src={heroImg}
          alt={text.title}
          className="animate-hero-zoom absolute inset-0 h-full w-full object-cover filter brightness-[0.72] scale-105"
        />

        {/* Ambient Dark & Gradient Overlays */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-black/35 to-[#0c1f1e] z-10" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(12,31,30,0.55)_100%)] z-10" />

        {/* Hero Left-aligned Content Container */}
        <div className="relative z-20 flex h-full flex-col items-start justify-center px-8 sm:px-14 lg:px-20 xl:px-24 text-left max-w-[1600px] mx-auto w-full pt-28 pb-20">
          {/* Eyebrow Badge */}
          <p className="animate-appeared eyebrow text-[10px] sm:text-[11px] tracking-[0.32em] text-[#c5a059] uppercase font-medium">
            Velvet Escapes <span className="mx-2 opacity-60">•</span> {text.tag}
          </p>

          {/* Title */}
          <h1 className="animate-appeared a-delay-1 mt-6 max-w-4xl font-display text-3xl sm:text-5xl lg:text-6xl leading-[1.15] text-white tracking-tight text-balance">
            {text.title}
          </h1>

          {/* Gold Gradient Line */}
          <div className="animate-appeared a-delay-2 my-5 h-[1px] w-24 bg-gradient-to-r from-[#c5a059] via-[#a58a52] to-transparent" />

          {/* Dates & Location Subtitle */}
          <p className="animate-appeared a-delay-2 text-xs sm:text-sm uppercase tracking-[0.28em] text-white/85 font-light mb-6">
            {text.dates} <span className="text-[#c5a059] mx-1.5">•</span> Velvet Escapes × Villamor Prime
          </p>

          {/* Action CTAs */}
          <div className="animate-appeared a-delay-3 flex flex-wrap items-center justify-start gap-4">
            <button
              type="button"
              onClick={openContact}
              className="btn-gold rounded-lg h-12 px-7 text-[11px] font-medium tracking-[0.2em] uppercase inline-flex items-center justify-center gap-2 shadow-[0_10px_30px_-5px_rgba(197,160,89,0.35)] hover:scale-105 transition-all"
            >
              <span>{text.cta}</span>
              <span className="text-xs">✦</span>
            </button>
            <Link
              to="/cap-dagde"
              className="btn-outline-light rounded-lg h-12 px-7 text-[10px] font-medium tracking-[0.2em] uppercase inline-flex items-center justify-center hover:scale-105 transition-all"
            >
              {text.discover}
            </Link>
          </div>
        </div>

        {/* Scroll Down Indicator */}
        <div className="animate-appeared a-delay-4 absolute inset-x-0 bottom-6 z-20 flex justify-center">
          <svg width="18" height="26" viewBox="0 0 18 26" fill="none" className="animate-bounce text-[#c5a059]">
            <path d="M2 16l7 7 7-7M9 22V1" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </div>
      </section>

      {/* =========================================================================
          EDITORIAL INTRO SECTION
         ========================================================================= */}
      <section className="bg-[#f7f5f0] border-b border-[#e8e5de] px-8 sm:px-14 lg:px-20 xl:px-24 py-20 sm:py-28">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <span data-reveal className="eyebrow text-[10px] text-[#c5a059] uppercase tracking-[0.25em] font-medium">
            Velvet Escapes × Cap d'Agde 2027
          </span>

          <h2
            data-reveal
            className="mt-4 font-display text-3xl leading-[1.2] text-[#141414] sm:text-4xl lg:text-5xl font-light text-balance"
          >
            {text.subtitle}
          </h2>

          <div data-reveal className="my-6 h-[1px] w-20 bg-gradient-to-r from-transparent via-[#c5a059] to-transparent" />

          <p data-reveal className="text-base font-light leading-8 text-[#3c3c3c] sm:text-lg max-w-3xl">
            {text.lead}
          </p>
        </div>
      </section>

      {/* =========================================================================
          WHAT TO EXPECT (Program Highlights Cards)
         ========================================================================= */}
      <section className="bg-white px-8 sm:px-14 lg:px-20 xl:px-24 py-20 sm:py-28">
        <div className="mx-auto max-w-[1600px]">
          <div className="flex flex-col items-center text-center" data-reveal>
            <span className="eyebrow text-[10px] text-[#c5a059] uppercase tracking-[0.25em] font-medium">
              {text.expectTitle}
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl text-[#141414] font-light">
              {text.expectSub}
            </h2>
            <div className="mt-4 h-[1px] w-16 bg-[#c5a059]" />
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {text.expect.map((item, index) => (
              <article
                key={item.t}
                data-reveal
                className="group relative flex flex-col justify-between rounded-2xl border border-[#e4e0d7] bg-[#fcfbf9] p-7 shadow-xs transition-all duration-500 hover:-translate-y-1.5 hover:border-[#c5a059] hover:bg-white hover:shadow-[0_20px_50px_rgba(197,160,89,0.15)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-2xl font-light text-[#c5a059]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[10px] text-[#c5a059]">✦</span>
                  </div>
                  <h3 className="mt-5 font-display text-xl leading-snug text-[#141414] font-light transition-colors group-hover:text-[#c5a059]">
                    {item.t}
                  </h3>
                  <p className="mt-3 text-xs font-light leading-relaxed text-[#5c5c5c]">
                    {item.d}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          PARTNER SECTION (Velvet Escapes × Villamor Prime)
         ========================================================================= */}
      <section className="bg-[#0c1f1e] px-8 sm:px-14 lg:px-20 xl:px-24 py-24 text-white relative overflow-hidden border-t border-[#c5a059]/30">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(197,160,89,0.12)_100%)] z-10" />

        <div className="relative z-20 mx-auto max-w-4xl text-center">
          <p data-reveal className="eyebrow text-[10px] text-[#c5a059] tracking-[0.3em] uppercase font-medium">
            {text.partnerTag}
          </p>

          <div
            data-reveal
            className="mt-10 flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-10"
          >
            <div className="text-center">
              <p className="font-display text-3xl uppercase leading-none tracking-[0.3em] text-white">
                Velvet
              </p>
              <p className="eyebrow mt-2 text-[10px] text-[#c5a059] tracking-[0.25em]">ESCAPES</p>
            </div>

            <span className="font-display text-3xl text-[#c5a059]">×</span>

            <div className="text-center">
              <p className="font-display text-3xl italic leading-none tracking-[0.08em] text-white">
                Villamor
              </p>
              <p className="eyebrow mt-2 text-[10px] text-[#c5a059] tracking-[0.25em]">PRIME</p>
            </div>
          </div>

          <div data-reveal className="my-8 mx-auto h-[1px] w-20 bg-gradient-to-r from-transparent via-[#c5a059] to-transparent" />

          <p
            data-reveal
            className="mx-auto mt-4 max-w-2xl text-base font-light leading-8 text-white/85 sm:text-lg"
          >
            {text.partnerText}
          </p>

          <div data-reveal className="mt-8 flex items-center justify-center gap-3">
            {text.partnerCountries.map((country, idx) => (
              <span
                key={idx}
                className="rounded-full border border-[#c5a059]/40 bg-white/5 px-4 py-1.5 text-[10px] font-medium tracking-[0.22em] uppercase text-[#c5a059] backdrop-blur-md"
              >
                ✦ {country}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          FLYER SECTION (Flyer du voyage)
         ========================================================================= */}
      <section className="bg-[#f7f5f0] border-y border-[#e8e5de] px-8 sm:px-14 lg:px-20 xl:px-24 py-24">
        <div className="mx-auto max-w-[1600px]">
          <div className="flex flex-col items-center text-center" data-reveal>
            <span className="eyebrow text-[10px] text-[#c5a059] uppercase tracking-[0.25em] font-medium">
              {text.flyerTag}
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl text-[#141414] font-light">
              Cap d'Agde 2027 Edition
            </h2>
            <div className="mt-4 h-[1px] w-16 bg-[#c5a059]" />
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-2">
            <div
              data-reveal
              className="group overflow-hidden rounded-2xl border border-[#e4e0d7] bg-white p-3 shadow-xl transition-all duration-500 hover:border-[#c5a059]"
            >
              <img
                src={flyer.recto}
                alt={text.flyerAlt}
                loading="lazy"
                className="h-auto w-full rounded-xl transition-transform duration-700 group-hover:scale-[1.02]"
              />
            </div>

            <div
              data-reveal
              className="group overflow-hidden rounded-2xl border border-[#e4e0d7] bg-white p-3 shadow-xl transition-all duration-500 hover:border-[#c5a059]"
            >
              <img
                src={flyer.verso}
                alt={text.flyerAlt}
                loading="lazy"
                className="h-auto w-full rounded-xl transition-transform duration-700 group-hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          RESERVATIONS & INFORMATIONS SECTION
         ========================================================================= */}
      <section className="bg-white px-8 sm:px-14 lg:px-20 xl:px-24 py-24">
        <div className="mx-auto max-w-4xl text-center">
          <span data-reveal className="eyebrow text-[10px] text-[#c5a059] uppercase tracking-[0.25em] font-medium">
            {text.infoTitle}
          </span>

          <p data-reveal className="mt-6 text-base font-light leading-8 text-[#3c3c3c] sm:text-lg max-w-2xl mx-auto">
            {text.infoText}
          </p>

          <div data-reveal className="mt-10 grid gap-4 sm:grid-cols-3 max-w-3xl mx-auto">
            <a
              href={`https://wa.me/${TRIP_PHONE}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center p-6 rounded-xl border border-[#e4e0d7] bg-[#fcfbf9] hover:border-[#c5a059] hover:bg-white hover:shadow-lg transition-all"
            >
              <span className="text-[#c5a059] text-sm mb-2">✦ WhatsApp</span>
              <span className="font-display text-sm text-[#141414]">{TRIP_PHONE_DISPLAY}</span>
            </a>

            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="flex flex-col items-center justify-center p-6 rounded-xl border border-[#e4e0d7] bg-[#fcfbf9] hover:border-[#c5a059] hover:bg-white hover:shadow-lg transition-all"
            >
              <span className="text-[#c5a059] text-sm mb-2">✦ E-mail</span>
              <span className="font-display text-xs sm:text-sm text-[#141414] truncate max-w-full">{CONTACT_EMAIL}</span>
            </a>

            <a
              href={`https://www.instagram.com/${INSTAGRAM}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center p-6 rounded-xl border border-[#e4e0d7] bg-[#fcfbf9] hover:border-[#c5a059] hover:bg-white hover:shadow-lg transition-all"
            >
              <span className="text-[#c5a059] text-sm mb-2">✦ Instagram</span>
              <span className="font-display text-sm text-[#141414]">@{INSTAGRAM}</span>
            </a>
          </div>

          <p data-reveal className="mt-6 text-[12px] font-light text-[#5c5c5c]">
            {text.languages}
          </p>

          <div
            data-reveal
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <button
              type="button"
              onClick={openContact}
              className="btn-gold rounded-lg h-12 px-8 text-[11px] font-medium tracking-[0.2em] uppercase inline-flex items-center justify-center gap-2 shadow-[0_10px_30px_-5px_rgba(197,160,89,0.35)] hover:scale-105 transition-all"
            >
              <span>{text.cta}</span>
              <span className="text-xs">✦</span>
            </button>
            <Link
              to="/cap-dagde"
              className="btn-outline rounded-lg h-12 px-7 text-[10px] font-medium tracking-[0.2em] uppercase inline-flex items-center justify-center hover:scale-105 transition-all"
            >
              {text.discover}
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          FINAL NAVIGATION & FOOTER CTA
         ========================================================================= */}
      <section className="bg-[#f7f5f0] border-t border-[#e8e5de] px-8 sm:px-14 lg:px-20 xl:px-24 py-16">
        <nav className="mx-auto max-w-[1600px] grid gap-6 sm:grid-cols-2">
          <Link
            to="/cap-dagde"
            className="group flex flex-col items-center justify-center text-center rounded-2xl border border-[#e4e0d7] bg-[#fcfbf9] p-8 shadow-xs transition-all duration-500 hover:border-[#c5a059] hover:bg-white hover:shadow-xl hover:-translate-y-1"
          >
            <span className="eyebrow text-[9.5px] font-semibold uppercase tracking-[0.26em] text-[#c5a059] flex items-center justify-center gap-2">
              <span>←</span>
              <span>Destination Cap d'Agde</span>
            </span>
            <span className="mt-4 font-display text-2xl sm:text-3xl text-[#141414] font-light transition-colors group-hover:text-[#c5a059]">
              Cap d'Agde
            </span>
          </Link>
          <Link
            to="/"
            className="group flex flex-col items-center justify-center text-center rounded-2xl border border-[#e4e0d7] bg-[#fcfbf9] p-8 shadow-xs transition-all duration-500 hover:border-[#c5a059] hover:bg-white hover:shadow-xl hover:-translate-y-1"
          >
            <span className="eyebrow text-[9.5px] font-semibold uppercase tracking-[0.26em] text-[#c5a059] flex items-center justify-center gap-2">
              <span>Velvet Escapes</span>
              <span>→</span>
            </span>
            <span className="mt-4 font-display text-2xl sm:text-3xl text-[#141414] font-light transition-colors group-hover:text-[#c5a059]">
              {text.back}
            </span>
          </Link>
        </nav>
      </section>
    </main>
  );
}
