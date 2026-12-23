
import "./Navbar.css";
import BrandLogo from "../BrandLogo/BrandLogo";
import { useEffect, useRef, useState } from "react";
import ContactModal from "../ContactModal/ContactModal";
import { useAuth } from "../../context/AuthContext";

import {
  Link,
  NavLink,
  useNavigate,
  useLocation,
} from "react-router-dom";

import {
  FaChevronDown,
  FaArrowRight,
  FaRobot,
  FaFileAlt,
  FaSearch,
  FaGlobe,
  FaUsers,
  FaRoute,
  FaBookOpen,
  FaBullseye,
  FaClipboardCheck,
  FaBriefcase,
  FaInfoCircle,
  FaEnvelope,
  FaLightbulb,
  FaUserPlus,
  FaCode,
  FaChartLine,
  FaQuestionCircle,
  FaBug,
  FaHeart,
  FaHome,
  FaLayerGroup,
  FaThLarge,
} from "react-icons/fa";

/* =========================================================
   FEATURE GROUPS
========================================================= */

const featureGroups = [
  {
    title: "RESUME & PORTFOLIO",
    items: [
      {
        title: "AI Resume Builder",
        description: "Build professional resumes with AI.",
        icon: FaFileAlt,
        path: "/resume",
        comingSoon: true,
      },
      {
        title: "Resume Analyzer",
        description: "Improve your resume with AI feedback.",
        icon: FaSearch,
        path: "/ai-analyzer",
        comingSoon: true,
      },
      {
        title: "Portfolio Studio",
        description: "Showcase your projects and skills.",
        icon: FaGlobe,
        path: "/portfolio",
      },
    ],
  },
  {
    title: "INTERVIEW PREPARATION",
    items: [
      {
        title: "AI Interview Practice",
        description: "Prepare for realistic interviews.",
        icon: FaRobot,
        path: "/career-preparation",
        comingSoon: true,
      },
      {
        title: "AI Group Discussion",
        description: "Practice with AI participants.",
        icon: FaUsers,
        path: "/group-discussion",
        comingSoon: true,
      },
      {
        title: "Question Bank",
        description: "Explore interview questions.",
        icon: FaBookOpen,
        path: "/career-preparation",
        comingSoon: true,
      },
    ],
  },
  {
    title: "CAREER DEVELOPMENT",
    items: [
      {
        title: "Career Roadmap",
        description: "Follow structured career paths.",
        icon: FaRoute,
        path: "/career-roadmap",
        comingSoon: true,
      },
      {
        title: "Role Preparation",
        description: "Prepare for your target role.",
        icon: FaBullseye,
        path: "/career-preparation",
        comingSoon: true,
      },
    ],
  },
  {
    title: "COMING SOON",
    items: [
      {
        title: "Assessment & Assignment",
        description: "Practice career assessments.",
        icon: FaClipboardCheck,
        comingSoon: true,
      },
      {
        title: "Interview Case Study",
        description: "Explore practical case studies.",
        icon: FaBriefcase,
        comingSoon: true,
      },
    ],
  },
];

/* =========================================================
   INFORMATION MENUS
========================================================= */

const informationMenus = {
  works: {
    eyebrow: "GETTING STARTED",
    heading: "How DevFolio-AI works",
    description:
      "Four simple steps to make the most of your career workspace.",

    items: [
      {
        icon: FaUserPlus,
        title: "1. Create an account",
        description:
          "Sign up or log in to access your dashboard.",
      },
      {
        icon: FaCode,
        title: "2. Choose your tools",
        description:
          "Choose Portfolio Studio and select your design.",
      },
      {
        icon: FaRobot,
        title: "3. Build your portfolio",
        description:
          "Add your skills, projects, and achievements.",
      },
      {
        icon: FaChartLine,
        title: "4. Showcase and grow",
        description:
          "Share your portfolio and keep developing your skills.",
      },
    ],
  },

  about: {
    eyebrow: "ABOUT THE PLATFORM",
    heading: "Built for your next opportunity",
    description:
      "One workspace for career creation, preparation, and growth.",

    items: [
      {
        icon: FaInfoCircle,
        title: "Our platform",
        description:
          "An AI-powered career development workspace.",
      },
      {
        icon: FaLightbulb,
        title: "Our mission",
        description:
          "Make practical career preparation easier to access.",
      },
      {
        icon: FaUsers,
        title: "Who it's for",
        description:
          "Students, freshers, developers, and job seekers.",
      },
      {
        icon: FaHeart,
        title: "Why DevFolio-AI",
        description:
          "Build, prepare, and showcase your skills in one place.",
      },
    ],
  },

  contact: {
    eyebrow: "GET IN TOUCH",
    heading: "We're here to hear from you",
    description:
      "Reach out with questions, feedback, or technical issues.",

    items: [
      {
        icon: FaEnvelope,
        title: "Contact the team",
        description: "Send a message to our team.",
        action: "email",
      },
      {
        icon: FaLightbulb,
        title: "Share feedback",
        description:
          "Tell us what you'd like us to improve.",
        action: "feedback",
      },
      {
        icon: FaBug,
        title: "Report an issue",
        description:
          "Describe a problem you've encountered.",
        action: "issue",
      },
      {
        icon: FaQuestionCircle,
        title: "Get support",
        description:
          "Ask for help using DevFolio-AI.",
        action: "support",
      },
    ],
  },
};

/* =========================================================
   AUTHENTICATION PAGES
========================================================= */

const AUTH_PAGES = new Set([
  "/login",
  "/signup",
  "/forgot-password",
  "/reset-password",
  "/verify-email",
]);

/* =========================================================
   COMPACT MOBILE NAVIGATION
========================================================= */

function MobileNavigation({
  menuOpen,
  activeDropdown,
  toggleDropdown,
  closeMenu,
  isHomePage,
  isLoggedIn,
  authLoading,
  logoutLoading,
  handleFeatureNavigation,
  handleContactAction,
}) {
  const sections = [
    {
      id: "features",
      label: "Features",
      icon: FaLayerGroup,
    },

    ...(isHomePage
      ? [
          {
            id: "works",
            label: "How It Works",
            icon: FaQuestionCircle,
          },
          {
            id: "about",
            label: "About",
            icon: FaInfoCircle,
          },
          {
            id: "contact",
            label: "Contact",
            icon: FaEnvelope,
          },
        ]
      : []),
  ];

  return (
    <div
      id="df-mobile-navigation"
      className={`df-mobile-navigation ${
        menuOpen ? "df-mobile-navigation-open" : ""
      }`}
      aria-hidden={!menuOpen}
      inert={!menuOpen}
    >
      <div className="df-mobile-menu-heading">
        EXPLORE DEVFOLIO-AI
      </div>

      {/* HOME */}

      <Link
        to="/"
        className="df-mobile-nav-row"
        onClick={closeMenu}
      >
        <span
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <FaHome aria-hidden="true" />
          Home
        </span>

        <FaArrowRight aria-hidden="true" />
      </Link>

      {/* PORTFOLIO STUDIO */}

      <button
        type="button"
        className="df-mobile-nav-row"
        disabled={authLoading || logoutLoading}
        onClick={() =>
          handleFeatureNavigation("/portfolio")
        }
      >
        <span
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <FaGlobe aria-hidden="true" />
          Portfolio Studio
        </span>

        <FaArrowRight aria-hidden="true" />
      </button>

      {/* DASHBOARD */}

      {isLoggedIn && (
        <Link
          to="/dashboard"
          className="df-mobile-nav-row"
          onClick={closeMenu}
        >
          <span
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <FaThLarge aria-hidden="true" />
            Dashboard
          </span>

          <FaArrowRight aria-hidden="true" />
        </Link>
      )}

      {/* MOBILE ACCORDION SECTIONS */}

      {sections.map(({ id, label, icon: SectionIcon }) => {
        const expanded = activeDropdown === id;

        return (
          <div
            className="df-mobile-nav-section"
            key={id}
          >
            <button
              type="button"
              className={`df-mobile-nav-row ${
                expanded ? "df-mobile-row-active" : ""
              }`}
              aria-expanded={expanded}
              aria-controls={`df-mobile-submenu-${id}`}
              onClick={() => toggleDropdown(id)}
            >
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <SectionIcon aria-hidden="true" />
                {label}
              </span>

              <FaChevronDown
                className={
                  expanded
                    ? "df-mobile-chevron-open"
                    : ""
                }
                aria-hidden="true"
              />
            </button>

            <div
              id={`df-mobile-submenu-${id}`}
              className={`df-mobile-submenu ${
                expanded
                  ? "df-mobile-submenu-open"
                  : ""
              }`}
              inert={!expanded}
              aria-hidden={!expanded}
            >
              <div className="df-mobile-submenu-inner">

                {/* FEATURE GROUPS */}

                {id === "features" ? (
                  featureGroups.map((group) => (
                    <div
                      className="df-mobile-feature-group"
                      key={group.title}
                    >
                      <h4>{group.title}</h4>

                      {group.items.map((item) => {
                        const Icon = item.icon;

                        return (
                          <button
                            type="button"
                            key={item.title}
                            className="df-mobile-subitem"
                            disabled={
                              item.comingSoon ||
                              authLoading ||
                              logoutLoading
                            }
                            onClick={() =>
                              handleFeatureNavigation(
                                item.path
                              )
                            }
                          >
                            <Icon aria-hidden="true" />

                            <span>{item.title}</span>

                            {item.comingSoon ? (
                              <small>Coming Soon</small>
                            ) : (
                              <FaArrowRight
                                aria-hidden="true"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  ))
                ) : (
                  informationMenus[id].items.map(
                    (item) => {
                      const Icon = item.icon;

                      return item.action ? (
                        <button
                          type="button"
                          key={item.title}
                          className="df-mobile-subitem"
                          onClick={() =>
                            handleContactAction(
                              item.action
                            )
                          }
                        >
                          <Icon aria-hidden="true" />

                          <span>{item.title}</span>

                          <FaArrowRight
                            aria-hidden="true"
                          />
                        </button>
                      ) : (
                        <div
                          key={item.title}
                          className="df-mobile-subitem"
                        >
                          <Icon aria-hidden="true" />

                          <div className="df-mobile-info">
                            <span>{item.title}</span>
                          </div>
                        </div>
                      );
                    }
                  )
                )}

              </div>
            </div>
          </div>
        );
      })}

      {/* MOBILE MENU FOOTER */}

      <div className="df-mobile-menu-footer">
        <span />
        EARLY ACCESS · V0.1
      </div>
    </div>
  );
}

/* =========================================================
   MAIN NAVBAR COMPONENT
========================================================= */

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const {
    isAuthenticated,
    loading: authLoading,
    logout,
  } = useAuth();

  const [menuOpen, setMenuOpen] = useState(false);

  const [contactAction, setContactAction] =
    useState(null);

  const [activeDropdown, setActiveDropdown] =
    useState(null);

  const [logoutLoading, setLogoutLoading] =
    useState(false);

  const [logoutError, setLogoutError] =
    useState("");

  const logoutPendingRef = useRef(false);
  const navbarRef = useRef(null);
  const menuToggleRef = useRef(null);
  const hoverTimeoutRef = useRef(null);

  const featuresOpen =
    activeDropdown === "features";

  const isLoggedIn = isAuthenticated;

  const normalizedPath =
    location.pathname
      .replace(/\/+$/, "")
      .toLowerCase() || "/";

  const isAuthPage =
    AUTH_PAGES.has(normalizedPath);

  const isHomePage =
    normalizedPath === "/";

  /* =========================================================
     CLOSE MENU ON ROUTE CHANGE
  ========================================================= */

  useEffect(() => {
    setMenuOpen(false);
    setActiveDropdown(null);
    setContactAction(null);
    setLogoutError("");

    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
  }, [location.pathname, location.hash]);

  /* =========================================================
     OUTSIDE CLICK AND ESCAPE
  ========================================================= */

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        navbarRef.current &&
        !navbarRef.current.contains(event.target)
      ) {
        setActiveDropdown(null);
        setMenuOpen(false);

        if (hoverTimeoutRef.current) {
          clearTimeout(hoverTimeoutRef.current);
          hoverTimeoutRef.current = null;
        }
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setActiveDropdown(null);
        setMenuOpen(false);

        if (hoverTimeoutRef.current) {
          clearTimeout(hoverTimeoutRef.current);
          hoverTimeoutRef.current = null;
        }

        if (
          menuOpen &&
          window.matchMedia("(max-width: 900px)").matches
        ) {
          menuToggleRef.current?.focus();
        }
      }
    };

    document.addEventListener(
      "pointerdown",
      handleOutsideClick
    );

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );

      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [menuOpen]);

  /* =========================================================
     RESPONSIVE MENU RESET
  ========================================================= */

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(max-width: 900px)"
    );

    const handleScreenChange = () => {
      setMenuOpen(false);
      setActiveDropdown(null);

      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
        hoverTimeoutRef.current = null;
      }
    };

    mediaQuery.addEventListener(
      "change",
      handleScreenChange
    );

    return () => {
      mediaQuery.removeEventListener(
        "change",
        handleScreenChange
      );
    };
  }, []);

  /* =========================================================
     CLEANUP
  ========================================================= */

  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
    };
  }, []);

  /* =========================================================
     MENU HANDLERS
  ========================================================= */

  const closeMenu = () => {
    setMenuOpen(false);
    setActiveDropdown(null);

    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
  };

  const openDropdown = (name) => {
    if (
      window.matchMedia("(max-width: 900px)").matches ||
      window.matchMedia("(hover: none)").matches
    ) {
      return;
    }

    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }

    setActiveDropdown(name);
  };

  const scheduleFeaturesClose = () => {
    if (
      window.matchMedia("(max-width: 900px)").matches ||
      window.matchMedia("(hover: none)").matches
    ) {
      return;
    }

    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }

    hoverTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
      hoverTimeoutRef.current = null;
    }, 180);
  };

  const toggleDropdown = (name) => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }

    setActiveDropdown((current) =>
      current === name ? null : name
    );
  };

  const toggleMobileMenu = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }

    setMenuOpen((current) => !current);
    setActiveDropdown(null);
  };

  /* =========================================================
     CONTACT HANDLER
  ========================================================= */

  const handleContactAction = (action) => {
    closeMenu();
    setContactAction(action);
  };

  /* =========================================================
     SECURE LOGOUT
  ========================================================= */

  const handleLogout = async () => {
    if (
      logoutPendingRef.current ||
      authLoading
    ) {
      return;
    }

    logoutPendingRef.current = true;

    setLogoutLoading(true);
    setLogoutError("");

    try {
      await logout();

      closeMenu();

      setContactAction(null);

      navigate("/", {
        replace: true,
      });
    } catch (error) {
      setLogoutError(
        "Unable to confirm logout. Please try again."
      );
    } finally {
      logoutPendingRef.current = false;
      setLogoutLoading(false);
    }
  };

  /* =========================================================
     AUTHENTICATION NAVIGATION
  ========================================================= */

  const handleGetStarted = () => {
    if (
      authLoading ||
      logoutPendingRef.current
    ) {
      return;
    }

    closeMenu();

    navigate(
      isLoggedIn ? "/dashboard" : "/login"
    );
  };

  const handleFeatureNavigation = (path) => {
    if (
      authLoading ||
      logoutPendingRef.current ||
      !path
    ) {
      return;
    }

    closeMenu();

    navigate(
      isLoggedIn ? path : "/login"
    );
  };

  /* =========================================================
     SECTION NAVIGATION
  ========================================================= */

  const handleSection = (sectionId) => {
    closeMenu();

    if (location.pathname !== "/") {
      navigate(`/#${sectionId}`);
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    document
      .getElementById(sectionId)
      ?.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start",
      });
  };

  /* =========================================================
     HIDE NAVBAR ON AUTHENTICATION PAGES
  ========================================================= */

  if (isAuthPage) {
    return null;
  }

  /* =========================================================
     NAVBAR UI
  ========================================================= */

  return (
    <header
      className="df-navbar-wrapper"
      ref={navbarRef}
    >
      <nav
        className="navbar"
        aria-label="Main navigation"
      >

        {/* OFFICIAL BRAND LOGO */}

        <Link
          to="/"
          className="logo"
          onClick={closeMenu}
          aria-label="DevFolio-AI Home"
        >
          <span
            className="logo-icon"
            aria-hidden="true"
          >
            <BrandLogo
              size={40}
              className="df-official-logo"
            />
          </span>

          <span className="logo-brand">
            <span className="logo-main">
              DevFolio
              <span className="logo-ai">-AI</span>
            </span>

            <span className="logo-tagline">
              Your Career. Your Identity. Your Future.
            </span>
          </span>
        </Link>

        {/* MOBILE HAMBURGER BUTTON */}

        <button
          ref={menuToggleRef}
          type="button"
          className="df-menu-toggle"
          aria-label={
            menuOpen ? "Close menu" : "Open menu"
          }
          aria-expanded={menuOpen}
          aria-controls="df-mobile-navigation"
          onClick={toggleMobileMenu}
        >
          <span />
          <span />
          <span />
        </button>

        {/* DESKTOP NAVIGATION */}

        <ul
          id="df-navigation-links"
          className="nav-links"
        >
          <li>
            <NavLink
              to="/"
              end
              onClick={closeMenu}
            >
              Home
            </NavLink>
          </li>

          {/* FEATURES TRIGGER */}

          <li
            className="df-features-nav-item"
            onMouseEnter={() =>
              openDropdown("features")
            }
            onMouseLeave={scheduleFeaturesClose}
          >
            <button
              type="button"
              className={`df-features-trigger ${
                featuresOpen
                  ? "df-trigger-active"
                  : ""
              }`}
              aria-expanded={featuresOpen}
              aria-controls="df-features-mega-menu"
              onClick={() =>
                toggleDropdown("features")
              }
            >
              Features

              <FaChevronDown
                className={`df-chevron ${
                  featuresOpen
                    ? "df-chevron-open"
                    : ""
                }`}
                aria-hidden="true"
              />
            </button>
          </li>

          {/* HOME PAGE INFORMATION MENUS */}

          {isHomePage ? (
            <>
              {[
                {
                  id: "works",
                  label: "How It Works",
                },
                {
                  id: "about",
                  label: "About",
                },
                {
                  id: "contact",
                  label: "Contact",
                },
              ].map(({ id, label }) => (
                <li
                  key={id}
                  className="df-features-nav-item"
                  onMouseEnter={() =>
                    openDropdown(id)
                  }
                  onMouseLeave={scheduleFeaturesClose}
                >
                  <button
                    type="button"
                    className={`df-features-trigger ${
                      activeDropdown === id
                        ? "df-trigger-active"
                        : ""
                    }`}
                    aria-expanded={
                      activeDropdown === id
                    }
                    aria-controls={`df-${id}-dropdown`}
                    onClick={() =>
                      toggleDropdown(id)
                    }
                  >
                    {label}

                    <FaChevronDown
                      className={`df-chevron ${
                        activeDropdown === id
                          ? "df-chevron-open"
                          : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </li>
              ))}
            </>
          ) : (
            isLoggedIn && (
              <>
                <li>
                  <NavLink
                    to="/dashboard"
                    onClick={closeMenu}
                  >
                    Dashboard
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    to="/portfolio"
                    onClick={closeMenu}
                  >
                    Portfolio
                  </NavLink>
                </li>
              </>
            )
          )}
        </ul>

        {/* NAVBAR ACTIONS */}

        <div className="df-nav-actions">
          {authLoading ? (
            <button
              type="button"
              className="login-btn"
              disabled
              aria-busy="true"
            >
              Loading...
            </button>
          ) : isLoggedIn && !isHomePage ? (
            <button
              type="button"
              className="df-logout-btn"
              onClick={handleLogout}
              disabled={logoutLoading}
              aria-busy={logoutLoading}
            >
              {logoutLoading
                ? "Signing out..."
                : "Logout"}
            </button>
          ) : (
            <button
              type="button"
              className="login-btn"
              onClick={handleGetStarted}
              disabled={logoutLoading}
            >
              {isLoggedIn
                ? "Dashboard"
                : "Get Started"}

              <span aria-hidden="true">
                ↗
              </span>
            </button>
          )}
        </div>

        {/* =================================================
            DESKTOP FEATURES MEGA MENU
        ================================================= */}

        <div
          id="df-features-mega-menu"
          className={`df-mega-menu ${
            featuresOpen
              ? "df-mega-menu-open"
              : ""
          }`}
          aria-hidden={!featuresOpen}
          inert={!featuresOpen}
          onMouseEnter={() =>
            openDropdown("features")
          }
          onMouseLeave={scheduleFeaturesClose}
        >
          <div className="df-mega-menu-header">
            <div>
              <span className="df-mega-eyebrow">
                EXPLORE DEVFOLIO-AI
              </span>

              <h2>
                Build your professional digital identity.
              </h2>
            </div>
          </div>

          <div className="df-mega-grid">
            {featureGroups.map((group) => (
              <div
                className="df-mega-column"
                key={group.title}
              >
                <h3>{group.title}</h3>

                <div className="df-mega-items">
                  {group.items.map((item) => {
                    const Icon = item.icon;

                    const content = (
                      <>
                        <span className="df-mega-item-icon">
                          <Icon aria-hidden="true" />
                        </span>

                        <span className="df-mega-item-text">
                          <strong>
                            {item.title}
                          </strong>

                          <small>
                            {item.description}
                          </small>

                          {!item.comingSoon && (
                            <span className="df-available-now">
                              Available now
                            </span>
                          )}

                          {item.comingSoon && (
                            <span className="df-coming-soon">
                              Coming Soon
                            </span>
                          )}
                        </span>

                        {!item.comingSoon && (
                          <FaArrowRight
                            className="df-mega-item-arrow"
                            aria-hidden="true"
                          />
                        )}
                      </>
                    );

                    return item.comingSoon ? (
                      <div
                        key={item.title}
                        className="df-mega-item df-mega-disabled"
                      >
                        {content}
                      </div>
                    ) : (
                      <button
                        key={item.title}
                        type="button"
                        className="df-mega-item"
                        disabled={
                          authLoading ||
                          logoutLoading
                        }
                        onClick={() =>
                          handleFeatureNavigation(
                            item.path
                          )
                        }
                      >
                        {content}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* DESKTOP MEGA MENU FOOTER */}

          <div className="df-mega-footer">
            <span>
              Build. Prepare. Grow. With DevFolio-AI.
            </span>

            <button
              type="button"
              onClick={() =>
                handleSection("features")
              }
            >
              Explore All Features

              <FaArrowRight aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* =================================================
            DESKTOP INFORMATION DROPDOWNS
        ================================================= */}

        {isHomePage &&
          Object.entries(informationMenus).map(
            ([id, menu]) => {
              const isOpen =
                activeDropdown === id;

              return (
                <div
                  key={id}
                  id={`df-${id}-dropdown`}
                  className={`df-info-menu ${
                    isOpen
                      ? "df-info-menu-open"
                      : ""
                  }`}
                  aria-hidden={!isOpen}
                  inert={!isOpen}
                  onMouseEnter={() =>
                    openDropdown(id)
                  }
                  onMouseLeave={scheduleFeaturesClose}
                >
                  <span className="df-mega-eyebrow">
                    {menu.eyebrow}
                  </span>

                  <h2>{menu.heading}</h2>

                  <p className="df-info-description">
                    {menu.description}
                  </p>

                  <div className="df-info-grid">
                    {menu.items.map((item) => {
                      const Icon = item.icon;

                      const content = (
                        <>
                          <span className="df-mega-item-icon">
                            <Icon aria-hidden="true" />
                          </span>

                          <span className="df-mega-item-text">
                            <strong>
                              {item.title}
                            </strong>

                            <small>
                              {item.description}
                            </small>
                          </span>

                          {item.action && (
                            <FaArrowRight
                              className="df-mega-item-arrow"
                              aria-hidden="true"
                            />
                          )}
                        </>
                      );

                      return item.action ? (
                        <button
                          key={item.title}
                          type="button"
                          className="df-mega-item"
                          onClick={() =>
                            handleContactAction(
                              item.action
                            )
                          }
                        >
                          {content}
                        </button>
                      ) : (
                        <div
                          key={item.title}
                          className="df-mega-item df-info-static"
                        >
                          {content}
                        </div>
                      );
                    })}
                  </div>

                  {id === "about" && (
                    <div className="df-info-footer">
                      <button
                        type="button"
                        onClick={() =>
                          handleSection("about")
                        }
                      >
                        More About Us

                        <FaArrowRight
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  )}
                </div>
              );
            }
          )}

        {/* =================================================
            SEPARATE COMPACT MOBILE NAVIGATION
        ================================================= */}

        <MobileNavigation
          menuOpen={menuOpen}
          activeDropdown={activeDropdown}
          toggleDropdown={toggleDropdown}
          closeMenu={closeMenu}
          isHomePage={isHomePage}
          isLoggedIn={isLoggedIn}
          authLoading={authLoading}
          logoutLoading={logoutLoading}
          handleFeatureNavigation={
            handleFeatureNavigation
          }
          handleContactAction={
            handleContactAction
          }
        />

      </nav>

      {/* LOGOUT ERROR */}

      {logoutError && (
        <div
          role="alert"
          style={{
            position: "absolute",
            top: "100%",
            right: "16px",
            maxWidth: "calc(100vw - 32px)",
            padding: "12px 16px",
            background: "#171717",
            border: "1px solid #393939",
            borderRadius: "10px",
            color: "#fca5a5",
            fontSize: "13px",
            zIndex: 100,
          }}
        >
          {logoutError}
        </div>
      )}

      {/* CONTACT MODAL */}

      <ContactModal
        action={contactAction}
        onClose={() =>
          setContactAction(null)
        }
      />

    </header>
  );
}

export default Navbar;
