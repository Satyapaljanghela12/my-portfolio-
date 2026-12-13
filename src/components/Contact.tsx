"use client";

import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { email } from "@/lib/profile";

export default function Contact() {
  const [message, setMessage] = useState("");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Email copied");
    } catch {
      setMessage("Select the address to copy it manually");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMessage(""), 3000);
  }

  return (
    <section className="wrap section contact" id="contact">
      <h2>
        <a href={`mailto:${email}`}>Let’s talk<span>.</span><ArrowUpRight aria-hidden="true" strokeWidth={1.5} /></a>
      </h2>
      <div className="email">
        <a href={`mailto:${email}`}>{email}</a>
        <button className="icon-button" aria-label="Copy email address" onClick={copyEmail} title="Copy email address">
          {message === "Email copied" ? <Check size={19} /> : <Copy size={19} />}
        </button>
        <span role="status">{message}</span>
      </div>
    </section>
  );
}
