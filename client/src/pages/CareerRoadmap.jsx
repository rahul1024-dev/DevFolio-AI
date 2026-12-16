import { apiFetch } from "../api/apiClient";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import CareerRoadmapOverview from "../components/CareerRoadmapOverview";
import "./CareerRoadmap.css";

const commonFinalStages = [
  {
    title: "Build Your Portfolio",
    skills: "Git, GitHub, documentation, testing, deployment",
    project: "Publish practical projects with clear README files.",
  },
  {
    title: "Prepare for Opportunities",
    skills: "Resume, interview practice, problem-solving, communication",
    project:
      "Prepare your resume, practice interviews, and apply for suitable entry-level roles.",
  },
];

const careerPaths = {
  "Full Stack Developer": [
    { title: "Web Fundamentals", skills: "HTML, CSS, JavaScript, Git", project: "Build a responsive personal website." },
    { title: "Frontend Development", skills: "React, components, hooks, routing", project: "Build a task management application." },
    { title: "Backend Development", skills: "Node.js, Express, REST APIs", project: "Create a REST API with validation." },
    { title: "Databases and Authentication", skills: "MongoDB or SQL, authentication, security", project: "Build a full-stack application with login." },
    ...commonFinalStages,
  ],
  "Frontend Developer": [
    { title: "Web Fundamentals", skills: "HTML, CSS, JavaScript, accessibility", project: "Build a responsive landing page." },
    { title: "Modern JavaScript", skills: "ES6+, async/await, modules, APIs", project: "Build an application using a public API." },
    { title: "React Development", skills: "Components, hooks, routing, state", project: "Build a multi-page React application." },
    { title: "UI Quality", skills: "Responsive design, accessibility, testing", project: "Improve a website for mobile and keyboard users." },
    ...commonFinalStages,
  ],
  "Backend Developer": [
    { title: "Programming Fundamentals", skills: "JavaScript or Python, data structures, Git", project: "Build a command-line application." },
    { title: "Server Development", skills: "Node.js or Python, HTTP, REST APIs", project: "Create a CRUD API." },
    { title: "Databases", skills: "SQL, MongoDB, schema design, queries", project: "Design a database for a sample application." },
    { title: "Security and Testing", skills: "Authentication, validation, error handling, tests", project: "Build a tested API with secure authentication." },
    ...commonFinalStages,
  ],
  "Python Developer": [
    { title: "Python Fundamentals", skills: "Variables, functions, collections, modules", project: "Build a useful automation script." },
    { title: "Problem Solving", skills: "Data structures, exceptions, file handling", project: "Create a file organizer or expense tracker." },
    { title: "Libraries and APIs", skills: "Requests, JSON, virtual environments", project: "Build a program that consumes an API." },
    { title: "Choose a Specialization", skills: "Flask, Django, automation, or data tools", project: "Build a small project in your chosen area." },
    ...commonFinalStages,
  ],
  "Java Developer": [
    { title: "Java Fundamentals", skills: "Syntax, OOP, collections, exceptions", project: "Build a console-based management system." },
    { title: "Core Java", skills: "Generics, streams, files, debugging", project: "Create a file-based record manager." },
    { title: "Databases and APIs", skills: "SQL, JDBC, HTTP, REST", project: "Connect a Java application to a database." },
    { title: "Application Development", skills: "Spring Boot basics, testing, build tools", project: "Build a simple Java REST API." },
    ...commonFinalStages,
  ],
  "AI Engineer": [
    { title: "Python Fundamentals", skills: "Python, functions, data structures, Git", project: "Build a Python automation tool." },
    { title: "Math and Data Handling", skills: "Statistics, linear algebra basics, NumPy, pandas", project: "Analyze and visualize a dataset." },
    { title: "Machine Learning", skills: "Data preparation, training, evaluation", project: "Build and evaluate a beginner ML model." },
    { title: "AI and LLM Applications", skills: "AI APIs, prompting, embeddings, evaluation", project: "Build an AI-powered assistant." },
    ...commonFinalStages,
  ],
  "Machine Learning Engineer": [
    { title: "Python and Mathematics", skills: "Python, probability, statistics, linear algebra", project: "Explore and visualize a dataset." },
    { title: "Data Preparation", skills: "pandas, NumPy, feature engineering", project: "Create a clean, documented dataset." },
    { title: "ML Models", skills: "Scikit-learn, model selection, evaluation", project: "Compare models on a public dataset." },
    { title: "Model Deployment", skills: "APIs, testing, monitoring basics", project: "Serve a trained model through an API." },
    ...commonFinalStages,
  ],
  "Data Analyst": [
    { title: "Spreadsheet Skills", skills: "Excel, formulas, sorting, pivot tables", project: "Create a sales analysis report." },
    { title: "SQL", skills: "SELECT, JOIN, GROUP BY, subqueries", project: "Analyze a sample business database." },
    { title: "Python for Data", skills: "Python, pandas, NumPy", project: "Clean and analyze a dataset." },
    { title: "Visualization", skills: "Power BI or Tableau, charts, dashboards", project: "Build an interactive business dashboard." },
    ...commonFinalStages,
  ],
  "Data Scientist": [
    { title: "Python and Statistics", skills: "Python, probability, descriptive statistics", project: "Explore a real-world dataset." },
    { title: "Data Analysis", skills: "SQL, pandas, NumPy, data cleaning", project: "Write an exploratory data analysis report." },
    { title: "Machine Learning Basics", skills: "Scikit-learn, feature engineering, metrics", project: "Build a predictive model." },
    { title: "Communicate Findings", skills: "Visualization, storytelling, evaluation", project: "Present findings and model limitations." },
    ...commonFinalStages,
  ],
  "Business Analyst": [
    { title: "Business Fundamentals", skills: "Business processes, KPIs, requirements", project: "Map a simple business process." },
    { title: "Excel and SQL", skills: "Spreadsheets, queries, data validation", project: "Analyze a sample business dataset." },
    { title: "Requirements and Documentation", skills: "User stories, acceptance criteria, diagrams", project: "Write requirements for an example app." },
    { title: "Reporting and Communication", skills: "Dashboards, presentations, stakeholder communication", project: "Present a concise business recommendation." },
    ...commonFinalStages,
  ],
  "Cybersecurity Analyst": [
    { title: "IT Fundamentals", skills: "Networking, operating systems, command line", project: "Document a basic home-lab setup." },
    { title: "Security Fundamentals", skills: "Access control, threats, vulnerabilities", project: "Create a defensive security checklist." },
    { title: "Monitoring and Investigation", skills: "Logs, incident response concepts, SIEM basics", project: "Analyze sample security logs in a lab." },
    { title: "Safe Security Practice", skills: "Risk assessment, reporting, security standards", project: "Write a sample incident report using authorized lab data." },
    ...commonFinalStages,
  ],
  "Cloud Engineer": [
    { title: "Linux and Networking", skills: "Linux commands, DNS, HTTP, IP basics", project: "Document and test a local service." },
    { title: "Cloud Fundamentals", skills: "Compute, storage, networking, IAM", project: "Deploy a small test application using free-tier resources where available." },
    { title: "Automation and Deployment", skills: "CLI tools, scripting, containers basics", project: "Automate a repeatable deployment task." },
    { title: "Reliability and Security", skills: "Monitoring, permissions, backups, cost awareness", project: "Document a secure, monitored demo environment." },
    ...commonFinalStages,
  ],
  "DevOps Engineer": [
    { title: "Linux and Scripting", skills: "Linux, shell scripting, Git", project: "Automate a routine development task." },
    { title: "Build and Test", skills: "CI/CD concepts, automated tests", project: "Create a simple build-and-test pipeline." },
    { title: "Containers", skills: "Docker basics, configuration, registries", project: "Containerize a small application." },
    { title: "Deployment and Monitoring", skills: "Cloud basics, logs, monitoring, infrastructure concepts", project: "Deploy and document a demo application." },
    ...commonFinalStages,
  ],
  "QA / Test Engineer": [
    { title: "Testing Fundamentals", skills: "Test cases, bug reports, SDLC, STLC", project: "Write test cases for a sample website." },
    { title: "Manual Testing", skills: "Functional, regression, exploratory testing", project: "Test an application and document defects." },
    { title: "API and Database Testing", skills: "HTTP, Postman, SQL basics", project: "Test API responses and data consistency." },
    { title: "Automation Basics", skills: "Playwright or Selenium, assertions, test reports", project: "Automate a small end-to-end test." },
    ...commonFinalStages,
  ],
  "UI/UX Designer": [
    { title: "Design Fundamentals", skills: "Layout, typography, color, accessibility", project: "Redesign a simple landing page." },
    { title: "User Research", skills: "Personas, interviews, user journeys", project: "Create a user journey for a common task." },
    { title: "Wireframes and Prototypes", skills: "Figma, wireframes, interactive prototypes", project: "Prototype a mobile app flow." },
    { title: "Usability Testing", skills: "Feedback, iteration, design handoff", project: "Test and improve your prototype." },
    ...commonFinalStages,
  ],
  "Mobile App Developer": [
    { title: "Programming Fundamentals", skills: "Kotlin, Java, or Dart; Git", project: "Build a small interactive app." },
    { title: "Mobile UI", skills: "Layouts, navigation, forms, accessibility", project: "Create a multi-screen mobile app." },
    { title: "Data and APIs", skills: "HTTP, JSON, local storage", project: "Connect your app to a sample API." },
    { title: "Testing and Release", skills: "Debugging, testing, app packaging", project: "Prepare a tested demo release." },
    ...commonFinalStages,
  ],
  "Product Manager": [
    { title: "Product Fundamentals", skills: "User problems, value proposition, product lifecycle", project: "Write a problem statement for a product idea." },
    { title: "User Research", skills: "Interviews, personas, journey maps", project: "Summarize user needs from sample research." },
    { title: "Prioritization and Metrics", skills: "Roadmaps, prioritization, KPIs", project: "Create a prioritized feature backlog." },
    { title: "Delivery and Communication", skills: "User stories, acceptance criteria, stakeholder updates", project: "Write a lightweight product requirements document." },
    ...commonFinalStages,
  ],
  "IT Support Specialist": [
    { title: "Computer Fundamentals", skills: "Hardware, operating systems, troubleshooting", project: "Write a systematic troubleshooting guide." },
    { title: "Networking Basics", skills: "IP, DNS, Wi-Fi, connectivity diagnostics", project: "Document a safe network troubleshooting workflow." },
    { title: "Support Operations", skills: "Ticketing, prioritization, customer communication", project: "Draft sample support tickets and resolutions." },
    { title: "Security and Administration", skills: "Accounts, permissions, updates, backups", project: "Create a secure device setup checklist." },
    ...commonFinalStages,
  ],
};

function CareerRoadmap() {
  const navigate = useNavigate();

  const [career, setCareer] = useState("Full Stack Developer");
  const [completed, setCompleted] = useState({});
  const [progressLoaded, setProgressLoaded] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const [showOverview, setShowOverview] = useState(true);

  const stages =
    careerPaths[career] || careerPaths["Full Stack Developer"];

  const doneStages = completed[career] || [];
  const completedCount = doneStages.length;
  const progress = Math.round(
    (completedCount / stages.length) * 100
  );

  useEffect(() => {
    let cancelled = false;

    const loadProgress = async () => {

      try {
        const response = await apiFetch(
          "/api/career-roadmap-progress",
          {
            headers: {

            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Could not load progress.");
        }

        if (!cancelled) {
          setCompleted(data.progress || {});
          setSaveMessage("");
        }
      } catch (error) {
        if (!cancelled) {
          console.error("Load roadmap progress:", error);
          setSaveMessage(
            "Could not load saved progress. Please refresh and try again."
          );
        }
      } finally {
        if (!cancelled) {
          setProgressLoaded(true);
        }
      }
    };

    loadProgress();

    return () => {
      cancelled = true;
    };
  }, []);

  const toggleStage = async (index) => {

    if (!progressLoaded) return;

    const selectedCareer = career;
    const current = completed[selectedCareer] || [];

    const updated = current.includes(index)
      ? current.filter((item) => item !== index)
      : [...current, index];

    setCompleted((previous) => ({
      ...previous,
      [selectedCareer]: updated,
    }));

    setSaveMessage("Saving...");

    try {
      const response = await apiFetch(
        "/api/career-roadmap-progress",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",

          },
          body: JSON.stringify({
            career: selectedCareer,
            completedStages: updated,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not save progress.");
      }

      setSaveMessage("Progress saved.");
    } catch (error) {
      console.error("Save roadmap progress:", error);
      setSaveMessage("Save failed. Please try again.");
    }
  };

  const openCareerRoadmap = (careerName) => {
    setCareer(careerName);
    setShowOverview(false);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const backToOverview = () => {
    setShowOverview(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <main className="roadmap-page">
      <div className="roadmap-orb roadmap-orb-one" aria-hidden="true" />
      <div className="roadmap-orb roadmap-orb-two" aria-hidden="true" />

      <div className="roadmap-container">
        <button
          className="roadmap-back"
          onClick={() => navigate("/career-preparation")}
        >
          <span aria-hidden="true">←</span> Career Preparation
        </button>

        <header className="roadmap-header">
          <span className="roadmap-eyebrow">
            <span className="roadmap-eyebrow-dot" />
            DEVFOLIO-AI · CAREER DEVELOPMENT
          </span>

          <h1>
            Your future starts <span>with a roadmap.</span>
          </h1>

          <p>
            Choose your target role, follow a structured learning path,
            build real projects, and track your progress one step at a time.
          </p>
        </header>

        {showOverview ? (
          <>
            <CareerRoadmapOverview
              careerPaths={careerPaths}
              completed={completed}
              onSelectCareer={openCareerRoadmap}
            />
          </>
        ) : (
          <>
            <button
              type="button"
              className="roadmap-back"
              onClick={backToOverview}
              style={{ marginBottom: "20px" }}
            >
              <span aria-hidden="true">←</span> Back to all career paths
            </button>

            <section className="roadmap-progress-panel">
              <div className="roadmap-progress-top">
                <div className="roadmap-progress-title">
                  <span className="roadmap-progress-icon" aria-hidden="true">
                    ↗
                  </span>

                  <div>
                    <span className="roadmap-section-kicker">
                      YOUR JOURNEY
                    </span>
                    <h2>Learning progress</h2>
                  </div>
                </div>

                <strong className="roadmap-progress-percent">
                  {progress}%
                </strong>
              </div>

              <div
                className="roadmap-progress-track"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={progress}
                aria-label={`${career} progress`}
              >
                <div
                  className="roadmap-progress-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="roadmap-progress-bottom">
                <span>
                  {completedCount} of {stages.length} stages completed
                </span>

                <span>
                  {stages.length - completedCount} stages remaining
                </span>
              </div>
            </section>

            <div className="roadmap-stages-heading">
              <div>
                <span className="roadmap-section-kicker">
                  YOUR ACTION PLAN
                </span>
                <h2>{career} roadmap</h2>
              </div>

              <span className="roadmap-stage-count">
                {stages.length} stages
              </span>
            </div>

            <section className="roadmap-stages">
              {stages.map((stage, index) => {
                const isCompleted = doneStages.includes(index);

                return (
                  <article
                    className={`roadmap-stage ${isCompleted ? "completed" : ""}`}
                    key={`${career}-${stage.title}`}
                  >
                    <div className="roadmap-stage-rail">
                      <div className="roadmap-stage-number">
                        {isCompleted
                          ? "✓"
                          : String(index + 1).padStart(2, "0")}
                      </div>

                      {index < stages.length - 1 && (
                        <div className="roadmap-stage-connector" />
                      )}
                    </div>

                    <div className="roadmap-stage-card">
                      <div className="roadmap-stage-heading">
                        <div>
                          <span className="roadmap-stage-label">
                            STAGE {String(index + 1).padStart(2, "0")}
                          </span>

                          <h3>{stage.title}</h3>
                        </div>

                        <label className="roadmap-check">
                          <input
                            type="checkbox"
                            checked={isCompleted}
                            disabled={!progressLoaded}
                            onChange={() => toggleStage(index)}
                          />

                          <span>
                            {isCompleted ? "Completed ✓" : "Mark complete"}
                          </span>
                        </label>
                      </div>

                      <div className="roadmap-stage-detail">
                        <span
                          className="roadmap-detail-icon"
                          aria-hidden="true"
                        >
                          ✧
                        </span>

                        <p>
                          <strong>Skills to learn</strong>
                          {stage.skills}
                        </p>
                      </div>

                      <div className="roadmap-stage-detail">
                        <span
                          className="roadmap-detail-icon project"
                          aria-hidden="true"
                        >
                          ⌘
                        </span>

                        <p>
                          <strong>Build or practice</strong>
                          {stage.project}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </section>

            {completedCount === stages.length && (
              <div className="roadmap-finish">
                <span aria-hidden="true">✦</span>

                <div>
                  <h3>Roadmap completed!</h3>
                  <p>
                    Great work. Keep practicing, refining your projects,
                    and exploring new skills.
                  </p>
                </div>
              </div>
            )}

            <footer className="roadmap-note">
              <span aria-hidden="true">ⓘ</span>

              <p aria-live="polite">
                This roadmap is a learning guide, not a job guarantee.{" "}
                {saveMessage ||
                  "Your progress is saved to your account when you are logged in."}
              </p>
            </footer>
          </>
        )}
      </div>
    </main>
  );
}

export default CareerRoadmap;









