
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import {
  FaGlobe,
  FaLink,
  FaTimes,
  FaCheck,
  FaShieldAlt,
  FaArrowRight,
} from "react-icons/fa";

import "./PublishModal.css";

export default function PublishModal({
  open,
  initialValue = false,
  published = false,
  onClose,
  onConfirm,
}) {
  const [searchable, setSearchable] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const dialogRef = useRef(null);
  const lockRef = useRef(false);

  useEffect(() => {
    if (!open) return;

    setSearchable(initialValue === true);
    setError("");
  }, [open, initialValue]);

  useEffect(() => {
    if (!open) return;

    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    dialogRef.current?.focus();

    const handleKey = (event) => {
      if (event.key === "Escape" && !lockRef.current) {
        onClose();
      }

      if (event.key === "Tab") {
        const elements = dialogRef.current?.querySelectorAll(
          'button:not(:disabled), input:not(:disabled), [tabindex="0"]'
        );

        if (!elements?.length) {
          event.preventDefault();
          return;
        }

        const first = elements[0];
        const last = elements[elements.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (
          !event.shiftKey &&
          document.activeElement === last
        ) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKey);
      previousFocus?.focus();
    };
  }, [open, onClose]);

  const handleConfirm = async () => {
    if (lockRef.current) return;

    lockRef.current = true;
    setBusy(true);
    setError("");

    try {
      const result = await onConfirm(searchable);

      if (result === false) {
        setError("Unable to publish. Please check your portfolio and try again.");
        return;
      }

      onClose();
    } catch (err) {
      setError(err.message || "Unable to complete publication.");
    } finally {
      lockRef.current = false;
      setBusy(false);
    }
  };

  if (!open) return null;

  const options = [
    {
      value: false,
      icon: FaLink,
      title: "Anyone with the link",
      description:
        "Share directly with recruiters and companies. Request search engines not to index your portfolio.",
      recommended: true,
    },
    {
      value: true,
      icon: FaGlobe,
      title: "Public & searchable",
      description:
        "Allow Google, Bing and other search engines to discover your portfolio.",
    },
  ];

  return createPortal(
    <div
      className="df-publish-overlay"
      onClick={(event) => {
        if (
          event.target === event.currentTarget &&
          !busy
        ) {
          onClose();
        }
      }}
    >
      <section
        ref={dialogRef}
        className="df-publish-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="df-publish-title"
        tabIndex={-1}
      >
        <header className="df-publish-header">
          <span>DEVFOLIO-AI / PORTFOLIO STUDIO</span>

          <button
            type="button"
            className="df-publish-close"
            onClick={onClose}
            disabled={busy}
            aria-label="Close publish dialog"
          >
            <FaTimes />
          </button>
        </header>

        <div className="df-publish-symbol">
          <FaGlobe />
        </div>

        <h2 id="df-publish-title">
          {published
            ? "Search visibility"
            : "Ready to go live?"}
        </h2>

        <p className="df-publish-description">
          Choose how people discover your portfolio.
        </p>

        <div
          className="df-publish-options"
          role="radiogroup"
          aria-label="Portfolio search visibility"
        >
          {options.map((option) => {
            const Icon = option.icon;
            const selected = searchable === option.value;

            return (
              <label
                key={String(option.value)}
                className={`df-publish-option ${
                  selected ? "is-selected" : ""
                }`}
              >
                <input
                  type="radio"
                  name="df-search-visibility"
                  checked={selected}
                  disabled={busy}
                  onChange={() =>
                    setSearchable(option.value)
                  }
                />

                <span className="df-publish-option-icon">
                  <Icon />
                </span>

                <span className="df-publish-option-copy">
                  <strong>{option.title}</strong>

                  {option.recommended && (
                    <small>DEFAULT OPTION</small>
                  )}

                  <span>{option.description}</span>
                </span>

                <span
                  className="df-publish-radio"
                  aria-hidden="true"
                >
                  {selected && <FaCheck />}
                </span>
              </label>
            );
          })}
        </div>

        <div className="df-publish-privacy">
          <FaShieldAlt />

          <p>
            Both options create a public link. Only publish
            information you are comfortable sharing publicly.
            Search engine indexing is not guaranteed.
          </p>
        </div>

        {error && (
          <p className="df-publish-error" role="alert">
            {error}
          </p>
        )}

        <footer className="df-publish-footer">
          <button
            type="button"
            className="df-publish-cancel"
            disabled={busy}
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            type="button"
            className="df-publish-confirm"
            disabled={busy}
            onClick={handleConfirm}
          >
            {busy
              ? "Saving..."
              : published
                ? "Update Visibility"
                : "Publish Portfolio"}

            {!busy && <FaArrowRight />}
          </button>
        </footer>
      </section>
    </div>,
    document.body
  );
}
