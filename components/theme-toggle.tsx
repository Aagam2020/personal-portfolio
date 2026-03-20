"use client";

import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const root = document.documentElement;
    const current = root.dataset.theme === "dark" ? "dark" : "light";
    setTheme(current);
  }, []);

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    const root = document.documentElement;

    root.classList.add("theme-animating");
    root.classList.toggle("dark", nextTheme === "dark");
    root.dataset.theme = nextTheme;
    window.localStorage.setItem("theme", nextTheme);
    setTheme(nextTheme);
    window.setTimeout(() => root.classList.remove("theme-animating"), 180);
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="theme-switch"
      data-theme={theme}
      aria-label="Toggle theme"
    >
      <span className="theme-switch-thumb" aria-hidden="true" />
      <span className="theme-switch-label" data-mode="light">
        Li
      </span>
      <span className="theme-switch-label" data-mode="dark">
        Dk
      </span>
    </button>
  );
}
