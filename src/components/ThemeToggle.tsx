"use client";

export default function ThemeToggle() {
  function changeTheme() {
    const light = document.documentElement.classList.toggle("light");
    try {
      localStorage.setItem("theme", light ? "light" : "dark");
    } catch {
      // Theme changes still work when storage is disabled.
    }
  }

  function toggle() {
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      changeTheme();
      return;
    }
    const root = document.documentElement;
    root.classList.add("changing-theme");
    document.startViewTransition(changeTheme).finished.finally(() => root.classList.remove("changing-theme"));
  }

  return (
    <button aria-label="Toggle color theme" title="Pull to switch the light" className="lamp" onClick={toggle}>
      <span className="shade" /><span className="bulb" /><span className="pull" />
    </button>
  );
}
