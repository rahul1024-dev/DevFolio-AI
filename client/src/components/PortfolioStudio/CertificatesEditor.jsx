import { useState } from "react";
import "./CertificatesEditor.css";

function CertificatesEditor({ portfolio, setPortfolio }) {
  const [certificate, setCertificate] = useState({
    name: "",
    issuer: "",
    date: "",
    credentialId: "",
    url: "",
  });

  const handleChange = (e) => {
    setCertificate({
      ...certificate,
      [e.target.name]: e.target.value,
    });
  };

  const addCertificate = () => {
    if (!certificate.name.trim()) return;

    setPortfolio({
      ...portfolio,
      certificates: [...portfolio.certificates, certificate],
    });

    setCertificate({
      name: "",
      issuer: "",
      date: "",
      credentialId: "",
      url: "",
    });
  };

  const deleteCertificate = (index) => {
    const updated = [...portfolio.certificates];
    updated.splice(index, 1);

    setPortfolio({
      ...portfolio,
      certificates: updated,
    });
  };

  return (
    <div className="certificates-editor">

      <h1>🏆 Certificates</h1>

      <input
        type="text"
        name="name"
        placeholder="Certificate Name"
        value={certificate.name}
        onChange={handleChange}
      />

      <input
        type="text"
        name="issuer"
        placeholder="Issuing Organization"
        value={certificate.issuer}
        onChange={handleChange}
      />

      <input
        type="date"
        name="date"
        value={certificate.date}
        onChange={handleChange}
      />

      <input
        type="text"
        name="credentialId"
        placeholder="Credential ID (Optional)"
        value={certificate.credentialId}
        onChange={handleChange}
      />

      <input
        type="url"
        name="url"
        placeholder="Credential URL"
        value={certificate.url}
        onChange={handleChange}
      />

      <button onClick={addCertificate}>
        Add Certificate
      </button>

      <div className="certificate-list">

        {portfolio.certificates.length === 0 ? (

          <p className="empty-certificate">
            No certificates added yet.
          </p>

        ) : (

          portfolio.certificates.map((item, index) => (

            <div className="certificate-card" key={index}>

              <h3>{item.name}</h3>

              <p>
                <strong>Organization:</strong> {item.issuer}
              </p>

              <p>
                <strong>Date:</strong> {item.date}
              </p>

              {item.credentialId && (
                <p>
                  <strong>ID:</strong> {item.credentialId}
                </p>
              )}

              {item.url && (
                <p>
                  <strong>URL:</strong> {item.url}
                </p>
              )}

              <button
                className="delete-btn"
                onClick={() => deleteCertificate(index)}
              >
                Delete Certificate
              </button>

            </div>

          ))

        )}

      </div>

    </div>
  );
}

export default CertificatesEditor;