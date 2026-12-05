"use client";

import { useState } from "react";

const CONTACT_EMAIL = "gabyro23@gmail.com";

// Guía v2: line icons in a colored circle (aqua email, coral location).
function MailIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="3" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M4 7 L12 13 L20 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 21 C 12 21 5 14.5 5 9.5 A7 7 0 0 1 19 9.5 C 19 14.5 12 21 12 21 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="9.5" r="2.6" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

const CONTACT_METHODS = [
  { Icon: MailIcon, color: "var(--aqua)", label: "Email", value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
  { Icon: PinIcon, color: "var(--coral)", label: "Location", value: "Barcelona, Spain" },
];

// Contact page: a short intro + contact details on the left, a message
// form on the right. Ported from a standalone design prototype into the
// site's own layout/tokens/language.
export default function ContactPage() {
  const [form, setForm] = useState({ name: "", message: "" });
  const [status, setStatus] = useState("");

  function updateField(key) {
    return (e) => {
      setForm((f) => ({ ...f, [key]: e.target.value }));
      setStatus("");
    };
  }

  // No backend: the form just opens the visitor's own email app with a
  // message to CONTACT_EMAIL already filled in (mailto:).
  function handleSubmit(e) {
    e.preventDefault();
    if (!form.message.trim()) {
      setStatus("Please write a message first.");
      return;
    }
    const subject = form.name.trim() ? `Globeing — message from ${form.name.trim()}` : "Globeing — message";
    const href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(form.message)}`;
    window.location.href = href;
    setStatus(`Your email app should open now. If it doesn't, write to us at ${CONTACT_EMAIL}.`);
  }

  return (
    <div className="contact-page">
      <div className="contact-page__intro">
        <span className="eyebrow">About</span>
        <h1 className="app-hero__title">
          Contact <span className="marker">us</span>
        </h1>
        <p className="app-hero__subtitle">
          Have questions about the data, need help comparing countries, or want to share feedback?
          We&apos;d love to hear from you.
        </p>

        <div className="contact-methods">
          {CONTACT_METHODS.map((m) => (
            <div className="contact-method" key={m.label}>
              <div className="contact-method__icon" style={{ background: m.color }} aria-hidden="true">
                <m.Icon />
              </div>
              <div>
                <div className="contact-method__label">{m.label}</div>
                <div className="contact-method__value">
                  {m.href ? <a href={m.href}>{m.value}</a> : m.value}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>
        <h2 className="contact-form__title">
          Get in <span className="contact-form__underline">touch.</span>
        </h2>

        <label className="contact-form__label" htmlFor="contact-name">
          Name
        </label>
        <input
          id="contact-name"
          className="contact-form__input"
          value={form.name}
          onChange={updateField("name")}
          placeholder="Your name"
        />

        <label className="contact-form__label" htmlFor="contact-message">
          Message
        </label>
        <textarea
          id="contact-message"
          className="contact-form__input contact-form__input--textarea"
          value={form.message}
          onChange={updateField("message")}
          placeholder="How can we help?"
          required
        />

        <div className="contact-form__footer">
          <button type="submit" className="contact-form__submit">
            <MailIcon /> Open in my email app
          </button>
          {status && <span className="contact-form__status">{status}</span>}
        </div>
      </form>
    </div>
  );
}
