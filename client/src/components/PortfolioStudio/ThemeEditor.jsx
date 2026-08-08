import "./ThemeEditor.css";

const themes = [
  {
    id: "professional",
    name: "Professional Blue",
    color: "#38bdf8",
  },
  {
    id: "midnight",
    name: "Midnight",
    color: "#111827",
  },
  {
    id: "purple",
    name: "Purple Neon",
    color: "#8b5cf6",
  },
  {
    id: "emerald",
    name: "Emerald",
    color: "#10b981",
  },
  {
    id: "crimson",
    name: "Crimson",
    color: "#ef4444",
  },
  {
    id: "light",
    name: "Minimal Light",
    color: "#f8fafc",
  },
];

function ThemeEditor({ portfolio, setPortfolio }) {

  const changeTheme = (theme) => {
    setPortfolio({
      ...portfolio,
      theme: theme.id,
    });
  };

  return (
    <div className="theme-editor">

      <h1>🎨 Portfolio Theme</h1>

      <p>
        Choose the appearance of your portfolio.
      </p>

      <div className="theme-grid">

        {themes.map((theme) => (

          <div
            key={theme.id}
            className={`theme-card ${
              portfolio.theme === theme.id ? "active" : ""
            }`}
            onClick={() => changeTheme(theme)}
          >

            <div
              className="theme-color"
              style={{
                background: theme.color,
              }}
            />

            <h3>{theme.name}</h3>

          </div>

        ))}

      </div>

    </div>
  );
}

export default ThemeEditor;