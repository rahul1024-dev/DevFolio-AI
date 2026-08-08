import Preview from "../components/PortfolioStudio/Preview";

function PortfolioPreview() {
  const portfolio = JSON.parse(localStorage.getItem("portfolioData")) || {};

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#020617",
        display: "flex",
        justifyContent: "center",
        padding: "40px",
      }}
    >
      <Preview portfolio={portfolio} />
    </div>
  );
}

export default PortfolioPreview;