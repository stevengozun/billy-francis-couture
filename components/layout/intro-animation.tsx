"use client";

import { useEffect, useRef, useState } from "react";

const HOLD_MS = 1700;
const FADE_MS = 700;
const STORAGE_KEY = "bfc.introSeen";

export function IntroAnimation() {
  // Render the intro in the initial SSR output so the very first paint shows the
  // overlay covering the homepage. A blocking inline script in the root layout
  // adds `intro-seen` to <html> on repeat visits, which hides this element via
  // CSS before the browser paints — so there's no flash of the intro either way.
  const [stage, setStage] = useState<"in" | "out" | "hidden">("in");
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      alreadySeen = true;
    }

    if (alreadySeen) {
      setStage("hidden");
      return;
    }

    document.body.style.overflow = "hidden";

    const t1 = window.setTimeout(() => setStage("out"), HOLD_MS);
    const t2 = window.setTimeout(() => {
      setStage("hidden");
      document.body.style.overflow = "";
      document.documentElement.classList.add("intro-seen");
      try {
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        // ignore
      }
    }, HOLD_MS + FADE_MS);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      document.body.style.overflow = "";
    };
  }, []);

  if (stage === "hidden") return null;

  return (
    <div
      ref={root}
      className={`intro ${stage === "out" ? "is-leaving" : ""}`}
      aria-hidden="true"
    >
      <div className="intro-inner">
        <div className="intro-mark">
          <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <circle
              className="ring"
              cx="50" cy="50" r="48"
              fill="#ffffff"
              stroke="#1A1A1A"
              strokeWidth="1.2"
            />
            <text
              x="50" y="54"
              textAnchor="middle"
              fontFamily="Helvetica, Arial, sans-serif"
              fontWeight={900}
              fontSize="9"
              fill="#1A1A1A"
              textLength="82"
              lengthAdjust="spacingAndGlyphs"
            >
              BILLYFRANCISCOUTURE
            </text>
          </svg>
        </div>
        <div className="intro-word">Billy Francis Couture</div>
        <div className="intro-sub">Handcrafted with heart</div>
        <div className="intro-rule" />
      </div>
    </div>
  );
}
