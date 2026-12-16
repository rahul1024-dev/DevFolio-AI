
import { useState } from "react";
import {
  FaCheckCircle,
  FaPalette,
  FaLock,
  FaArrowRight,
  FaDesktop,
  FaMobileAlt,
} from "react-icons/fa";

import "./ThemeEditor.css";

const themes = [
  {
    id: "emerald-tech",
    name: "Emerald Tech",
    category: "Technology",
    description: "Cinematic developer portfolio",
    bg: "#071b12",
    accent: "#32df88",
    available: true,
  },
  {
    id: "creative-flame",
    name: "Creative Flame",
    category: "Creative",
    description: "Interactive technology orbit with cinematic typography",
    bg: "#23100c",
    accent: "#ff6940",
    available: true,
  },
  {
    id: "golden-developer",
    name: "Golden Developer",
    category: "Developer",
    description: "Luxury personal branding",
    bg: "#17140d",
    accent: "#dfb65b",
    available: true,
  },
  {
    id: "ivory-studio",
    name: "Ivory Studio",
    category: "Minimal",
    description: "Digital magazine and editorial stories",
    bg: "#f3eee3",
    accent: "#554233",
    available: true,
  },
  {
    id: "editorial-split",
    name: "Editorial Split",
    category: "Editorial",
    description: "Interactive desktop workspace with application windows",
    bg: "#263447",
    accent: "#a8c8ff",
    available: true,
  },
  {
    id: "midnight-orange",
    name: "Midnight Orange",
    category: "Professional",
    description: "Interactive bento dashboard",
    bg: "#191919",
    accent: "#ff8a35",
    available: false,
  },
  {
    id: "horizon",
    name: "Horizon",
    category: "Photography",
    description: "Immersive full-screen storytelling",
    bg: "#102631",
    accent: "#64d9e8",
    available: false,
  },
  {
    id: "alpine-minimal",
    name: "Alpine Minimal",
    category: "Personal",
    description: "Connected career roadmap",
    bg: "#e7eee8",
    accent: "#496b57",
    available: false,
  },
  {
    id: "pure-canvas",
    name: "Pure Canvas",
    category: "Minimal",
    description: "Digital notebook with document navigation",
    bg: "#ffffff",
    accent: "#252525",
    available: false,
  },
  {
    id: "noir-creative",
    name: "Noir Creative",
    category: "Creative",
    description: "Interactive developer terminal",
    bg: "#111111",
    accent: "#e8e8e8",
    available: false,
  },
];

function Lines({
  x,
  y,
  width = 100,
  color = "currentColor",
}) {
  return (
    <g fill={color} opacity=".4">
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x={x}
          y={y + i * 7}
          width={width - i * 15}
          height="3"
          rx="1.5"
        />
      ))}
    </g>
  );
}

function ConceptThumbnail({ theme }) {
  const a = theme.accent;
  let content;

  switch (theme.id) {
    case "emerald-tech":
      content = (
        <g fill="white">
          <text x="18" y="22" fontSize="10" fontWeight="bold">
            PORTFOLIO.
          </text>

          <text x="230" y="22" fontSize="8">
            HOME WORK CONTACT
          </text>

          <text x="22" y="65" fill={a} fontSize="10">
            HELLO, I'M
          </text>

          <text x="22" y="95" fontSize="30" fontWeight="bold">
            Alex Morgan.
          </text>

          <text x="22" y="114" fill={a} fontSize="13">
            Full Stack Developer
          </text>

          <Lines x={22} y={130} width={140} color="white" />

          <rect
            x="22"
            y="158"
            width="92"
            height="21"
            rx="4"
            fill={a}
          />

          <text x="34" y="172" fontSize="9" fill="#071b12">
            Explore work
          </text>

          <circle
            cx="303"
            cy="105"
            r="75"
            fill="none"
            stroke={a}
            opacity=".4"
          />

          <circle
            cx="303"
            cy="105"
            r="62"
            fill="none"
            stroke={a}
            strokeDasharray="3 5"
          />

          <rect
            x="263"
            y="48"
            width="80"
            height="115"
            rx="12"
            fill="#214a35"
          />

          <circle cx="303" cy="84" r="20" fill={a} opacity=".7" />

          <path
            d="M270 145 Q270 107 303 107 Q336 107 336 145"
            fill={a}
            opacity=".5"
          />

          <path d="M0 200 H400" stroke={a} opacity=".3" />

          {["PROJECTS", "SKILLS", "EXPERIENCE"].map((v, i) => (
            <text
              key={v}
              x={30 + i * 130}
              y="225"
              fill={a}
              fontSize="10"
            >
              {v}
            </text>
          ))}
        </g>
      );
      break;

    case "creative-flame":
      content = (
        <g fill="white">
          <text x="16" y="22" fontSize="10" fill={a}>
            PORTFOLIO.
          </text>

          <text x="270" y="22" fontSize="8">
            HOME / WORK / CONTACT
          </text>

          <circle cx="200" cy="120" r="78" fill={a} opacity=".08" />

          <ellipse
            cx="200"
            cy="120"
            rx="72"
            ry="42"
            transform="rotate(-35 200 120)"
            fill="none"
            stroke={a}
          />

          <ellipse
            cx="200"
            cy="120"
            rx="72"
            ry="42"
            transform="rotate(45 200 120)"
            fill="none"
            stroke={a}
            opacity=".6"
          />

          <circle
            cx="200"
            cy="120"
            r="28"
            fill="#351b13"
            stroke={a}
          />

          <text
            x="200"
            y="127"
            textAnchor="middle"
            fontSize="20"
            fill={a}
            fontWeight="bold"
          >
            &lt;/&gt;
          </text>

          {[
            [166, 56, "JS"],
            [250, 80, "React"],
            [251, 162, "Node"],
            [145, 164, "Python"],
            [200, 192, "MongoDB"],
          ].map(([x, y, label]) => (
            <g key={label}>
              <rect
                x={x - 23}
                y={y - 10}
                width="46"
                height="20"
                rx="5"
                fill="#211a18"
                stroke={a}
              />

              <text
                x={x}
                y={y + 3}
                textAnchor="middle"
                fontSize="8"
              >
                {label}
              </text>
            </g>
          ))}

          <text x="16" y="87" fontSize="9" fill={a}>
            HELLO, I'M
          </text>

          <text x="16" y="115" fontSize="28" fontWeight="900">
            ALEX
          </text>

          <text x="16" y="141" fontSize="24" fontWeight="900">
            MORGAN.
          </text>

          <text x="282" y="112" fontSize="13" fontWeight="bold">
            FULL STACK
          </text>

          <text x="282" y="129" fontSize="13" fill={a}>
            DEVELOPER
          </text>

          <rect
            x="16"
            y="177"
            width="92"
            height="22"
            rx="4"
            fill={a}
          />

          <text
            x="62"
            y="191"
            textAnchor="middle"
            fontSize="9"
            fill="#111"
          >
            EXPLORE WORK
          </text>

          <path d="M16 218 H384" stroke={a} opacity=".35" />

          <text x="200" y="237" textAnchor="middle" fontSize="9">
            SCROLL TO EXPLORE ↓
          </text>
        </g>
      );
      break;

    case "golden-developer":
      content = (
        <g fill={a} fontFamily="Georgia, serif">
          <path
            d="M18 27 H382 M18 180 H382"
            stroke={a}
            opacity=".6"
          />

          <text x="200" y="19" textAnchor="middle" fontSize="10">
            THE PROFESSIONAL COLLECTION
          </text>

          <circle
            cx="200"
            cy="73"
            r="34"
            fill="#493c20"
            stroke={a}
          />

          <circle cx="200" cy="63" r="12" />

          <path d="M178 94 Q178 78 200 78 Q222 78 222 94" />

          <text x="200" y="137" fontSize="32" textAnchor="middle">
            Alex Morgan
          </text>

          <text x="200" y="155" fontSize="11" textAnchor="middle">
            ENGINEERING • LEADERSHIP • CRAFT
          </text>

          {["CAREER", "HONOURS", "WORK"].map((v, i) => (
            <g key={v}>
              <circle
                cx={70 + i * 130}
                cy="203"
                r="9"
                fill="none"
                stroke={a}
              />

              <text
                x={70 + i * 130}
                y="229"
                textAnchor="middle"
                fontSize="11"
              >
                {v}
              </text>
            </g>
          ))}
        </g>
      );
      break;

    case "ivory-studio":
      content = (
        <g fill={a} fontFamily="Georgia, serif">
          <text x="200" y="39" textAnchor="middle" fontSize="31">
            The Portfolio
          </text>

          <path d="M16 49 H384 M16 55 H384" stroke={a} />

          <text x="16" y="70" fontSize="9">
            VOL. 01 / PERSONAL EDITION
          </text>

          <rect
            x="16"
            y="82"
            width="168"
            height="110"
            fill="#bba48b"
          />

          <path d="M16 192 L90 105 L184 192" fill="#8d725a" />

          <text x="198" y="108" fontSize="24">
            Ideas into
          </text>

          <text x="198" y="133" fontSize="24" fontStyle="italic">
            impact.
          </text>

          <Lines x={198} y={149} width={175} color={a} />

          <path d="M16 204 H384" stroke={a} />

          <text x="16" y="222" fontSize="13">
            01 / The journey
          </text>

          <text x="205" y="222" fontSize="13">
            02 / Selected stories
          </text>

          <Lines x={16} y={231} width={140} color={a} />
          <Lines x={205} y={231} width={150} color={a} />
        </g>
      );
      break;

    case "editorial-split":
      content = (
        <g fill="white">
          <rect width="400" height="20" fill="#172331" />

          <text x="10" y="14" fontSize="9">
            Alex's Workspace
          </text>

          <text x="340" y="14" fontSize="9">
            12:00
          </text>

          {["Projects", "Skills", "About"].map((v, i) => (
            <g key={v}>
              <rect
                x="15"
                y={35 + i * 55}
                width="31"
                height="24"
                rx="5"
                fill={a}
              />

              <text x="10" y={70 + i * 55} fontSize="9">
                {v}
              </text>
            </g>
          ))}

          <rect
            x="72"
            y="39"
            width="285"
            height="153"
            rx="7"
            fill="#f0f3f8"
          />

          <rect
            x="72"
            y="39"
            width="285"
            height="22"
            rx="7"
            fill="#c7d2e2"
          />

          <text x="82" y="54" fill="#263447" fontSize="10">
            ● ● ● projects.app
          </text>

          <text
            x="86"
            y="83"
            fill="#263447"
            fontSize="19"
            fontWeight="bold"
          >
            Project Explorer
          </text>

          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect
                x={86 + i * 87}
                y="96"
                width="77"
                height="62"
                rx="4"
                fill="#91a9c9"
              />

              <text
                x={86 + i * 87}
                y="174"
                fill="#263447"
                fontSize="9"
              >
                Project 0{i + 1}
              </text>
            </g>
          ))}

          <rect
            x="112"
            y="211"
            width="176"
            height="31"
            rx="12"
            fill="#526781"
          />

          {[0, 1, 2, 3, 4].map((i) => (
            <rect
              key={i}
              x={123 + i * 32}
              y="216"
              width="23"
              height="21"
              rx="5"
              fill={a}
            />
          ))}
        </g>
      );
      break;

    case "midnight-orange":
      content = (
        <g fill="white">
          {[
            [12, 12, 176, 100],
            [196, 12, 92, 100],
            [296, 12, 92, 46],
            [296, 66, 92, 46],
            [12, 120, 112, 118],
            [132, 120, 156, 118],
            [296, 120, 92, 118],
          ].map((r, i) => (
            <rect
              key={i}
              x={r[0]}
              y={r[1]}
              width={r[2]}
              height={r[3]}
              rx="10"
              fill="#2a2a2a"
              stroke="#55402f"
            />
          ))}

          <text x="25" y="40" fontSize="11" fill={a}>
            MY WORKSPACE
          </text>

          <text x="25" y="65" fontSize="21" fontWeight="bold">
            Alex Morgan
          </text>

          <text x="25" y="85" fontSize="11">
            Developer
          </text>

          <circle cx="242" cy="58" r="31" fill="#69442b" />

          <text
            x="242"
            y="65"
            textAnchor="middle"
            fontSize="23"
            fill={a}
          >
            AM
          </text>

          <text x="306" y="40" fontSize="13" fill={a}>
            Skills ↗
          </text>

          <text x="306" y="94" fontSize="13">
            Contact
          </text>

          <text x="24" y="143" fontSize="12">
            Experience
          </text>

          <Lines x={24} y={160} width={80} color="white" />

          <text x="144" y="143" fontSize="12">
            Featured project
          </text>

          <rect
            x="144"
            y="155"
            width="132"
            height="66"
            rx="5"
            fill={a}
          />

          <text x="306" y="143" fontSize="12">
            Education
          </text>

          <Lines x={306} y={160} width={65} color="white" />
        </g>
      );
      break;

    case "horizon":
      content = (
        <g fill="white">
          <circle cx="302" cy="65" r="35" fill={a} opacity=".65" />

          <path
            d="M0 170 L100 65 L200 160 L280 90 L400 190 V250 H0Z"
            fill="#235565"
          />

          <path
            d="M0 205 L125 125 L210 210 L340 135 L400 185 V250 H0Z"
            fill="#173b48"
          />

          <text x="20" y="22" fontSize="10">
            HORIZON / CHAPTER 01
          </text>

          <text
            x="200"
            y="107"
            textAnchor="middle"
            fontSize="31"
            fontWeight="bold"
          >
            Beyond boundaries.
          </text>

          <text x="200" y="128" textAnchor="middle" fontSize="11">
            A journey through my work
          </text>

          <path d="M380 70 V170" stroke={a} />

          {[0, 1, 2, 3].map((i) => (
            <circle
              key={i}
              cx="380"
              cy={70 + i * 33}
              r={i === 0 ? 5 : 3}
              fill={a}
            />
          ))}

          <text x="200" y="218" textAnchor="middle" fontSize="10">
            SCROLL TO DISCOVER ↓
          </text>
        </g>
      );
      break;

    case "alpine-minimal":
      content = (
        <g fill={a}>
          <text x="200" y="28" textAnchor="middle" fontSize="11">
            MY CAREER JOURNEY
          </text>

          <text
            x="200"
            y="52"
            textAnchor="middle"
            fontSize="24"
            fontWeight="bold"
          >
            Every step matters.
          </text>

          <path d="M200 66 V238" stroke={a} strokeWidth="2" />

          {[
            "Education",
            "Skills",
            "Experience",
            "Projects",
            "Achievements",
          ].map((v, i) => (
            <g key={v}>
              <circle cx="200" cy={82 + i * 35} r="6" fill={a} />

              <rect
                x={i % 2 ? 216 : 45}
                y={69 + i * 35}
                width="139"
                height="26"
                rx="5"
                fill="#cbdacf"
              />

              <text
                x={i % 2 ? 226 : 55}
                y={86 + i * 35}
                fontSize="11"
              >
                {v}
              </text>
            </g>
          ))}
        </g>
      );
      break;

    case "pure-canvas":
      content = (
        <g fill="#252525">
          <rect width="113" height="250" fill="#f0f0ed" />

          <text x="13" y="24" fontSize="13" fontWeight="bold">
            My notebook
          </text>

          <text x="13" y="45" fontSize="10">
            Search pages
          </text>

          {[
            "Profile",
            "Experience",
            "Projects",
            "Skills",
            "Education",
            "Contact",
          ].map((v, i) => (
            <text
              key={v}
              x="15"
              y={74 + i * 23}
              fontSize="11"
            >
              ▤ {v}
            </text>
          ))}

          <text x="132" y="27" fontSize="10" fill="#777">
            Workspace / Profile
          </text>

          <text x="132" y="63" fontSize="25" fontWeight="bold">
            Alex Morgan
          </text>

          <Lines x={132} y={77} width={220} />

          <path d="M132 103 H382" stroke="#ddd" />

          {["About me", "Selected projects", "Experience"].map(
            (v, i) => (
              <g key={v}>
                <text
                  x="132"
                  y={122 + i * 42}
                  fontSize="13"
                  fontWeight="bold"
                >
                  ▾ {v}
                </text>

                <Lines
                  x={145}
                  y={131 + i * 42}
                  width={205}
                />
              </g>
            )
          )}
        </g>
      );
      break;

    case "noir-creative":
      content = (
        <g fill={a} fontFamily="monospace">
          <rect
            x="12"
            y="12"
            width="376"
            height="226"
            rx="7"
            fill="#161616"
            stroke="#555"
          />

          <rect
            x="12"
            y="12"
            width="376"
            height="24"
            rx="7"
            fill="#333"
          />

          <text x="22" y="28" fontSize="11">
            ● ● ● portfolio — terminal
          </text>

          <text x="24" y="60" fontSize="12">
            visitor@portfolio:~$ whoami
          </text>

          <text x="24" y="91" fontSize="24" fontWeight="bold">
            Alex Morgan
          </text>

          <text x="24" y="110" fontSize="12">
            Full Stack Developer
          </text>

          <text x="24" y="137" fontSize="12">
            visitor@portfolio:~$ help
          </text>

          {[
            "about    — profile",
            "projects — selected work",
            "skills   — technical toolkit",
            "contact  — get in touch",
          ].map((v, i) => (
            <text
              key={v}
              x="36"
              y={155 + i * 15}
              fontSize="11"
            >
              {v}
            </text>
          ))}

          <text x="24" y="228" fontSize="12">
            visitor@portfolio:~$ ▊
          </text>
        </g>
      );
      break;

    default:
      content = null;
  }

  return (
    <svg
      className="theme-thumbnail"
      viewBox="0 0 400 250"
      role="img"
      aria-label={`${theme.name} design concept`}
    >
      <rect width="400" height="250" fill={theme.bg} />
      {content}
    </svg>
  );
}

function ThemeThumbnail({ theme }) {
  return <ConceptThumbnail theme={theme} />;
}

const ALL_THEMES = themes;

export const LAUNCH_THEMES = ALL_THEMES.filter((theme) => theme.available);

export const isLaunchTheme = (id) => LAUNCH_THEMES.some((theme) => theme.id === id);

function ThemeEditor({ portfolio, setPortfolio }) {
  const [filter, setFilter] = useState("All");

  const categories = ["All", "Available", "Coming Soon", ...new Set(ALL_THEMES.map((theme) => theme.category))];
  const availableCount = LAUNCH_THEMES.length;
  const filteredThemes = ALL_THEMES.filter((theme) =>
    filter === "All" || theme.category === filter ||
    (filter === "Available" && theme.available) ||
    (filter === "Coming Soon" && !theme.available)
  );

  const selectedTheme = themes.find(
    (theme) => theme.id === portfolio.theme
  );

  const changeTheme = (theme) => {
    if (!isLaunchTheme(theme.id)) return;

    setPortfolio((prev) => ({
      ...prev,
      theme: theme.id,
    }));
  };

  return (
    <div className="theme-editor">

      {/* HEADER */}

      <div className="theme-editor-header">
        <div className="theme-header-icon">
          <FaPalette />
        </div>

        <div>
          <h1>Portfolio Templates</h1>

          <p>
            Choose a design that represents your
            professional identity.
          </p>
        </div>
      </div>

      {/* COLLECTION OVERVIEW */}

      <div className="theme-overview">
        <div className="theme-overview-info">

          <span className="theme-overview-label">
            EARLY ACCESS V0.1
          </span>

          <h2>
            One profile.
            <br />
            Ten different experiences.
          </h2>

          <p>
            Discover premium portfolio experiences crafted
            for modern professionals. Five templates are available to everyone, with more coming soon.
          </p>

          <div className="theme-overview-features">
            <span>
              <FaDesktop /> Desktop Experiences
            </span>

            <span>
              <FaMobileAlt /> Responsive Designs
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "12px",
              marginTop: "20px",
            }}
          >
            <span
              style={{
                padding: "7px 13px",
                borderRadius: "20px",
                background: "rgba(34,197,94,0.1)",
                color: "#4ade80",
                border: "1px solid rgba(34,197,94,0.2)",
                fontSize: "12px",
                fontWeight: "600",
              }}
            >
              {availableCount} Available Now
            </span>

            <span
              style={{
                padding: "7px 13px",
                borderRadius: "20px",
                background: "rgba(255,255,255,0.06)",
                color: "#a1a1aa",
                border: "1px solid rgba(255,255,255,0.12)",
                fontSize: "12px",
                fontWeight: "600",
              }}
            >
              {ALL_THEMES.length - availableCount} Coming Soon
            </span>
          </div>
        </div>

        <div className="theme-overview-number">
          <strong>{ALL_THEMES.length}</strong>
          <span>Total Designs</span>
        </div>
      </div>

      {/* SELECTION HEADING */}

      <div className="theme-selection-heading">
        <div>
          <h2>Explore Templates</h2>

          <p>
            Find the perfect design for your professional
            journey.
          </p>
        </div>

        <span className="theme-total-count">
          {filteredThemes.length} Templates
        </span>
      </div>

      {/* CATEGORY FILTERS */}

      <div
        className="theme-filters"
        role="group"
        aria-label="Filter templates"
      >
        {categories.map((category) => (
          <button
            type="button"
            key={category}
            aria-pressed={filter === category}
            className={`theme-filter-btn ${
              filter === category ? "selected" : ""
            }`}
            onClick={() => setFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* TEMPLATE COLLECTION */}

      <div className="theme-grid">
        {filteredThemes.map((theme) => {
          const isSelected = portfolio.theme === theme.id;
          const isComingSoon = !theme.available;

          return (
            <article
              key={theme.id}
              className={`theme-card ${
                isSelected ? "active" : ""
              } ${isComingSoon ? "coming-soon-card" : ""}`}
            >

              {/* TEMPLATE PREVIEW */}

              <div
                className="theme-card-preview"
                style={{ position: "relative" }}
              >
                <div
                  style={{
                    opacity: 1,
                    transition: "opacity 0.3s ease",
                  }}
                >
                  <ThemeThumbnail theme={theme} />
                </div>

                <span style={{ position: "absolute", top: 12, left: 12, padding: "6px 10px", borderRadius: 20, background: "#111", color: "#fff", border: "1px solid #ffffff44", fontSize: 11, fontWeight: 600, zIndex: 2 }}>
                  {isComingSoon ? "Coming Soon" : "Available"}
                </span>
                {isSelected && !isComingSoon && (
                  <span className="theme-selected-badge">
                    <FaCheckCircle /> Selected
                  </span>
                )}

                <span className="theme-concept-label">
                  {isComingSoon
                    ? "Upcoming design"
                    : "Design preview"}
                </span>
              </div>

              {/* TEMPLATE DETAILS */}

              <div className="theme-card-content">
                <div className="theme-card-title-row">
                  <div>
                    <span className="theme-category">
                      {theme.category}
                    </span>

                    <h3>{theme.name}</h3>
                  </div>

                  <div
                    className="theme-accent-dot"
                    style={{
                      background: theme.accent,
                    }}
                  />
                </div>

                <p>{theme.description}</p>

                {/* SELECTION BUTTON */}

                <button
                  type="button"
                  className={`theme-select-btn ${
                    isSelected && !isComingSoon
                      ? "is-selected"
                      : ""
                  }`}
                  disabled={isSelected || isComingSoon}
                  onClick={() => changeTheme(theme)}
                  style={
                    isComingSoon
                      ? {
                          background: "rgba(255,255,255,0.04)",
                          color: "#888888",
                          border: "1px solid rgba(255,255,255,0.1)",
                          cursor: "not-allowed",
                          opacity: 1,
                        }
                      : undefined
                  }
                >
                  {isComingSoon ? (
                    <><FaLock /> Coming Soon</>
                  ) : isSelected ? (
                    <>
                      <FaCheckCircle />
                      Current Theme
                    </>
                  ) : (
                    <>
                      Select Theme
                      <FaArrowRight />
                    </>
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* CURRENT SELECTION */}

      <div
        className="theme-current-selection"
        aria-live="polite"
      >
        <FaCheckCircle />

        <div>
          <strong>
            {selectedTheme
              ? `Selected: ${selectedTheme.name}`
              : "Choose your portfolio theme"}
          </strong>

          <p>
            {selectedTheme && !selectedTheme.available
              ? "This template is not currently available. Please select an available template."
              : selectedTheme
              ? "Save your portfolio to keep this theme selection."
              : "Select an available template above to get started."}
          </p>
        </div>
      </div>
    </div>
  );
}

export default ThemeEditor;