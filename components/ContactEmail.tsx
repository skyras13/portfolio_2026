"use client";

import { useState } from "react";

const EMAIL = "skyras13software@gmail.com";

export function ContactEmail() {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(EMAIL).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }, () => {});
  };
  return (
    <div className="contact-email-row">
      <a className="contact-email" href={`mailto:${EMAIL}`}>
        {EMAIL}
      </a>
      <button type="button" className="btn btn-ghost" onClick={copy} aria-live="polite">
        {copied ? "✓ copied" : "copy"}
      </button>
    </div>
  );
}
