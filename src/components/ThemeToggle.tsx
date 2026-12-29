"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "dark" | "light";

const THEME_CHANGE_EVENT = "portfolio-theme-change";

function subscribe(callback: () => void) {
  const handleStorage = (event: StorageEvent) => {
    if (event.key === "theme") {
      try {
        document.documentElement.classList.toggle(
          "dark",
          event.newValue === "dark"
        );
      } catch {
        // Ignore storage errors
      }
      callback();
    }
  };

  window.addEventListener(THEME_CHANGE_EVENT, callback);
  window.addEventListener("storage", handleStorage);

  return () => {
    window.removeEventListener(THEME_CHANGE_EVENT, callback);
    window.removeEventListener("storage", handleStorage);
  };
}

function getSnapshot(): Theme {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function getServerSnapshot(): Theme {
  return "light";
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggleTheme = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Ignore storage errors
    }
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  };

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        isDark ? "Switch to Day Edition (light mode)" : "Switch to Night Edition (dark mode)"
      }
      title={isDark ? "Day Edition" : "Night Edition"}
      className="group inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-rule px-2.5 font-mono text-[11px] tracking-[0.06em] text-ink-secondary uppercase transition-colors duration-200 hover:border-ink hover:text-ink"
    >
      <Sun
        className="h-3.5 w-3.5 dark:hidden"
        aria-hidden="true"
      />
      <Moon
        className="hidden h-3.5 w-3.5 dark:block"
        aria-hidden="true"
      />
      <span className="hidden sm:inline">{isDark ? "Day" : "Night"}</span>
    </button>
  );
}
