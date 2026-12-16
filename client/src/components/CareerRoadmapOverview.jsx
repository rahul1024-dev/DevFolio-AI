
import React from "react";

export default function CareerRoadmapOverview({
  careerPaths = {},
  completed = {},
  onSelectCareer,
}) {
  const careers = Object.entries(careerPaths).map(([name, stages]) => {
    const total = Array.isArray(stages) ? stages.length : 0;
    const saved = Array.isArray(completed[name]) ? completed[name] : [];

    const validCompleted = [...new Set(saved)].filter(
      (index) =>
        Number.isInteger(index) &&
        index >= 0 &&
        index < total
    );

    const completedCount = validCompleted.length;

    return {
      name,
      total,
      completedCount,
      percentage: total
        ? Math.round((completedCount / total) * 100)
        : 0,
      started: completedCount > 0,
      finished: total > 0 && completedCount === total,
    };
  });

  const startedCount = careers.filter((item) => item.started).length;
  const finishedCount = careers.filter((item) => item.finished).length;
  const totalStagesCompleted = careers.reduce(
    (sum, item) => sum + item.completedCount,
    0
  );

  const styles = {
    section: {
      margin: "28px 0",
      padding: "clamp(18px, 3vw, 28px)",
      border: "1px solid rgba(148,163,184,.24)",
      borderRadius: "22px",
      background: "rgba(100,116,139,.06)",
    },
    eyebrow: {
      color: "#8b9cff",
      fontSize: "11px",
      fontWeight: 800,
      letterSpacing: ".14em",
    },
    heading: {
      margin: "8px 0",
      fontSize: "clamp(21px,3vw,28px)",
    },
    description: {
      margin: "0",
      lineHeight: 1.6,
      opacity: 0.76,
      fontSize: "14px",
    },
    summaryGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit,minmax(135px,1fr))",
      gap: "12px",
      margin: "22px 0",
    },
    summaryCard: {
      padding: "15px",
      borderRadius: "15px",
      border: "1px solid rgba(148,163,184,.2)",
      background: "rgba(100,116,139,.08)",
    },
    summaryValue: {
      display: "block",
      fontSize: "25px",
      fontWeight: 800,
    },
    summaryLabel: {
      display: "block",
      marginTop: "6px",
      fontSize: "12px",
      opacity: 0.72,
    },
    grid: {
      display: "grid",
      gridTemplateColumns:
        "repeat(auto-fit,minmax(min(100%,245px),1fr))",
      gap: "14px",
    },
    card: {
      display: "flex",
      flexDirection: "column",
      minWidth: 0,
      padding: "17px",
      border: "1px solid rgba(148,163,184,.22)",
      borderRadius: "17px",
      background: "rgba(15,23,42,.12)",
    },
    cardTop: {
      display: "flex",
      alignItems: "flex-start",
      justifyContent: "space-between",
      gap: "10px",
    },
    role: {
      margin: 0,
      fontSize: "15px",
      lineHeight: 1.45,
      overflowWrap: "anywhere",
    },
    badge: {
      flexShrink: 0,
      padding: "5px 8px",
      borderRadius: "999px",
      fontSize: "10px",
      fontWeight: 800,
      background: "rgba(148,163,184,.13)",
    },
    meta: {
      display: "flex",
      justifyContent: "space-between",
      gap: "10px",
      margin: "19px 0 8px",
      fontSize: "12px",
      opacity: 0.8,
    },
    track: {
      height: "7px",
      overflow: "hidden",
      borderRadius: "999px",
      background: "rgba(148,163,184,.2)",
    },
    button: {
      width: "100%",
      marginTop: "17px",
      padding: "10px 12px",
      border: "1px solid rgba(139,156,255,.48)",
      borderRadius: "11px",
      background: "rgba(99,102,241,.12)",
      color: "inherit",
      font: "inherit",
      fontSize: "13px",
      fontWeight: 750,
      cursor: "pointer",
    },
  };

  return (
    <section
      style={styles.section}
      aria-labelledby="career-overview-title"
    >
      <span style={styles.eyebrow}>YOUR CAREER JOURNEY</span>

      <h2 id="career-overview-title" style={styles.heading}>
        All career paths
      </h2>

      <p style={styles.description}>
        Track your progress across every role. Choose a path to
        explore its stages or continue learning where you left off.
      </p>

      <div style={styles.summaryGrid}>
        <div style={styles.summaryCard}>
          <span style={styles.summaryValue}>{careers.length}</span>
          <span style={styles.summaryLabel}>Available paths</span>
        </div>

        <div style={styles.summaryCard}>
          <span style={styles.summaryValue}>{startedCount}</span>
          <span style={styles.summaryLabel}>Paths started</span>
        </div>

        <div style={styles.summaryCard}>
          <span style={styles.summaryValue}>{finishedCount}</span>
          <span style={styles.summaryLabel}>Paths completed</span>
        </div>

        <div style={styles.summaryCard}>
          <span style={styles.summaryValue}>
            {totalStagesCompleted}
          </span>
          <span style={styles.summaryLabel}>Stages completed</span>
        </div>
      </div>

      {careers.length === 0 ? (
        <p>No career paths are available right now.</p>
      ) : (
        <div style={styles.grid}>
          {careers.map((item) => (
            <article key={item.name} style={styles.card}>
              <div style={styles.cardTop}>
                <h3 style={styles.role}>{item.name}</h3>

                <span style={styles.badge}>
                  {item.finished
                    ? "COMPLETED"
                    : item.started
                    ? "IN PROGRESS"
                    : "NOT STARTED"}
                </span>
              </div>

              <div style={styles.meta}>
                <span>
                  {item.completedCount} of {item.total} stages
                </span>
                <strong>{item.percentage}%</strong>
              </div>

              <div
                style={styles.track}
                role="progressbar"
                aria-label={`${item.name} progress`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={item.percentage}
              >
                <div
                  style={{
                    width: `${item.percentage}%`,
                    height: "100%",
                    borderRadius: "999px",
                    background: item.finished
                      ? "#10b981"
                      : "linear-gradient(90deg,#6366f1,#a78bfa)",
                    transition: "width 220ms ease",
                  }}
                />
              </div>

              <button
                type="button"
                style={styles.button}
                onClick={() => onSelectCareer?.(item.name)}
              >
                {item.finished
                  ? "Review roadmap →"
                  : item.started
                  ? "Continue roadmap →"
                  : "Explore roadmap →"}
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
