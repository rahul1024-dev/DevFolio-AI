
import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import { api } from "../api/apiClient";
import BrandLogo from "../components/BrandLogo/BrandLogo";

import {
  FaThLarge,
  FaGlobe,
  FaFileAlt,
  FaSearch,
  FaComments,
  FaUsers,
  FaRoute,
  FaLock,
  FaFolderOpen,
  FaCheckCircle,
  FaEdit,
  FaArrowRight,
  FaShieldAlt,
  FaBars,
  FaHome,
  FaSignOutAlt,
  FaChevronDown,
  FaChevronRight,
  FaExternalLinkAlt,
  FaPlus,
} from "react-icons/fa";

import "./Dashboard.css";

/* =====================================================
   NORMALIZE PORTFOLIO RESPONSE
===================================================== */

const normalizePortfolioResponse = (data) => {
  if (!data) return [];

  if (Array.isArray(data)) return data;

  if (Array.isArray(data.portfolios)) {
    return data.portfolios;
  }

  if (Array.isArray(data.data)) {
    return data.data;
  }

  if (
    data.portfolio &&
    typeof data.portfolio === "object"
  ) {
    return [data.portfolio];
  }

  if (data.data && typeof data.data === "object") {
    if (Array.isArray(data.data.portfolios)) {
      return data.data.portfolios;
    }

    if (Array.isArray(data.data.data)) {
      return data.data.data;
    }

    if (
      data.data.portfolio &&
      typeof data.data.portfolio === "object"
    ) {
      return [data.data.portfolio];
    }
  }

  return [];
};

/* =====================================================
   CAREER FEATURES
===================================================== */

const careerFeatures = [
  {
    icon: FaFileAlt,
    title: "Resume Builder",
    hint: "Build a professional resume",
    path: "/resume",
  },
  {
    icon: FaSearch,
    title: "Resume Analyzer",
    hint: "Get AI-powered feedback",
    path: "/ai-analyzer",
  },
  {
    icon: FaComments,
    title: "Career Preparation",
    hint: "Practice for interviews",
    path: "/career-preparation",
  },
  {
    icon: FaUsers,
    title: "Group Discussion",
    hint: "Practice group conversations",
    path: "/group-discussion",
  },
  {
    icon: FaRoute,
    title: "Career Roadmap",
    hint: "Plan your next steps",
    path: "/career-roadmap",
  },
];

/* =====================================================
   DASHBOARD COMPONENT
===================================================== */

function Dashboard() {
  const navigate = useNavigate();

  const { user, logout } = useAuth();

  /* =====================================================
     SERVER-PROVIDED OWNER PERMISSIONS
  ===================================================== */

  const isOwner = user?.isOwner === true;

  const canAccessCareerTools =
    isOwner &&
    user?.bypassFeatureRestrictions === true;

  /* =====================================================
     STATE
  ===================================================== */

  const [sidebarOpen, setSidebarOpen] =
    useState(false);

  const [portfolios, setPortfolios] =
    useState([]);

  const [loadingPortfolios, setLoadingPortfolios] =
    useState(true);

  const [portfolioError, setPortfolioError] =
    useState("");

  const [loggingOut, setLoggingOut] =
    useState(false);

  const [deletingPortfolioId, setDeletingPortfolioId] =
    useState(null);

  /* =====================================================
     NAVIGATION
  ===================================================== */

  const openPortfolio = (portfolio) => {
    const mobile = window.matchMedia("(max-width: 980px), (pointer: coarse)").matches;
    if (portfolio.published === true && portfolio.username) {
      const url = `/portfolio/${encodeURIComponent(portfolio.username)}`;
      if (mobile) navigate(url);
      else window.open(url, "_blank", "noopener,noreferrer");
    } else if (mobile) navigate("/my-portfolios");
    else navigate(`/portfolio?edit=${portfolio._id}`);
  };

  const goHome = () => {
    navigate("/", { replace: true });
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  const createNewPortfolio = () => {
    localStorage.removeItem("portfolioData");

    navigate("/portfolio");
  };

  const goToPortfolios = () => {
    document
      .getElementById("portfolios-section")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  };

  const goToCareerTools = () => {
    document
      .getElementById("dash-tools")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  };

  /* =====================================================
     MOBILE SIDEBAR KEYBOARD SUPPORT
  ===================================================== */

  useEffect(() => {
    if (!sidebarOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSidebarOpen(false);
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [sidebarOpen]);

  /* =====================================================
     SECURE LOGOUT
  ===================================================== */

  const handleLogout = async () => {
    if (loggingOut) return;

    try {
      setLoggingOut(true);

      await logout();

      navigate("/login", {
        replace: true,
      });
    } catch (error) {
      console.error("Logout error:", error);

      alert(
        error.message ||
          "Unable to log out. Please try again."
      );
    } finally {
      setLoggingOut(false);
    }
  };

  /* =====================================================
     FETCH PORTFOLIOS
  ===================================================== */

  const fetchPortfolios = useCallback(async () => {
    try {
      setLoadingPortfolios(true);
      setPortfolioError("");

      const data = await api.get(
        "/api/portfolio/mine"
      );

      if (data?.success === false) {
        throw new Error(
          data.message ||
            "Unable to load portfolios."
        );
      }

      setPortfolios(
        normalizePortfolioResponse(data)
      );
    } catch (error) {
      console.error(
        "Dashboard portfolio fetch error:",
        error
      );

      setPortfolioError(
        error.message ||
          "Could not connect to the portfolio service."
      );
    } finally {
      setLoadingPortfolios(false);
    }
  }, []);

  useEffect(() => {
    fetchPortfolios();
  }, [fetchPortfolios, user?._id]);

  /* =====================================================
     DELETE PORTFOLIO
  ===================================================== */

  const handleDeletePortfolio = async (id) => {
    if (!id || deletingPortfolioId) return;

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this portfolio? This action cannot be undone."
    );

    if (!confirmDelete) return;

    try {
      setDeletingPortfolioId(id);

      const data = await api.delete(
        `/api/portfolio/id/${id}`
      );

      if (!data?.success) {
        throw new Error(
          data?.message ||
            "Failed to delete portfolio."
        );
      }

      setPortfolios((current) =>
        current.filter(
          (portfolio) => portfolio._id !== id
        )
      );

      alert("Portfolio deleted successfully!");

      await fetchPortfolios();
    } catch (error) {
      console.error(
        "Delete portfolio error:",
        error
      );

      alert(
        error.message ||
          "Unable to delete portfolio."
      );
    } finally {
      setDeletingPortfolioId(null);
    }
  };

  /* =====================================================
     PORTFOLIO STATISTICS
  ===================================================== */

  const publishedPortfolios = portfolios.filter(
    (portfolio) => portfolio.published === true
  );

  const draftPortfolios = portfolios.filter(
    (portfolio) => portfolio.published !== true
  );

  const stats = [
    {
      icon: FaFolderOpen,
      label: "Total portfolios",
      value: portfolios.length,
    },
    {
      icon: FaCheckCircle,
      label: "Published",
      value: publishedPortfolios.length,
    },
    {
      icon: FaEdit,
      label: "Drafts",
      value: draftPortfolios.length,
    },
  ];

  const count = (value) =>
    loadingPortfolios
      ? "…"
      : portfolioError
      ? "—"
      : value;

  /* =====================================================
     USER INFORMATION
  ===================================================== */

  const fullDisplayName =
    (
      user?.name ||
      user?.fullName ||
      "Developer"
    ).trim() || "Developer";

  const displayName =
    fullDisplayName.split(/\s+/)[0];

  const initials = fullDisplayName
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  /* =====================================================
     ROLE-BASED CAREER TOOLS
  ===================================================== */

  const careerTools = careerFeatures.map(
    (feature) => ({
      ...feature,

      upcoming: !canAccessCareerTools,

      ownerOnly: canAccessCareerTools,

      action: canAccessCareerTools
        ? () => navigate(feature.path)
        : undefined,
    })
  );

  /* =====================================================
     SIDEBAR MENU
  ===================================================== */

  const menu = [
    {
      icon: FaThLarge,
      label: "Dashboard",
      active: true,
      action: () =>
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        }),
    },
    {
      icon: FaGlobe,
      label: "Portfolio Studio",
      action: createNewPortfolio,
    },

    ...careerTools.map((item) => ({
      icon: item.icon,
      label: item.title,
      upcoming: item.upcoming,
      ownerOnly: item.ownerOnly,
      action: item.action,
    })),
  ];

  /* =====================================================
     QUICK ACTIONS
  ===================================================== */

  const quickActions = [
    {
      icon: FaGlobe,
      title: "Portfolio Studio",
      hint: "Create and publish your portfolio",
      action: createNewPortfolio,
    },

    ...careerTools,
  ];

  /* =====================================================
     RECENT ACTIVITY
  ===================================================== */

  const recentItems = [...portfolios]
    .sort(
      (a, b) =>
        new Date(
          b.updatedAt || b.createdAt || 0
        ) -
        new Date(
          a.updatedAt || a.createdAt || 0
        )
    )
    .slice(0, 3);

  /* =====================================================
     RENDER DASHBOARD
  ===================================================== */

  return (
    <div
      className={`dashboard-v2 ${
        isOwner ? "owner-workspace" : ""
      }`}
    >
      {/* MOBILE OVERLAY */}

      {sidebarOpen && (
        <button
          type="button"
          className="dash-overlay"
          aria-label="Close navigation"
          onClick={closeSidebar}
        />
      )}

      {/* =================================================
          SIDEBAR
      ================================================= */}

      <aside
        id="dashboard-sidebar"
        className={`dash-sidebar ${
          sidebarOpen ? "is-open" : ""
        }`}
      >
        {/* OFFICIAL DEVFOLIO-AI BRAND */}

        <button
          type="button"
          className="dash-brand"
          onClick={goHome}
          aria-label="DevFolio-AI Home"
        >
          <span
            className="dash-brand-mark"
            aria-hidden="true"
          >
            <BrandLogo
              size={36}
              className="dash-official-logo"
            />
          </span>

          <span className="dash-brand-copy">
            <span className="dash-brand-name">
              DevFolio-AI
            </span>

            <span className="dash-brand-tagline">
              AI CAREER PLATFORM
            </span>
          </span>
        </button>

        {/* OWNER IDENTIFICATION */}

        {isOwner && (
          <div className="dash-owner-identity">
            <span className="dash-owner-icon">
              <FaShieldAlt aria-hidden="true" />
            </span>

            <div>
              <strong>Owner Workspace</strong>

              <small>Privileged access</small>
            </div>
          </div>
        )}

        {/* WORKSPACE NAVIGATION */}

        <div className="dash-nav-label">
          WORKSPACE
        </div>

        <nav
          className="dash-nav"
          aria-label="Dashboard navigation"
        >
          {menu.map((item) => (
            <button
              type="button"
              key={item.label}
              className={`dash-nav-item ${
                item.active ? "active" : ""
              } ${
                item.ownerOnly
                  ? "owner-feature"
                  : ""
              }`}
              disabled={item.upcoming === true}
              aria-current={
                item.active ? "page" : undefined
              }
              title={
                item.upcoming
                  ? `${item.label} — Coming soon`
                  : item.label
              }
              onClick={() => {
                closeSidebar();
                item.action?.();
              }}
            >
              <span className="dash-nav-icon">
                <item.icon aria-hidden="true" />
              </span>

              {item.label}

              {item.upcoming && (
                <span
                  className="dash-nav-lock"
                  title="Coming soon"
                >
                  <FaLock aria-label="Coming soon" />
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* YOUR LIBRARY */}

        <div className="dash-nav-label dash-library-label">
          YOUR LIBRARY
        </div>

        <nav
          className="dash-nav"
          aria-label="Saved work"
        >
          <button
            type="button"
            className="dash-nav-item"
            onClick={() => {
              closeSidebar();
              navigate("/my-portfolios");
            }}
          >
            <span className="dash-nav-icon">
              <FaFolderOpen aria-hidden="true" />
            </span>

            My Portfolios

            <span className="dash-nav-count">
              {count(portfolios.length)}
            </span>
          </button>
        </nav>

        {/* SIDEBAR BOTTOM */}

        <div className="dash-sidebar-bottom">
          <div className="dash-growth">
            <strong>
              {isOwner
                ? "Owner Access"
                : "Portfolio Studio"}
            </strong>

            <p>
              {isOwner
                ? "Access implemented career tools and test upcoming releases."
                : "Build your digital identity and share your work with the world."}
            </p>

            <button
              type="button"
              onClick={() => {
                closeSidebar();
                createNewPortfolio();
              }}
            >
              Create portfolio{" "}
              <FaArrowRight aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            className="dash-back-home"
            onClick={goHome}
          >
            <FaHome aria-hidden="true" />{" "}
            Back to website
          </button>
        </div>
      </aside>

      {/* =================================================
          MAIN WORKSPACE
      ================================================= */}

      <main className="dash-main">
        {/* TOP NAVIGATION */}

        <header className="dash-topbar">
          <div className="dash-top-left">
            <button
              type="button"
              className="dash-mobile-menu"
              aria-label="Open navigation"
              aria-expanded={sidebarOpen}
              aria-controls="dashboard-sidebar"
              onClick={() =>
                setSidebarOpen(true)
              }
            >
              <FaBars aria-hidden="true" />
            </button>

            <div className="dash-header-identity">
              <span className="dash-header-eyebrow">
                {isOwner
                  ? "OWNER WORKSPACE"
                  : "YOUR WORKSPACE"}
              </span>

              <div className="dash-header-title-row">
                <h2>Dashboard</h2>

                <span
                  className={`dash-header-status ${
                    isOwner
                      ? "dash-owner-status"
                      : ""
                  }`}
                >
                  {isOwner ? (
                    <FaShieldAlt aria-hidden="true" />
                  ) : (
                    <span aria-hidden="true" />
                  )}

                  {isOwner
                    ? "Owner Access"
                    : "Early Access"}
                </span>
              </div>
            </div>
          </div>

          {/* HEADER ACTIONS */}

          <div className="dash-top-right">
            <button
              type="button"
              className="dash-top-home"
              onClick={goHome}
              aria-label="Go to homepage"
            >
              <span
                className="dash-home-icon"
                aria-hidden="true"
              >
                <FaHome />
              </span>

              <span>Home</span>
            </button>

            {/* USER PROFILE */}

            <button
              type="button"
              className="dash-profile"
              onClick={() => navigate("/profile")}
              aria-label="Open profile"
            >
              <span className="dash-avatar">
                {initials}
              </span>

              <span className="dash-profile-copy">
                <strong>
                  {user?.name ||
                    user?.fullName ||
                    "My Profile"}
                </strong>

                <small>
                  {isOwner
                    ? "Owner Account"
                    : "My Profile"}
                </small>
              </span>

              <span
                className="dash-chevron"
                aria-hidden="true"
              >
                <FaChevronDown />
              </span>
            </button>

            {/* LOGOUT */}

            <button
              type="button"
              className="dash-logout"
              onClick={handleLogout}
              disabled={loggingOut}
              aria-label={
                loggingOut
                  ? "Logging out"
                  : "Log out"
              }
            >
              <span
                className="dash-logout-icon"
                aria-hidden="true"
              >
                <FaSignOutAlt />
              </span>

              <span>
                {loggingOut
                  ? "Logging out..."
                  : "Log out"}
              </span>
            </button>
          </div>
        </header>

        {/* =================================================
            DASHBOARD CONTENT
        ================================================= */}

        <div className="dash-content">
          {/* WELCOME HERO */}

          <section className="dash-hero">
            <div className="dash-hero-copy">
              <div className="dash-eyebrow">
                WELCOME BACK,{" "}
                {displayName.toUpperCase()}!
              </div>

              {isOwner ? (
                <>
                  <h1>
                    Your product.
                    <span> Your workspace.</span>
                  </h1>

                  <p>
                    Manage your portfolios, explore career
                    tools and test DevFolio-AI features
                    before their public release.
                  </p>
                </>
              ) : (
                <>
                  <h1>
                    Build your digital identity.{" "}
                    <span>Showcase your work.</span>
                  </h1>

                  <p>
                    Create, customize and publish a
                    professional portfolio with
                    DevFolio-AI. Your next opportunity
                    starts with the work you showcase.
                  </p>
                </>
              )}

              <div className="dash-hero-actions">
                <button
                  type="button"
                  className="dash-primary"
                  onClick={createNewPortfolio}
                >
                  <FaPlus aria-hidden="true" />
                  Create Portfolio
                </button>

                <button
                  type="button"
                  className="dash-secondary"
                  onClick={() =>
                    navigate("/my-portfolios")
                  }
                >
                  My Portfolios
                </button>

                {canAccessCareerTools && (
                  <button
                    type="button"
                    className="dash-secondary"
                    onClick={goToCareerTools}
                  >
                    Explore Career Tools

                    <FaArrowRight aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </section>

          {/* =================================================
              OWNER PERMISSIONS SUMMARY
          ================================================= */}

          {isOwner && (
            <section className="dash-owner-banner">
              <span className="dash-owner-banner-icon">
                <FaShieldAlt aria-hidden="true" />
              </span>

              <div className="dash-owner-banner-copy">
                <strong>
                  Owner privileges active
                </strong>

                <p>
                  {canAccessCareerTools
                    ? "All implemented career tools are available in your workspace."
                    : "Career tool permissions are not currently enabled."}
                </p>
              </div>

              <span className="dash-owner-banner-status">
                <FaCheckCircle aria-hidden="true" />

                Verified Owner
              </span>
            </section>
          )}

          {/* =================================================
              PORTFOLIO STATISTICS
          ================================================= */}

          <section
            className="dash-stats"
            aria-label="Portfolio statistics"
            aria-busy={loadingPortfolios}
          >
            {stats.map(
              ({ icon: Icon, label, value }) => (
                <button
                  type="button"
                  className="dash-stat"
                  key={label}
                  onClick={goToPortfolios}
                >
                  <span className="dash-stat-icon">
                    <Icon aria-hidden="true" />
                  </span>

                  <span className="dash-stat-copy">
                    <strong>{count(value)}</strong>

                    <small>{label}</small>
                  </span>

                  <span className="dash-stat-arrow">
                    <FaChevronRight aria-hidden="true" />
                  </span>
                </button>
              )
            )}
          </section>

          {/* =================================================
              CAREER TOOLS
          ================================================= */}

          <section
            className="dash-panel dash-quick"
            id="dash-tools"
          >
            <div className="dash-section-heading">
              <div>
                <span className="dash-section-kicker">
                  YOUR TOOLKIT
                </span>

                <h2>Career Tools</h2>

                <p>
                  {canAccessCareerTools
                    ? "Explore all implemented DevFolio-AI career tools."
                    : "Start with Portfolio Studio. More career tools are coming soon."}
                </p>
              </div>
            </div>

            <div className="dash-quick-grid">
              {quickActions.map((item) => (
                <button
                  type="button"
                  className={`dash-tool ${
                    item.ownerOnly
                      ? "dash-owner-tool"
                      : ""
                  }`}
                  key={item.title}
                  disabled={!item.action}
                  onClick={item.action}
                >
                  <span className="dash-tool-icon">
                    <item.icon aria-hidden="true" />
                  </span>

                  <strong>{item.title}</strong>

                  <small>{item.hint}</small>

                  <span className="dash-tool-status">
                    {item.ownerOnly ? (
                      <>
                        <FaShieldAlt aria-hidden="true" />

                        Owner Access
                      </>
                    ) : item.action ? (
                      <>
                        <FaCheckCircle aria-hidden="true" />

                        Available now
                      </>
                    ) : (
                      <>
                        <FaLock aria-hidden="true" />

                        Coming soon
                      </>
                    )}
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* =================================================
              RECENT ACTIVITY
          ================================================= */}

          <section className="dash-panel dash-activity dash-launch-activity">
            <div className="dash-section-heading">
              <div>
                <span className="dash-section-kicker">
                  YOUR WORK
                </span>

                <h2>Recent Activity</h2>

                <p>
                  Quick access to your latest portfolios.
                </p>
              </div>
            </div>

            {loadingPortfolios ? (
              <p
                className="dash-status"
                role="status"
              >
                Loading recent activity…
              </p>
            ) : portfolioError ? (
              <div className="dash-error">
                <p role="alert">
                  {portfolioError}
                </p>

                <button
                  type="button"
                  className="dash-secondary"
                  onClick={fetchPortfolios}
                >
                  Try Again
                </button>
              </div>
            ) : recentItems.length ? (
              <div className="dash-activity-list">
                {recentItems.map((item) => (
                  <button
                    type="button"
                    className="dash-activity-item"
                    key={item._id}
                    onClick={() => {
                      if (window.matchMedia("(max-width: 980px), (pointer: coarse)").matches) openPortfolio(item);
                      else navigate(`/portfolio?edit=${item._id}`);
                    }}
                  >
                    <span className="dash-activity-icon">
                      <FaGlobe aria-hidden="true" />
                    </span>

                    <span>
                      <strong>
                        {item.fullName ||
                          item.title ||
                          "Untitled Portfolio"}
                      </strong>

                      <small>
                        {item.published
                          ? "Published"
                          : "Draft"}
                      </small>
                    </span>

                    <span className="dash-activity-arrow">
                      <FaArrowRight aria-hidden="true" />
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="dash-empty-mini">
                <span>
                  <FaGlobe aria-hidden="true" />
                </span>

                <strong>
                  Your journey starts here
                </strong>

                <p>
                  Create your first portfolio to see
                  recent activity.
                </p>
              </div>
            )}
          </section>

          {/* =================================================
              PORTFOLIO LIBRARY
          ================================================= */}

          <section
            className="dash-library"
            id="portfolios-section"
          >
            <div className="dash-library-head">
              <div>
                <span className="dash-section-kicker">
                  YOUR SHOWCASE
                </span>

                <h2>My Portfolios</h2>

                <p>
                  Create, edit and manage your portfolio
                  websites.
                </p>
              </div>

              <div className="dash-library-actions">
                <button
                  type="button"
                  className="dash-secondary"
                  onClick={() =>
                    navigate("/my-portfolios")
                  }
                >
                  Manage Portfolios
                </button>

                <button
                  type="button"
                  className="dash-primary"
                  onClick={createNewPortfolio}
                >
                  <FaPlus aria-hidden="true" />

                  Create Portfolio
                </button>
              </div>
            </div>

            {/* PORTFOLIO SUMMARY */}

            <div className="dash-library-summary">
              <span>
                <strong>
                  {count(portfolios.length)}
                </strong>{" "}
                Total
              </span>

              <span>
                <strong>
                  {count(publishedPortfolios.length)}
                </strong>{" "}
                Published
              </span>

              <span>
                <strong>
                  {count(draftPortfolios.length)}
                </strong>{" "}
                Drafts
              </span>
            </div>

            {/* LOADING STATE */}

            {loadingPortfolios ? (
              <div
                className="dash-empty"
                role="status"
              >
                Loading portfolios…
              </div>
            ) : portfolioError ? (
              <div className="dash-empty dash-error">
                <p role="alert">
                  {portfolioError}
                </p>

                <button
                  type="button"
                  className="dash-secondary"
                  onClick={fetchPortfolios}
                >
                  Try Again
                </button>
              </div>
            ) : portfolios.length === 0 ? (
              /* EMPTY STATE */

              <div className="dash-empty">
                <span className="dash-empty-icon">
                  <FaGlobe aria-hidden="true" />
                </span>

                <h3>No portfolios yet</h3>

                <p>
                  Create your first portfolio and
                  showcase your projects to the world.
                </p>

                <button
                  type="button"
                  className="dash-primary"
                  onClick={createNewPortfolio}
                >
                  <FaPlus aria-hidden="true" />

                  Create Your First Portfolio
                </button>
              </div>
            ) : (
              /* PORTFOLIO CARDS */

              <div className="dash-item-grid">
                {portfolios.map((portfolio) => (
                  <article
                    className="dash-item-card"
                    key={portfolio._id}
                  >
                    <div className="dash-item-top">
                      <span className="dash-item-icon">
                        <FaGlobe aria-hidden="true" />
                      </span>

                      <span
                        className={`dash-status-pill ${
                          portfolio.published
                            ? "published"
                            : "draft"
                        }`}
                      >
                        {portfolio.published
                          ? "Published"
                          : "Draft"}
                      </span>
                    </div>

                    <h3>
                      {portfolio.fullName ||
                        "Untitled Portfolio"}
                    </h3>

                    <p>
                      @{portfolio.username ||
                        "no-username"}
                    </p>

                    <p>
                      {portfolio.title ||
                        "Professional Portfolio"}
                    </p>

                    <div className="dash-item-meta">
                      Theme:{" "}
                      {portfolio.theme ||
                        "professional"}
                    </div>

                    {/* PORTFOLIO ACTIONS */}

                    <div className="dash-item-actions">
                      <button
                        type="button"
                        disabled={
                          deletingPortfolioId ===
                          portfolio._id
                        }
                        onClick={() =>
                          navigate(
                            `/portfolio?edit=${portfolio._id}`
                          )
                        }
                      >
                        <FaEdit aria-hidden="true" />{" "}

                        Edit
                      </button>

                      {portfolio.published &&
                        portfolio.username && (
                          <button
                            type="button"
                            disabled={
                              deletingPortfolioId ===
                              portfolio._id
                            }
                            onClick={() => openPortfolio(portfolio)}
                          >
                            <FaExternalLinkAlt aria-hidden="true" />{" "}

                            Open
                          </button>
                        )}

                      <button
                        type="button"
                        className="danger"
                        disabled={
                          Boolean(deletingPortfolioId)
                        }
                        onClick={() =>
                          handleDeletePortfolio(
                            portfolio._id
                          )
                        }
                      >
                        {deletingPortfolioId ===
                        portfolio._id
                          ? "Deleting..."
                          : "Delete"}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          {/* =================================================
              OFFICIAL DEVFOLIO-AI FOOTER
          ================================================= */}

          <footer className="dash-footer">
            <div className="dash-footer-brand">
              <BrandLogo size={22} />

              <strong>DevFolio-AI</strong>
            </div>

            <p>
              Build. Showcase. Grow.
            </p>

            <span>
              © {new Date().getFullYear()} DevFolio-AI.
              All rights reserved.
            </span>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;