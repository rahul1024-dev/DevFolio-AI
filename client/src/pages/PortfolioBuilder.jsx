import { useState, useEffect } from "react";

import Sidebar from "../components/PortfolioStudio/Sidebar";
import Editor from "../components/PortfolioStudio/Editor";

// Editors
import ProfileEditor from "../components/PortfolioStudio/ProfileEditor";
import AboutEditor from "../components/PortfolioStudio/AboutEditor";
import ExperienceEditor from "../components/PortfolioStudio/ExperienceEditor";
import SkillsEditor from "../components/PortfolioStudio/SkillsEditor";
import ProjectsEditor from "../components/PortfolioStudio/ProjectsEditor";
import EducationEditor from "../components/PortfolioStudio/EducationEditor";
import CertificatesEditor from "../components/PortfolioStudio/CertificatesEditor";
import SocialLinksEditor from "../components/PortfolioStudio/SocialLinksEditor";
import ThemeEditor from "../components/PortfolioStudio/ThemeEditor";

import "./PortfolioBuilder.css";

function PortfolioBuilder() {
  const [activeSection, setActiveSection] = useState("profile");

  const [portfolio, setPortfolio] = useState(() => {
    const saved = localStorage.getItem("portfolioData");

    return saved
      ? JSON.parse(saved)
      : {
          theme: "professional",

          fullName: "",
          title: "",
          email: "",
          phone: "",
          github: "",
          linkedin: "",
          website: "",
          profileImage: "",

          about: "",
          objective: "",

          experiences: [],

          skills: {
            languages: [],
            frontend: [],
            backend: [],
            database: [],
            tools: [],
          },

          projects: [],

          education: [],

          certificates: [],

          leetcode: "",
          hackerrank: "",
          codechef: "",
          codeforces: "",
          twitter: "",
          instagram: "",
        };
  });

  useEffect(() => {
    localStorage.setItem(
      "portfolioData",
      JSON.stringify(portfolio)
    );
  }, [portfolio]);

  const renderEditor = () => {
    switch (activeSection) {
      case "profile":
        return (
          <ProfileEditor
            portfolio={portfolio}
            setPortfolio={setPortfolio}
          />
        );

      case "about":
        return (
          <AboutEditor
            portfolio={portfolio}
            setPortfolio={setPortfolio}
          />
        );

      case "experience":
        return (
          <ExperienceEditor
            portfolio={portfolio}
            setPortfolio={setPortfolio}
          />
        );

      case "skills":
        return (
          <SkillsEditor
            portfolio={portfolio}
            setPortfolio={setPortfolio}
          />
        );

      case "projects":
        return (
          <ProjectsEditor
            portfolio={portfolio}
            setPortfolio={setPortfolio}
          />
        );

      case "education":
        return (
          <EducationEditor
            portfolio={portfolio}
            setPortfolio={setPortfolio}
          />
        );

      case "certificates":
        return (
          <CertificatesEditor
            portfolio={portfolio}
            setPortfolio={setPortfolio}
          />
        );

      case "social":
        return (
          <SocialLinksEditor
            portfolio={portfolio}
            setPortfolio={setPortfolio}
          />
        );

      case "themes":
        return (
          <ThemeEditor
            portfolio={portfolio}
            setPortfolio={setPortfolio}
          />
        );

      default:
        return (
          <Editor
            section={activeSection}
            portfolio={portfolio}
            setPortfolio={setPortfolio}
          />
        );
    }
  };

  return (
    <div className="portfolio-studio">
      <Sidebar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      <div className="builder-content">
        <div className="builder-header">
          <h1>Portfolio Builder</h1>

          <button
            className="preview-btn"
            onClick={() =>
              window.open("/portfolio-preview", "_blank")
            }
          >
            👁 Preview Portfolio
          </button>
        </div>

        {/* Scrollable Editor Area */}
        <div className="builder-scroll">
          {renderEditor()}
        </div>
      </div>
    </div>
  );
}

export default PortfolioBuilder;