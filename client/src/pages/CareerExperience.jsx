import { useNavigate, useParams } from "react-router-dom";
import "./CareerExperience.css";

function CareerExperience() {
  const navigate = useNavigate();
  const { type } = useParams();

  const preparationInfo = {
    interview: {
      icon: "🎤",
      title: "Interview Preparation",
      description:
        "Practice interviews with AI-powered questions, personalized feedback, and role-specific preparation.",
    },
    assessment: {
      icon: "📝",
      title: "Assessment & Assignment",
      description:
        "Prepare for aptitude tests, technical assessments, assignments, and role-specific hiring challenges.",
    },
    role: {
      icon: "💼",
      title: "Role-Specific Preparation",
      description:
        "Build a personalized preparation plan based on your target role, skills, and career goals.",
    },
  };

  const current =
    preparationInfo[type] || preparationInfo.interview;

  const handleExperienceSelect = (experience) => {
    navigate(
      `/career-preparation/${type}/role?experience=${experience}`
    );
  };

  return (
    <div className="career-experience-page">
      {/* Background */}
      <div className="career-experience-glow career-experience-glow-one"></div>
      <div className="career-experience-glow career-experience-glow-two"></div>

      <div className="career-experience-container">

        {/* Back */}
        <button
          className="career-experience-back"
          onClick={() => navigate("/career-preparation")}
        >
          ← Career Preparation
        </button>

        {/* Selected Module */}
        <section className="career-selected-module">

          <div className="career-selected-icon">
            {current.icon}
          </div>

          <div>
            <span className="career-selected-label">
              YOU SELECTED
            </span>

            <h1>{current.title}</h1>

            <p>{current.description}</p>
          </div>

        </section>

        {/* Experience Selection */}
        <section className="career-experience-selection">

          <div className="career-experience-heading">

            <span className="career-experience-badge">
              STEP 1
            </span>

            <h2>
              How are you preparing?
            </h2>

            <p>
              Tell us your experience level so we can personalize
              your preparation.
            </p>

          </div>

          <div className="career-experience-cards">

            {/* Fresher */}
            <button
              className="career-experience-card"
              onClick={() =>
                handleExperienceSelect("fresher")
              }
            >

              <div className="career-experience-card-top">

                <div className="career-experience-card-icon">
                  🎓
                </div>

                <span className="career-experience-arrow">
                  →
                </span>

              </div>

              <div className="career-experience-card-content">

                <h3>
                  Fresher
                </h3>

                <p>
                  I'm a student, recent graduate, or someone
                  starting my professional career.
                </p>

              </div>

              <div className="career-experience-card-footer">
                <span>
                  Student / Recent Graduate
                </span>

                <span>
                  Start →
                </span>
              </div>

            </button>


            {/* Experienced */}
            <button
              className="career-experience-card experienced"
              onClick={() =>
                handleExperienceSelect("experienced")
              }
            >

              <div className="career-experience-card-top">

                <div className="career-experience-card-icon">
                  💼
                </div>

                <span className="career-experience-arrow">
                  →
                </span>

              </div>

              <div className="career-experience-card-content">

                <h3>
                  Experienced Professional
                </h3>

                <p>
                  I already have professional work experience
                  and want to prepare for my next opportunity.
                </p>

              </div>

              <div className="career-experience-card-footer">
                <span>
                  Working Professional
                </span>

                <span>
                  Start →
                </span>
              </div>

            </button>

          </div>

        </section>


        {/* AI Personalization */}
        <section className="career-experience-ai">

          <div className="career-experience-ai-icon">
            🤖
          </div>

          <div className="career-experience-ai-content">

            <span>
              AI PERSONALIZATION
            </span>

            <h2>
              Your experience level changes your preparation.
            </h2>

            <p>
              DevFolio-AI will use your experience level,
              resume, portfolio, target role, and other
              information to create more relevant preparation.
            </p>

          </div>

        </section>

      </div>
    </div>
  );
}

export default CareerExperience;