import { useState, useRef } from "react";
import {
  FiAward,
  FiCopy,
  FiArrowUp,
  FiArrowDown,
  FiBriefcase,
  FiCalendar,
  FiCreditCard,
  FiLink,
  FiPlus,
  FiEdit2,
  FiTrash2,
  FiSave,
  FiX,
  FiExternalLink,
} from "react-icons/fi";

import "./CertificatesEditor.css";

const emptyCertificate = {
  name: "",
  issuer: "",
  date: "",
  credentialId: "",
  url: "",
};

function CertificatesEditor({ portfolio, setPortfolio }) {
  const [certificate, setCertificate] = useState({
    ...emptyCertificate,
  });

  const [editingIndex, setEditingIndex] = useState(null);
  const [error, setError] = useState("");
  const formRef = useRef(null);

  const certificates = Array.isArray(portfolio.certificates) ? portfolio.certificates : [];
  const issuerCount = new Set(certificates.map(item => String(item.issuer || "").trim().toLowerCase()).filter(Boolean)).size;


  const handleChange = (e) => {
    const { name, value } = e.target;

    setCertificate((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const resetForm = () => {
    setCertificate({ ...emptyCertificate });
    setEditingIndex(null);
    setError("");
  };

  const isValidUrl = (value) => {
    if (!value.trim()) return true;

    try {
      const url = new URL(value);

      return (
        url.protocol === "https:" ||
        url.protocol === "http:"
      );
    } catch {
      return false;
    }
  };

  const linkedCount = certificates.filter(item => item.url && isValidUrl(item.url)).length;

  const saveCertificate = () => {
    if (!certificate.name.trim()) {
      setError("Please enter the certificate name.");
      return;
    }

    if (!isValidUrl(certificate.url)) {
      setError(
        "Please enter a valid credential URL starting with https:// or http://."
      );
      return;
    }

    const cleanCertificate = {
      ...certificate,
      name: certificate.name.trim(),
      issuer: certificate.issuer.trim(),
      date: certificate.date,
      credentialId: certificate.credentialId.trim(),
      url: certificate.url.trim(),
    };

    setPortfolio((prev) => {
      const updated = [...(prev.certificates || [])];

      if (editingIndex !== null) {
        updated[editingIndex] = { ...updated[editingIndex], ...cleanCertificate };
      } else {
        updated.push(cleanCertificate);
      }

      return {
        ...prev,
        certificates: updated,
      };
    });

    resetForm();
  };

  const editCertificate = (index) => {
    setCertificate({
      ...emptyCertificate,
      ...certificates[index],
    });

    setEditingIndex(index);
    setError("");

    formRef.current?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start",
    });
  };

  const deleteCertificate = (index) => {
    if (!window.confirm("Delete this certificate?")) return;
    setPortfolio((prev) => ({
      ...prev,
      certificates: (prev.certificates || []).filter(
        (_, i) => i !== index
      ),
    }));

    if (editingIndex === index) {
      resetForm();
    } else if (
      editingIndex !== null &&
      editingIndex > index
    ) {
      setEditingIndex(editingIndex - 1);
    }
  };

  const duplicateCertificate = (index) => {
    setPortfolio(prev => {
      const items = [...(prev.certificates || [])];
      const { _id, ...copy } = items[index];
      items.splice(index + 1, 0, copy);
      return { ...prev, certificates: items };
    });
  };

  const moveCertificate = (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= certificates.length) return;
    setPortfolio(prev => {
      const items = [...(prev.certificates || [])];
      [items[index], items[target]] = [items[target], items[index]];
      return { ...prev, certificates: items };
    });
  };

  const formatDate = (date) => {
    if (!date) return "";

    const parsed = new Date(`${date}T00:00:00`);

    if (Number.isNaN(parsed.getTime())) {
      return date;
    }

    return parsed.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="certificates-editor">
      {/* Header */}

      <div className="certificates-editor-header">
        <div className="certificates-header-icon">
          <FiAward />
        </div>

        <div>
          <h1>Certifications</h1>

          <p>
            Highlight your professional certifications,
            courses, and verified achievements.
          </p>
        </div>
      </div>

      <div className="certificates-stats">
        {[[certificates.length, "Certificates"], [issuerCount, "Issuing organizations"], [linkedCount, "Credential links"]].map(([count, label]) => (
          <div key={label}><strong>{String(count).padStart(2, "0")}</strong><span>{label}</span></div>
        ))}
      </div>

      {/* Certificate Form */}

      <div
        className="certificates-editor-card"
        ref={formRef}
      >
        <div className="certificates-section-title">
          <div>
            <h2>
              {editingIndex !== null
                ? "Edit Certificate"
                : "Add Certificate"}
            </h2>

            <p>
              Add your certification details and
              credential verification link.
            </p>
          </div>

          <span className="certificates-count">
            {certificates.length} Added
          </span>
        </div>

        <div className="certificates-suggestions">
          <small>Quick issuer suggestions</small>
          <div>{["Google", "Microsoft", "Coursera", "Udemy", "IBM", "AWS", "NPTEL", "Cisco"].map(issuer => (
            <button key={issuer} type="button" onClick={() => { setCertificate(prev => ({ ...prev, issuer })); setError(""); }}>{issuer}</button>
          ))}</div>
        </div>
        <div className="certificates-form">
          {/* Certificate Name */}

          <div className="certificates-field">
            <label htmlFor="certificate-name">
              Certificate Name *
            </label>

            <div className="certificates-input-wrapper">
              <FiAward className="certificates-input-icon" aria-hidden="true" />

              <input
                id="certificate-name"
                type="text"
                name="name"
                placeholder="e.g. Full Stack Web Development"
                value={certificate.name}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Issuing Organization */}

          <div className="certificates-field">
            <label htmlFor="certificate-issuer">
              Issuing Organization
            </label>

            <div className="certificates-input-wrapper">
              <FiBriefcase className="certificates-input-icon" aria-hidden="true" />

              <input
                id="certificate-issuer"
                type="text"
                name="issuer"
                placeholder="e.g. Coursera, Google, Microsoft"
                value={certificate.issuer}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Issue Date */}

          <div className="certificates-field">
            <label htmlFor="certificate-date">
              Issue Date
            </label>

            <div className="certificates-input-wrapper">
              <FiCalendar className="certificates-input-icon" aria-hidden="true" />

              <input
                id="certificate-date"
                type="date"
                name="date"
                value={certificate.date}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Credential ID */}

          <div className="certificates-field">
            <label htmlFor="certificate-credentialId">
              Credential ID
            </label>

            <div className="certificates-input-wrapper">
              <FiCreditCard className="certificates-input-icon" aria-hidden="true" />

              <input
                id="certificate-credentialId"
                type="text"
                name="credentialId"
                placeholder="e.g. CERT-123456"
                value={certificate.credentialId}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Credential URL */}

          <div className="certificates-field certificates-full-width">
            <label htmlFor="certificate-url">
              Credential URL
            </label>

            <div className="certificates-input-wrapper">
              <FiLink className="certificates-input-icon" aria-hidden="true" />

              <input
                id="certificate-url"
                type="url"
                name="url"
                placeholder="https://example.com/verify/certificate"
                value={certificate.url}
                onChange={handleChange}
              />
            </div>

            <small className="certificates-field-hint">
              Add a verification link so recruiters
              can view your certificate.
            </small>
          </div>
        </div>

        {error && (
          <p className="certificates-error" role="alert">
            {error}
          </p>
        )}

        <div className="certificates-form-actions">
          <button
            type="button"
            className="certificates-save-btn"
            onClick={saveCertificate}
          >
            {editingIndex !== null ? (
              <>
                <FiSave />
                Save Changes
              </>
            ) : (
              <>
                <FiPlus />
                Add Certificate
              </>
            )}
          </button>

          {editingIndex !== null && (
            <button
              type="button"
              className="certificates-cancel-btn"
              onClick={resetForm}
            >
              <FiX />
              Cancel
            </button>
          )}
        </div>
      </div>

      <p className="certificates-field-hint">After adding certificates, use the portfolio builder’s Save Changes or Save Draft button to save them to the database.</p>

      {/* Certificates List */}

      <div className="certificates-list-section">
        <div className="certificates-list-header">
          <div>
            <h2>Your Certifications</h2>

            <p>
              Review and manage your professional
              certifications.
            </p>
          </div>

          <span className="certificates-count">
            {certificates.length} Total
          </span>
        </div>

        {certificates.length === 0 ? (
          <div className="certificates-empty">
            <FiAward className="certificates-empty-icon" />

            <h3>No certificates added yet</h3>

            <p>
              Add certifications, completed courses,
              and professional achievements to
              strengthen your portfolio.
            </p>
          </div>
        ) : (
          <div className="certificate-list">
            {certificates.map((item, index) => (
              <div
                className="certificate-card"
                key={item._id || index}
              >
                <div className="certificate-card-top">
                  <div className="certificate-card-heading">
                    <div className="certificate-card-icon">
                      <FiAward />
                    </div>

                    <div>
                      <h3>{item.name}</h3>

                      {item.issuer && (
                        <h4>{item.issuer}</h4>
                      )}
                    </div>
                  </div>

                  <div className="certificate-card-actions">
                    <button type="button" className="certificate-edit-btn" disabled={editingIndex !== null} onClick={() => duplicateCertificate(index)}><FiCopy /> Duplicate</button>
                    <button type="button" className="certificate-edit-btn" aria-label="Move certificate up" disabled={editingIndex !== null || index === 0} onClick={() => moveCertificate(index, -1)}><FiArrowUp /></button>
                    <button type="button" className="certificate-edit-btn" aria-label="Move certificate down" disabled={editingIndex !== null || index === certificates.length - 1} onClick={() => moveCertificate(index, 1)}><FiArrowDown /></button>
                    <button
                      type="button"
                      className="certificate-edit-btn"
                      onClick={() =>
                        editCertificate(index)
                      }
                    >
                      <FiEdit2 />
                      Edit
                    </button>

                    <button
                      type="button"
                      className="certificate-delete-btn"
                      onClick={() =>
                        deleteCertificate(index)
                      }
                    >
                      <FiTrash2 />
                      Delete
                    </button>
                  </div>
                </div>

                <div className="certificate-card-meta">
                  {item.date && (
                    <span>
                      <FiCalendar />
                      Issued: {formatDate(item.date)}
                    </span>
                  )}

                  {item.credentialId && (
                    <span>
                      <FiCreditCard />
                      ID: {item.credentialId}
                    </span>
                  )}
                </div>

                {item.url && isValidUrl(item.url) && (
                  <div className="certificate-card-links">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FiLink />
                      View Credential
                      <FiExternalLink />
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default CertificatesEditor;

