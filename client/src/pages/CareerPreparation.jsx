
import { useNavigate } from "react-router-dom";
import "./CareerPreparation.css";

function CareerPreparation() {
  const navigate = useNavigate();

  const preparationCards = [
    {
      icon: "🎤",
      title: "Interview Preparation",
      description:
        "Prepare for technical, HR, behavioral, managerial, and role-specific interviews with guided practice and feedback.",
      type: "interview",
      available: true,
    },
    {
      icon: "🗺️",
      title: "Career Roadmap",
      description:
        "Choose your target career, identify the skills you need, follow a structured learning plan, build projects, and track your progress toward your career goal.",
      type: "roadmap",
      available: true,
    },
  ];

  const handleStart = (card) => {
    if (!card.available) {
      return;
    }

    if (card.type === "roadmap") {
      navigate("/career-roadmap");
      return;
    }

    navigate(`/career-preparation/${card.type}`);
  };

  return (
    <div className="career-page">
      <div className="career-background career-background-one"></div>
      <div className="career-background career-background-two"></div>

      <div className="career-container">
        <header className="career-header">
          <button
            className="career-back-btn"
            onClick={() => navigate("/dashboard")}
          >
            ← Dashboard
          </button>

          <div className="career-header-content">
            <span className="career-badge">
              🚀 Career Development
            </span>

            <h1>
              Prepare for Your
              <span> Dream Career</span>
            </h1>

            <p>
              Plan your career journey, develop valuable skills, build
              projects, and prepare for interviews.
            </p>
          </div>
        </header>

        <section className="career-section">
          <div className="career-section-heading">
            <h2>Choose Your Career Path</h2>

            <p>
              Select an area to begin your personalized career journey.
            </p>
          </div>

          <div className="career-cards">
            {preparationCards.map((card) => (
              <div className="career-card" key={card.type}>
                <div className="career-card-icon">
                  {card.icon}
                </div>

                <div className="career-card-content">
                  <div className="career-card-title-row">
                    <h3>{card.title}</h3>
                  </div>

                  <p>{card.description}</p>

                  <button
                    className="career-start-btn"
                    onClick={() => handleStart(card)}
                    disabled={!card.available}
                  >
                    {card.type === "roadmap"
                      ? "Explore Roadmap"
                      : "Start Preparation"}
                    <span>→</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="career-available-section">
          <div className="career-available-icon">🎯</div>

          <div className="career-available-content">
            <span>AVAILABLE NOW</span>

            <h2>AI Interview Preparation</h2>

            <p>
              Practice HR, technical, behavioral, managerial, and
              role-specific interviews with guided preparation.
            </p>
          </div>

          <button
            className="career-available-btn"
            onClick={() =>
              navigate("/career-preparation/interview")
            }
          >
            Explore
            <span>→</span>
          </button>
        </section>

        <section className="career-ai-section">
          <div className="career-ai-icon">🤖</div>

          <div className="career-ai-content">
            <span>AI-POWERED CAREER DEVELOPMENT</span>

            <h2>
              Make your career preparation more personalized.
            </h2>

            <p>
              Use your target role, current skills, projects, resume,
              and learning progress to guide your next career steps.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

export default CareerPreparation;
