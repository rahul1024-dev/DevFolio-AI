

import { useState, useEffect } from "react";

import Preview from "../components/PortfolioStudio/Preview";

import PremiumPreview from "../components/PortfolioPreview/PortfolioPreview";

/* ==========================================
   PREMIUM THEMES
========================================== */

const PREMIUM_THEMES = [
  "emerald-tech",
  "creative-flame",
  "golden-developer",
  "ivory-studio",
  "editorial-split",
  "midnight-orange",
  "horizon",
  "alpine-minimal",
  "pure-canvas",
  "noir-creative",
];

/* ==========================================
   LIVE DEMO THEMES
========================================== */

const DEMO_THEMES = [
  "emerald-tech",
  "creative-flame",
  "golden-developer",
  "ivory-studio",
  "editorial-split",
];

/* ==========================================
   DEMO ACCENT COLORS
========================================== */

const DEMO_COLORS = {
  "emerald-tech": "#32df88",
  "creative-flame": "#ff501b",
  "golden-developer": "#dfb65b",
  "ivory-studio": "#e8e0d3",
  "editorial-split": "#c4d9ff",
};

/* ==========================================
   DEMO BACKGROUNDS
========================================== */

const DEMO_BACKGROUNDS = {
  "emerald-tech": "rgba(10, 15, 12, 0.95)",

  "creative-flame": "rgba(15, 10, 8, 0.95)",

  "golden-developer": "rgba(20, 16, 9, 0.95)",

  "ivory-studio": "rgba(34, 34, 34, 0.95)",

  "editorial-split": "rgba(15, 28, 49, 0.92)",
};

/* ==========================================
   LOAD PORTFOLIO DATA
========================================== */

const loadPortfolioData = () => {
  try {
    const savedData =
      localStorage.getItem("portfolioData");

    return savedData
      ? JSON.parse(savedData) || {}
      : {};
  } catch (error) {
    console.error(
      "Failed to load portfolio:",
      error
    );

    return {};
  }
};

/* ==========================================
   PORTFOLIO PREVIEW
========================================== */

function PortfolioPreview() {
  const [portfolio, setPortfolio] =
    useState(loadPortfolioData);

  const [demoMode, setDemoMode] =
    useState(false);

  /* ==========================================
     LIVE PORTFOLIO SYNCHRONIZATION
  ========================================== */

  useEffect(() => {
    const syncPortfolio = () => {
      setPortfolio(loadPortfolioData());
    };

    const handleStorageChange = (event) => {
      if (
        event.key === "portfolioData" ||
        event.key === null
      ) {
        syncPortfolio();
      }
    };

    const handleVisibilityChange = () => {
      if (
        document.visibilityState === "visible"
      ) {
        syncPortfolio();
      }
    };

    window.addEventListener(
      "storage",
      handleStorageChange
    );

    window.addEventListener(
      "focus",
      syncPortfolio
    );

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    syncPortfolio();

    return () => {
      window.removeEventListener(
        "storage",
        handleStorageChange
      );

      window.removeEventListener(
        "focus",
        syncPortfolio
      );

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );
    };
  }, []);

  /* ==========================================
     THEME SELECTION
  ========================================== */

  const selectedTheme =
    portfolio.theme || "professional";

  const isPremiumTheme =
    PREMIUM_THEMES.includes(selectedTheme);

  const supportsDemo =
    DEMO_THEMES.includes(selectedTheme);

  const isEditorialSplit =
    selectedTheme === "editorial-split";

  const accentColor =
    DEMO_COLORS[selectedTheme] || "#32df88";

  const demoBackground =
    DEMO_BACKGROUNDS[selectedTheme] ||
    "rgba(10, 15, 12, 0.95)";

  /* ==========================================
     RESET DEMO WHEN THEME CHANGES
  ========================================== */

  useEffect(() => {
    setDemoMode(false);
  }, [selectedTheme]);

  /* ==========================================
     CHANGE PREVIEW MODE
  ========================================== */

  const changePreview = (value) => {
    setDemoMode(value);

    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  };

  /* ==========================================
     PREVIEW SWITCH POSITION
  ========================================== */

  const switchPosition = isEditorialSplit
    ? {
        top: "65px",
        right: "20px",
        bottom: "auto",
        left: "auto",
        transform: "none",
      }
    : {
        bottom: "20px",
        left: "50%",
        transform: "translateX(-50%)",
      };

  /* ==========================================
     PREVIEW BUTTON STYLING
  ========================================== */

  const buttonStyle = (active) => ({
    padding: isEditorialSplit
      ? "10px 15px"
      : "12px 20px",

    border: "none",

    borderRadius: "30px",

    background: active
      ? accentColor
      : "transparent",

    color: active
      ? "#080808"
      : "#ffffff",

    fontWeight: 700,

    fontSize: isEditorialSplit
      ? "11px"
      : "13px",

    cursor: "pointer",

    transition: "all 0.3s ease",
  });

  /* ==========================================
     RENDER PORTFOLIO
  ========================================== */

  return (
    <>
      {/* ============== LIVE DEMO SWITCH ============== */}

      {supportsDemo && (
        <div
          role="group"
          aria-label="Portfolio preview mode"
          style={{
            position: "fixed",

            ...switchPosition,

            zIndex: 10000,

            display: "flex",

            alignItems: "center",

            gap: "6px",

            padding: isEditorialSplit
              ? "5px"
              : "7px",

            borderRadius: "50px",

            background: demoBackground,

            border: `1px solid ${accentColor}40`,

            backdropFilter: "blur(20px)",

            WebkitBackdropFilter: "blur(20px)",

            boxShadow:
              "0 10px 40px rgba(0,0,0,0.35)",

            whiteSpace: "nowrap",
          }}
        >
          <button
            type="button"
            aria-pressed={!demoMode}
            onClick={() =>
              changePreview(false)
            }
            style={buttonStyle(!demoMode)}
          >
            My Portfolio
          </button>

          <button
            type="button"
            aria-pressed={demoMode}
            onClick={() =>
              changePreview(true)
            }
            style={buttonStyle(demoMode)}
          >
            Live Demo
          </button>
        </div>
      )}

      {/* ============== PREMIUM PORTFOLIO ============== */}

      {isPremiumTheme ? (
        <PremiumPreview
          key={`${selectedTheme}-${supportsDemo && demoMode}`}
          portfolio={portfolio}
          demo={supportsDemo && demoMode}
        />
      ) : (
        <div
          style={{
            minHeight: "100vh",

            background: "#020617",

            display: "flex",

            justifyContent: "center",

            padding: "40px",
          }}
        >
          <Preview portfolio={portfolio} />
        </div>
      )}
    </>
  );
}

export default PortfolioPreview;
