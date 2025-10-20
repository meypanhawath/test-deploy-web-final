import { useEffect, useState } from "react";

export default function useDarkMode() {
  const getInitial = () => {
    try {
      const saved = localStorage.getItem("darkMode");
      if (saved !== null) return JSON.parse(saved);
    } catch {}
    if (typeof window !== "undefined" && window.matchMedia) {
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return false;
  };

  const [darkMode, setDarkMode] = useState(getInitial);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", darkMode); // Ensure the `dark` class is applied
    try {
      localStorage.setItem("darkMode", JSON.stringify(darkMode));
    } catch {}
  }, [darkMode]);

  // Follow OS only when no explicit preference saved
  useEffect(() => {
    if (localStorage.getItem("darkMode") !== null) return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e) => setDarkMode(e.matches);
    mq.addEventListener ? mq.addEventListener("change", onChange) : mq.addListener(onChange);
    return () => {
      mq.removeEventListener ? mq.removeEventListener("change", onChange) : mq.removeListener(onChange);
    };
  }, []);

  return { darkMode, setDarkMode };
}