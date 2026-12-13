import type { PointerEvent } from "react";

// Unit coordinates relative to the center keep the same effect at any card size.
export function followPointer({ currentTarget, clientX, clientY, pointerType }: PointerEvent<HTMLElement>) {
  if (pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const { left, top, width, height } = currentTarget.getBoundingClientRect();
  currentTarget.style.setProperty("--mx", String(((clientX - left) / width) * 2 - 1));
  currentTarget.style.setProperty("--my", String(((clientY - top) / height) * 2 - 1));
}

export function centerPointer({ currentTarget }: PointerEvent<HTMLElement>) {
  currentTarget.style.removeProperty("--mx");
  currentTarget.style.removeProperty("--my");
}
