"use client";

import { useEffect } from "react";

export default function ScrollEffects() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.classList.add("on-stage");
        observer.unobserve(target);
      }
    });
    document.querySelectorAll(".section-title, .project, .desk, .services > div, .skills > div, .roles article, .contact h2")
      .forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);
  return null;
}
