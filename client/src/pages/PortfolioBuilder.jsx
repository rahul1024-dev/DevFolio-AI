
import { useState, useEffect, useRef } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";

import api, {
  getAccessToken,
  isTokenExpired,
  refreshAccessToken,
} from "../api/apiClient";

import Sidebar from "../components/PortfolioStudio/Sidebar";
import Editor from "../components/PortfolioStudio/Editor";

import ProfileEditor from "../components/PortfolioStudio/ProfileEditor";
import AboutEditor from "../components/PortfolioStudio/AboutEditor";
import ExperienceEditor from "../components/PortfolioStudio/ExperienceEditor";
import SkillsEditor from "../components/PortfolioStudio/SkillsEditor";
import ProjectsEditor from "../components/PortfolioStudio/ProjectsEditor";
import EducationEditor from "../components/PortfolioStudio/EducationEditor";
import CertificatesEditor from "../components/PortfolioStudio/CertificatesEditor";
import SocialLinksEditor from "../components/PortfolioStudio/SocialLinksEditor";

import ThemeEditor, {
  isLaunchTheme,
} from "../components/PortfolioStudio/ThemeEditor";

import {
  FaEye,
  FaFolderOpen,
  FaSave,
  FaArrowRight,
  FaPalette,
  FaCheck,
  FaRegCircle,
  FaDesktop,
} from "react-icons/fa";

import MobileStudio from "../components/PortfolioStudio/MobileStudio";
import PublishModal from "../components/PublishModal/PublishModal";
import "./PortfolioBuilder.css";

/* =====================================================
   CONFIGURATION
===================================================== */

const PORTFOLIO_API = "/api/portfolio";

const MOBILE_QUERY = "(max-width: 768px)";

/* =====================================================
   RESPONSIVE DEVICE DETECTION
===================================================== */

function useMobileDevice() {
  const [mobile, setMobile] = useState(() =>
    window.matchMedia(MOBILE_QUERY).matches
  );

  useEffect(() => {
    const media = window.matchMedia(MOBILE_QUERY);

    const update = () => {
      setMobile(media.matches);
    };

    update();

    media.addEventListener("change", update);

    return () => {
      media.removeEventListener("change", update);
    };
  }, []);

  return mobile;
}

/* =====================================================
   DEFAULT PORTFOLIO
===================================================== */

const createEmptyPortfolio = () => ({
  theme: "emerald-tech",

  username: "",
  fullName: "",
  title: "",
  email: "",
  phone: "",

  github: "",
  linkedin: "",
  website: "",

  profileImage: "",

  about: "",
  objective: "",

  experiences: [],

  skills: {
    languages: [],
    frontend: [],
    backend: [],
    database: [],
    tools: [],
  },

  projects: [],
  education: [],
  certificates: [],

  leetcode: "",
  hackerrank: "",
  codechef: "",
  codeforces: "",
  twitter: "",
  instagram: "",

  published: false,
  searchIndexable: false,
});

/* =====================================================
   NORMALIZE PORTFOLIO
===================================================== */

const safeArray = (value) =>
  Array.isArray(value) ? value : [];

const normalizePortfolio = (data) => {
  const defaults = createEmptyPortfolio();

  const source =
    data && typeof data === "object"
      ? data
      : {};

  return {
    ...defaults,
    ...source,

    skills: {
      ...defaults.skills,
      ...(source.skills || {}),

      languages: safeArray(source.skills?.languages),
      frontend: safeArray(source.skills?.frontend),
      backend: safeArray(source.skills?.backend),
      database: safeArray(source.skills?.database),
      tools: safeArray(source.skills?.tools),
    },

    experiences: safeArray(source.experiences),
    projects: safeArray(source.projects),
    education: safeArray(source.education),
    certificates: safeArray(source.certificates),

    published: source.published === true,
    searchIndexable:
      source.published === true &&
      source.searchIndexable === true,
  };
};

/* =====================================================
   ACCOUNT-SPECIFIC LOCAL DRAFT KEY
===================================================== */

const draftKey = (token, id) => {
  try {
    if (!token) return null;

    const part = token
      .split(".")[1]
      .replace(/-/g, "+")
      .replace(/_/g, "/");

    const claims = JSON.parse(atob(part));

    const account =
      claims.id ||
      claims.userId ||
      claims.sub ||
      claims._id;

    return account
      ? `devfolio:draft:${account}:${id || "new"}`
      : null;
  } catch {
    return null;
  }
};

/* =====================================================
   DESKTOP-ONLY EDITOR NOTICE
===================================================== */

function MobileStudioNotice() {
  const navigate = useNavigate();

  return (
    <div className="studio-device-page">
      <div className="studio-device-card">

        <div className="studio-device-brand">
          <span>{"</>"}</span>
          DevFolio-AI
        </div>

        <div className="studio-device-icon">
          <FaDesktop aria-hidden="true" />
        </div>

        <div className="studio-device-kicker">
          PORTFOLIO STUDIO / EARLY ACCESS
        </div>

        <h1>
          Your next great portfolio
          starts on desktop.
        </h1>

        <p>
          Portfolio Studio is currently optimized
          for desktop and laptop devices.
          Our mobile editing experience is coming soon.
        </p>

        <p>
          You can still view, share and manage
          your published portfolios from your phone.
        </p>

        <div className="studio-device-actions">
          <button
            type="button"
            className="studio-device-primary"
            onClick={() => navigate("/my-portfolios")}
          >
            <FaFolderOpen aria-hidden="true" />
            My Portfolios
          </button>

          <button
            type="button"
            className="studio-device-secondary"
            onClick={() => navigate("/dashboard")}
          >
            ← Back to Dashboard
          </button>
        </div>

        <div className="studio-device-footer">
          YOUR CAREER. YOUR IDENTITY.
        </div>
      </div>
    </div>
  );
}

/* =====================================================
   PORTFOLIO BUILDER
===================================================== */

function PortfolioBuilderWorkspace() {
  const mobile = useMobileDevice();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const editId = searchParams.get("edit");

  /* PORTFOLIO STATE */

  const [activeSection, setActiveSection] =
    useState("profile");

  const [portfolio, setPortfolio] =
    useState(createEmptyPortfolio);

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [saveOperation, setSaveOperation] =
    useState(null);

  const [notice, setNotice] =
    useState(null);

  const [publishModalOpen, setPublishModalOpen] =
    useState(false);

  /* DRAFT STATE */

  const [dirty, setDirty] =
    useState(false);

  const [cacheError, setCacheError] =
    useState(false);

  const [loadFailed, setLoadFailed] =
    useState(false);

  const [loadAttempt, setLoadAttempt] =
    useState(0);

  /* REFERENCES */

  const baselineRef = useRef("");
  const draftKeyRef = useRef(null);
  const savingRef = useRef(false);
  const initializedRef = useRef(false);
  const mountedRef = useRef(true);

  const builderScrollRef = useRef(null);

  /* =====================================================
     COMPONENT LIFECYCLE
  ===================================================== */

  useEffect(() => {
    mountedRef.current = true;

    return () => {
      mountedRef.current = false;
    };
  }, []);

  /* =====================================================
     RESET SECTION SCROLL
  ===================================================== */

  useEffect(() => {
    const scrollContainer = builderScrollRef.current;

    if (!scrollContainer) return;

    scrollContainer.scrollTop = 0;
    scrollContainer.scrollLeft = 0;
  }, [activeSection, loading]);

  /* =====================================================
     NOTIFICATIONS
  ===================================================== */

  const showNotice = (
    message,
    type = "error",
    url = ""
  ) => {
    if (!mountedRef.current) return;

    setNotice({
      message,
      type,
      url,
    });
  };

  /* =====================================================
     LOAD PORTFOLIO
  ===================================================== */

  useEffect(() => {
    let cancelled = false;

    const controller = new AbortController();

    initializedRef.current = false;

    const loadPortfolio = async () => {
      setLoading(true);
      setLoadFailed(false);
      setCacheError(false);
      setDirty(false);

      try {
        let token = getAccessToken();

        if (isTokenExpired(token)) {
          token = await refreshAccessToken();
        }

        if (cancelled) return;

        if (!token) {
          navigate("/login", {
            replace: true,
          });

          return;
        }

        draftKeyRef.current = draftKey(
          token,
          editId
        );

        let draft = null;

        try {
          const key = draftKeyRef.current;

          draft = key
            ? JSON.parse(
                localStorage.getItem(key) || "null"
              )
            : null;
        } catch {
          setCacheError(true);
        }

        /* INITIALIZE PORTFOLIO */

        const initialize = (serverPortfolio) => {
          const base = normalizePortfolio(
            serverPortfolio
          );

          baselineRef.current =
            JSON.stringify(base);

          const validDraft =
            draft?.portfolio &&
            String(draft.portfolio._id || "") ===
              String(editId || "");

          const recovered = validDraft
            ? normalizePortfolio({
                ...draft.portfolio,

                // Publication status belongs to the server.
                published: base.published,
                searchIndexable: base.searchIndexable,
              })
            : base;

          setPortfolio(recovered);

          setDirty(
            JSON.stringify(recovered) !==
              baselineRef.current
          );

          initializedRef.current = true;

          if (validDraft) {
            showNotice(
              "Local draft recovered. Save Changes to update the database.",
              "success"
            );
          }
        };

        /* NEW PORTFOLIO */

        if (!editId) {
          if (!cancelled) {
            initialize(createEmptyPortfolio());
          }

          return;
        }

        /* EXISTING PORTFOLIO */

        const data = await api.get(
          `${PORTFOLIO_API}/id/${encodeURIComponent(editId)}`,
          {
            signal: controller.signal,
          }
        );

        if (cancelled) return;

        if (data.success === false) {
          throw new Error(
            data.message ||
              "Unable to load portfolio."
          );
        }

        const loaded =
          data.portfolio || data.data;

        if (
          !loaded ||
          typeof loaded !== "object" ||
          String(loaded._id) !== String(editId)
        ) {
          throw new Error(
            "Valid portfolio data was not returned."
          );
        }

        initialize(loaded);

      } catch (error) {
        if (
          cancelled ||
          error.name === "AbortError"
        ) {
          return;
        }

        console.error(
          "Portfolio loading error:",
          error
        );

        setLoadFailed(true);

        if (error.status === 401) {
          navigate("/login", {
            replace: true,
          });

          return;
        }

        showNotice(
          error.message ||
            "Unable to load your portfolio."
        );

      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadPortfolio();

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [editId, navigate, loadAttempt]);

  /* =====================================================
     AUTOMATIC LOCAL DRAFT BACKUP
  ===================================================== */

  useEffect(() => {
    if (
      loading ||
      !initializedRef.current ||
      loadFailed
    ) {
      return;
    }

    const serialized =
      JSON.stringify(portfolio);

    const changed =
      serialized !== baselineRef.current;

    setDirty(changed);

    try {
      const key = draftKeyRef.current;

      if (key) {
        if (changed) {
          localStorage.setItem(
            key,
            JSON.stringify({
              portfolio,
            })
          );
        } else {
          localStorage.removeItem(key);
        }
      }

      localStorage.setItem(
        "portfolioData",
        serialized
      );

      setCacheError(changed && !key);

    } catch (error) {
      setCacheError(true);

      console.error(
        "Local portfolio cache error:",
        error
      );
    }
  }, [portfolio, loading, loadFailed]);

  /* =====================================================
     UNSAVED CHANGES WARNING
  ===================================================== */

  useEffect(() => {
    if (
      !saving &&
      (!dirty || !cacheError)
    ) {
      return;
    }

    const warn = (event) => {
      event.preventDefault();
      event.returnValue = "";
    };

    window.addEventListener(
      "beforeunload",
      warn
    );

    return () => {
      window.removeEventListener(
        "beforeunload",
        warn
      );
    };
  }, [dirty, cacheError, saving]);

  /* =====================================================
     CLEAN PORTFOLIO USERNAME
  ===================================================== */

  const getCleanUsername = () =>
    String(portfolio.username || "")
      .trim()
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-_]/g, "");

  /* =====================================================
     VALIDATE PORTFOLIO
  ===================================================== */

  const validatePortfolio = () => {
    if (!isLaunchTheme(portfolio.theme)) {
      showNotice(
        "Please select one of the five available early access templates."
      );

      setActiveSection("themes");

      return false;
    }

    if (!getCleanUsername()) {
      showNotice(
        "Please enter a portfolio username in the Profile section."
      );

      setActiveSection("profile");

      return false;
    }

    if (!portfolio.fullName?.trim()) {
      showNotice(
        "Please enter your full name in the Profile section."
      );

      setActiveSection("profile");

      return false;
    }

    return true;
  };

  /* =====================================================
     SAVE OR PUBLISH PORTFOLIO
  ===================================================== */

  const savePortfolio = async (
    publishStatus,
    operation,
    searchIndexable = portfolio.searchIndexable === true
  ) => {
    if (
      savingRef.current ||
      loadFailed ||
      loading ||
      !initializedRef.current
    ) {
      return;
    }

    setNotice(null);

    if (!validatePortfolio()) return;

    savingRef.current = true;

    setSaving(true);
    setSaveOperation(operation);

    try {
      const portfolioToSave = {
        ...portfolio,

        username: getCleanUsername(),

        published: publishStatus,
        searchIndexable:
          publishStatus === true &&
          searchIndexable === true,
      };

      const portfolioId =
        editId || portfolio._id;

      const isEditing =
        Boolean(portfolioId);

      /* SEND ONLY EDITABLE PORTFOLIO FIELDS */

      const allowedFields = Object.keys(
        createEmptyPortfolio()
      );

      const payload = Object.fromEntries(
        allowedFields.map((key) => [
          key,
          portfolioToSave[key],
        ])
      );

      /* CENTRAL AUTHENTICATED API */

      const data = isEditing
        ? await api.put(
            `${PORTFOLIO_API}/id/${encodeURIComponent(portfolioId)}`,
            payload
          )
        : await api.post(
            PORTFOLIO_API,
            payload
          );

      if (!mountedRef.current) return;

      if (data.success === false) {
        throw new Error(
          data.message ||
            "Unable to save portfolio."
        );
      }

      const returnedPortfolio =
        data.portfolio || data.data;

      if (
        !returnedPortfolio ||
        typeof returnedPortfolio !== "object"
      ) {
        throw new Error(
          "The server did not return the saved portfolio. Local draft retained."
        );
      }

      /* VERIFY SERVER ID */

      if (!returnedPortfolio._id) {
        throw new Error(
          "Server did not return a portfolio ID. Local draft retained."
        );
      }

      if (
        isEditing &&
        String(returnedPortfolio._id) !==
          String(portfolioId)
      ) {
        throw new Error(
          "The server returned an unexpected portfolio ID."
        );
      }

      /* VERIFY THEME */

      if (
        returnedPortfolio.theme !==
        portfolioToSave.theme
      ) {
        throw new Error(
          "Theme save could not be verified. Local draft retained."
        );
      }

      /* VERIFY PUBLICATION STATUS */

      if (
        returnedPortfolio.published !==
        publishStatus
      ) {
        throw new Error(
          "The requested publication status could not be verified. Please check My Portfolios."
        );
      }

      if (
        returnedPortfolio.searchIndexable !==
        portfolioToSave.searchIndexable
      ) {
        throw new Error(
          "Search visibility could not be verified."
        );
      }

      /* VERIFY USERNAME */

      if (
        returnedPortfolio.username !==
        portfolioToSave.username
      ) {
        throw new Error(
          "The saved username could not be verified."
        );
      }

      /* VERIFY COLLECTIONS */

      const collectionFields = [
        "experiences",
        "projects",
        "education",
        "certificates",
      ];

      for (const field of collectionFields) {
        if (
          !Array.isArray(returnedPortfolio[field]) ||
          returnedPortfolio[field].length !==
            portfolioToSave[field].length
        ) {
          throw new Error(
            `The saved ${field} could not be verified. Local draft retained.`
          );
        }
      }

      /* NORMALIZE SERVER RESPONSE */

      const savedPortfolio =
        normalizePortfolio({
          ...portfolioToSave,
          ...returnedPortfolio,
        });

      /* UPDATE LOCAL BACKUP */

      const previousDraftKey =
        draftKeyRef.current;

      const savedDraftKey = draftKey(
        getAccessToken(),
        savedPortfolio._id
      );

      baselineRef.current =
        JSON.stringify(savedPortfolio);

      draftKeyRef.current =
        savedDraftKey;

      setPortfolio(savedPortfolio);
      setDirty(false);

      try {
        if (previousDraftKey) {
          localStorage.removeItem(
            previousDraftKey
          );
        }

        if (savedDraftKey) {
          localStorage.removeItem(
            savedDraftKey
          );
        }

        localStorage.setItem(
          "portfolioData",
          JSON.stringify(savedPortfolio)
        );

        setCacheError(false);

      } catch (error) {
        setCacheError(true);

        console.warn(
          "Could not update local cache:",
          error
        );
      }

      /* SUCCESS MESSAGE */

      if (publishStatus) {
        const publicUrl =
          `${window.location.origin}/portfolio/${encodeURIComponent(savedPortfolio.username)}`;

        showNotice(
          operation === "publish"
            ? "Portfolio published successfully. Open your public link to verify it."
            : "Your published portfolio has been updated.",
          "success",
          publicUrl
        );

      } else {
        showNotice(
          "Portfolio saved successfully!",
          "success"
        );
      }

      /* SWITCH NEW PORTFOLIO TO EDIT MODE */

      if (!editId) {
        navigate(
          `/portfolio?edit=${encodeURIComponent(savedPortfolio._id)}`,
          {
            replace: true,
          }
        );
      }

    } catch (error) {
      if (!mountedRef.current) return;

      console.error(
        "Portfolio save error:",
        error
      );

      if (error.status === 401) {
        showNotice(
          "Your session has expired. Your local draft is retained where backup is available. Sign in again before saving."
        );

        return;
      }

      showNotice(
        error.message ||
          "Something went wrong while saving your portfolio."
      );

    } finally {
      savingRef.current = false;

      if (mountedRef.current) {
        setSaving(false);
        setSaveOperation(null);
      }
    }
  };

  /* =====================================================
     SAVE DRAFT
  ===================================================== */

  const handleSaveDraft = () => {
    savePortfolio(
      portfolio.published === true,
      "save"
    );
  };

  /* =====================================================
     PUBLISH PORTFOLIO
  ===================================================== */

  const handlePublish = () => {
    if (
      savingRef.current ||
      loadFailed ||
      loading ||
      !initializedRef.current
    ) return;

    if (!validatePortfolio()) return;

    setPublishModalOpen(true);
  };

  const confirmPublish = async (searchIndexable) => {
    setPublishModalOpen(false);

    await savePortfolio(
      true,
      "publish",
      searchIndexable
    );
  };

  const publishModal = (
    <PublishModal
      open={publishModalOpen}
      initialValue={portfolio.searchIndexable === true}
      published={portfolio.published === true}
      onClose={() => setPublishModalOpen(false)}
      onConfirm={confirmPublish}
    />
  );

  /* =====================================================
     PREVIEW PORTFOLIO
  ===================================================== */

  const handlePreview = () => {
    if (
      savingRef.current ||
      loadFailed ||
      !initializedRef.current
    ) {
      return;
    }

    try {
      localStorage.setItem(
        "portfolioData",
        JSON.stringify(portfolio)
      );

      window.open(
        "/portfolio-preview",
        "_blank",
        "noopener,noreferrer"
      );

    } catch {
      showNotice(
        "Unable to open portfolio preview."
      );
    }
  };

  /* =====================================================
     SAFE WORKSPACE NAVIGATION
  ===================================================== */

  const handleLeave = (destination) => {
    if (savingRef.current) return;

    const serialized =
      JSON.stringify(portfolio);

    const hasUnsavedChanges =
      initializedRef.current &&
      serialized !== baselineRef.current;

    if (
      hasUnsavedChanges &&
      !loadFailed
    ) {
      try {
        const key = draftKeyRef.current;

        if (!key) {
          throw new Error(
            "Local draft key unavailable."
          );
        }

        localStorage.setItem(
          key,
          JSON.stringify({
            portfolio,
          })
        );

      } catch {
        const confirmed = window.confirm(
          "Your changes could not be backed up locally. Leave without saving?"
        );

        if (!confirmed) return;
      }
    }

    navigate(destination);
  };

  const handleLibrary = () => {
    handleLeave("/my-portfolios");
  };

  const handleDashboard = () => {
    handleLeave("/dashboard");
  };

  /* =====================================================
     PROGRESS HELPERS
  ===================================================== */

  const hasText = (value) =>
    typeof value === "string" &&
    Boolean(value.trim());

  const hasEntry = (items) =>
    Array.isArray(items) &&
    items.some((item) =>
      typeof item === "string"
        ? hasText(item)
        : item &&
          typeof item === "object" &&
          Object.entries(item).some(
            ([key, value]) =>
              ![
                "id",
                "_id",
                "createdAt",
                "updatedAt",
              ].includes(key) &&
              hasText(value)
          )
    );

  /* =====================================================
     PORTFOLIO COMPLETION SECTIONS
  ===================================================== */

  const sections = [
    [
      "profile",
      "Profile",
      hasText(portfolio.fullName) &&
        Boolean(getCleanUsername()) &&
        hasText(portfolio.title),
    ],

    [
      "about",
      "About",
      hasText(portfolio.about) ||
        hasText(portfolio.objective),
    ],

    [
      "experience",
      "Experience",
      hasEntry(portfolio.experiences),
    ],

    [
      "skills",
      "Skills",
      Object.values(
        portfolio.skills || {}
      ).some(hasEntry),
    ],

    [
      "projects",
      "Projects",
      hasEntry(portfolio.projects),
    ],

    [
      "education",
      "Education",
      hasEntry(portfolio.education),
    ],

    [
      "certificates",
      "Certificates",
      hasEntry(portfolio.certificates),
    ],

    [
      "social",
      "Social Links",
      [
        "github",
        "linkedin",
        "website",
        "leetcode",
        "hackerrank",
        "codechef",
        "codeforces",
        "twitter",
        "instagram",
      ].some((key) =>
        hasText(portfolio[key])
      ),
    ],
  ];

  const completed = sections.filter(
    ([, , done]) => done
  ).length;

  /* PROFILE PROGRESS — 25% */

  const profileProgress =
    (hasText(portfolio.fullName) ? 5 : 0) +
    (hasText(portfolio.title) ? 5 : 0) +
    (getCleanUsername() ? 5 : 0) +
    (hasText(portfolio.email) ? 3 : 0) +
    (hasText(portfolio.phone) ? 3 : 0) +
    (hasText(portfolio.profileImage) ? 4 : 0);

  /* REMAINING SECTION WEIGHTS */

  const sectionWeights = {
    about: 10,
    experience: 15,
    skills: 15,
    projects: 15,
    education: 10,
    certificates: 5,
    social: 5,
  };

  const remainingProgress =
    sections.reduce(
      (total, [key, , done]) =>
        total +
        (done
          ? sectionWeights[key] || 0
          : 0),
      0
    );

  const progress = Math.min(
    100,
    profileProgress + remainingProgress
  );

  const sectionLabel =
    sections.find(
      ([key]) => key === activeSection
    )?.[1] || "Themes";

  /* =====================================================
     RENDER ACTIVE EDITOR
  ===================================================== */

  const renderEditor = () => {
    const props = {
      portfolio,
      setPortfolio,
    };

    switch (activeSection) {
      case "profile":
        return <ProfileEditor {...props} />;

      case "about":
        return <AboutEditor {...props} />;

      case "experience":
        return <ExperienceEditor {...props} />;

      case "skills":
        return <SkillsEditor {...props} />;

      case "projects":
        return <ProjectsEditor {...props} />;

      case "education":
        return <EducationEditor {...props} />;

      case "certificates":
        return <CertificatesEditor {...props} />;

      case "social":
        return <SocialLinksEditor {...props} />;

      case "themes":
        return <ThemeEditor {...props} />;

      default:
        return (
          <Editor
            section={activeSection}
            {...props}
          />
        );
    }
  };

  /* =====================================================
     LOADING STATE
  ===================================================== */

  if (loading) {
    return (
      <div
        role="status"
        style={{
          minHeight: "100dvh",
          display: "grid",
          placeItems: "center",
          background: "#0b0b0b",
          color: "#ffffff",
          fontSize: "18px",
        }}
      >
        Loading portfolio...
      </div>
    );
  }

  /* =====================================================
     MAIN PORTFOLIO STUDIO
  ===================================================== */

    if (mobile) {
    return (
      <>
      {publishModal}
      <MobileStudio
        portfolio={portfolio}
        sections={sections}
        progress={progress}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        renderEditor={renderEditor}
        saving={saving}
        saveOperation={saveOperation}
        dirty={dirty}
        cacheError={cacheError}
        loadFailed={loadFailed}
        notice={notice}
        onDismissNotice={() => setNotice(null)}
        onLibrary={handleLibrary}
        onSave={handleSaveDraft}
        onPublish={handlePublish}
        onRetry={() => {
          setNotice(null);
          setLoadAttempt(previous => previous + 1);
        }}
      />
      </>
    );
  }

  return (
    <div className="portfolio-studio">
      {publishModal}

      {/* WORKSPACE SIDEBAR */}

      <Sidebar
        activeSection={activeSection}
        setActiveSection={(section) => {
          if (!savingRef.current) {
            setActiveSection(section);
          }
        }}
      />

      {/* MAIN BUILDER CONTENT */}

      <div className="builder-content">

        {/* WORKSPACE HEADER */}

        <div className="builder-header">

          <div className="builder-heading">

            <button
              type="button"
              className="studio-back-btn"
              disabled={saving}
              onClick={handleDashboard}
            >
              <span aria-hidden="true">←</span>
              Dashboard
            </button>

            <div className="builder-breadcrumb">
              Portfolio Studio
              <span>/</span>
              {sectionLabel}
            </div>

            <h1>
              {editId
                ? "Edit Portfolio"
                : "Create Portfolio"}
            </h1>

            {portfolio.username && (
              <p className="builder-username">
                @{portfolio.username}
              </p>
            )}

            {/* SAVE STATUS */}

            <p
              className={`builder-save-state ${
                cacheError
                  ? "is-warning"
                  : dirty
                  ? "is-dirty"
                  : ""
              }`}
              role="status"
            >
              {saving
                ? "Saving to database..."
                : loadFailed
                ? "Unable to load portfolio"
                : cacheError
                ? "Local backup unavailable — save before leaving"
                : dirty
                ? "Local draft saved · database changes pending"
                : portfolio._id
                ? "Saved to database"
                : "New portfolio"}
            </p>

            {/* PUBLISH STATUS */}

            {portfolio._id && !loadFailed && (
              <p className="builder-status">
                {portfolio.published
                  ? "● Published"
                  : "● Draft"}
              </p>
            )}
          </div>

          {/* HEADER ACTIONS */}

          <div className="header-actions">

            <button
              type="button"
              className="preview-btn"
              onClick={handlePreview}
              disabled={saving || loadFailed}
            >
              <FaEye aria-hidden="true" />
              Preview Portfolio
            </button>

            <button
              type="button"
              className="preview-btn library-btn"
              onClick={handleLibrary}
              disabled={saving}
            >
              <FaFolderOpen aria-hidden="true" />
              My Portfolios
            </button>

            <button
              type="button"
              className="preview-btn save-btn"
              onClick={handleSaveDraft}
              disabled={saving || loadFailed}
            >
              <FaSave aria-hidden="true" />

              {saveOperation === "save"
                ? "Saving..."
                : portfolio.published
                ? "Save Changes"
                : "Save Draft"}
            </button>

            <button
              type="button"
              className="publish-btn"
              onClick={handlePublish}
              disabled={saving || loadFailed}
            >
              {saveOperation === "publish"
                ? "Publishing..."
                : portfolio.published
                ? "Update Published"
                : "Publish Portfolio"}

              <FaArrowRight aria-hidden="true" />
            </button>

          </div>
        </div>

        {/* NOTIFICATIONS */}

        {notice && (
          <div
            className={`portfolio-notice ${
              notice.type === "success"
                ? "is-success"
                : "is-error"
            }`}
            role={
              notice.type === "error"
                ? "alert"
                : "status"
            }
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "16px",
              flexWrap: "wrap",
            }}
          >
            <div>
              <span>{notice.message}</span>

              {notice.url && (
                <p
                  style={{
                    marginTop: "10px",
                  }}
                >
                  <a
                    href={notice.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: "#ffffff",
                      textDecoration: "underline",
                      overflowWrap: "anywhere",
                    }}
                  >
                    Open Published Portfolio
                  </a>
                </p>
              )}
            </div>

            <button
              type="button"
              aria-label="Dismiss message"
              onClick={() => setNotice(null)}
            >
              ×
            </button>
          </div>
        )}

        {/* INDEPENDENT WORKSPACE SCROLL */}

        <div
          className="builder-scroll"
          ref={builderScrollRef}
          data-lenis-prevent
        >

          {loadFailed ? (

            <div className="studio-load-error">
              <h2>Unable to load portfolio</h2>

              <p>
                Please retry or return to your
                portfolio library.
              </p>

              <button
                type="button"
                className="preview-btn"
                onClick={() => {
                  setNotice(null);

                  setLoadAttempt(
                    (previous) => previous + 1
                  );
                }}
              >
                Retry loading
              </button>

              <button
                type="button"
                className="preview-btn"
                onClick={handleLibrary}
              >
                My Portfolios
              </button>
            </div>

          ) : (

            <div
              className={`builder-workspace ${
                activeSection === "themes"
                  ? "is-theme-workspace"
                  : ""
              }`}
            >

              {/* ACTIVE EDITOR */}

              <fieldset
                className="builder-editor-fieldset"
                disabled={saving}
              >
                <div
                  className="builder-section-motion"
                  key={activeSection}
                >
                  {renderEditor()}
                </div>
              </fieldset>

              {/* PORTFOLIO INSIGHTS */}

              <aside
                className="builder-insights"
                aria-label="Portfolio overview"
              >

                {/* PORTFOLIO PROGRESS */}

                <section className="builder-insight-card">

                  <h2>Portfolio Progress</h2>

                  <div className="builder-progress-value">
                    {progress}
                    <span>%</span>
                  </div>

                  <div
                    className="builder-progress-track"
                    role="progressbar"
                    aria-label="Portfolio completion progress"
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

                  {/* SECTION CHECKLIST */}

                  <div className="builder-checklist">

                    {sections.map(
                      ([key, label, done]) => (
                        <button
                          type="button"
                          key={key}
                          className={`builder-check-item ${
                            done
                              ? "is-complete"
                              : ""
                          }`}
                          onClick={() =>
                            setActiveSection(key)
                          }
                          disabled={saving}
                          aria-current={
                            activeSection === key
                              ? "step"
                              : undefined
                          }
                        >
                          {done ? (
                            <FaCheck aria-hidden="true" />
                          ) : (
                            <FaRegCircle aria-hidden="true" />
                          )}

                          <span>{label}</span>

                          <span className="builder-sr-only">
                            {done
                              ? " — has content"
                              : " — incomplete"}
                          </span>
                        </button>
                      )
                    )}

                  </div>

                  <p>
                    {completed} of {sections.length}{" "}
                    section milestones reached
                  </p>

                  <p>
                    Optional sections may be left empty.
                  </p>

                </section>

                {/* QUICK ACTIONS */}

                <section className="builder-insight-card">

                  <h2>Quick Actions</h2>

                  <div className="builder-quick-actions">

                    <button
                      type="button"
                      onClick={handlePreview}
                      disabled={saving}
                    >
                      <FaEye />
                      <span>Preview Portfolio</span>
                      <FaArrowRight />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setActiveSection("themes")
                      }
                      disabled={saving}
                    >
                      <FaPalette />
                      <span>Change Theme</span>
                      <FaArrowRight />
                    </button>

                    <button
                      type="button"
                      onClick={handleLibrary}
                      disabled={saving}
                    >
                      <FaFolderOpen />
                      <span>My Portfolios</span>
                      <FaArrowRight />
                    </button>

                  </div>

                </section>

              </aside>

            </div>

          )}

        </div>

      </div>

    </div>
  );
}

/* =====================================================
   RESPONSIVE WORKSPACE ENTRY
===================================================== */

function PortfolioBuilder() {
  return <PortfolioBuilderWorkspace />;
}

export default PortfolioBuilder;
