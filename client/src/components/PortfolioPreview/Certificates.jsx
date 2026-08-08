import "./Certificates.css";

function Certificates({ portfolio, setPortfolio }) {

  const handleChange = (e) => {
    setPortfolio({
      ...portfolio,
      certificate: {
        ...portfolio.certificate,
        [e.target.name]: e.target.value,
      },
    });
  };

  return (
    <div className="certificates-editor">

      <h1>🏆 Certificates</h1>

      <div className="certificate-form">

        <input
          type="text"
          name="name"
          placeholder="Certificate Name"
          value={portfolio.certificate?.name || ""}
          onChange={handleChange}
        />

        <input
          type="text"
          name="organization"
          placeholder="Issuing Organization"
          value={portfolio.certificate?.organization || ""}
          onChange={handleChange}
        />

        <input
          type="date"
          name="issueDate"
          value={portfolio.certificate?.issueDate || ""}
          onChange={handleChange}
        />

        <input
          type="text"
          name="credentialId"
          placeholder="Credential ID (Optional)"
          value={portfolio.certificate?.credentialId || ""}
          onChange={handleChange}
        />

        <input
          type="url"
          name="credentialUrl"
          placeholder="Credential URL"
          value={portfolio.certificate?.credentialUrl || ""}
          onChange={handleChange}
        />

        <button className="add-btn">
          + Add Certificate
        </button>

      </div>

    </div>
  );
}

export default Certificates;