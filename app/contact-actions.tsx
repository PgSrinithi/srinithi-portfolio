"use client";

import { useState } from "react";

export default function ContactActions({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <div className="footer-contact-actions">
      <span className="footer-email">{email}</span>
      <button className="copy-email" type="button" onClick={copyEmail}>
        {copied ? "Email copied" : "Copy email"}
      </button>
      <a className="open-email" href={`mailto:${email}`}>
        Open email app <span>↗</span>
      </a>
    </div>
  );
}