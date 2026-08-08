import "./SocialLinksEditor.css";

function SocialLinksEditor({ portfolio, setPortfolio }) {

  const handleChange = (e) => {
    setPortfolio({
      ...portfolio,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="social-editor">

      <h1>🌐 Social Links</h1>

      <input
        type="text"
        name="github"
        placeholder="GitHub Profile"
        value={portfolio.github}
        onChange={handleChange}
      />

      <input
        type="text"
        name="linkedin"
        placeholder="LinkedIn Profile"
        value={portfolio.linkedin}
        onChange={handleChange}
      />

      <input
        type="text"
        name="website"
        placeholder="Portfolio Website"
        value={portfolio.website}
        onChange={handleChange}
      />

      <input
        type="text"
        name="leetcode"
        placeholder="LeetCode Profile"
        value={portfolio.leetcode || ""}
        onChange={handleChange}
      />

      <input
        type="text"
        name="hackerrank"
        placeholder="HackerRank Profile"
        value={portfolio.hackerrank || ""}
        onChange={handleChange}
      />

      <input
        type="text"
        name="codechef"
        placeholder="CodeChef Profile"
        value={portfolio.codechef || ""}
        onChange={handleChange}
      />

      <input
        type="text"
        name="codeforces"
        placeholder="Codeforces Profile"
        value={portfolio.codeforces || ""}
        onChange={handleChange}
      />

      <input
        type="text"
        name="twitter"
        placeholder="Twitter / X"
        value={portfolio.twitter || ""}
        onChange={handleChange}
      />

      <input
        type="text"
        name="instagram"
        placeholder="Instagram (Optional)"
        value={portfolio.instagram || ""}
        onChange={handleChange}
      />

    </div>
  );
}

export default SocialLinksEditor;