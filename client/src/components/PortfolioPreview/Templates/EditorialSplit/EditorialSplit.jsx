
import {
  useState,
  useRef,
  useCallback,
} from "react";

import { AnimatePresence } from "framer-motion";

import Desktop from "./components/Desktop";
import AppWindow from "./components/AppWindow";

import PortfolioApplications from "./sections/PortfolioApplications";

import "./EditorialSplit.css";

const sample = {
  fullName: "Alex Morgan",
  title: "Full Stack Developer",

  about:
    "I am a developer passionate about building accessible, intuitive and meaningful digital products. I enjoy transforming complex problems into simple experiences.",

  objective:
    "To build reliable technology that creates meaningful value for people.",

  location: "Sample portfolio",

  skills: {
    languages: ["JavaScript", "Python", "TypeScript"],
    frontend: ["React", "HTML", "CSS"],
    backend: ["Node.js", "Express"],
    database: ["MongoDB", "PostgreSQL"],
    tools: ["Git", "GitHub", "Postman"],
  },

  projects: [
    {
      title: "DevFolio AI",
      description:
        "An AI-powered career platform designed to help students and professionals create portfolios and prepare for career opportunities.",
      technologies: [
        "React",
        "Node.js",
        "MongoDB",
      ],
    },
    {
      title: "Leo AI",
      description:
        "A concept for an intelligent voice assistant that simplifies everyday digital workflows.",
      technologies: [
        "Python",
        "Artificial Intelligence",
      ],
    },
  ],

  experiences: [
    {
      role: "Software Developer",
      company: "Example Studio",
      duration: "2025 — 2026",
      description:
        "Sample experience demonstrating application development, collaboration and software engineering.",
    },
  ],

  education: [
    {
      degree: "Bachelor of Technology",
      institution: "Example University",
      duration: "2022 — 2026",
      branch: "Computer Science",
      cgpa: "8.5 / 10",
    },
  ],

  certificates: [
    {
      title: "Full Stack Development",
      issuer: "Example Learning Institute",
      year: "2026",
    },
    {
      title: "Python Programming",
      issuer: "Example Learning Institute",
      year: "2025",
    },
  ],
};

export default function EditorialSplit({
  portfolio = {},
  demo = false,
}) {
  const data = demo
    ? {
        ...sample,
        title: portfolio?.title || sample.title,
      }
    : portfolio || {};

  const workspaceRef = useRef(null);

  const [activeApp, setActiveApp] = useState(null);
  const [minimized, setMinimized] = useState(false);
  const [exitAction, setExitAction] = useState("close");

  const openApp = useCallback((app) => {
    setExitAction("switch");
    setActiveApp(app);
    setMinimized(false);
  }, []);

  const closeApp = useCallback(() => {
    setExitAction("close");
    setActiveApp(null);
    setMinimized(false);
  }, []);

  const minimizeApp = useCallback(() => {
    setExitAction("minimize");
    setMinimized(true);
  }, []);

  return (
    <div className="es-workspace">
      <Desktop
        data={data}
        activeApp={activeApp}
        openApp={openApp}
      />

      <div
        ref={workspaceRef}
        className="es-window-layer"
      >
        <AnimatePresence
          mode="wait"
          custom={exitAction}
        >
          {activeApp && !minimized && (
            <AppWindow
              key={activeApp}
              title={activeApp}
              onClose={closeApp}
              onMinimize={minimizeApp}
              constraintsRef={workspaceRef}
            >
              <PortfolioApplications
                activeApp={activeApp}
                data={data}
                openApp={openApp}
              />
            </AppWindow>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}