import { useEffect } from "react";
import { Link, NavLink } from "react-router-dom";

import BrandLogo from "../../components/BrandLogo/BrandLogo";

import {
  FiArrowLeft,
  FiArrowUpRight,
  FiShield,
  FiFileText,
  FiInfo,
  FiTrash2,
  FiMail,
  FiArrowUp,
} from "react-icons/fi";

import "./Legal.css";

const legalNavigation = [
  {
    title: "Privacy Policy",
    path: "/privacy-policy",
    icon: FiShield,
  },
  {
    title: "Terms of Service",
    path: "/terms-of-service",
    icon: FiFileText,
  },
  {
    title: "Cookie Policy",
    path: "/cookie-policy",
    icon: FiInfo,
  },
  {
    title: "Data Deletion",
    path: "/data-deletion",
    icon: FiTrash2,
  },
];

function LegalLayout({
  title,
  description,
  lastUpdated,
  sections = [],
  children,
}) {
  useEffect(() => {
    window.scrollTo(0, 0);

    const previousTitle = document.title;

    document.title = `${title} | DevFolio-AI`;

    return () => {
      document.title = previousTitle;
    };
  }, [title]);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
        ? "auto"
        : "smooth",
      block: "start",
    });
  };

  return (
    <div className="df-legal-page">

      {/* HEADER */}

      <header className="df-legal-header">
        <div className="df-legal-header-inner">

          <Link
            to="/"
            className="df-legal-brand"
            aria-label="DevFolio-AI Home"
          >
            <span className="df-legal-brand-mark">
              <BrandLogo size={36} />
            </span>

            <span className="df-legal-brand-copy">
              <strong>DevFolio-AI</strong>
              <small>TRUST & LEGAL</small>
            </span>
          </Link>

          <Link
            to="/"
            className="df-legal-home"
          >
            <FiArrowLeft aria-hidden="true" />
            Back to Home
          </Link>

        </div>
      </header>

      {/* PAGE HERO */}

      <section className="df-legal-hero">
        <div className="df-legal-hero-inner">

          <div className="df-legal-breadcrumb">
            <Link to="/">DevFolio-AI</Link>
            <span>/</span>
            <span>Legal Center</span>
          </div>

          <div className="df-legal-eyebrow">
            <FiShield aria-hidden="true" />
            TRANSPARENCY. PRIVACY. TRUST.
          </div>

          <h1>{title}<span>.</span></h1>

          <p>{description}</p>

          <div className="df-legal-meta">

            {lastUpdated && (
              <span>
                Last updated: {lastUpdated}
              </span>
            )}

            <span className="df-legal-release">
              <span className="df-legal-release-dot" />
              Early Access · V0.1
            </span>

          </div>

        </div>
      </section>

      {/* LEGAL WORKSPACE */}

      <main className="df-legal-workspace">

        {/* SIDEBAR */}

        <aside className="df-legal-sidebar">

          <div className="df-legal-sidebar-label">
            LEGAL CENTER
          </div>

          <nav
            className="df-legal-navigation"
            aria-label="Legal pages"
          >
            {legalNavigation.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `df-legal-nav-link ${
                      isActive ? "active" : ""
                    }`
                  }
                >
                  <Icon aria-hidden="true" />
                  <span>{item.title}</span>
                </NavLink>
              );
            })}
          </nav>

          {/* TABLE OF CONTENTS */}

          {sections.length > 0 && (
            <div className="df-legal-contents">

              <div className="df-legal-sidebar-label">
                ON THIS PAGE
              </div>

              <nav
                className="df-legal-section-nav"
                aria-label="Table of contents"
              >
                {sections.map((section, index) => (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() =>
                      scrollToSection(section.id)
                    }
                  >
                    <span>
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {section.title}
                  </button>
                ))}
              </nav>

            </div>
          )}

          {/* SUPPORT */}

          <div className="df-legal-support">

            <span className="df-legal-support-icon">
              <FiMail aria-hidden="true" />
            </span>

            <strong>Have a question?</strong>

            <p>
              Contact our team for assistance with
              privacy, account security or legal matters.
            </p>

            <a
              href="mailto:devfolioai.team@gmail.com?subject=DevFolio-AI%20Legal%20Inquiry"
            >
              Contact Support
              <FiArrowUpRight aria-hidden="true" />
            </a>

          </div>

        </aside>

        {/* MAIN DOCUMENT */}

        <article className="df-legal-document">

          {children}

          <div className="df-legal-document-end">

            <FiShield aria-hidden="true" />

            <div>
              <strong>
                DevFolio-AI Trust Center
              </strong>

              <p>
                Building a responsible and transparent
                career platform.
              </p>
            </div>

          </div>

        </article>

      </main>

      {/* FOOTER */}

      <footer className="df-legal-footer">

        <div className="df-legal-footer-inner">

          <div className="df-legal-footer-brand">
            <BrandLogo size={24} />

            <span>
              © {new Date().getFullYear()} DevFolio-AI.
              All rights reserved.
            </span>
          </div>

          <div className="df-legal-footer-links">
            {legalNavigation.map((item) => (
              <Link
                key={item.path}
                to={item.path}
              >
                {item.title}
              </Link>
            ))}
          </div>

          <button
            type="button"
            className="df-legal-back-top"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: window.matchMedia(
                  "(prefers-reduced-motion: reduce)"
                ).matches
                  ? "auto"
                  : "smooth",
              })
            }
          >
            Back to top
            <FiArrowUp aria-hidden="true" />
          </button>

        </div>

      </footer>

    </div>
  );
}

export default LegalLayout;