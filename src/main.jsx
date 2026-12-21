import React from "react";
import { createRoot } from "react-dom/client";
import { inject } from "@vercel/analytics";
import App from "./App.jsx";
import "primeicons/primeicons.css";
import "./styles.css";
import "./rebrand/rebrand.css";
import "./rebrand/polish.css";
import "./rebrand/showcase.css";

inject({ mode: "auto" });

async function getInitialLanguage() {
  try {
    // Earlier releases stored automatic defaults under "sergey-language".
    const saved = localStorage.getItem("sergey-language-choice");
    if (saved === "ru" || saved === "en") return saved;
  } catch {
    // Country detection is still available when storage is disabled.
  }

  try {
    const response = await fetch("/api/language", { signal: AbortSignal.timeout(950) });
    if (response.ok) {
      const { language } = await response.json();
      if (language === "ru") return "ru";
    }
  } catch {
    // Static previews and network failures use English.
  }
  return "en";
}

getInitialLanguage().then((initialLanguage) => {
  createRoot(document.getElementById("root")).render(
    <React.StrictMode>
      <App initialLanguage={initialLanguage} />
    </React.StrictMode>,
  );
});
