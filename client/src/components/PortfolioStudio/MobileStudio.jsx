
import { useEffect, useRef, useState, lazy, Suspense } from "react";

import {
  FaArrowLeft,
  FaArrowRight,
  FaUser,
  FaFileAlt,
  FaBriefcase,
  FaCode,
  FaFolderOpen,
  FaGraduationCap,
  FaAward,
  FaLink,
  FaPalette,
  FaCheck,
  FaEye,
  FaSave,
  FaChevronRight,
  FaDesktop,
  FaMobileAlt,
  FaMinus,
  FaPlus,
} from "react-icons/fa";

import "./MobileStudio.css";

const PortfolioPreview = lazy(() =>
  import("../PortfolioPreview/PortfolioPreview")
);

const SECTION_ICONS = {
  profile: FaUser,
  about: FaFileAlt,
  experience: FaBriefcase,
  skills: FaCode,
  projects: FaFolderOpen,
  education: FaGraduationCap,
  certificates: FaAward,
  social: FaLink,
  themes: FaPalette,
};

export default function MobileStudio({
  portfolio,
  sections,
  progress,
  activeSection,
  setActiveSection,
  renderEditor,
  saving,
  saveOperation,
  dirty,
  cacheError,
  loadFailed,
  notice,
  onDismissNotice,
  onLibrary,
  onSave,
  onPublish,
  onRetry,
}) {
  const [screen, setScreen] = useState("sections");
  const [editorialMode, setEditorialMode] = useState("mobile");
  const [desktopZoom, setDesktopZoom] = useState(0.65);
  const scrollRef = useRef(null);

  const isEditorial = portfolio.theme === "editorial-split";

  const allSections = [
    ...sections,
    ["themes", "Themes", Boolean(portfolio.theme)],
  ];

  const sectionName =
    allSections.find(([key]) => key === activeSection)?.[1] ||
    "Profile";

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
      scrollRef.current.scrollLeft = 0;
    }
  }, [screen, activeSection, editorialMode]);

  const openSection = (key) => {
    if (saving || loadFailed) return;
    setActiveSection(key);
    setScreen("editor");
  };

  const handleBack = () => {
    if (saving) return;

    if (screen !== "sections") {
      setScreen("sections");
    } else {
      onLibrary();
    }
  };

  const handleSave = () => {
    if (saving || loadFailed) return;

    if (
      !portfolio.fullName?.trim() ||
      !portfolio.username?.trim()
    ) {
      openSection("profile");
      return;
    }

    onSave();
  };

  const handlePublish = () => {
    if (saving || loadFailed) return;

    if (
      !portfolio.fullName?.trim() ||
      !portfolio.username?.trim()
    ) {
      openSection("profile");
      return;
    }

    onPublish();
  };

  const statusText = saving
    ? "Saving to database..."
    : cacheError
    ? "Local backup unavailable"
    : dirty
    ? "Unsaved database changes"
    : portfolio._id
    ? "Saved to database"
    : "New portfolio";

  return (
    <div className="ms-studio">

      <header className="ms-header">
        <button
          type="button"
          className="ms-icon-button"
          aria-label="Go back"
          onClick={handleBack}
          disabled={saving}
        >
          <FaArrowLeft />
        </button>

        <div className="ms-header-title">
          <span>DEVFOLIO-AI</span>
          <h1>
            {screen === "editor"
              ? sectionName
              : "Portfolio Studio"}
          </h1>
        </div>

        <span className="ms-status">
          {portfolio.published ? "Published" : "Draft"}
        </span>
      </header>

      {!loadFailed && (
        <div className="ms-tabs">
          <button
            type="button"
            className={screen !== "preview" ? "ms-tab-active" : ""}
            onClick={() => setScreen("sections")}
            disabled={saving}
          >
            <FaCode />
            Editor
          </button>

          <button
            type="button"
            className={screen === "preview" ? "ms-tab-active" : ""}
            onClick={() => setScreen("preview")}
            disabled={saving}
          >
            <FaEye />
            Live Preview
          </button>
        </div>
      )}

      <div className="ms-save-status" role="status">
        <span />
        {statusText}
      </div>

      {notice && (
        <div
          className={`ms-notice ms-notice-${notice.type}`}
          role={notice.type === "error" ? "alert" : "status"}
        >
          <div>
            {notice.message}

            {notice.url && (
              <a
                href={notice.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open published portfolio ↗
              </a>
            )}
          </div>

          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={onDismissNotice}
          >
            ×
          </button>
        </div>
      )}

      <main
        className={`ms-scroll ${
          screen === "preview" ? "ms-preview-scroll" : ""
        } ${
          screen === "preview" && isEditorial
            ? `ms-editorial-${editorialMode} ms-editorial-scroll`
            : ""
        }`}
        ref={scrollRef}
        data-lenis-prevent
      >

        {loadFailed ? (
          <div className="ms-error">
            <h2>Unable to load portfolio</h2>
            <p>Please retry or return to your library.</p>

            <button type="button" onClick={onRetry}>
              Try again
            </button>

            <button type="button" onClick={onLibrary}>
              My Portfolios
            </button>
          </div>

        ) : screen === "sections" ? (
          <div className="ms-overview">

            <section className="ms-progress-card">
              <div className="ms-progress-heading">
                <div>
                  <span>YOUR PROGRESS</span>
                  <h2>Portfolio completion</h2>
                </div>

                <strong>{progress}%</strong>
              </div>

              <div
                className="ms-progress-track"
                role="progressbar"
                aria-label="Portfolio completion"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={progress}
              >
                <div style={{ width: `${progress}%` }} />
              </div>

              <p>
                Build your professional identity,
                one section at a time.
              </p>
            </section>

            <div className="ms-section-heading">
              <h2>Edit your portfolio</h2>
              <span>09 SECTIONS</span>
            </div>

            <div className="ms-section-list">
              {allSections.map(([key, label, done]) => {
                const Icon = SECTION_ICONS[key] || FaFileAlt;

                return (
                  <button
                    type="button"
                    key={key}
                    className="ms-section-button"
                    onClick={() => openSection(key)}
                    disabled={saving}
                  >
                    <span className="ms-section-icon">
                      <Icon />
                    </span>

                    <span className="ms-section-info">
                      <strong>{label}</strong>
                      <small>
                        {key === "themes"
                          ? "Customize appearance"
                          : done
                          ? "Content added"
                          : "Add your details"}
                      </small>
                    </span>

                    {done && (
                      <FaCheck
                        className="ms-completed"
                        aria-label="Content added"
                      />
                    )}

                    <FaChevronRight className="ms-chevron" />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className="ms-library-button"
              onClick={onLibrary}
              disabled={saving}
            >
              <FaFolderOpen />
              My Portfolios
              <FaArrowRight />
            </button>
          </div>

        ) : screen === "editor" ? (
          <div className="ms-editor-content" key={activeSection}>
            <fieldset disabled={saving}>
              {renderEditor()}
            </fieldset>

            <button
              type="button"
              className="ms-done-button"
              onClick={() => setScreen("sections")}
              disabled={saving}
            >
              <FaCheck />
              Done — Back to sections
            </button>
          </div>

        ) : (
          <div
            className={`ms-live-preview ${
              isEditorial ? "ms-editorial-preview" : ""
            }`}
          >

            {isEditorial && (
              <div className="ms-editorial-toolbar">
                <div>
                  <strong>Editorial Split Preview</strong>
                  <small>Choose your preview device</small>
                </div>

                <div className="ms-editorial-switch">
                  <button
                    type="button"
                    className={
                      editorialMode === "desktop" ? "active" : ""
                    }
                    onClick={() => setEditorialMode("desktop")}
                  >
                    <FaDesktop />
                    Desktop
                  </button>

                  <button
                    type="button"
                    className={
                      editorialMode === "mobile" ? "active" : ""
                    }
                    onClick={() => setEditorialMode("mobile")}
                  >
                    <FaMobileAlt />
                    Mobile
                  </button>
                </div>
              </div>
            )}

            {isEditorial && editorialMode === "desktop" && (
              <div className="ms-editorial-zoom">
                <span>
                  <FaDesktop /> Desktop Preview
                </span>

                <div>
                  <button
                    type="button"
                    aria-label="Zoom out"
                    onClick={() =>
                      setDesktopZoom((value) =>
                        Math.max(0.35, +(value - 0.05).toFixed(2))
                      )
                    }
                  >
                    <FaMinus />
                  </button>

                  <strong>{Math.round(desktopZoom * 100)}%</strong>

                  <button
                    type="button"
                    aria-label="Zoom in"
                    onClick={() =>
                      setDesktopZoom((value) =>
                        Math.min(1, +(value + 0.05).toFixed(2))
                      )
                    }
                  >
                    <FaPlus />
                  </button>
                </div>
              </div>
            )}

            <div
              className={
                isEditorial
                  ? `ms-editorial-stage ms-editorial-stage-${editorialMode}`
                  : ""
              }
            >
              <div
                className={
                  isEditorial && editorialMode === "desktop"
                    ? "ms-editorial-desktop-canvas"
                    : ""
                }
                style={
                  isEditorial && editorialMode === "desktop"
                    ? {
                        "--editorial-zoom": desktopZoom,
                      }
                    : undefined
                }
              >
                <Suspense
                  fallback={
                    <div className="ms-preview-loading">
                      Loading your portfolio...
                    </div>
                  }
                >
                  <PortfolioPreview
                    key={portfolio.theme}
                    portfolio={portfolio}
                    demo={false}
                  />
                </Suspense>
              </div>
            </div>

          </div>
        )}
      </main>

      {!loadFailed && (
        <footer className="ms-bottom">
          <button
            type="button"
            className="ms-save-button"
            onClick={handleSave}
            disabled={saving}
          >
            <FaSave />
            {saveOperation === "save"
              ? "Saving..."
              : portfolio.published
              ? "Save Changes"
              : "Save Draft"}
          </button>

          <button
            type="button"
            className="ms-publish-button"
            onClick={handlePublish}
            disabled={saving}
          >
            {saveOperation === "publish"
              ? "Publishing..."
              : portfolio.published
              ? "Update Live"
              : "Publish"}
            <FaArrowRight />
          </button>
        </footer>
      )}

    </div>
  );
}

