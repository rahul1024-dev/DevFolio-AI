import { useState } from "react";
import { Link } from "react-router-dom";

import {
  FiShield,
  FiFileText,
  FiArrowUpRight,
  FiArrowRight,
} from "react-icons/fi";

import BrandLogo from "../BrandLogo/BrandLogo";

import "./GoogleLegalConsent.css";

function GoogleLegalConsent({
  onAccept,
  onCancel,
  loading = false,
  error = "",
}) {
  const [accepted, setAccepted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!accepted || loading) return;

    onAccept();
  };

  return (
    <section
      className="google-legal-panel"
      aria-labelledby="google-legal-title"
    >
      <div className="google-legal-brand">
        <BrandLogo size={38} />

        <span>DEVFOLIO-AI</span>
      </div>

      <div className="google-legal-heading">
        <span className="google-legal-eyebrow">
          ACCOUNT REGISTRATION
        </span>

        <h2 id="google-legal-title">
          One last step.
        </h2>

        <p>
          Before creating your account, please review
          our legal documents.
        </p>
      </div>

      <div className="google-legal-documents">
        <Link
          to="/terms-of-service"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FiFileText />

          <span>
            <strong>Terms of Service</strong>

            <small>
              Rules for using DevFolio-AI
            </small>
          </span>

          <FiArrowUpRight />
        </Link>

        <Link
          to="/privacy-policy"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FiShield />

          <span>
            <strong>Privacy Policy</strong>

            <small>
              How we handle your information
            </small>
          </span>

          <FiArrowUpRight />
        </Link>
      </div>

      <form onSubmit={handleSubmit}>
        <label
          className={`google-legal-checkbox ${
            accepted ? "is-accepted" : ""
          }`}
        >
          <input
            type="checkbox"
            checked={accepted}
            onChange={(event) =>
              setAccepted(event.target.checked)
            }
            disabled={loading}
            required
          />

          <span>
            I agree to the Terms of Service and
            acknowledge the Privacy Policy.
          </span>
        </label>

        {error && (
          <p
            className="google-legal-error"
            role="alert"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          className="google-legal-submit"
          disabled={!accepted || loading}
        >
          {loading ? (
            <>
              <span className="login-spinner" />

              Creating account...
            </>
          ) : (
            <>
              Create Account & Continue

              <FiArrowRight />
            </>
          )}
        </button>

        <button
          type="button"
          className="google-legal-cancel"
          onClick={onCancel}
          disabled={loading}
        >
          Cancel registration
        </button>
      </form>

      <div className="google-legal-release">
        <span />

        EARLY ACCESS · V0.1
      </div>
    </section>
  );
}

export default GoogleLegalConsent;