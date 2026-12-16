import { useState } from "react";
import {
  useNavigate,
  useSearchParams,
  useParams,
} from "react-router-dom";
import "./CareerRoleSelection.css";

function CareerRoleSelection() {
  const navigate = useNavigate();
  const { type } = useParams();
  const [searchParams] = useSearchParams();

  const experience =
    searchParams.get("experience") || "fresher";

  // Preserve the previously selected role when
  // returning from the Preparation Method page.
  const roleFromUrl =
    searchParams.get("role") || "";

  const [selectedRole, setSelectedRole] =
    useState(roleFromUrl);

  const [customRole, setCustomRole] =
    useState("");

  const [search, setSearch] =
    useState("");

  // =========================================================
  // OFFICIAL DEVFOLIO-AI ROLE LIST
  // 30 PREDEFINED ROLES
  // =========================================================

  const roleGroups = [
    {
      title: "Technology & Software",

      roles: [
        {
          icon: "💻",
          name: "Software Developer",
        },

        {
          icon: "🌐",
          name: "Frontend Developer",
        },

        {
          icon: "⚙️",
          name: "Backend Developer",
        },

        {
          icon: "📱",
          name: "Full Stack Developer",
        },

        {
          icon: "🧪",
          name: "QA / Testing",
        },

        {
          icon: "☁️",
          name: "DevOps Engineer",
        },

        {
          icon: "🤖",
          name: "AI Engineer",
        },

        {
          icon: "🔐",
          name: "Cybersecurity Engineer",
        },

        {
          icon: "🛡️",
          name: "Cybersecurity Analyst",
        },

        {
          icon: "☁️",
          name: "Cloud Engineer",
        },

        {
          icon: "🏗️",
          name: "Cloud Architect",
        },
      ],
    },

    {
      title: "Data & Business",

      roles: [
        {
          icon: "📊",
          name: "Data Analyst",
        },

        {
          icon: "💼",
          name: "Business Analyst",
        },

        {
          icon: "📈",
          name: "Business Development Executive",
        },

        {
          icon: "🧠",
          name: "Data Scientist",
        },

        {
          icon: "📋",
          name: "Product Analyst",
        },

        {
          icon: "🗄️",
          name: "Data Engineer",
        },

        {
          icon: "🧠",
          name: "Machine Learning Engineer",
        },
      ],
    },

    {
      title: "Electronics & Core",

      roles: [
        {
          icon: "🔧",
          name: "Embedded Engineer",
        },

        {
          icon: "⚡",
          name: "Electronics Engineer",
        },

        {
          icon: "🔌",
          name: "Electrical Engineer",
        },

        {
          icon: "📡",
          name: "VLSI Engineer",
        },

        {
          icon: "🤖",
          name: "Robotics Engineer",
        },
      ],
    },

    {
      title: "Management & People",

      roles: [
        {
          icon: "👥",
          name: "HR / Recruiter",
        },

        {
          icon: "📣",
          name: "Marketing Executive",
        },

        {
          icon: "🧑‍💼",
          name: "Project Coordinator",
        },

        {
          icon: "📦",
          name: "Operations Executive",
        },

        {
          icon: "🎯",
          name: "Product Manager",
        },
      ],
    },

    {
      title: "Energy & Sustainability",

      roles: [
        {
          icon: "🌱",
          name: "Sustainability / Environmental Specialist",
        },

        {
          icon: "🔋",
          name: "Renewable Energy Engineer",
        },
      ],
    },
  ];

  // =========================================================
  // PREPARATION NAMES
  // =========================================================

  const preparationNames = {
    interview: "Interview Preparation",

    assessment:
      "Assessment & Assignment",

    role:
      "Role-Specific Preparation",
  };

  const selectedPreparation =
    preparationNames[type] ||
    "Career Preparation";

  // =========================================================
  // SEARCH / FILTER ROLES
  // =========================================================

  const filteredGroups =
    roleGroups
      .map((group) => ({
        ...group,

        roles: group.roles.filter(
          (role) =>
            role.name
              .toLowerCase()
              .includes(
                search.toLowerCase()
              )
        ),
      }))

      .filter(
        (group) =>
          group.roles.length > 0
      );

  // =========================================================
  // FINAL ROLE
  // =========================================================

  const finalRole =
    customRole.trim() ||
    selectedRole;

  // =========================================================
  // CONTINUE
  // =========================================================

  const handleContinue = () => {
    if (!finalRole) {
      alert(
        "Please select or enter your target role."
      );

      return;
    }

    const encodedRole =
      encodeURIComponent(
        finalRole
      );

    // =======================================================
    // INTERVIEW FLOW
    //
    // Target Role
    //      ↓
    // Preparation Method
    //      ↓
    // AI Preparation / Question Bank
    //      ↓
    // Interview Type
    // =======================================================

    if (type === "interview") {
      navigate(
        `/career-preparation/interview/method?experience=${encodeURIComponent(
          experience
        )}&role=${encodedRole}`
      );

      return;
    }

    // =======================================================
    // OTHER CAREER PREPARATION FLOWS
    // =======================================================

    navigate(
      `/career-preparation/${type}/prepare?experience=${encodeURIComponent(
        experience
      )}&role=${encodedRole}`
    );
  };

  // =========================================================
  // PAGE
  // =========================================================

  return (
    <div className="career-role-page">

      {/* =================================================
          BACKGROUND
      ================================================= */}

      <div className="career-role-glow career-role-glow-one"></div>

      <div className="career-role-glow career-role-glow-two"></div>

      {/* =================================================
          MAIN CONTAINER
      ================================================= */}

      <div className="career-role-container">

        {/* =================================================
            BACK BUTTON
        ================================================= */}

        <button
          className="career-role-back"
          onClick={() =>
            navigate(
              `/career-preparation/${type}`
            )
          }
        >
          ← Experience Level
        </button>

        {/* =================================================
            HEADER
        ================================================= */}

        <header className="career-role-header">

          <span className="career-role-step">
            STEP 2
          </span>

          <h1>
            What's your{" "}
            <span>target role?</span>
          </h1>

          <p>
            Choose the role you're preparing for.
            We'll use it to personalize your
            preparation and AI practice.
          </p>

        </header>

        {/* =================================================
            SELECTED CONTEXT
        ================================================= */}

        <section className="career-role-context">

          <div>

            <span>
              PREPARING FOR
            </span>

            <strong>
              {selectedPreparation}
            </strong>

          </div>

          <div>

            <span>
              EXPERIENCE
            </span>

            <strong>

              {experience === "fresher"
                ? "🎓 Fresher"
                : "💼 Experienced"}

            </strong>

          </div>

        </section>

        {/* =================================================
            SEARCH
        ================================================= */}

        <div className="career-role-search">

          <span>
            ⌕
          </span>

          <input
            type="text"
            placeholder="Search for a role..."
            value={search}
            onChange={(e) => {

              setSearch(
                e.target.value
              );

              setSelectedRole("");

              setCustomRole("");

            }}
          />

          {search && (

            <button
              onClick={() => {
                setSearch("");
                setSelectedRole("");
                setCustomRole("");
              }}
              className="career-role-clear"
            >
              ×
            </button>

          )}

        </div>

        {/* =================================================
            ROLE SECTION
        ================================================= */}

        <section className="career-role-section">

          <div className="career-role-section-header">

            <h2>
              Choose your target role
            </h2>

            <p>
              Select a role that matches the
              opportunity you're preparing for.
            </p>

          </div>

          {/* =================================================
              NO MATCH
          ================================================= */}

          {filteredGroups.length === 0 ? (

            <div className="career-role-empty">

              <div>
                🔍
              </div>

              <h3>
                No matching roles found
              </h3>

              <p>
                You can enter your own target role
                below.
              </p>

            </div>

          ) : (

            filteredGroups.map(
              (group) => (

                <div
                  className="career-role-group"
                  key={group.title}
                >

                  <h3>
                    {group.title}
                  </h3>

                  <div className="career-role-grid">

                    {group.roles.map(
                      (role) => {

                        const isSelected =
                          selectedRole ===
                          role.name;

                        return (

                          <button
                            key={role.name}
                            className={`career-role-card ${
                              isSelected
                                ? "selected"
                                : ""
                            }`}
                            onClick={() => {

                              setSelectedRole(
                                role.name
                              );

                              setCustomRole("");

                            }}
                          >

                            {/* ROLE ICON */}

                            <span className="career-role-icon">

                              {role.icon}

                            </span>

                            {/* ROLE NAME */}

                            <span className="career-role-name">

                              {role.name}

                            </span>

                            {/* CHECK */}

                            <span className="career-role-check">

                              {isSelected
                                ? "✓"
                                : "→"}

                            </span>

                          </button>

                        );
                      }
                    )}

                  </div>

                </div>

              )
            )

          )}

        </section>

        {/* =================================================
            CUSTOM ROLE
        ================================================= */}

        <section className="career-custom-role">

          <div className="career-custom-role-header">

            <div className="career-custom-role-icon">

              ✨

            </div>

            <div>

              <h2>
                Can't find your role?
              </h2>

              <p>
                Enter your own target role and
                we'll personalize your preparation
                for it.
              </p>

            </div>

          </div>

          <div className="career-custom-role-input">

            <input
              type="text"
              placeholder="Example: AI Engineer"
              value={customRole}
              onChange={(e) => {

                setCustomRole(
                  e.target.value
                );

                setSelectedRole("");

              }}
            />

            <span>

              {customRole.trim()
                ? "✓"
                : ""}

            </span>

          </div>

        </section>

        {/* =================================================
            CONTINUE ACTION
        ================================================= */}

        <div className="career-role-actions">

          <div className="career-role-selected-info">

            <span>
              SELECTED ROLE
            </span>

            <strong>
              {finalRole ||
                "No role selected"}
            </strong>

          </div>

          <button
            className="career-role-continue"
            onClick={handleContinue}
            disabled={!finalRole}
          >

            Continue

            <span>
              →
            </span>

          </button>

        </div>

        {/* =================================================
            AI NOTE
        ================================================= */}

        <section className="career-role-ai">

          <div className="career-role-ai-icon">

            🤖

          </div>

          <div>

            <span>
              AI PERSONALIZATION
            </span>

            <h3>
              Your preparation will be
              built around this role.
            </h3>

            <p>
              DevFolio-AI will combine your
              experience level, target role,
              resume, portfolio, and later an
              optional job description to create
              relevant preparation.
            </p>

          </div>

        </section>

      </div>

    </div>
  );
}

export default CareerRoleSelection;