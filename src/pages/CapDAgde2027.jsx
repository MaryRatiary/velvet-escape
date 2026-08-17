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
  return (
    <main ref={useReveal()} className="text-[#141414]">
      <section className="relative h-[100dvh] min-h-[560px] overflow-hidden bg-[#0c1f1e]">
        <img
          src={heroImg}
          alt={text.title}
          className="animate-hero-zoom absolute inset-0 h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-black/45" />
        <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
          <span className="animate-appeared eyebrow text-[10px] text-white/85 sm:text-[11px]">
            {text.tag}
          </span>
          <span className="animate-appeared a-delay-1 my-6 rule-bronze w-16" />
          <h1 className="animate-appeared a-delay-1 max-w-4xl font-display text-4xl leading-[1.08] text-white sm:text-6xl lg:text-7xl text-balance">
            {text.title}
          </h1>
          <p className="animate-appeared a-delay-2 mt-6 label-caps text-white/85">
            {text.dates}
            {" · Velvet Escapes × Villamor Prime"}
          </p>
          <button
            type="button"
            onClick={openContact}
            className="animate-appeared a-delay-3 btn-outline-light mt-11"
          >
            {text.cta}
          </button>
          <p className="animate-appeared a-delay-4 eyebrow mt-10 text-[9px] text-white/75">
            {text.tagline}
          </p>
        </div>
      </section>

      <section className="bg-white px-6 py-24 sm:py-32">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <h2
            data-reveal
            className="font-display text-3xl leading-[1.2] text-[#141414] sm:text-4xl text-balance"
          >
            {text.subtitle}
          </h2>
          <p data-reveal className="mt-8 text-base font-light leading-8 text-[#3c3c3c] sm:text-lg">
            {text.lead}
          </p>
        </div>
      </section>

      <section className="bg-[#f7f5f0] px-6 py-24 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col items-center text-center" data-reveal>
            <p className="eyebrow text-[10px] text-[#a58a52]">{text.expectTitle}</p>
          </div>
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
            {text.expect.map((item, index) => (
              <article
                key={item.t}
                data-reveal
                className="flex flex-col items-center text-center lg:items-start lg:text-left"
              >
                <span className="font-display text-[13px] tracking-[0.3em] text-[#a58a52]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-display text-xl leading-snug text-[#141414] sm:text-[22px]">
                  {item.t}
                </h3>
                <p className="mt-3 text-[15px] font-light leading-7 text-[#3c3c3c]">{item.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0c1f1e] px-6 py-24 text-white sm:py-28">
        <div className="mx-auto max-w-4xl text-center">
          <p data-reveal className="eyebrow text-[10px] text-[#a58a52]">
            {text.partnerTag}
          </p>
          <div
            data-reveal
            className="mt-10 flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-10"
          >
            <div className="text-center">
              <p className="font-display text-[26px] uppercase leading-none tracking-[0.38em]">
                Velvet
              </p>
              <p className="eyebrow mt-2 text-[9px] text-white/70">Escapes</p>
            </div>
            <span className="font-display text-3xl text-[#a58a52]">&amp;</span>
            <div className="text-center">
              <p className="font-display text-[26px] italic leading-none tracking-[0.08em]">
                Villamor
              </p>
              <p className="eyebrow mt-2 text-[9px] text-white/70">Prime</p>
            </div>
          </div>
          <p
            data-reveal
            className="mx-auto mt-10 max-w-2xl text-[15px] font-light leading-8 text-white/70"
          >
            {text.partnerText}
          </p>
          <p data-reveal className="label-caps mt-8 text-white/60">
            {text.partnerCountries.join("  ·  ")}
          </p>
        </div>
      </section>

      <section className="bg-white px-6 py-24 sm:py-28">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-col items-center text-center" data-reveal>
            <p className="eyebrow text-[10px] text-[#a58a52]">{text.flyerTag}</p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <img
              data-reveal
              src={flyer.recto}
              alt={text.flyerAlt}
              loading="lazy"
              className="h-auto w-full rounded-sm shadow-[0_24px_60px_-30px_rgba(0,0,0,0.5)]"
            />
            <img
              data-reveal
              src={flyer.verso}
              alt={text.flyerAlt}
              loading="lazy"
              className="h-auto w-full rounded-sm shadow-[0_24px_60px_-30px_rgba(0,0,0,0.5)]"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#f7f5f0] px-6 py-24 sm:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <p data-reveal className="eyebrow text-[10px] text-[#a58a52]">
            {text.infoTitle}
          </p>
          <p data-reveal className="mt-8 text-base font-light leading-8 text-[#3c3c3c] sm:text-lg">
            {text.infoText}
          </p>
          <ul
            data-reveal
            className="mt-10 space-y-3 font-display text-lg text-[#141414] sm:text-xl"
          >
            <li>
              <a
                href={`https://wa.me/${TRIP_PHONE}`}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-[#a58a52]"
              >
                {TRIP_PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className="transition hover:text-[#a58a52]">
                {CONTACT_EMAIL}
              </a>
            </li>
            <li>
              <a
                href={`https://www.instagram.com/${INSTAGRAM}`}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-[#a58a52]"
              >
                @{INSTAGRAM}
              </a>
            </li>
          </ul>
          <p data-reveal className="mt-6 text-[13px] font-light text-[#3c3c3c]">
            {text.languages}
          </p>
          <div
            data-reveal
            className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
          >
            <button type="button" onClick={openContact} className="btn-filled">
              {text.cta}
            </button>
            <Link to="/cap-dagde" className="btn-outline">
              {text.discover}
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t hairline px-6 py-20 text-center">
        <div className="mx-auto flex max-w-2xl flex-col items-center" data-reveal>
          <p className="font-display text-2xl italic leading-snug text-[#141414] sm:text-3xl text-balance">
            {text.stats}
          </p>
          <Link to="/" className="btn-outline mt-10">
            {text.back}
          </Link>
        </div>
      </section>
    </main>
  );
}
