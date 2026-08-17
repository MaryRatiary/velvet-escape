import { useEffect, useState } from "react";
import { CONTACT_EMAIL, WHATSAPP_NUMBER } from "../lib/contact";

const copy = {
  fr: {
    eyebrow: "Nous contacter",
    title: "Parlons de votre séjour.",
    intro: "Renseignez vos coordonnées, nous vous répondons sur WhatsApp ou par e-mail, au choix.",
    name: "Nom complet",
    email: "Adresse email",
    phone: "Téléphone",
    message: "Votre message",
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
    name: "Nome completo",
    email: "E-mail",
    phone: "Telefone",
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
    name: "Full name",
    email: "Email address",
    phone: "Phone",
    message: "Your message",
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
    ].join(`
`);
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
  const inputClass =
    "w-full border-b hairline bg-transparent py-3 text-[15px] font-light text-[#141414] placeholder:text-[#9a958b] focus:border-[#0c1f1e] focus:outline-none transition-colors";
  return (
    <div
      className={`fixed inset-0 z-[70] flex items-center justify-center px-5 transition-opacity duration-400 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      aria-hidden={!open}
    >
      <div className="absolute inset-0 bg-black/55" onClick={() => setOpen(false)} />
      <div
        role="dialog"
        aria-modal="true"
        className={`relative max-h-[90dvh] w-full max-w-lg overflow-y-auto bg-white px-6 py-9 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.5)] transition-all duration-500 sm:px-12 sm:py-12 ${open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
      >
        <button
          type="button"
          aria-label={text.close}
          onClick={() => setOpen(false)}
          className="absolute right-6 top-6 text-2xl leading-none text-[#3c3c3c] transition hover:text-[#0c1f1e]"
        >
          ×
        </button>
        <p className="eyebrow text-[10px] text-[#a58a52]">{text.eyebrow}</p>
        <h2 className="mt-4 font-display text-3xl leading-tight text-[#141414] sm:text-4xl">
          {text.title}
        </h2>
        <p className="mt-4 text-[15px] font-light leading-7 text-[#3c3c3c]">{text.intro}</p>
        <form onSubmit={sendWhatsApp} className="mt-8 flex flex-col gap-6" noValidate>
          <input
            className={inputClass}
            type="text"
            placeholder={text.name}
            value={form.name}
            onChange={onChange("name")}
            autoComplete="name"
          />

          <input
            className={inputClass}
            type="email"
            placeholder={text.email}
            value={form.email}
            onChange={onChange("email")}
            autoComplete="email"
          />

          <input
            className={inputClass}
            type="tel"
            placeholder={text.phone}
            value={form.phone}
            onChange={onChange("phone")}
            autoComplete="tel"
          />

          <textarea
            className={`${inputClass} resize-none`}
            rows={3}
            placeholder={text.messagePlaceholder}
            value={form.message}
            onChange={onChange("message")}
          />

          {showError && <p className="text-[13px] text-[#a23c2e]">{text.required}</p>}
          <button type="submit" className="btn-filled mt-2 w-full">
            {text.send}
          </button>
          <div className="flex items-center gap-4">
            <span className="h-px flex-1 bg-[#e4e0d7]" />
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#9a958b]">{text.or}</span>
            <span className="h-px flex-1 bg-[#e4e0d7]" />
          </div>
          <button type="button" onClick={sendEmail} className="btn-outline -mt-2 w-full">
            {text.sendEmail}
          </button>
        </form>
      </div>
    </div>
  );
}
