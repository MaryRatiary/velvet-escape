import { useEffect, useState } from "react";
import { CONTACT_EMAIL, WHATSAPP_NUMBER } from "../lib/contact";

const copy = {
  fr: {
    eyebrow: "Nous contacter",
    title: "Parlons de votre séjour.",
    intro: "Renseignez vos coordonnées, nous vous répondons sur WhatsApp ou par e-mail, au choix.",
    leftTag: "Expériences Exclusives",
    leftText: "Conciergerie privée, atmosphère confidentielle et discrétion absolue en Europe et au Brésil.",
    name: "Nom complet",
    namePlaceholder: "Votre nom et prénom",
    email: "Adresse email",
    emailPlaceholder: "exemple@domaine.com",
    phone: "Téléphone",
    phonePlaceholder: "+33 6 00 00 00 00",
    message: "Votre demande",
    messagePlaceholder: "Dites-nous ce que vous recherchez…",
    send: "Envoyer sur WhatsApp",
    sendEmail: "Envoyer par e-mail",
    or: "ou",
    close: "Fermer",
    required: "Merci de renseigner votre nom et un message.",
    subject: "Nouvelle demande via velvetescapes.com",
  },
  pt: {
    eyebrow: "Fale conosco",
    title: "Vamos falar da sua viagem.",
    intro: "Preencha seus dados, respondemos pelo WhatsApp ou por e-mail, como preferir.",
    leftTag: "Experiências Exclusivas",
    leftText: "Concierge privado, atmosfera confidencial e discrição absoluta na Europa e no Brasil.",
    name: "Nome completo",
    namePlaceholder: "Seu nome completo",
    email: "E-mail",
    emailPlaceholder: "exemplo@dominio.com",
    phone: "Telefone",
    phonePlaceholder: "+55 11 90000-0000",
    message: "Sua mensagem",
    messagePlaceholder: "Conte-nos o que você procura…",
    send: "Enviar pelo WhatsApp",
    sendEmail: "Enviar por e-mail",
    or: "ou",
    close: "Fechar",
    required: "Por favor, informe seu nome e uma mensagem.",
    subject: "Nova solicitação via velvetescapes.com",
  },
  en: {
    eyebrow: "Contact us",
    title: "Let’s talk about your escape.",
    intro: "Leave your details and we’ll reply on WhatsApp or by email — your choice.",
    leftTag: "Exclusive Experiences",
    leftText: "Private concierge, confidential atmosphere, and ultimate privacy across Europe & Brazil.",
    name: "Full name",
    namePlaceholder: "Your full name",
    email: "Email address",
    emailPlaceholder: "example@domain.com",
    phone: "Phone",
    phonePlaceholder: "+1 (555) 000-0000",
    message: "Your request",
    messagePlaceholder: "Tell us what you’re looking for…",
    send: "Send on WhatsApp",
    sendEmail: "Send by email",
    or: "or",
    close: "Close",
    required: "Please provide your name and a message.",
    subject: "New enquiry via velvetescapes.com",
  },
};

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

export default function ContactModal({ locale }) {
  const text = copy[locale] || copy.fr;
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [showError, setShowError] = useState(false);

  useEffect(() => {
    const onOpen = () => {
      setShowError(false);
      setOpen(true);
    };
    window.addEventListener("open-contact", onOpen);
    return () => window.removeEventListener("open-contact", onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      event.key === "Escape" && setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const onChange = (field) => (event) =>
    setForm((prev) => ({
      ...prev,
      [field]: event.target.value,
    }));

  const buildBody = () =>
    [
      `${text.name}: ${form.name.trim()}`,
      `${text.email}: ${form.email.trim() || "—"}`,
      `${text.phone}: ${form.phone.trim() || "—"}`,
      "",
      `${text.message}:`,
      form.message.trim(),
    ].join("\n");

  const validate = () =>
    !form.name.trim() || !form.message.trim() ? (setShowError(true), false) : true;

  const close = () => {
    setOpen(false);
    setForm(emptyForm);
  };

  const sendWhatsApp = (event) => {
    if ((event.preventDefault(), !validate())) return;
    const message = `${text.subject}\n\n${buildBody()}`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener");
    close();
  };

  const sendEmail = () => {
    if (!validate()) return;
    const href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(text.subject)}&body=${encodeURIComponent(buildBody())}`;
    window.location.href = href;
    close();
  };

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5 transition-opacity duration-300 ${
        open ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
      aria-hidden={!open}
    >
      {/* Backdrop Overlay */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={() => setOpen(false)}
      />

      {/* Modal Card (Unified Background & Compact Zero-Scroll Layout) */}
      <div
        role="dialog"
        aria-modal="true"
        className={`relative w-full max-w-3xl overflow-hidden rounded-[24px] bg-[#faf8f5] shadow-[0_25px_70px_rgba(0,0,0,0.35)] border border-[#e8e5de] transition-all duration-400 ${
          open ? "translate-y-0 opacity-100 scale-100" : "translate-y-6 opacity-0 scale-95"
        }`}
      >
        {/* Close Button */}
        <button
          type="button"
          aria-label={text.close}
          onClick={() => setOpen(false)}
          className="absolute right-4 top-4 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-sm text-[#141414] transition-all hover:bg-[#0c1f1e] hover:text-white shadow-sm border border-black/5"
        >
          ✕
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left Column: ALL Text & Brand Introduction (Unified BG with UI/UX Padding) */}
          <div className="md:col-span-5 p-7 sm:p-9 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#e8e5de] bg-[#f4f0e8]/50">
            <div>
              <span className="eyebrow text-[9px] text-[#a58a52] uppercase tracking-[0.2em] font-semibold">
                {text.eyebrow}
              </span>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl leading-[1.18] text-[#141414] font-normal">
                {text.title}
              </h2>
              <p className="mt-3 text-xs font-light text-[#555] leading-relaxed">
                {text.intro}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#e4e0d7]">
              <p className="text-[11px] text-[#777] font-light leading-relaxed">
                {text.leftText}
              </p>
              <div className="mt-3 flex items-center justify-between text-[9px] uppercase tracking-widest text-[#a58a52] font-semibold">
                <span>✦ Velvet Escapes</span>
                <span>Exclusive</span>
              </div>
            </div>
          </div>

          {/* Right Column: Compact Form (Balanced Top/Bottom Padding & Refined Placeholders) */}
          <div className="md:col-span-7 px-6 sm:px-10 py-8 sm:py-10 flex flex-col justify-center items-center bg-[#faf8f5]">
            <form onSubmit={sendWhatsApp} className="w-full max-w-[340px] flex flex-col gap-2.5" noValidate>
              {/* Full Name Field */}
              <div className="relative rounded-xl border border-[#e4e0d7] bg-white px-3.5 py-1.5 focus-within:border-[#c5a059] focus-within:ring-1 focus-within:ring-[#c5a059] transition-all shadow-xs">
                <label className="block text-[8.5px] uppercase tracking-wider text-[#a58a52] font-semibold">
                  {text.name}
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder={text.namePlaceholder}
                    value={form.name}
                    onChange={onChange("name")}
                    autoComplete="name"
                    className="w-full bg-transparent text-xs text-[#141414] placeholder:text-[10.5px] placeholder:font-light placeholder:text-[#a09b90] focus:outline-none"
                  />
                  <svg
                    className="w-3.5 h-3.5 text-[#a58a52]/70 shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                </div>
              </div>

              {/* Email Field */}
              <div className="relative rounded-xl border border-[#e4e0d7] bg-white px-3.5 py-1.5 focus-within:border-[#c5a059] focus-within:ring-1 focus-within:ring-[#c5a059] transition-all shadow-xs">
                <label className="block text-[8.5px] uppercase tracking-wider text-[#a58a52] font-semibold">
                  {text.email}
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="email"
                    placeholder={text.emailPlaceholder}
                    value={form.email}
                    onChange={onChange("email")}
                    autoComplete="email"
                    className="w-full bg-transparent text-xs text-[#141414] placeholder:text-[10.5px] placeholder:font-light placeholder:text-[#a09b90] focus:outline-none"
                  />
                  <svg
                    className="w-3.5 h-3.5 text-[#a58a52]/70 shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
              </div>

              {/* Phone Field */}
              <div className="relative rounded-xl border border-[#e4e0d7] bg-white px-3.5 py-1.5 focus-within:border-[#c5a059] focus-within:ring-1 focus-within:ring-[#c5a059] transition-all shadow-xs">
                <label className="block text-[8.5px] uppercase tracking-wider text-[#a58a52] font-semibold">
                  {text.phone}
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="tel"
                    placeholder={text.phonePlaceholder}
                    value={form.phone}
                    onChange={onChange("phone")}
                    autoComplete="tel"
                    className="w-full bg-transparent text-xs text-[#141414] placeholder:text-[10.5px] placeholder:font-light placeholder:text-[#a09b90] focus:outline-none"
                  />
                  <svg
                    className="w-3.5 h-3.5 text-[#a58a52]/70 shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
              </div>

              {/* Message Field */}
              <div className="relative rounded-xl border border-[#e4e0d7] bg-white px-3.5 py-1.5 focus-within:border-[#c5a059] focus-within:ring-1 focus-within:ring-[#c5a059] transition-all shadow-xs">
                <label className="block text-[8.5px] uppercase tracking-wider text-[#a58a52] font-semibold">
                  {text.message}
                </label>
                <div className="flex items-start gap-2">
                  <textarea
                    rows={1.5}
                    placeholder={text.messagePlaceholder}
                    value={form.message}
                    onChange={onChange("message")}
                    className="w-full resize-none bg-transparent text-xs text-[#141414] placeholder:text-[10.5px] placeholder:font-light placeholder:text-[#a09b90] focus:outline-none"
                  />
                  <svg
                    className="w-3.5 h-3.5 text-[#a58a52]/70 shrink-0 mt-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                      d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                    />
                  </svg>
                </div>
              </div>

              {showError && (
                <p className="text-[11px] text-[#a23c2e] font-medium">{text.required}</p>
              )}

              {/* Action Buttons */}
              <div className="mt-1 flex flex-col gap-2">
                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#0c1f1e] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-white transition-all hover:bg-[#c5a059] hover:text-[#0c1f1e] shadow-md hover:shadow-lg active:scale-[0.99]"
                >
                  <span>{text.send}</span>
                  <span className="text-xs">→</span>
                </button>

                <div className="flex items-center gap-3 my-0.5">
                  <span className="h-px flex-1 bg-[#e4e0d7]" />
                  <span className="text-[9px] uppercase tracking-[0.2em] text-[#9a958b] font-medium">
                    {text.or}
                  </span>
                  <span className="h-px flex-1 bg-[#e4e0d7]" />
                </div>

                <button
                  type="button"
                  onClick={sendEmail}
                  className="flex items-center justify-center gap-2 rounded-xl border border-[#0c1f1e] bg-transparent px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-[#0c1f1e] transition-all hover:bg-[#0c1f1e] hover:text-white active:scale-[0.99]"
                >
                  <span>{text.sendEmail}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
