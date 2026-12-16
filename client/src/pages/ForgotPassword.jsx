import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import BrandLogo from "../components/BrandLogo/BrandLogo";

import "./ForgotPassword.css";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

function ForgotPassword() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  /* =====================================================
     PASSWORD RESET REQUEST
  ===================================================== */

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (loading) return;

    setError("");
    setSuccess("");

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail) {
      setError("Please enter your email address.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `${API_URL}/api/auth/forgot-password`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            email: normalizedEmail,
          }),
        }
      );

      const responseText = await response.text();

      let data;

      try {
        data = JSON.parse(responseText);
      } catch {
        throw new Error(
          "The server returned an unexpected response. Please try again."
        );
      }

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Unable to process your password reset request."
        );
      }

      setSuccess(
        "If an account exists with this email address, a password reset link has been sent."
      );

    } catch (requestError) {
      console.error(
        "Forgot password error:",
        requestError
      );

      setError(
        requestError.message ||
          "Unable to process your password reset request."
      );

    } finally {
      setLoading(false);
    }
  };

  /* =====================================================
     FORGOT PASSWORD PAGE
  ===================================================== */

  return (
    <main className="forgot-password-page">

      <section
        className="forgot-password-card"
        aria-labelledby="forgot-title"
      >

        {/* OFFICIAL DEVFOLIO-AI BRAND */}

        <div className="forgot-password-brand">

          <Link
            to="/"
            className="forgot-password-logo"
            aria-label="DevFolio-AI Home"
          >

            <span
              className="forgot-password-logo-symbol"
              aria-hidden="true"
            >
              <BrandLogo
                size={38}
                className="forgot-password-official-logo"
              />
            </span>

            <span className="forgot-password-brand-text">

              <span className="forgot-password-brand-name">
                DevFolio-AI
              </span>

              <span className="forgot-password-brand-tagline">
                AI Career Platform
              </span>

            </span>

          </Link>

        </div>

        {/* ACCOUNT RECOVERY ICON */}

        <div
          className="forgot-password-icon"
          aria-hidden="true"
        >

          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect
              x="5"
              y="10"
              width="14"
              height="11"
              rx="2"
            />

            <path d="M8 10V7a4 4 0 0 1 8 0v3" />

            <path d="M12 14v3" />

          </svg>

        </div>

        {/* PAGE HEADING */}

        <span className="forgot-password-eyebrow">
          ACCOUNT RECOVERY
        </span>

        <h1 id="forgot-title">
          Forgot your password?
        </h1>

        <p className="forgot-password-subtitle">
          Enter your email address and we'll send
          you a secure link to create a new password.
        </p>

        {/* PASSWORD RECOVERY FORM */}

        <form
          onSubmit={handleSubmit}
          className="forgot-password-form"
          aria-busy={loading}
        >

          <div className="forgot-password-field">

            <label htmlFor="forgot-email">
              EMAIL ADDRESS
            </label>

            <input
              id="forgot-email"
              type="email"
              name="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setError("");
                setSuccess("");
              }}
              placeholder="you@example.com"
              autoComplete="email"
              disabled={loading}
              required
            />

          </div>

          {/* ERROR MESSAGE */}

          {error && (
            <div
              className="forgot-password-error"
              role="alert"
            >
              {error}
            </div>
          )}

          {/* SUCCESS MESSAGE */}

          {success && (
            <div
              className="forgot-password-success"
              role="status"
            >
              {success}
            </div>
          )}

          {/* SEND RESET LINK */}

          <button
            type="submit"
            className="forgot-password-submit"
            disabled={loading}
          >

            {loading ? (
              <>
                <span
                  className="forgot-password-spinner"
                  aria-hidden="true"
                />

                Sending...
              </>
            ) : (
              <>
                Send Reset Link

                <span aria-hidden="true">
                  →
                </span>
              </>
            )}

          </button>

        </form>

        {/* BACK TO LOGIN */}

        <button
          type="button"
          className="forgot-password-back"
          onClick={() => navigate("/login")}
        >

          <span aria-hidden="true">
            ←
          </span>

          Back to Login

        </button>

        {/* FOOTER */}

        <p className="forgot-password-footnote">
          Secure access to your career workspace.
        </p>

        {/* EARLY ACCESS INDICATOR */}

        <div className="forgot-password-release">

          <span className="forgot-password-release-dot" />

          EARLY ACCESS · V0.1

        </div>

      </section>

    </main>
  );
}

export default ForgotPassword;
