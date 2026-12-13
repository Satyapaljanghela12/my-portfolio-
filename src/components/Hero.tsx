"use client";

import { ArrowDown } from "lucide-react";
import { type PointerEvent, useRef } from "react";
import { AtomMark } from "./AtomMark";
import { PixelIcon } from "./Pixels";
import { GitHubIcon } from "./SocialLinks";

function Selection() {
  const frame = useRef<HTMLDivElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);

  function stretch(width: number, height: number) {
    const el = frame.current;
    if (!el) return;
    el.style.setProperty("--sx", String(Math.max(.76, Math.min(1.08, width))));
    el.style.setProperty("--sy", String(Math.max(.7, Math.min(1.16, height))));
  }

  function drag(event: PointerEvent<HTMLButtonElement>) {
    if (!start.current || !frame.current) return;
    stretch(1 + (event.clientX - start.current.x) / frame.current.offsetWidth,
      1 + (event.clientY - start.current.y) / frame.current.offsetHeight);
  }

  function release() {
    start.current = null;
    stretch(1, 1);
  }

  return (
    <div className="bounding headline" ref={frame}>
      <h1 aria-label="Satyapal Janghela, frontend and backend developer">
        <span>Frontend dev.<PixelIcon icon="browser" /></span>
        <span>Backend dev.<PixelIcon icon="terminal" /></span>
        <span><mark>Same person.</mark><PixelIcon icon="smile" /></span>
      </h1>
      <button className="handle" title="Drag this corner" aria-label="Resize headline. Drag or hold an arrow key, then release."
        onPointerDown={(event) => {
          start.current = { x: event.clientX, y: event.clientY };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={drag}
        onLostPointerCapture={release}
        onKeyDown={(e) => {
          if (!e.key.startsWith("Arrow")) return;
          e.preventDefault();
          stretch(e.key === "ArrowLeft" ? .84 : e.key === "ArrowRight" ? 1.08 : 1,
            e.key === "ArrowUp" ? .78 : e.key === "ArrowDown" ? 1.15 : 1);
        }}
        onKeyUp={release} onBlur={release}
      />
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="composition">
        <div className="tools tools-top">
          <span>From localhost,</span>
          <a href="#skills" aria-label="VS Code, React and TypeScript skills">
            <svg viewBox="0 0 32 32" aria-hidden="true">
              <path fill="#23a8f2" d="M23 1 3 20l-2-1v4l4 3 18-15v20l8-4V5Z"/>
              <path fill="#087fc4" d="m5 6-4 3 22 22V20Z"/>
              <path fill="#128edc" d="m23 1 8 4v22l-8 4Z"/>
            </svg>
            <svg viewBox="0 0 24 24" color="#46cef3" aria-hidden="true"><AtomMark /></svg>
            <svg viewBox="0 0 30 30" aria-hidden="true"><rect width="30" height="30" rx="3" fill="#307bd3"/><text x="4" y="26" fontWeight="700" fontSize="18" fill="white">TS</text></svg>
            <i>dev</i>
          </a>
        </div>
        <Selection />
        <div className="tools tools-bottom">
          <a href="#projects" aria-label="GitHub, Docker and cloud projects">
            <GitHubIcon />
            <svg viewBox="0 0 24 24" fill="#2496ed" aria-hidden="true">
              <path d="M10 3h3v3h-3zM6 7h3v3H6zm4 0h3v3h-3zM2 11h3v3H2zm4 0h3v3H6zm4 0h3v3h-3zm4 0h3v3h-3zm4.6-3.4c1.4.7 2.1 1.8 2.2 3.1 1.3-.3 2.3-.2 3.2.4-.7 1.5-1.9 2.2-4.1 2.2C18.4 18 15 21 9.2 21 4.1 21 1.2 19 .5 15h15.2c1.3 0 2.3-.5 3.1-1.5-1.2-1.6-1.2-4.1-.2-5.9" />
            </svg>
            <svg viewBox="0 0 38 32" aria-hidden="true"><text x="1" y="19" fontWeight="500" fontSize="21" fill="currentColor">aws</text><path d="M3 22q17 11 31 0l-5 1m5-1-2 5" fill="none" stroke="#ffa622" strokeWidth="2" /></svg>
            <i>prod</i>
          </a>
          <span>to the cloud.</span>
        </div>
      </div>
      <p className="hero-bio">I’m <strong>Satyapal Janghela</strong>, a full stack developer in Bhopal. I built a cloud IDE so I could code from any browser.</p>
      <a className="scroll-hint" href="#projects">Scroll for work <ArrowDown size={16} /></a>
    </section>
  );
}
