import PublishModal from "../components/PublishModal/PublishModal";

import {
  useEffect,
  useState,
  useRef,
  useCallback,
  lazy,
  Suspense,
} from "react";

import {
  useNavigate,
  useSearchParams,
} from "react-router-dom";

import api from "../api/apiClient";

import "./MyPortfolios.css";

const ActualPortfolio = lazy(() =>
  import("../components/PortfolioPreview/PortfolioPreview")
);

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
   PUBLIC PORTFOLIO URL
===================================================== */

function getPublicUrl(username) {
  return `${window.location.origin}/portfolio/${encodeURIComponent(
    username
  )}`;
}

/* =====================================================
   ACTUAL PORTFOLIO THUMBNAIL
===================================================== */

function ThemePreview({ portfolio }) {
  const stage = useRef(null);

  const [visible, setVisible] = useState(false);

  const [size, setSize] = useState({
    width: 0,
    height: 0,
  });

  useEffect(() => {
    const node = stage.current;

    if (!node) return;

    const observer = new ResizeObserver(([entry]) => {
      setSize({
        width: entry.contentRect.width,
        height: entry.contentRect.height,
      });
    });

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const node = stage.current;

    if (!node) return;

    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
      },
      {
        rootMargin: "150px",
      }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  const scale = size.width / 1440;

  const height = scale
    ? Math.max(720, size.height / scale)
    : 900;

  const params = new URLSearchParams({
    thumbnail: String(portfolio._id),
    revision: String(
      portfolio.updatedAt ||
      portfolio.theme ||
      ""
    ),
  });

  return (
    <div className="mp-preview">
      <div className="mp-preview-browser">
        <span className="mp-browser-dots">
          <i />
          <i />
          <i />
        </span>

        <span>Actual portfolio preview</span>

        <span>↗</span>
      </div>

      <div
        className="mp-real-stage"
        ref={stage}
      >
        {visible && scale > 0 ? (
          <iframe
            title={`Preview of ${
              portfolio.fullName || "portfolio"
            }`}
            src={`/my-portfolios?${params.toString()}`}
            loading="lazy"
            tabIndex={-1}
            aria-hidden="true"
            style={{
              width: 1440,
              height,
              transform: `scale(${scale})`,
            }}
          />
        ) : (
          <div className="mp-preview-placeholder">
            <span>DEVFOLIO-AI</span>

            <strong>
              {portfolio.fullName || "Your Portfolio"}
            </strong>

            <small>
              {portfolio.theme || "Portfolio preview"}
            </small>
          </div>
        )}
      </div>
    </div>
  );
}

/* =====================================================
   MAIN PORTFOLIO LIBRARY
===================================================== */

function MyPortfolios() {
  const navigate = useNavigate();

  const [searchParams] = useSearchParams();

  const thumbnailId = searchParams.get("thumbnail");

  const mobile = useMobileDevice();

  const [portfolios, setPortfolios] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [notice, setNotice] = useState(null);

  const [actionLoading, setActionLoading] =
    useState(null);

  const actionLock = useRef(false);

  const noticeTimer = useRef(null);

  const mountedRef = useRef(true);

  /* =====================================================
     COMPONENT LIFECYCLE
  ===================================================== */

  useEffect(() => {
    mountedRef.current = true;

    return () => {
      mountedRef.current = false;

      if (noticeTimer.current) {
        clearTimeout(noticeTimer.current);
      }
    };
  }, []);

  /* =====================================================
     NOTIFICATIONS
  ===================================================== */

  const showNotice = useCallback(
    (message, type = "success") => {
      if (!mountedRef.current) return;

      if (noticeTimer.current) {
        clearTimeout(noticeTimer.current);
      }

      setNotice({
        message,
        type,
      });

      noticeTimer.current = setTimeout(() => {
        setNotice(null);
      }, 5000);
    },
    []
  );

  /* =====================================================
     API ERROR HANDLER
  ===================================================== */

  const handleApiError = useCallback(
    (requestError, fallback) => {
      if (requestError?.status === 401) {
        if (!thumbnailId) {
          navigate("/login", {
            replace: true,
          });
        }

        return "Your session has expired. Please sign in again.";
      }

      return (
        requestError?.message ||
        fallback ||
        "Something went wrong. Please try again."
      );
    },
    [navigate, thumbnailId]
  );

  /* =====================================================
     FETCH PORTFOLIOS
  ===================================================== */

  const fetchPortfolios = useCallback(
    async (signal) => {
      setLoading(true);
      setError("");

      try {
        const endpoint = thumbnailId
          ? `${PORTFOLIO_API}/id/${encodeURIComponent(
              thumbnailId
            )}`
          : `${PORTFOLIO_API}/mine`;

        const data = await api.get(endpoint, {
          signal,
        });

        if (signal?.aborted) return;

        if (!data.success) {
          throw new Error(
            data.message ||
            "Unable to load portfolios."
          );
        }

        if (thumbnailId) {
          if (!data.portfolio) {
            throw new Error(
              "Portfolio preview is unavailable."
            );
          }

          setPortfolios([data.portfolio]);
        } else {
          if (!Array.isArray(data.portfolios)) {
            throw new Error(
              "Invalid portfolio response."
            );
          }

          setPortfolios(data.portfolios);
        }
      } catch (requestError) {
        if (
          signal?.aborted ||
          requestError.name === "AbortError"
        ) {
          return;
        }

        setError(
          handleApiError(
            requestError,
            "Unable to load your portfolios."
          )
        );
      } finally {
        if (!signal?.aborted) {
          setLoading(false);
        }
      }
    },
    [thumbnailId, handleApiError]
  );

  useEffect(() => {
    const controller = new AbortController();

    fetchPortfolios(controller.signal);

    return () => controller.abort();
  }, [fetchPortfolios]);

  /* =====================================================
     MOBILE EDITOR RESTRICTION
  ===================================================== */

  

  /* =====================================================
     CREATE PORTFOLIO
  ===================================================== */

  const handleCreate = () => {
    if (actionLock.current) return;

    

    localStorage.removeItem("portfolioData");

    navigate("/portfolio");
  };

  /* =====================================================
     EDIT PORTFOLIO
  ===================================================== */

  const handleEdit = (id) => {
    if (actionLock.current) return;

    

    navigate(
      `/portfolio?edit=${encodeURIComponent(id)}`
    );
  };

  /* =====================================================
     OPEN PUBLIC PORTFOLIO
  ===================================================== */

  const handleOpen = (username) => {
    if (!username) {
      showNotice(
        "This portfolio does not have a public URL.",
        "error"
      );

      return;
    }

    const path = `/portfolio/${encodeURIComponent(
      username
    )}`;

    if (mobile) {
      navigate(path);
    } else {
      window.open(
        path,
        "_blank",
        "noopener,noreferrer"
      );
    }
  };

  /* =====================================================
     COPY PUBLIC LINK
  ===================================================== */

  const handleCopy = async (username) => {
    if (!username) return;

    const url = getPublicUrl(username);

    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error(
          "Clipboard unavailable."
        );
      }

      await navigator.clipboard.writeText(url);

      showNotice(
        "Portfolio link copied successfully."
      );
    } catch {
      window.prompt(
        "Copy your portfolio link:",
        url
      );
    }
  };

  /* =====================================================
     PROTECTED PORTFOLIO ACTIONS
  ===================================================== */

  const runAction = async (
    id,
    operation,
    callback
  ) => {
    if (actionLock.current) return;

    actionLock.current = true;

    setActionLoading({
      id,
      operation,
    });

    try {
      await callback();
    } catch (requestError) {
      showNotice(
        handleApiError(
          requestError,
          "Unable to complete this action."
        ),
        "error"
      );
    } finally {
      actionLock.current = false;

      if (mountedRef.current) {
        setActionLoading(null);
      }
    }
  };

  /* =====================================================
     DELETE PORTFOLIO
  ===================================================== */

  const handleDelete = async (id) => {
    if (actionLock.current) return;

    const confirmed = window.confirm(
      "Delete this portfolio permanently?\n\n" +
      "Its public URL will no longer be available. " +
      "This action cannot be undone."
    );

    if (!confirmed) return;

    await runAction(
      id,
      "delete",
      async () => {
        const data = await api.delete(
          `${PORTFOLIO_API}/id/${encodeURIComponent(id)}`
        );

        if (!data.success) {
          throw new Error(
            data.message ||
            "Failed to delete portfolio."
          );
        }

        setPortfolios((previous) =>
          previous.filter(
            (item) => item._id !== id
          )
        );

        showNotice(
          "Portfolio deleted successfully."
        );
      }
    );
  };

  /* =====================================================
     PUBLISH PORTFOLIO
  ===================================================== */

  const [publishTarget, setPublishTarget] = useState(null);

  const handlePublish = async (portfolio, searchIndexable) => {
    if (actionLock.current) return;

    await runAction(
      portfolio._id,
      "publish",
      async () => {
        const data = await api.put(
          `${PORTFOLIO_API}/id/${encodeURIComponent(
            portfolio._id
          )}/publish`,
          { searchIndexable: searchIndexable === true }
        );

        if (
          !data.success ||
          !data.portfolio ||
          data.portfolio.published !== true ||
          data.portfolio.searchIndexable !==
            (searchIndexable === true)
        ) {
          throw new Error(
            data.message ||
            "Unable to confirm publication. Please reload your library."
          );
        }

        setPortfolios((previous) =>
          previous.map((item) =>
            item._id === portfolio._id
              ? data.portfolio
              : item
          )
        );

        showNotice(
          "Your portfolio is now live!"
        );
      }
    );
  };

  /* =====================================================
     UNPUBLISH PORTFOLIO
  ===================================================== */

  const handleUnpublish = async (portfolio) => {
    if (actionLock.current) return;

    const confirmed = window.confirm(
      "Unpublish this portfolio?\n\n" +
      "Visitors will no longer be able to access its public URL."
    );

    if (!confirmed) return;

    await runAction(
      portfolio._id,
      "unpublish",
      async () => {
        const data = await api.put(
          `${PORTFOLIO_API}/id/${encodeURIComponent(
            portfolio._id
          )}/unpublish`
        );

        if (
          !data.success ||
          !data.portfolio ||
          data.portfolio.published !== false
        ) {
          throw new Error(
            data.message ||
            "Unable to confirm unpublication. Please reload your library."
          );
        }

        setPortfolios((previous) =>
          previous.map((item) =>
            item._id === portfolio._id
              ? data.portfolio
              : item
          )
        );

        showNotice(
          "Portfolio unpublished successfully."
        );
      }
    );
  };

  /* =====================================================
     STATISTICS
  ===================================================== */

  const publishedCount = portfolios.filter(
    (item) => item.published
  ).length;

  const draftCount =
    portfolios.length - publishedCount;

  const busy = Boolean(actionLoading);

  /* =====================================================
     ISOLATED THUMBNAIL DOCUMENT
  ===================================================== */

  if (thumbnailId) {
    const selected = portfolios.find(
      (item) =>
        String(item._id) === thumbnailId
    );

    return (
      <div className="mp-thumbnail-document">
        {loading ? (
          <div className="mp-thumbnail-state">
            Loading preview...
          </div>
        ) : error || !selected ? (
          <div className="mp-thumbnail-state">
            Preview unavailable.
          </div>
        ) : (
          <Suspense
            fallback={
              <div className="mp-thumbnail-state">
                Loading template...
              </div>
            }
          >
            <ActualPortfolio
              key={`${selected._id}:${selected.theme}`}
              portfolio={selected}
              demo={false}
            />
          </Suspense>
        )}
      </div>
    );
  }

  /* =====================================================
     LOADING STATE
  ===================================================== */

  if (loading) {
    return (
      <div
        className="mp-loadingPage"
        role="status"
      >
        <div className="mp-loader" />

        <p>Loading your portfolios...</p>
      </div>
    );
  }

  /* =====================================================
     MAIN WORKSPACE
  ===================================================== */

  return (
    <div className="mp-page">
      <PublishModal
        open={Boolean(publishTarget)}
        initialValue={publishTarget?.searchIndexable === true}
        published={publishTarget?.published === true}
        onClose={() => setPublishTarget(null)}
        onConfirm={async (searchIndexable) => {
          const target = publishTarget;
          setPublishTarget(null);

          if (target) {
            await handlePublish(target, searchIndexable);
          }
        }}
      />
      <div className="mp-container">

        {/* TOP NAVIGATION */}

        <div className="mp-topNav">
          <button
            type="button"
            className="mp-brand mp-brand-button"
            onClick={() => navigate("/")}
          >
            <div className="mp-brandIcon">
              {"</>"}
            </div>

            <div>
              <div className="mp-brandName">
                DevFolio-AI
              </div>

              <div className="mp-brandSub">
                Portfolio Studio
              </div>
            </div>
          </button>

          <button
            type="button"
            className="mp-backButton"
            onClick={() =>
              navigate("/dashboard")
            }
            disabled={busy}
          >
            ← Dashboard
          </button>
        </div>

        {/* NOTIFICATION */}

        {notice && (
          <div
            className={`mp-notice mp-notice-${notice.type}`}
            role={
              notice.type === "error"
                ? "alert"
                : "status"
            }
          >
            <span>{notice.message}</span>

            <button
              type="button"
              aria-label="Dismiss notification"
              onClick={() => setNotice(null)}
            >
              ×
            </button>
          </div>
        )}

        {/* HERO */}

        <div className="mp-hero">
          <div>
            <div className="mp-eyebrow">
              YOUR WORKSPACE / LIBRARY
            </div>

            <h1 className="mp-title">
              My Portfolios
            </h1>

            <p className="mp-subtitle">
              Build your identity. Showcase your work.
            </p>
          </div>

          {!error && (
            <button
              type="button"
              className="mp-createButton"
              onClick={handleCreate}
              disabled={busy}
            >
              <span className="mp-plusIcon">
                ＋
              </span>

              Create New Portfolio
            </button>
          )}
        </div>

        {/* ERROR STATE */}

        {error ? (
          <div
            className="mp-errorCard"
            role="alert"
          >
            <h2>
              Unable to load your portfolios
            </h2>

            <p>{error}</p>

            <button
              type="button"
              onClick={() => fetchPortfolios()}
            >
              Try Again
            </button>
          </div>
        ) : (
          <>
            {/* STATISTICS */}

            <div className="mp-statsGrid">
              <div className="mp-statCard">
                <div className="mp-statIcon">
                  ▤
                </div>

                <div>
                  <div className="mp-statNumber">
                    {portfolios.length}
                  </div>

                  <div className="mp-statLabel">
                    Total Portfolios
                  </div>
                </div>
              </div>

              <div className="mp-statCard">
                <div className="mp-statIcon">
                  ◎
                </div>

                <div>
                  <div className="mp-statNumber">
                    {publishedCount}
                  </div>

                  <div className="mp-statLabel">
                    Published
                  </div>
                </div>
              </div>

              <div className="mp-statCard">
                <div className="mp-statIcon">
                  ▧
                </div>

                <div>
                  <div className="mp-statNumber">
                    {draftCount}
                  </div>

                  <div className="mp-statLabel">
                    Drafts
                  </div>
                </div>
              </div>
            </div>

            {/* EMPTY STATE */}

            {portfolios.length === 0 ? (
              <div className="mp-emptyCard">
                <div className="mp-emptyIcon">
                  <span>↗</span>
                </div>

                <div className="mp-emptyBadge">
                  GET STARTED
                </div>

                <h2 className="mp-emptyTitle">
                  Your portfolio journey starts here.
                </h2>

                <p className="mp-emptyText">
                  Create your first professional portfolio, choose a beautiful theme, add your projects and publish it with your own unique URL.
                </p>

                {true && (
                  <button
                    type="button"
                    className="mp-emptyButton"
                    onClick={handleCreate}
                  >
                    Create My First Portfolio
                  </button>
                )}

                <div className="mp-features">
                  <div>✓ Multiple portfolios</div>
                  <div>✓ Custom themes</div>
                  <div>✓ Public URL</div>
                  <div>✓ Easy editing</div>
                </div>
              </div>
            ) : (
              <div>
                {/* COLLECTION HEADER */}

                <div className="mp-sectionHeader">
                  <div>
                    <h2 className="mp-sectionTitle">
                      Your collection
                    </h2>

                    <p className="mp-sectionSubtitle">
                      Manage all your portfolio websites
                      from here.
                    </p>
                  </div>

                  <div className="mp-countBadge">
                    {portfolios.length} portfolio
                    {portfolios.length !== 1
                      ? "s"
                      : ""}
                  </div>
                </div>

                {/* PORTFOLIO GRID */}

                <div
                  className="mp-grid"
                  aria-busy={busy}
                >
                  {portfolios.map((portfolio) => {
                    const isLoading =
                      actionLoading?.id ===
                      portfolio._id;

                    const operation = isLoading
                      ? actionLoading.operation
                      : null;

                    return (
                      <div
                        key={portfolio._id}
                        className="mp-portfolioCard"
                      >
                        <ThemePreview
                          portfolio={portfolio}
                        />

                        <div className="mp-card-info">

                          {/* IDENTITY */}

                          <div className="mp-cardTop">
                            <div className="mp-avatar">
                              {portfolio.fullName
                                ? portfolio.fullName
                                    .charAt(0)
                                    .toUpperCase()
                                : "P"}
                            </div>

                            <div
                              style={{
                                flex: 1,
                                minWidth: 0,
                              }}
                            >
                              <h3 className="mp-cardName">
                                {portfolio.fullName ||
                                  "Untitled Portfolio"}
                              </h3>

                              <div className="mp-cardUsername">
                                @{portfolio.username}
                              </div>
                            </div>

                            <div
                              className={`mp-status ${
                                portfolio.published
                                  ? "mp-published"
                                  : "mp-draft"
                              }`}
                            >
                              {portfolio.published
                                ? "● Live"
                                : "● Draft"}
                            </div>
                          </div>

                          {/* DESCRIPTION */}

                          <p className="mp-cardDescription">
                            {portfolio.title ||
                              "Personal professional portfolio"}
                          </p>

                          {/* THEME */}

                          <div className="mp-themeRow">
                            <span className="mp-themeLabel">
                              Theme
                            </span>

                            <span className="mp-themeValue">
                              {(
                                portfolio.theme ||
                                "professional"
                              ).replace(/-/g, " ")}
                            </span>
                          </div>

                          {/* PUBLIC URL */}

                          {portfolio.published &&
                            portfolio.username && (
                              <div className="mp-urlBox">
                                <span>↗</span>

                                <span
                                  className="mp-url"
                                  title={getPublicUrl(
                                    portfolio.username
                                  )}
                                >
                                  /portfolio/
                                  {portfolio.username}
                                </span>

                                <button
                                  type="button"
                                  className="mp-copyButton"
                                  onClick={() =>
                                    handleCopy(
                                      portfolio.username
                                    )
                                  }
                                  disabled={busy}
                                >
                                  Copy
                                </button>
                              </div>
                            )}

                          {/* ACTIONS */}

                          <div className="mp-actions">

                            {true && (
                              <button
                                type="button"
                                className="mp-editButton"
                                onClick={() =>
                                  handleEdit(
                                    portfolio._id
                                  )
                                }
                                disabled={busy}
                              >
                                Edit
                              </button>
                            )}

                            {portfolio.published ? (
                              <>
                                <button
                                  type="button"
                                  className="mp-openButton"
                                  onClick={() =>
                                    handleOpen(
                                      portfolio.username
                                    )
                                  }
                                  disabled={
                                    busy ||
                                    !portfolio.username
                                  }
                                >
                                  ◎ Open
                                </button>

                                <button
                                  type="button"
                                  className="mp-visibilityButton"
                                  onClick={() => setPublishTarget(portfolio)}
                                  disabled={busy}
                                >
                                  Search Visibility
                                </button>

<button
                                  type="button"
                                  className="mp-unpublishButton"
                                  onClick={() =>
                                    handleUnpublish(
                                      portfolio
                                    )
                                  }
                                  disabled={busy}
                                >
                                  {operation ===
                                  "unpublish"
                                    ? "Unpublishing..."
                                    : "Unpublish"}
                                </button>
                              </>
                            ) : (
                              <button
                                type="button"
                                className="mp-publishButton"
                                onClick={() =>
                                  setPublishTarget(portfolio)
                                }
                                disabled={busy}
                              >
                                {operation === "publish"
                                  ? "Publishing..."
                                  : "↗ Publish"}
                              </button>
                            )}

                            <button
                              type="button"
                              className="mp-deleteButton"
                              aria-label={`Delete ${
                                portfolio.fullName ||
                                "portfolio"
                              }`}
                              title="Delete portfolio"
                              onClick={() =>
                                handleDelete(
                                  portfolio._id
                                )
                              }
                              disabled={busy}
                            >
                              {operation === "delete"
                                ? "…"
                                : "×"}
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {/* CREATE ANOTHER PORTFOLIO */}

                  {true && (
                    <button
                      type="button"
                      className="mp-create-tile"
                      onClick={handleCreate}
                      disabled={busy}
                    >
                      <span className="mp-create-tile-icon">
                        +
                      </span>

                      <strong>
                        Create another portfolio
                      </strong>

                      <span>
                        Explore a new professional identity
                      </span>

                      <span className="mp-tile-link">
                        Choose a template ↗
                      </span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default MyPortfolios;
