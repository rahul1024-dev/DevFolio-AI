import "./PortfolioPreview.css";

import BackgroundParticles from "./BackgroundParticles";

import Hero from "./Hero";
import About from "./About";
import Experience from "./Experience";
import Skills from "./Skills";
import Projects from "./Projects";
import Education from "./Education";
import Certificates from "./Certificates";
import Contact from "./Contact";

/* PREMIUM PORTFOLIO TEMPLATES */

import EmeraldTech from "./Templates/EmeraldTech/EmeraldTech";

import CreativeFlame from "./Templates/CreativeFlame/CreativeFlame";

import GoldenDeveloper from "./Templates/GoldenDeveloper/GoldenDeveloper";

import IvoryStudio from "./Templates/IvoryStudio/IvoryStudio";

import EditorialSplit from "./Templates/EditorialSplit/EditorialSplit";

/* PORTFOLIO PREVIEW */

function PortfolioPreview({
  portfolio,
  demo = false,
}) {
  if (!portfolio) {
    return (
      <div className="portfolio-preview">
        <p>Portfolio data is not available.</p>
      </div>
    );
  }

  /* 01 — EMERALD TECH */

  if (portfolio.theme === "emerald-tech") {
    return (
      <EmeraldTech
        portfolio={portfolio}
        demo={demo}
      />
    );
  }

  /* 02 — CREATIVE FLAME */

  if (portfolio.theme === "creative-flame") {
    return (
      <CreativeFlame
        portfolio={portfolio}
        demo={demo}
      />
    );
  }

  /* 03 — GOLDEN DEVELOPER */

  if (portfolio.theme === "golden-developer") {
    return (
      <GoldenDeveloper
        portfolio={portfolio}
        demo={demo}
      />
    );
  }

  /* 04 — IVORY STUDIO */

  if (portfolio.theme === "ivory-studio") {
    return (
      <IvoryStudio
        portfolio={portfolio}
        demo={demo}
      />
    );
  }

  /* 05 — EDITORIAL SPLIT */

  if (portfolio.theme === "editorial-split") {
    return (
      <EditorialSplit
        portfolio={portfolio}
        demo={demo}
      />
    );
  }

  /* EXISTING PORTFOLIO DESIGNS */

  return (
    <div
      className={`portfolio-preview ${
        portfolio.theme || "professional"
      }`}
    >
      <BackgroundParticles />

      <Hero portfolio={portfolio} />

      <About portfolio={portfolio} />

      <Experience portfolio={portfolio} />

      <Skills portfolio={portfolio} />

      <Projects portfolio={portfolio} />

      <Education portfolio={portfolio} />

      <Certificates portfolio={portfolio} />

      <Contact portfolio={portfolio} />
    </div>
  );
}

export default PortfolioPreview;






