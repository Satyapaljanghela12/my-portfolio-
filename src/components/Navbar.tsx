"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { resume } from "@/lib/profile";
import MusicPlayer from "./MusicPlayer";
import ThemeToggle from "./ThemeToggle";
import { Avatar } from "./Pixels";

const links = [["hero", "Home"], ["projects", "Work"], ["about", "About"], ["experience", "Experience"], ["town", "Play"]];

function IndiaClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const clock = new Intl.DateTimeFormat("en-US", {
      hour: "2-digit", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata",
    });
    const tick = () => setTime(clock.format(new Date()));
    tick();
    const timer = window.setInterval(tick, 10000);
    return () => clearInterval(timer);
  }, []);
  return <time title="Bhopal, India (IST)" className="clock">{time}</time>;
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: Event) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <header className="masthead wrap" ref={header}>
      <a className="brand glass" href="#hero" onClick={() => setOpen(false)} aria-label="Satyapal Janghela home">
        <Avatar /> Satyapal
      </a>
      <div className="utilities glass">
        <button ref={trigger} className="menu-switch" aria-controls="navigation" aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
        <IndiaClock />
        <MusicPlayer />
        <a href="#contact" className="talk" onClick={() => setOpen(false)}>Let’s talk</a>
      </div>
      <nav id="navigation" className={`glass ${open ? "expanded" : ""}`} aria-label="Main">
        {links.map(([id, name]) => (
          <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{name}</a>
        ))}
        <a href={resume} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
          Resume <ArrowUpRight size={14} />
        </a>
      </nav>
      <ThemeToggle />
    </header>
  );
}
