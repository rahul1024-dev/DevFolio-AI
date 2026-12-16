
import { useLayoutEffect, useRef, useState } from "react";
import ResumePreview from "../components/ResumeThemes/ResumePreview";
import "./ResumePreviewPage.css";

const A4_WIDTH = 794;

function getCurrentUserId() {
  const token = localStorage.getItem("token");
  if (!token) return null;

  try {
    const payload = token.split(".")[1];
    if (!payload) return null;

    const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, "=");
    const decoded = JSON.parse(atob(padded));

    return decoded.id || decoded.userId || decoded._id || decoded.sub || null;
  } catch (error) {
    console.error("Unable to read user ID:", error);
    return null;
  }
}

function loadResume() {
  const userId = getCurrentUserId();
  if (!userId) return {};

  try {
    const stored = localStorage.getItem(`resumeData_${userId}`);
    return stored ? JSON.parse(stored) : {};
  } catch (error) {
    console.error("Unable to load resume:", error);
    return {};
  }
}

function ResumePreviewPage() {
  const [resume] = useState(loadResume);
  const [theme, setTheme] = useState(() => {
    const userId = getCurrentUserId();
    const savedTheme = userId
      ? localStorage.getItem(`resumeTheme_${userId}`)
      : null;

    return savedTheme || resume.theme || "professional";
  });

  const viewportRef = useRef(null);
  const paperRef = useRef(null);
  const [scale, setScale] = useState(1);
  const [paperHeight, setPaperHeight] = useState(1123);

  const themes = [
    "professional",
    "modern",
    "minimal",
    "creative",
    "executive",
  ];

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    const paper = paperRef.current;
    if (!viewport || !paper) return;

    const updatePreview = () => {
      const availableWidth = viewport.clientWidth;
      const nextScale = Math.min(1, availableWidth / A4_WIDTH);

      setScale(nextScale);
      setPaperHeight(Math.max(1123, paper.scrollHeight));
    };

    updatePreview();

    const observer = new ResizeObserver(updatePreview);
    observer.observe(viewport);
    observer.observe(paper);

    return () => observer.disconnect();
  }, [theme]);

  const changeTheme = (selectedTheme) => {
    setTheme(selectedTheme);
    const userId = getCurrentUserId();

    if (userId) {
      localStorage.setItem(`resumeTheme_${userId}`, selectedTheme);
    }
  };

  return (
    <div className="resume-preview-page">
      <div className="resume-preview-container">
        <header className="resume-preview-header">
          <div>
            <span className="resume-preview-eyebrow">
              DEVFOLIO-AI / RESUME STUDIO
            </span>
            <h1>Resume Preview</h1>
            <p>
              Explore different professional resume templates
              and find your perfect fit.
            </p>
          </div>
        </header>

        <div className="resume-preview-toolbar">
          <div className="resume-preview-toolbar-info">
            <h2>Choose your template</h2>
            <p>Select a design to preview your resume.</p>
          </div>

          <div className="resume-theme-buttons">
            {themes.map((item) => (
              <button
                key={item}
                type="button"
                className={theme === item ? "active" : ""}
                onClick={() => changeTheme(item)}
                aria-pressed={theme === item}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <main className="resume-preview-content">
          <div className="resume-preview-viewport" ref={viewportRef}>
            <div
              className="resume-preview-stage"
              style={{
                height: `${paperHeight * scale}px`,
              }}
            >
              <div
                className="resume-preview-paper"
                ref={paperRef}
                style={{
                  transform: `scale(${scale})`,
                }}
              >
                <ResumePreview theme={theme} resume={resume} />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default ResumePreviewPage;

