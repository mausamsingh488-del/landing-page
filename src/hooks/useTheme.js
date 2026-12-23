import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "login-theme";

export function readCurrentTheme() {
  if (typeof window === "undefined") return "dark";
  const attr = document.documentElement.dataset.theme;
  if (attr === "light" || attr === "dark") return attr;
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === "light" || saved === "dark") return saved;
  return "dark";
}

export function applyTheme(theme) {
  const next = theme === "light" ? "light" : "dark";
  if (typeof document !== "undefined") {
    document.documentElement.dataset.theme = next;
    document.documentElement.style.colorScheme = next;
  }
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // ignore storage quota errors
  }
  return next;
}

export function useTheme() {
  const [theme, setThemeState] = useState(readCurrentTheme);

  useEffect(() => {
    const sync = () => setThemeState(readCurrentTheme());
    sync();

    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "class"],
    });

    window.addEventListener("storage", sync);
    return () => {
      observer.disconnect();
      window.removeEventListener("storage", sync);
    };
  }, []);

  const setTheme = useCallback((nextTheme) => {
    const applied = applyTheme(nextTheme);
    setThemeState(applied);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((current) => applyTheme(current === "dark" ? "light" : "dark"));
  }, []);

  return {
    theme,
    isDark: theme === "dark",
    setTheme,
    toggleTheme,
  };
}

export default useTheme;
