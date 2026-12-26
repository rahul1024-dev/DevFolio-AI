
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
  const scrollRef = useRef(null);

  const allSections = [
    ...sections,
    ["themes", "Themes", Boolean(portfolio.theme)],
  ];

  const sectionName =
    allSections.find(
      ([key]) => key === activeSection
    )?.[1] || "Profile";

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [screen, activeSection]);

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

      {/* HEADER */}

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
          {portfolio.published
            ? "Published"
            : "Draft"}
        </span>
      </header>

      {/* EDITOR / PREVIEW */}

      {!loadFailed && (
        <div className="ms-tabs">
          <button
            type="button"
            className={
              screen !== "preview"
                ? "ms-tab-active"
                : ""
            }
            onClick={() => setScreen("sections")}
            disabled={saving}
          >
            <FaCode />
            Editor
          </button>

          <button
            type="button"
            className={
              screen === "preview"
                ? "ms-tab-active"
                : ""
            }
            onClick={() => setScreen("preview")}
            disabled={saving}
          >
            <FaEye />
            Live Preview
          </button>
        </div>
      )}

      {/* SAVE STATUS */}

      <div
        className="ms-save-status"
        role="status"
      >
        <span />
        {statusText}
      </div>

      {/* NOTIFICATION */}

      {notice && (
        <div
          className={`ms-notice ms-notice-${notice.type}`}
          role={
            notice.type === "error"
              ? "alert"
              : "status"
          }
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

      {/* SCROLLABLE CONTENT */}

      <main
        className={`ms-scroll ${
          screen === "preview"
            ? "ms-preview-scroll"
            : ""
        }`}
        ref={scrollRef}
        data-lenis-prevent
      >

        {loadFailed ? (
          <div className="ms-error">
            <h2>Unable to load portfolio</h2>

            <p>
              Please retry or return to your library.
            </p>

            <button
              type="button"
              onClick={onRetry}
            >
              Try again
            </button>

            <button
              type="button"
              onClick={onLibrary}
            >
              My Portfolios
            </button>
          </div>
        ) : screen === "sections" ? (
          <div className="ms-overview">

            {/* PROGRESS */}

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
                <div
                  style={{
                    width: `${progress}%`,
                  }}
                />
              </div>

              <p>
                Build your professional identity,
                one section at a time.
              </p>
            </section>

            {/* SECTION LIST */}

            <div className="ms-section-heading">
              <h2>Edit your portfolio</h2>
              <span>09 SECTIONS</span>
            </div>

            <div className="ms-section-list">
              {allSections.map(
                ([key, label, done]) => {
                  const Icon =
                    SECTION_ICONS[key] || FaFileAlt;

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

                      <FaChevronRight
                        className="ms-chevron"
                      />
                    </button>
                  );
                }
              )}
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
          <div
            className="ms-editor-content"
            key={activeSection}
          >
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
              portfolio.theme === "editorial-split"
                ? "ms-editorial-preview"
                : ""
            }`}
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
        )}
      </main>

      {/* BOTTOM ACTIONS */}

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
  