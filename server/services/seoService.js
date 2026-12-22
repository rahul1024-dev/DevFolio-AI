
import fs from "node:fs/promises";
import Portfolio from "../models/Portfolio.js";

/* ==========================================
   WEBSITE CONFIGURATION
========================================== */

const SITE_URL = "https://devfolioai.onrender.com";
const SITE_NAME = "DevFolio-AI";

const INDEX = "index, follow, max-image-preview:large";
const NOINDEX = "noindex, follow";

const HOME_DESCRIPTION =
  "Create and publish your professional portfolio website for free with DevFolio-AI. Explore premium portfolio templates for students, freshers and developers. AI resume and career tools are coming soon.";

const PUBLIC_PAGES = {
  "/": {
    title:
      "DevFolio-AI | Free Portfolio Builder for Students & Developers",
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

/* ==========================================
   SECURITY HELPERS
========================================== */

function escapeHtml(value = "") {
  return String(value).replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[character]
  );
}

function cleanText(value, maxLength = 160) {
  return String(value || "")
    .replace(/<[^>]*>/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

function safeImage(value) {
  try {
    const url = new URL(value);

    if (
      url.protocol !== "https:" ||
      url.hostname !== "res.cloudinary.com" ||
      url.username ||
      url.password
    ) {
      return null;
    }

    return url.href;
  } catch {
    return null;
  }
}

/* ==========================================
   HTML METADATA GENERATOR
========================================== */

function renderMetadata(html, metadata) {
  const title = escapeHtml(metadata.title);

  const description = escapeHtml(
    metadata.description
  );

  const robots = escapeHtml(metadata.robots);

  const canonical = metadata.canonical
    ? escapeHtml(metadata.canonical)
    : null;

  const image = safeImage(metadata.image);

  // Remove existing SEO metadata to avoid duplicates.

  html = html.replace(
    /<title\b[^>]*>[\s\S]*?<\/title>/gi,
    ""
  );

  html = html.replace(
    /<meta\b[^>]*>/gi,
    (tag) => {
      const isSEO =
        /\b(?:name|property)\s*=\s*["'](?:description|robots|og:[^"']+|twitter:[^"']+)["']/i.test(
          tag
        );

      return isSEO ? "" : tag;
    }
  );

  html = html.replace(
    /<link\b[^>]*\brel\s*=\s*["']canonical["'][^>]*>/gi,
    ""
  );

  const tags = [
    `<title>${title}</title>`,

    `<meta name="description" content="${description}">`,

    `<meta name="robots" content="${robots}">`,

    `<meta property="og:type" content="website">`,

    `<meta property="og:site_name" content="${SITE_NAME}">`,

    `<meta property="og:title" content="${title}">`,

    `<meta property="og:description" content="${description}">`,

    `<meta name="twitter:card" content="${
      image ? "summary_large_image" : "summary"
    }">`,

    `<meta name="twitter:title" content="${title}">`,

    `<meta name="twitter:description" content="${description}">`,
  ];

  if (canonical) {
    tags.push(
      `<link rel="canonical" href="${canonical}">`,
      `<meta property="og:url" content="${canonical}">`
    );
  }

  if (image) {
    const escapedImage = escapeHtml(image);

    tags.push(
      `<meta property="og:image" content="${escapedImage}">`,
      `<meta name="twitter:image" content="${escapedImage}">`
    );
  }

  return html.replace(
    /<\/head>/i,
    () => `${tags.join("\n")}\n</head>`
  );
}

/* ==========================================
   DYNAMIC SITEMAP
========================================== */

export async function serveSitemap(req, res) {
  try {
    const urls = Object.keys(PUBLIC_PAGES).map(
      (route) => `
  <url>
    <loc>${escapeHtml(SITE_URL + route)}</loc>
  </url>`
    );

    const portfolios = await Portfolio.find({
      published: true,
      searchIndexable: true,
    })
      .select("username updatedAt -_id")
      .sort({ updatedAt: -1 })
      .limit(10000)
      .maxTimeMS(5000)
      .lean();

    for (const portfolio of portfolios) {
      if (
        !/^[a-z0-9_-]+$/.test(portfolio.username)
      ) {
        continue;
      }

      const url =
        `${SITE_URL}/portfolio/` +
        encodeURIComponent(portfolio.username);

      const lastModified = portfolio.updatedAt
        ? new Date(portfolio.updatedAt)
        : null;

      const lastmod =
        lastModified &&
        !Number.isNaN(lastModified.getTime())
          ? `<lastmod>${lastModified.toISOString()}</lastmod>`
          : "";

      urls.push(`
  <url>
    <loc>${escapeHtml(url)}</loc>
    ${lastmod}
  </url>`);
    }

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>`;

    res.set("Cache-Control", "no-store");

    return res
      .type("application/xml")
      .status(200)
      .send(xml);
  } catch (error) {
    console.error(
      "Sitemap generation failed:",
      error.name
    );

    res.set("Cache-Control", "no-store");

    return res
      .status(503)
      .type("text/plain")
      .send("Sitemap temporarily unavailable.");
  }
}

/* ==========================================
   SERVER-SIDE PAGE SEO
========================================== */

export function createSEOHandler(clientIndex) {
  return async function serveSEO(req, res, next) {
    try {
      if (!req.accepts("html")) {
        return next();
      }

      const path =
        req.path.replace(/\/+$/, "") || "/";

      let status = 200;

      let metadata = {
        title: `Workspace | ${SITE_NAME}`,
        description:
          "Your personal DevFolio-AI career workspace.",
        robots: NOINDEX,
      };

      /* PUBLIC WEBSITE PAGES */

      if (Object.hasOwn(PUBLIC_PAGES, path)) {
        metadata = {
          ...PUBLIC_PAGES[path],
          robots: INDEX,
          canonical: SITE_URL + path,
        };
      }

      /* PUBLIC PORTFOLIOS */

      const match = path.match(
        /^\/portfolio\/([^/]+)$/
      );

      if (match) {
        let username = "";

        try {
          username = decodeURIComponent(
            match[1]
          )
            .trim()
            .toLowerCase();
        } catch {
          username = "";
        }

        const portfolio =
          /^[a-z0-9_-]+$/.test(username)
            ? await Portfolio.findOne({
                username,
                published: true,
              })
                .select(
                  "username fullName title about objective profileImage searchIndexable -_id"
                )
                .maxTimeMS(5000)
                .lean()
            : null;

        if (!portfolio) {
          status = 404;

          metadata = {
            title:
              "Portfolio Unavailable | DevFolio-AI",
            description:
              "This portfolio is unavailable or has been unpublished.",
            robots: NOINDEX,
          };
        } else {
          const name = cleanText(
            portfolio.fullName,
            80
          );

          const role = cleanText(
            portfolio.title,
            80
          );

          metadata = {
            title: role
              ? `${name} | ${role}`
              : `${name} | Portfolio`,

            description: cleanText(
              portfolio.about ||
                portfolio.objective ||
                `Explore the professional portfolio of ${name}.`
            ),

            robots: portfolio.searchIndexable === true ? INDEX : NOINDEX,

            canonical:
              `${SITE_URL}/portfolio/` +
              encodeURIComponent(
                portfolio.username
              ),

            image: portfolio.profileImage,
          };
        }
      }

      const html = await fs.readFile(
        clientIndex,
        "utf8"
      );

      res.set("Cache-Control", "no-store");

      res.set(
        "X-Robots-Tag",
        metadata.robots
      );

      return res
        .status(status)
        .type("html")
        .send(renderMetadata(html, metadata));
    } catch (error) {
      console.error(
        "SEO page generation failed:",
        error.name
      );

      res.set("Cache-Control", "no-store");
      res.set("X-Robots-Tag", NOINDEX);

      return res
        .status(503)
        .type("text/plain")
        .send(
          "Website temporarily unavailable. Please try again."
        );
    }
  };
}
