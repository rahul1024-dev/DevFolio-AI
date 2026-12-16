import { useEffect, useRef, useState } from "react";
import {
  Link,
  useNavigate,
  useSearchParams,
} from "react-router-dom";

import BrandLogo from "../components/BrandLogo/BrandLogo";

import "./ResetPassword.css";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

const MIN_PASSWORD_LENGTH = 8;

function ResetPassword() {
  const navigate = useNavigate();

  const [searchParams] = useSearchParams();

  const token = searchParams.get("token") || "";

  const [newPassword, setNewPassword] = useState("");

  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [showNewPassword, setShowNewPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const [success, setSuccess] = useState("");

  const redirectTimer = useRef(null);
  const requestPending = useRef(false);

  /* =====================================================
     CLEANUP
  ===================================================== */

  useEffect(() => {
    return () => {
      if (redirectTimer.current) {
        window.clearTimeout(redirectTimer.current);
      }
    };
  }, []);

  /* =====================================================
     RESET PASSWORD REQUEST
  ===================================================== */

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (loading || success || requestPending.current) {
      return;
    }

    setError("");
    setSuccess("");

    if (!token) {
      setError(
        "This password reset link is invalid or incomplete."
      );
      return;
    }

    if (!newPassword) {
      setError("Please enter a new password.");
      return;
    }

    if (newPassword.length < MIN_PASSWORD_LENGTH) {
      setError(
        `Password must be at least ${MIN_PASSWORD_LENGTH} characters long.`
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      requestPending.current = true;
      setLoading(true);

      const response = await fetch(
        `${API_URL}/api/auth/reset-password`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            token,
            newPassword,
            confirmPassword,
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

      if (!response.ok || data.success === false) {
        throw new Error(
          data.message ||
            "Unable to reset your password."
        );
      }

      setSuccess(
        data.message ||
          "Password reset successfully."
      );

      setNewPassword("");
      setConfirmPassword("");

      setShowNewPassword(false);
      setShowConfirmPassword(false);

      redirectTimer.current = window.setTimeout(() => {
        navigate("/login", {
          replace: true,
        });
      }, 1800);

    } catch (err) {
      setError(
        err.message ||
          "Unable to reset your password."
      );

    } finally {
      requestPending.current = false;
      setLoading(false);
    }
  };

  const fieldsDisabled =
    loading || Boolean(success) || !token;

  /* =====================================================
     RESET PASSWORD PAGE
  ===================================================== */

  return (
    <main className="reset-password-page">

      <section
        className="reset-password-card"
        aria-labelledby="reset-password-title"
      >

        {/* OFFICIAL DEVFOLIO-AI BRAND */}

        <div className="reset-password-brand">

          <Link
            to="/"
            className="reset-password-logo"
            aria-label="DevFolio-AI Home"
          >

            <span
              className="reset-password-logo-symbol"
              aria-hidden="true"
            >
              <BrandLogo
                size={38}
                className="reset-password-official-logo"
              />
            </span>

            <span className="reset-password-brand-text">

              <span className="reset-password-brand-name">
                DevFolio-AI
              </span>

              <span className="reset-password-brand-tagline">
                AI Career Platform
              </span>

            </span>

          </Link>

        </div>

        {/* ACCOUNT SECURITY ICON */}

        <div
          className="reset-password-icon"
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
              x="4"
              y="10"
              width="16"
              height="11"
              rx="2"
            />

            <path d="M8 10V7a4 4 0 0 1 8 0v3" />

            <path d="M12 14v3" />

          </svg>

        </div>

        {/* PAGE HEADING */}

        <span className="reset-password-eyebrow">
          ACCOUNT SECURITY
        </span>

        <h1 id="reset-password-title">
          Create a new password
          <span className="reset-password-period">
            .
          </span>
        </h1>

        <p className="reset-password-subtitle">
          Choose a new password to securely access
          your DevFolio-AI account.
        </p>

        {/* RESET PASSWORD FORM */}

        <form
          onSubmit={handleSubmit}
          className="reset-password-form"
          aria-busy={loading}
        >

          {/* NEW PASSWORD */}

          <div className="reset-password-field">

            <label htmlFor="new-password">
              NEW PASSWORD
            </label>

            <div className="reset-password-input-wrapper">

              <input
                id="new-password"
                name="newPassword"
                type={
                  showNewPassword
                    ? "text"
                    : "password"
                }
                value={newPassword}
                onChange={(event) => {
                  setNewPassword(event.target.value);
                  setError("");
                }}
                placeholder="Enter new password"
                autoComplete="new-password"
                minLength={MIN_PASSWORD_LENGTH}
                aria-describedby="password-requirement"
                required
                disabled={fieldsDisabled}
              />

              <button
                type="button"
                onClick={() =>
                  setShowNewPassword(
                    (previous) => !previous
                  )
                }
                disabled={fieldsDisabled}
                aria-label={
                  showNewPassword
                    ? "Hide new password"
                    : "Show new password"
                }
              >
                {showNewPassword
                  ? "Hide"
                  : "Show"}
              </button>

            </div>

            <small id="password-requirement">
              Minimum {MIN_PASSWORD_LENGTH} characters.
            </small>

          </div>

          {/* CONFIRM NEW PASSWORD */}

          <div className="reset-password-field">

            <label htmlFor="confirm-password">
              CONFIRM NEW PASSWORD
            </label>

            <div className="reset-password-input-wrapper">

              <input
                id="confirm-password"
                name="confirmPassword"
                type={
                  showConfirmPassword
                    ? "text"
                    : "password"
                }
                value={confirmPassword}
                onChange={(event) => {
                  setConfirmPassword(
                    event.target.value
                  );
                  setError("");
                }}
                placeholder="Confirm new password"
                autoComplete="new-password"
                required
                disabled={fieldsDisabled}
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(
                    (previous) => !previous
                  )
                }
                disabled={fieldsDisabled}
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

          {/* ERROR MESSAGE */}

          {error && (
            <div
              className="reset-password-error"
              role="alert"
            >
              {error}
            </div>
          )}

          {/* SUCCESS MESSAGE */}

          {success && (
            <div
              className="reset-password-success"
              role="status"
            >
              {success} Redirecting to login...
            </div>
          )}

          {/* RESET PASSWORD BUTTON */}

          <button
            type="submit"
            className="reset-password-submit"
            disabled={fieldsDisabled}
          >

            {loading ? (
              <>
                <span
                  className="reset-password-spinner"
                  aria-hidden="true"
                />

                Resetting...
              </>
            ) : success ? (
              "Password Updated"
            ) : (
              <>
                Reset Password

                <span aria-hidden="true">
                  →
                </span>
              </>
            )}

          </button>

          {/* INVALID RESET LINK */}

          {!token && (
            <div
              className="reset-password-token-warning"
              role="alert"
            >
              <p>
                This link is missing a reset token.
                Please request a new password reset link.
              </p>

              <Link
                to="/forgot-password"
                className="reset-password-request-link"
              >
                Request a new reset link →
              </Link>

            </div>
          )}

        </form>

        {/* BACK TO LOGIN */}

        <Link
          to="/login"
          className="reset-password-back"
        >
          ← Back to Login
        </Link>

        {/* FOOTER */}

        <p className="reset-password-footer">
          Secure access to your career workspace.
        </p>

        {/* EARLY ACCESS INDICATOR */}

        <div className="reset-password-release">

          <span className="reset-password-release-dot" />

          EARLY ACCESS · V0.1

        </div>

      </section>

    </main>
  );
}

export default ResetPassword;
