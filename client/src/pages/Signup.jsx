import "./Login.css";
import "./Signup.css";

import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState, useRef } from "react";

import { useAuth } from "../context/AuthContext";

import BrandLogo from "../components/BrandLogo/BrandLogo";

// =========================================================
// CINEMATIC SIGNUP SHOWCASE
// =========================================================

const slides = [
  {
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=85",
    label: "CAREER GROWTH",
    quote: "Your future starts with one step.",
    detail: "Create your account and unlock new opportunities.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1600&q=85",
    label: "AI RESUME BUILDER · COMING SOON",
    quote: "Your story deserves a powerful resume.",
    detail: "Build professional resumes with AI assistance.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1600&q=85",
    label: "INTERVIEW PREPARATION · COMING SOON",
    quote: "Prepare today. Succeed tomorrow.",
    detail: "Practice interviews and improve your confidence.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=85",
    label: "PORTFOLIO STUDIO",
    quote: "Show the world what you can create.",
    detail: "Build a portfolio that highlights your skills.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1600&q=85",
    label: "CAREER ROADMAP · COMING SOON",
    quote: "Every successful career needs direction.",
    detail: "Explore career paths and achieve your goals.",
  },
];

// =========================================================
// SIGNUP COMPONENT
// =========================================================

function Signup() {
  const navigate = useNavigate();

  const { signup } = useAuth();

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] =
    useState(false);

  const [
    showConfirmPassword,
    setShowConfirmPassword,
  ] = useState(false);

  const [acceptedTerms, setAcceptedTerms] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] = useState("");

  const [slideIndex, setSlideIndex] =
    useState(0);

  const signupInProgress = useRef(false);

  // =====================================================
  // AUTOMATIC SLIDESHOW
  // =====================================================

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex(
        (previous) =>
          (previous + 1) % slides.length
      );
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  // =====================================================
  // INPUT HANDLER
  // =====================================================

  const handleChange = (event) => {
    const { name, value } = event.target;

    setUser((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  // =====================================================
  // LEGAL ACCEPTANCE
  // =====================================================

  const handleTermsChange = (event) => {
    setAcceptedTerms(event.target.checked);
    setError("");
  };

  // =====================================================
  // ACCOUNT REGISTRATION
  // =====================================================

  const handleSignup = async (event) => {
    event.preventDefault();

    if (
      loading ||
      signupInProgress.current
    ) {
      return;
    }

    setError("");

    const name = user.name.trim();

    const email =
      user.email.trim().toLowerCase();

    // REQUIRED FIELD VALIDATION

    if (
      !name ||
      !email ||
      !user.password ||
      !user.confirmPassword
    ) {
      setError(
        "Please fill in all the required fields."
      );

      return;
    }

    // FULL NAME VALIDATION

    if (name.length > 100) {
      setError(
        "Name must not exceed 100 characters."
      );

      return;
    }

    // EMAIL VALIDATION

    if (
      email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      setError(
        "Please enter a valid email address."
      );

      return;
    }

    // PASSWORD LENGTH VALIDATION

    if (user.password.length < 8) {
      setError(
        "Password must contain at least 8 characters."
      );

      return;
    }

    // BCRYPT PASSWORD BYTE LIMIT

    if (
      new TextEncoder().encode(
        user.password
      ).length > 72
    ) {
      setError(
        "Password must not exceed 72 UTF-8 bytes."
      );

      return;
    }

    // PASSWORD CONFIRMATION

    if (
      user.password !== user.confirmPassword
    ) {
      setError("Passwords do not match.");

      return;
    }

    // MANDATORY LEGAL ACCEPTANCE

    if (!acceptedTerms) {
      setError(
        "Please accept the Terms of Service and acknowledge the Privacy Policy."
      );

      return;
    }

    signupInProgress.current = true;

    try {
      setLoading(true);

      /*
        Register through AuthContext.

        AuthContext automatically includes:

        acceptedTerms: true
        termsVersion: "1.0"
        privacyPolicyVersion: "1.0"
      */

      const data = await signup({
        name,
        email,
        password: user.password,
        acceptedTerms: true,
      });

      // REGISTRATION FAILURE

      if (!data?.success) {
        throw new Error(
          data?.message ||
            "Unable to create your account."
        );
      }

      // ===============================================
      // EMAIL VERIFICATION REQUIRED
      // ===============================================

      if (
        data.requiresEmailVerification === true
      ) {
        if (
          typeof data.verificationToken !== "string" ||
          !data.verificationToken.trim() ||
          typeof data.email !== "string" ||
          !data.email.trim()
        ) {
          throw new Error(
            "Your account was created, but verification could not be initialized. Please sign in to continue."
          );
        }

        /*
          Clear password fields.

          Never pass passwords to the verification page.
          Never save verification tokens as access tokens.
        */

        setUser({
          name: "",
          email: "",
          password: "",
          confirmPassword: "",
        });

        navigate("/verify-email", {
          replace: true,

          state: {
            verificationToken:
              data.verificationToken,

            email: data.email,

            otpSent:
              data.otpSent === true,

            expiresIn:
              data.expiresIn ?? 600,

            resendAfter:
              data.resendAfter ?? 0,

            deliveryCode:
              data.deliveryCode || "",

            deliveryMessage:
              data.deliveryMessage ||
              (
                data.otpSent !== true
                  ? "Your verification email may not have been delivered. Request another code if needed."
                  : ""
              ),
          },
        });

        return;
      }

      // ===============================================
      // EXISTING DEVELOPMENT MODE
      //
      // Used while EMAIL_VERIFICATION_ENABLED=false
      // ===============================================

      setUser({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

      navigate("/login", {
        replace: true,
      });

    } catch (err) {
      const errorCode =
        err.code || err.data?.code;

      // LEGAL DOCUMENT VERSION MISMATCH

      if (
        errorCode === "LEGAL_VERSION_MISMATCH"
      ) {
        setAcceptedTerms(false);

        setError(
          "Our legal documents have been updated. Please refresh this page and review the latest policies before registering."
        );

        return;
      }

      // LEGAL ACCEPTANCE REQUIRED

      if (
        errorCode === "LEGAL_ACCEPTANCE_REQUIRED"
      ) {
        setAcceptedTerms(false);

        setError(
          "Please accept the Terms of Service and acknowledge the Privacy Policy."
        );

        return;
      }

      // GENERAL REGISTRATION ERROR

      setError(
        err.message ||
          "Unable to create your account. Please try again."
      );

    } finally {
      setLoading(false);

      signupInProgress.current = false;
    }
  };

  // =====================================================
  // SIGNUP PAGE UI
  // =====================================================

  return (
    <main className="login-page signup-page">

      {/* LEFT SIDE — CINEMATIC SHOWCASE */}

      <section
        className="login-showcase"
        aria-label="DevFolio-AI career features"
      >
        {slides.map((slide, index) => (
          <div
            key={slide.label}

            className={`login-showcase-slide ${
              slideIndex === index
                ? "is-active"
                : ""
            }`}

            style={{
              backgroundImage: `url("${slide.image}")`,
            }}

            aria-hidden={slideIndex !== index}
          />
        ))}

        <div className="login-showcase-shade" />

        {/* OFFICIAL DEVFOLIO-AI BRAND */}

        <Link
          to="/"
          className="login-showcase-logo"
          aria-label="DevFolio-AI Home"
        >
          <span
            className="login-logo-symbol"
            aria-hidden="true"
          >
            <BrandLogo
              size={38}
              className="login-official-logo"
            />
          </span>

          <span className="login-logo-brand">

            <span className="login-logo-name">
              DevFolio-AI
            </span>

            <span className="login-logo-tagline">
              AI Career Platform
            </span>

          </span>
        </Link>

        {/* SHOWCASE CONTENT */}

        <div
          className="login-showcase-copy"
          aria-live="off"
        >
          <div className="login-showcase-label">

            <span className="login-label-dot" />

            {slides[slideIndex].label}

          </div>

          <h2 key={slideIndex}>
            “{slides[slideIndex].quote}”
          </h2>

          <p>
            {slides[slideIndex].detail}
          </p>

          {/* SLIDE NAVIGATION */}

          <div className="login-showcase-bottom">

            <div
              className="login-slide-dots"
              aria-label="Choose showcase image"
            >
              {slides.map((slide, index) => (
                <button
                  key={slide.label}

                  type="button"

                  className={`login-slide-dot ${
                    slideIndex === index
                      ? "active"
                      : ""
                  }`}

                  onClick={() =>
                    setSlideIndex(index)
                  }

                  aria-label={`Show ${slide.label}`}

                  aria-pressed={
                    slideIndex === index
                  }
                />
              ))}
            </div>

            <span className="login-slide-count">
              0{slideIndex + 1} / 0{slides.length}
            </span>

          </div>

        </div>

      </section>

      {/* RIGHT SIDE — SIGNUP FORM */}

      <section className="login-form-panel signup-form-panel">

        <div className="login-form-inner signup-form-inner">

          {/* BACK TO HOME */}

          <Link
            to="/"
            className="login-back-link"
          >
            ← Back to Home
          </Link>

          {/* SIGNUP HEADING */}

          <div className="login-form-heading signup-heading">

            <span className="login-form-eyebrow">
              YOUR CAREER JOURNEY STARTS HERE
            </span>

            <h1>
              Create Account

              <span className="login-heading-period">
                .
              </span>
            </h1>

            <p>
              Join DevFolio-AI and start building
              your future.
            </p>

          </div>

          {/* REGISTRATION FORM */}

          <form
            className="login-form signup-form"
            onSubmit={handleSignup}
          >

            {/* FULL NAME */}

            <div className="login-field">

              <label htmlFor="signup-name">
                FULL NAME
              </label>

              <input
                id="signup-name"

                type="text"

                name="name"

                placeholder="Enter your full name"

                value={user.name}

                onChange={handleChange}

                autoComplete="name"

                maxLength={100}

                disabled={loading}

                required
              />

            </div>

            {/* EMAIL ADDRESS */}

            <div className="login-field">

              <label htmlFor="signup-email">
                EMAIL ADDRESS
              </label>

              <input
                id="signup-email"

                type="email"

                name="email"

                placeholder="you@example.com"

                value={user.email}

                onChange={handleChange}

                autoComplete="email"

                maxLength={254}

                disabled={loading}

                required
              />

            </div>

            {/* PASSWORD */}

            <div className="login-field">

              <label htmlFor="signup-password">
                PASSWORD
              </label>

              <div className="password-wrapper">

                <input
                  id="signup-password"

                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }

                  name="password"

                  placeholder="Create a password"

                  value={user.password}

                  onChange={handleChange}

                  autoComplete="new-password"

                  minLength={8}

                  disabled={loading}

                  required
                />

                <button
                  type="button"

                  className="password-toggle"

                  onClick={() =>
                    setShowPassword(
                      (previous) => !previous
                    )
                  }

                  disabled={loading}

                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }
                >
                  {showPassword
                    ? "Hide"
                    : "Show"}
                </button>

              </div>

            </div>

            {/* CONFIRM PASSWORD */}

            <div className="login-field">

              <label htmlFor="signup-confirm-password">
                CONFIRM PASSWORD
              </label>

              <div className="password-wrapper">

                <input
                  id="signup-confirm-password"

                  type={
                    showConfirmPassword
                      ? "text"
                      : "password"
                  }

                  name="confirmPassword"

                  placeholder="Confirm your password"

                  value={user.confirmPassword}

                  onChange={handleChange}

                  autoComplete="new-password"

                  disabled={loading}

                  required
                />

                <button
                  type="button"

                  className="password-toggle"

                  onClick={() =>
                    setShowConfirmPassword(
                      (previous) => !previous
                    )
                  }

                  disabled={loading}

                  aria-label={
                    showConfirmPassword
                      ? "Hide confirmation password"
                      : "Show confirmation password"
                  }
                >
                  {showConfirmPassword
                    ? "Hide"
                    : "Show"}
                </button>

              </div>

            </div>

            {/* LEGAL ACCEPTANCE */}

            <div
              className={`signup-legal-consent ${
                acceptedTerms
                  ? "is-accepted"
                  : ""
              }`}
            >
              <input
                id="signup-accept-terms"

                className="signup-terms-checkbox"

                type="checkbox"

                name="acceptedTerms"

                checked={acceptedTerms}

                onChange={handleTermsChange}

                disabled={loading}

                aria-labelledby="signup-terms-label"

                aria-describedby="signup-terms-description"

                required
              />

              <div className="signup-legal-copy">

                <label
                  id="signup-terms-label"
                  htmlFor="signup-accept-terms"
                >
                  I agree to the Terms of Service and
                  acknowledge the Privacy Policy.
                </label>

                <div
                  id="signup-terms-description"
                  className="signup-legal-links"
                >
                  <Link
                    to="/terms-of-service"

                    target="_blank"

                    rel="noopener noreferrer"

                    aria-label="Terms of Service (opens in a new tab)"
                  >
                    Terms of Service
                  </Link>

                  <span aria-hidden="true">
                    ·
                  </span>

                  <Link
                    to="/privacy-policy"

                    target="_blank"

                    rel="noopener noreferrer"

                    aria-label="Privacy Policy (opens in a new tab)"
                  >
                    Privacy Policy
                  </Link>
                </div>

              </div>
            </div>

            {/* VALIDATION ERROR */}

            {error && (
              <div
                className="signup-error"
                role="alert"
              >
                {error}
              </div>
            )}

            {/* CREATE ACCOUNT BUTTON */}

            <button
              type="submit"

              className="login-button signup-submit"

              disabled={
                loading || !acceptedTerms
              }

              aria-busy={loading}
            >
              {loading ? (
                <>
                  <span className="login-spinner" />

                  Creating Account...
                </>
              ) : (
                <>
                  Create Account

                  <span aria-hidden="true">
                    →
                  </span>
                </>
              )}
            </button>

          </form>

          {/* SIGN IN LINK */}

          <p className="login-signup signup-login-link">

            Already have an account?{" "}

            <Link to="/login">
              Sign In
            </Link>

          </p>

          {/* FOOTER */}

          <p className="login-form-footer signup-footer">
            Your journey to a better career begins here.
          </p>

          {/* ADDITIONAL LEGAL LINKS */}

          <div className="signup-footer-legal">

            <Link
              to="/cookie-policy"

              target="_blank"

              rel="noopener noreferrer"
            >
              Cookie Policy
            </Link>

            <span aria-hidden="true">
              ·
            </span>

            <Link
              to="/data-deletion"

              target="_blank"

              rel="noopener noreferrer"
            >
              Data Deletion
            </Link>

          </div>

          {/* EARLY ACCESS RELEASE INDICATOR */}

          <div className="login-release-label">

            <span className="login-release-dot" />

            EARLY ACCESS · V0.1

          </div>

        </div>

      </section>

    </main>
  );
}

export default Signup;