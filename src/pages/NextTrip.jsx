import { useReveal } from "../hooks/useReveal";
import { openContact } from "../lib/contact";
import { Link } from "react-router-dom";

const sponsorImg = "/public_html/WhatsApp%20Image%202026-07-02%20at%2014.57.52.jpeg";
const wyyldeLogo = "/public_html/wyylde.jpg";
export function SponsorBadge({ light = true, className = "" }) {
  return (
    <div className={`flex flex-col items-center gap-3 ${className}`}>
      <span className={`eyebrow text-[9px] ${light ? "text-white/75" : "text-[#3c3c3c]"}`}>
        Sponsor officiel × Official Sponsor
      </span>
      <span className="inline-flex items-center rounded-sm bg-white px-5 py-2.5 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.4)]">
        <img src={wyyldeLogo} alt="WYYLDE" className="h-6 w-auto object-contain sm:h-7" />
      </span>
    </div>
  );
}
const copy = {
  fr: {
    tag: "Prochain voyage",
    dates: "Du 5 au 12 février 2027",
    title: "Carnaval libertin au Brésil 2027",
    subtitle:
      "Une semaine exceptionnelle d’immersion, entre fête, soleil, liberté et rencontres internationales.",
    lead: "Rejoignez une aventure unique au cœur du Nordeste brésilien : 7 jours / 7 nuits au Villamor Prime, près de 90 couples internationaux venus d’Europe, des USA et du Brésil, et une ambiance festive, glamour et totalement libérée pendant la semaine du Carnaval.",
    programTitle: "Votre programme",
    program: [
      {
        t: "Plage naturiste de Tambaba",
        d: "Tous les après-midis : soleil, mer chaude et ambiance unique sur l’une des plus belles plages naturistes du pays.",
      },
      {
        t: "Après-midi en catamaran privatisé",
        d: "Un événement exclusif en mer avec DJ, musique, cocktails, rencontres et une atmosphère festive inoubliable.",
      },
      {
        t: "D.Ross aux platines",
        d: "Le DJ vous accompagne et fait monter la température pendant toute la semaine.",
      },
      {
        t: "Rencontres internationales",
        d: "Une expérience pensée pour favoriser les rencontres entre couples du monde entier, dans une atmosphère conviviale, élégante et festive.",
      },
    ],

    includedTitle: "Inclus dans votre séjour",
    included: [
      "Hébergement en appartement au Villamor Prime",
      "Petit-déjeuner inclus",
      "Demi-pension incluse",
      "Transferts aéroport ↔ lieu de vacances inclus",
      "Accompagnement du groupe pendant tout le séjour",
      "Organisation et assistance sur place",
    ],

    pricingTitle: "Tarifs par personne",
    pricingHead: ["Type d’hébergement", "Prix"],
    pricing: [
      ["Appartement de luxe ou Studio", "2 238 €"],
      ["Confort ou Master", "2 538 €"],
      ["Duplex ou Suite Villa", "2 921 €"],
      ["Suite Duplex", "3 048 €"],
    ],

    note: "Nombre de places limité — réservations prochainement ouvertes avec Velvet Escapes.",
    stats:
      "90 couples • 1 semaine • Une seule expérience : le Brésil comme vous ne l’avez jamais vécu.",
    cta: "Réserver ma place",
    back: "Retour à l’accueil",
  },
  pt: {
    tag: "Próxima viagem",
    dates: "De 5 a 12 de fevereiro de 2027",
    title: "Carnaval libertino no Brasil 2027",
    subtitle:
      "Uma semana excepcional de imersão, entre festa, sol, liberdade e encontros internacionais.",
    lead: "Junte-se a uma aventura única no coração do Nordeste brasileiro: 7 dias / 7 noites no Villamor Prime, quase 90 casais internacionais vindos da Europa, dos EUA e do Brasil, e um clima festivo, glamouroso e totalmente livre durante a semana do Carnaval.",
    programTitle: "Seu programa",
    program: [
      {
        t: "Praia naturista de Tambaba",
        d: "Todas as tardes: sol, mar quente e um clima único em uma das mais belas praias naturistas do país.",
      },
      {
        t: "Tarde em catamarã privativo",
        d: "Um evento exclusivo no mar com DJ, música, coquetéis, encontros e uma atmosfera festiva inesquecível.",
      },
      {
        t: "D.Ross nas pick-ups",
        d: "O DJ acompanha você e faz a temperatura subir durante toda a semana.",
      },
      {
        t: "Encontros internacionais",
        d: "Uma experiência pensada para favorecer encontros entre casais do mundo inteiro, em uma atmosfera acolhedora, elegante e festiva.",
      },
    ],

    includedTitle: "Incluído na sua estadia",
    included: [
      "Hospedagem em apartamento no Villamor Prime",
      "Café da manhã incluído",
      "Meia pensão incluída",
      "Transfers aeroporto ↔ local de férias incluídos",
      "Acompanhamento do grupo durante toda a estadia",
      "Organização e assistência no local",
    ],

    pricingTitle: "Preços por pessoa",
    pricingHead: ["Tipo de hospedagem", "Preço"],
    pricing: [
      ["Apartamento de luxo ou Studio", "€ 2.238"],
      ["Conforto ou Master", "€ 2.538"],
      ["Duplex ou Suíte Villa", "€ 2.921"],
      ["Suíte Duplex", "€ 3.048"],
    ],

    note: "Número de lugares limitado — reservas abrem em breve com a Velvet Escapes.",
    stats: "90 casais • 1 semana • Uma única experiência: o Brasil como você nunca viveu.",
    cta: "Reservar meu lugar",
    back: "Voltar ao início",
  },
  en: {
    tag: "Next trip",
    dates: "From 5 to 12 February 2027",
    title: "Libertine Carnival in Brazil 2027",
    subtitle:
      "One exceptional week of immersion — celebration, sunshine, freedom and international encounters.",
    lead: "Join a unique adventure in the heart of Brazil’s Nordeste: 7 days / 7 nights at Villamor Prime, nearly 90 international couples from Europe, the USA and Brazil, and a festive, glamorous and totally free-spirited atmosphere throughout Carnival week.",
    programTitle: "Your programme",
    program: [
      {
        t: "Tambaba naturist beach",
        d: "Every afternoon: sun, warm sea and a unique vibe on one of the country’s most beautiful naturist beaches.",
      },
      {
        t: "Afternoon on a private catamaran",
        d: "An exclusive event at sea with DJ, music, cocktails, encounters and an unforgettable festive atmosphere.",
      },
      {
        t: "D.Ross on the decks",
        d: "The DJ keeps the energy high and raises the temperature all week long.",
      },
      {
        t: "International encounters",
        d: "An experience designed to spark encounters between couples from around the world, in a convivial, elegant and festive atmosphere.",
      },
    ],

    includedTitle: "Included in your stay",
    included: [
      "Apartment accommodation at Villamor Prime",
      "Breakfast included",
      "Half board included",
      "Airport ↔ resort transfers included",
      "Group host throughout the stay",
      "On-site organisation and assistance",
    ],

    pricingTitle: "Prices per person",
    pricingHead: ["Accommodation type", "Price"],
    pricing: [
      ["Luxury Apartment or Studio", "€2,238"],
      ["Comfort or Master", "€2,538"],
      ["Duplex or Villa Suite", "€2,921"],
      ["Duplex Suite", "€3,048"],
    ],

    note: "Limited places — bookings opening soon with Velvet Escapes.",
    stats: "90 couples • 1 week • A single experience: Brazil as you’ve never lived it.",
    cta: "Book my place",
    back: "Back to home",
  },
};
export default function NextTrip({ locale }) {
  const text = copy[locale] || copy.fr;
  return (
    <main ref={useReveal()} className="text-[#141414]">
      <section className="relative h-[100dvh] min-h-[560px] overflow-hidden bg-[#0c1f1e]">
        <img
          src={sponsorImg}
          alt={text.title}
          className="animate-hero-zoom absolute inset-0 h-full w-full object-cover"
        />

        <div className="pointer-events-none absolute inset-0 bg-black/40" />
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
            {" · Villamor Prime"}
          </p>
          <button
            type="button"
            onClick={openContact}
            className="animate-appeared a-delay-3 btn-outline-light mt-11"
          >
            {text.cta}
          </button>
          <SponsorBadge className="animate-appeared a-delay-4 mt-10" />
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
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-col items-center text-center" data-reveal>
            <p className="eyebrow text-[10px] text-[#a58a52]">{text.programTitle}</p>
          </div>
          <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-10">
            {text.program.map((step) => (
              <article key={step.t} data-reveal className="flex flex-col">
                <h3 className="font-display text-2xl text-[#141414] sm:text-[26px]">{step.t}</h3>
                <p className="mt-3 text-[15px] font-light leading-7 text-[#3c3c3c]">{step.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-white px-6 py-24 sm:py-28">
        <div className="mx-auto max-w-3xl">
          <div className="flex flex-col items-center text-center" data-reveal>
            <p className="eyebrow text-[10px] text-[#a58a52]">{text.includedTitle}</p>
          </div>
          <div className="mt-12" data-reveal>
            <div className="rule" />
            {text.included.map((item) => (
              <div key={item} className="border-b hairline py-5 text-center">
                <span className="font-display text-xl text-[#141414] sm:text-[22px]">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#0c1f1e] px-6 py-24 text-white sm:py-28">
        <div className="mx-auto max-w-3xl">
          <div className="flex flex-col items-center text-center" data-reveal>
            <p className="eyebrow text-[10px] text-white/60">{text.pricingTitle}</p>
          </div>
          <div className="mt-12 border-t border-white/15" data-reveal>
            {text.pricing.map(([label, price]) => (
              <div
                key={label}
                className="flex items-baseline justify-between gap-4 border-b border-white/15 py-5"
              >
                <span className="min-w-0 font-display text-base sm:text-xl">{label}</span>
                <span className="flex-none font-display text-lg text-white sm:text-2xl">{price}</span>
              </div>
            ))}
          </div>
          <p
            data-reveal
            className="mt-10 text-center text-[13px] font-light leading-7 text-white/60"
          >
            {text.note}
          </p>
          <div className="mt-10 flex justify-center" data-reveal>
            <button type="button" onClick={openContact} className="btn-filled-light">
              {text.cta}
            </button>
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
