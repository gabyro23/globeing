"use client";

import { useEffect, useState } from "react";

// Classic "share" glyph: three connected nodes.
function ShareIcon() {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
      <circle cx="18" cy="5" r="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="6" cy="12" r="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="18" cy="19" r="3" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M8.6 10.5 L15.4 6.5 M8.6 13.5 L15.4 17.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

// Guía v2 share targets: flat palette circles with simple line glyphs
// (no brand colours, so the dialog reads as part of the site).
const G = { fill: "currentColor" };
const S = { fill: "none", stroke: "currentColor", strokeWidth: 1.9, strokeLinecap: "round", strokeLinejoin: "round" };
const GLYPHS = {
  whatsapp: (
    <>
      <path {...S} d="M12 3.2a8.8 8.8 0 0 0-7.6 13.2L3.3 20.7l4.4-1.1A8.8 8.8 0 1 0 12 3.2z" />
      <path
        {...G}
        d="M9.1 7.9c.3-.5.8-.5 1 0l.7 1.5c.1.3 0 .6-.2.8l-.5.5a5.6 5.6 0 0 0 2.6 2.6l.5-.5c.2-.2.5-.3.8-.2l1.5.7c.5.2.5.7 0 1-.9.7-2.1.8-3.2.2a8.5 8.5 0 0 1-3.4-3.4c-.6-1.1-.5-2.3.2-3.2z"
      />
    </>
  ),
  linkedin: (
    <>
      <rect {...G} x="4.6" y="9.4" width="3.2" height="10" rx="0.6" />
      <circle {...G} cx="6.2" cy="5.9" r="1.9" />
      <path
        {...G}
        d="M10.4 9.4h3v1.4c.5-.9 1.6-1.6 3.1-1.6 2.5 0 3.2 1.6 3.2 3.9v6.3h-3.2v-5.5c0-1.1-.3-1.9-1.4-1.9-1.2 0-1.6.8-1.6 1.9v5.5h-3.1z"
      />
    </>
  ),
  facebook: (
    <path
      {...G}
      d="M13.6 21v-7.4h2.6l.4-3.1h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.9v3.1h2.7V21z"
    />
  ),
  x: (
    <>
      <path {...G} d="M4.5 4h4.3l10.7 16h-4.3z" />
      <path {...S} strokeWidth="2.2" d="M18.6 4 13.2 10.2M10.6 13.4 5.2 20" />
    </>
  ),
  email: (
    <>
      <rect {...S} x="3.5" y="5.5" width="17" height="13" rx="2.5" />
      <path {...S} d="m4.5 7 7.5 6 7.5-6" />
    </>
  ),
};

const SHARE_TARGETS = [
  {
    key: "whatsapp",
    label: "WhatsApp",
    bg: "var(--aqua)",
    ink: "var(--space-indigo)",
    hrefFor: ({ text, url }) => `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`,
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    bg: "var(--maya)",
    ink: "var(--space-indigo)",
    hrefFor: ({ url }) => `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
  },
  {
    key: "facebook",
    label: "Facebook",
    bg: "var(--ultramar)",
    ink: "var(--floral)",
    hrefFor: ({ url }) => `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
  },
  {
    key: "x",
    label: "X",
    bg: "var(--space-indigo)",
    ink: "var(--floral)",
    hrefFor: ({ text, url }) =>
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
  },
  {
    key: "email",
    label: "Email",
    bg: "var(--fucsia)",
    ink: "var(--floral)",
    hrefFor: ({ title, text, url }) =>
      `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(`${text}\n\n${url}`)}`,
  },
];

// Reusable share trigger + popup: an icon (optionally labeled) that opens a
// small modal with social share links and a copyable URL. Ported from a
// standalone design prototype ("Share Popup") into a component so it can
// be dropped anywhere on the site with different copy per context (a
// random fact, a crossword board, eventually a saved comparison).
//
// - path: page to share, e.g. "/random-facts" — resolved to an absolute
//   URL client-side (window.location.origin), so it's correct on
//   localhost, a Vercel preview, or the final domain.
// - title: short caption shown in the modal + used as the email subject.
// - text: the actual message body for WhatsApp/X/Email.
// - label: optional visible button text (icon-only when omitted).
export default function ShareButton({ path, title, text, label, className }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  // Resolved straight from render (no state/effect needed): matches `path`
  // during SSR, and picks up the real origin once the browser has one.
  const url = typeof window !== "undefined" ? window.location.origin + path : path;

  useEffect(() => {
    if (!open) return undefined;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (!copied) return undefined;
    const t = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(t);
  }, [copied]);

  function handleCopy() {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    setCopied(true);
  }

  return (
    <>
      <button
        type="button"
        className={className || "share-button share-button--icon"}
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
      >
        <ShareIcon />
        {label && <span>{label}</span>}
      </button>

      {open && (
        <div className="share-modal-backdrop" role="presentation" onClick={() => setOpen(false)}>
          <div
            className="share-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Share"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="share-modal__header">
              <div className="share-modal__heading">
                <span className="share-modal__eyebrow">Share</span>
                <h2 className="share-modal__title">{title}</h2>
              </div>
              <button type="button" className="share-modal__close" aria-label="Close" onClick={() => setOpen(false)}>
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                  <path d="M6 6 18 18M18 6 6 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <div className="share-modal__grid">
              {SHARE_TARGETS.map((t) => (
                <a
                  key={t.key}
                  href={t.hrefFor({ title, text, url })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="share-modal__option"
                >
                  <span
                    className="share-modal__option-icon"
                    style={{ background: t.bg, color: t.ink }}
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 24 24" width="22" height="22">
                      {GLYPHS[t.key]}
                    </svg>
                  </span>
                  <span className="share-modal__option-label">{t.label}</span>
                </a>
              ))}
            </div>

            <div className="share-modal__link-label">Or copy the link</div>
            <div className="share-modal__link-row">
              <span className="share-modal__link-box" title={url}>
                {url}
              </span>
              <button
                type="button"
                className={"share-modal__copy" + (copied ? " is-copied" : "")}
                onClick={handleCopy}
              >
                {copied ? "Copied ✓" : "Copy link"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
