function Editor({ section, portfolio }) {
  // Publish Portfolio section
  if (section === "publish") {
    const username = portfolio?.username || "";
    const isPublished = portfolio?.published === true;

    const portfolioUrl = username
      ? `${window.location.origin}/portfolio/${username}`
      : "";

    const handleCopyLink = async () => {
      if (!portfolioUrl) return;

      try {
        await navigator.clipboard.writeText(portfolioUrl);
        alert("Portfolio link copied!");
      } catch (error) {
        console.error(error);
        alert("Unable to copy link.");
      }
    };

    const handleOpenPortfolio = () => {
      if (portfolioUrl) {
        window.open(portfolioUrl, "_blank");
      }
    };

    return (
      <div className="studio-editor">

        <h2>🚀 Publish Portfolio</h2>

        {!isPublished ? (
          <>
            <p
              style={{
                color: "#94a3b8",
                marginBottom: "20px",
                fontSize: "16px",
              }}
            >
              Your portfolio is not published yet.
            </p>

            <div
              style={{
                padding: "25px",
                borderRadius: "15px",
                background: "#0f172a",
                border: "1px solid #1e293b",
                maxWidth: "700px",
              }}
            >
              <h3 style={{ color: "#fff", marginBottom: "10px" }}>
                🌐 Publish your portfolio
              </h3>

              <p
                style={{
                  color: "#94a3b8",
                  lineHeight: "1.6",
                  marginBottom: "20px",
                }}
              >
                Fill in your portfolio details and click the
                <strong style={{ color: "#22c55e" }}>
                  {" "}🚀 Publish Portfolio{" "}
                </strong>
                button at the top.
              </p>

              <div
                style={{
                  padding: "14px",
                  borderRadius: "10px",
                  background: "#020617",
                  color: "#64748b",
                }}
              >
                🔗 Your public link will appear here after publishing.
              </div>
            </div>
          </>
        ) : (
          <>
            <p
              style={{
                color: "#22c55e",
                marginBottom: "20px",
                fontSize: "16px",
                fontWeight: "600",
              }}
            >
              ✅ Your portfolio is published!
            </p>

            <div
              style={{
                padding: "25px",
                borderRadius: "15px",
                background: "#0f172a",
                border: "1px solid #1e293b",
                maxWidth: "800px",
              }}
            >
              <h3
                style={{
                  color: "#fff",
                  marginBottom: "15px",
                }}
              >
                🌐 Your Public Portfolio
              </h3>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "15px",
                  borderRadius: "10px",
                  background: "#020617",
                  marginBottom: "20px",
                  wordBreak: "break-all",
                }}
              >
                <span style={{ color: "#38bdf8" }}>
                  🔗
                </span>

                <span style={{ color: "#e2e8f0" }}>
                  {portfolioUrl}
                </span>
              </div>

              <div
                style={{
                  display: "flex",
                  gap: "12px",
                  flexWrap: "wrap",
                }}
              >
                <button
                  onClick={handleOpenPortfolio}
                  style={{
                    border: "none",
                    padding: "12px 20px",
                    borderRadius: "10px",
                    background:
                      "linear-gradient(135deg, #38bdf8, #8b5cf6)",
                    color: "#fff",
                    fontWeight: "600",
                    cursor: "pointer",
                  }}
                >
                  🌐 Open Portfolio
                </button>

                <button
                  onClick={handleCopyLink}
                  style={{
                    border: "1px solid #334155",
                    padding: "12px 20px",
                    borderRadius: "10px",
                    background: "#1e293b",
                    color: "#fff",
                    fontWeight: "600",
                    cursor: "pointer",
                  }}
                >
                  📋 Copy Link
                </button>
              </div>
            </div>
          </>
        )}

      </div>
    );
  }

  // Other sections
  return (
    <div className="studio-editor">

      <h2>
        {section.charAt(0).toUpperCase() + section.slice(1)}
      </h2>

      <p
        style={{
          color: "#94a3b8",
          marginBottom: "20px",
        }}
      >
        {section} editor coming next 🚀
      </p>

    </div>
  );
}

export default Editor;