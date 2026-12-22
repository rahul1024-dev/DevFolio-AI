import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

import PortfolioPreview from "../components/PortfolioPreview/PortfolioPreview";

import "./PublicPortfolio.css";

/* ==========================================
   API CONFIGURATION
========================================== */

const API_ROOT = (
  import.meta.env.VITE_API_URL ||
  "http://localhost:5000"
)
  .trim()
  .replace(/\/+$/, "")
  .replace(/\/api$/, "");

const API_BASE = `${API_ROOT}/api`;

/* ==========================================
   PUBLIC PORTFOLIO
========================================== */

function PublicPortfolio() {
  const { username } = useParams();

  const [result, setResult] = useState(null);
  const [attempt, setAttempt] = useState(0);
  const [shareStatus, setShareStatus] = useState("");

  const current =
    result?.username === username ? result : null;

  const portfolio = current?.portfolio;
  const loading = !current;

  /* ==========================================
     FETCH PUBLIC PORTFOLIO
  ========================================== */

  useEffect(() => {
    const controller = new AbortController();

    setResult(null);
    setShareStatus("");

    async function load() {
      try {
        if (!username) {
          setResult({
            username,
            missing: true,
          });

          return;
        }

        const response = await fetch(
          `${API_BASE}/portfolio/${encodeURIComponent(username)}`,
          {
            method: "GET",
            signal: controller.signal,
            cache: "no-store",
          }
        );

        if (response.status === 404) {
          if (!controller.signal.aborted) {
            setResult({
              username,
              missing: true,
            });
          }

          return;
        }

        if (!response.ok) {
          throw new Error("Request failed");
        }

        const data = await response.json();

        if (!data.success || !data.portfolio) {
          throw new Error("Invalid portfolio response");
        }

        if (!controller.signal.aborted) {
          setResult({
            username,
            portfolio: data.portfolio,
          });
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setResult({
            username,
            failed: true,
          });
        }
      }
    }

    load();

    return () => controller.abort();
  }, [username, attempt]);

  /* ==========================================
     RESET SCROLL ON PORTFOLIO CHANGE
  ========================================== */

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [username]);

  /* ==========================================
     DYNAMIC SEO AND PAGE TITLE
  ========================================== */

  useEffect(() => {
    if (!portfolio) return;

    const previousTitle = document.title;

    const title = `${
      portfolio.fullName || "Portfolio"
    }${portfolio.title ? ` | ${portfolio.title}` : ""}`;

    const description = String(
      portfolio.about ||
        portfolio.objective ||
        `Explore the professional portfolio of ${
          portfolio.fullName || username
        }.`
    )
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 160);

    const publicUrl =
      `${window.location.origin}/portfolio/` +
      encodeURIComponent(username);

    document.title = title;

    const changes = [];

    const setMeta = (attribute, key, value) => {
      let node = document.head.querySelector(
        `meta[${attribute}="${key}"]`
      );

      const created = !node;

      if (!node) {
        node = document.createElement("meta");

        node.setAttribute(attribute, key);

        document.head.appendChild(node);
      }

      changes.push({
        node,
        created,
        old: node.getAttribute("content"),
      });

      node.setAttribute("content", value);
    };

    setMeta("name", "description", description);

    setMeta(
      "name",
      "robots",
      portfolio.searchIndexable === true
        ? "index, follow, max-image-preview:large"
        : "noindex, follow"
    );

    setMeta("property", "og:title", title);

    setMeta(
      "property",
      "og:description",
      description
    );

    setMeta("property", "og:type", "website");

    setMeta("property", "og:url", publicUrl);

    setMeta("name", "twitter:card", "summary");

    setMeta("name", "twitter:title", title);

    setMeta(
      "name",
      "twitter:description",
      description
    );

    return () => {
      document.title = previousTitle;

      changes.forEach(({ node, created, old }) => {
        if (created) {
          node.remove();
        } else if (old === null) {
          node.removeAttribute("content");
        } else {
          node.setAttribute("content", old);
        }
      });
    };
  }, [portfolio, username]);

  /* ==========================================
     SHARE PORTFOLIO
  ========================================== */

  const share = async () => {
    const url =
      `${window.location.origin}/portfolio/` +
      encodeURIComponent(username);

    setShareStatus("");

    try {
      if (typeof navigator.share === "function") {
        await navigator.share({
          title: document.title,
          url,
        });

        return;
      }

      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);

        setShareStatus("Link copied");

        return;
      }

      setShareStatus(
        "Copy the portfolio link from your browser."
      );
    } catch (error) {
      if (error.name === "AbortError") {
        return;
      }

      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(url);

          setShareStatus("Link copied");

          return;
        }
      } catch {
        // Clipboard access is unavailable.
      }

      setShareStatus(
        "Unable to share. Copy the address from your browser."
      );
    }
  };

  /* ==========================================
     CLEAR SHARE STATUS
  ========================================== */

  useEffect(() => {
    if (!shareStatus) return;

    const timeout = window.setTimeout(() => {
      setShareStatus("");
    }, 5000);

    return () => window.clearTimeout(timeout);
  }, [shareStatus]);

  /* ==========================================
     LOADING SCREEN
  ========================================== */

  if (loading) {
    return (
      <main
        className="pp-state"
        aria-busy="true"
      >
        <div
          className="pp-state-card"
          role="status"
        >
          <div
            className="pp-spinner"
            aria-hidden="true"
          />

          <span className="pp-kicker">
            DEVFOLIO-AI / PORTFOLIO
          </span>

          <h1>Loading portfolio</h1>

          <p>Preparing your experience.</p>
        </div>
      </main>
    );
  }

  /* ==========================================
     ERROR / PORTFOLIO NOT FOUND
  ========================================== */

  if (!portfolio) {
    return (
      <main className="pp-state">
        <div className="pp-state-card">
          <span className="pp-kicker">
            DEVFOLIO-AI /{" "}
            {current?.missing
              ? "404"
              : "CONNECTION"}
          </span>

          <h1>
            {current?.missing
              ? "Portfolio unavailable"
              : "Unable to load portfolio"}
          </h1>

          <p>
            {current?.missing
              ? "This portfolio may have been unpublished, removed or the address may be incorrect."
              : "Something went wrong while connecting. Please try again."}
          </p>

          <div className="pp-actions">
            {!current?.missing && (
              <button
                type="button"
                onClick={() => {
                  setResult(null);
                  setAttempt((n) => n + 1);
                }}
              >
                Try again
              </button>
            )}

            <Link to="/">Back to home</Link>
          </div>
        </div>
      </main>
    );
  }

  /* ==========================================
     PUBLIC PORTFOLIO RENDERING
  ========================================== */

  return (
    <>
      <PortfolioPreview
        key={`${username}:${portfolio.theme}`}
        portfolio={portfolio}
        demo={false}
      />

      {/* PUBLIC SHARE BUTTON */}

      <aside
        className="pp-share"
        aria-label="Portfolio sharing"
      >
        <span
          role="status"
          aria-live="polite"
        >
          {shareStatus}
        </span>

        <button
          type="button"
          onClick={share}
          aria-label="Share portfolio"
        >
          Share ↗
        </button>
      </aside>
    </>
  );
}

export default PublicPortfolio;
