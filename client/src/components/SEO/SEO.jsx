
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE_URL = "https://devfolioai.onrender.com";

const SITE_NAME = "DevFolio-AI";

const HOME_TITLE =
  "DevFolio-AI | Free Portfolio Builder for Students & Developers";

const HOME_DESCRIPTION =
  "Create and publish your professional portfolio website for free with DevFolio-AI. Explore premium portfolio templates for students, freshers and developers. AI resume and career tools are coming soon.";

const PUBLIC_PAGES = {
  "/": {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  },

  "/privacy-policy": {
    title: "Privacy Policy | DevFolio-AI",
    description:
      "Learn how DevFolio-AI collects, uses and protects your personal information.",
  },

  "/terms-of-service": {
    title: "Terms of Service | DevFolio-AI",
    description:
      "Read the terms and conditions for using DevFolio-AI.",
  },

  "/cookie-policy": {
    title: "Cookie Policy | DevFolio-AI",
    description:
      "Learn how DevFolio-AI uses cookies and similar technologies.",
  },

  "/data-deletion": {
    title: "Data Deletion | DevFolio-AI",
    description:
      "Learn how to request deletion of your DevFolio-AI account and personal data.",
  },
};

const PRIVATE_TITLES = {
  "/login": "Login",
  "/signup": "Create Account",
  "/dashboard": "Dashboard",
  "/profile": "My Profile",
  "/portfolio": "Portfolio Studio",
  "/portfolio-preview": "Portfolio Preview",
  "/my-portfolios": "My Portfolios",
  "/resume": "Resume Builder",
  "/my-resumes": "My Resumes",
  "/resume-preview": "Resume Preview",
  "/ai-analyzer": "Resume Analyzer",
  "/career-roadmap": "Career Roadmap",
  "/career-preparation": "Career Preparation",
  "/group-discussion": "Group Discussion",
  "/forgot-password": "Forgot Password",
  "/reset-password": "Reset Password",
  "/verify-email": "Verify Email",
};

function setMeta(attribute, name, content) {
  let element = document.head.querySelector(
    `meta[${attribute}="${name}"]`
  );

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, name);
    document.head.appendChild(element);
  }

  element.setAttribute("content", content);
}

function setCanonical(url) {
  let element = document.head.querySelector(
    'link[rel="canonical"]'
  );

  if (!url) {
    element?.remove();
    return;
  }

  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", "canonical");
    document.head.appendChild(element);
  }

  element.setAttribute("href", url);
}

function removeStructuredData() {
  document
    .getElementById("devfolio-website-schema")
    ?.remove();
}

function addStructuredData() {
  removeStructuredData();

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        description: HOME_DESCRIPTION,
        inLanguage: "en",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
    ],
  };

  const script = document.createElement("script");

  script.id = "devfolio-website-schema";
  script.type = "application/ld+json";
  script.textContent = JSON.stringify(schema);

  document.head.appendChild(script);
}

export default function SEO() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path =
      pathname.replace(/\/+$/, "") || "/";

    const isPublicPortfolio =
      /^\/portfolio\/[^/]+$/.test(path);

    removeStructuredData();

    // PublicPortfolio.jsx already manages its own title
    // and social metadata. Keep that logic intact.
    if (isPublicPortfolio) {
      setCanonical(`${SITE_URL}${path}`);

      // Keep noindex until published portfolio
      // validation is integrated with SEO.
      setMeta("name", "robots", "noindex, follow");

      return;
    }

    const publicPage = PUBLIC_PAGES[path];

    const title = publicPage
      ? publicPage.title
      : `${PRIVATE_TITLES[path] || "Workspace"} | ${SITE_NAME}`;

    const description = publicPage
      ? publicPage.description
      : "Your personal DevFolio-AI career workspace.";

    document.title = title;

    setMeta("name", "description", description);

    setMeta(
      "name",
      "robots",
      publicPage
        ? "index, follow, max-image-preview:large"
        : "noindex, follow"
    );

    setMeta("property", "og:type", "website");
    setMeta("property", "og:site_name", SITE_NAME);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", `${SITE_URL}${path}`);

    setMeta("name", "twitter:card", "summary");
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);

    setCanonical(
      publicPage ? `${SITE_URL}${path}` : null
    );

    if (path === "/") {
      addStructuredData();
    }

    return removeStructuredData;
  }, [pathname]);

  return null;
}
