import { useCallback, useState } from "react";
import { flushSync } from "react-dom";

export type Theme = "light" | "dark";

const KEY = "theme";
const DURATION_MS = 750;

function readTheme(): Theme {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

/**
 * Light is the default. Toggling uses the View Transitions API so the new theme
 * grows as a circle from the bottom-left corner until it covers the page.
 * Browsers without the API (or with reduced motion on) switch instantly.
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(readTheme);

  const toggle = useCallback(() => {
    const next: Theme = readTheme() === "dark" ? "light" : "dark";

    const apply = () => {
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem(KEY, next);
      } catch {
        /* storage blocked: the theme still changes for this visit */
      }
      flushSync(() => setTheme(next));
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !document.startViewTransition) {
      apply();
      return;
    }

    const transition = document.startViewTransition(apply);
    const w = window.innerWidth;
    const h = window.innerHeight;
    const radius = Math.hypot(w, h); // reaches the far top-right corner

    transition.ready
      .then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at 0px ${h}px)`, `circle(${radius}px at 0px ${h}px)`] },
          { duration: DURATION_MS, easing: "cubic-bezier(.65,0,.35,1)", pseudoElement: "::view-transition-new(root)" },
        );
      })
      .catch(() => {
        /* transition was skipped: the theme is already applied */
      });
  }, []);

  return { theme, toggle };
}
