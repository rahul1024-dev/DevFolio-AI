import "./App.css";
import { Routes, Route } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ResumeBuilder from "./pages/ResumeBuilder";
import ViewResume from "./pages/ViewResume";
import EditResume from "./pages/EditResume";
import PortfolioBuilder from "./pages/PortfolioBuilder";
import PortfolioPreview from "./pages/PortfolioPreview";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import AIResumeAnalyzer from "./pages/AIResumeAnalyzer";

// Resume Themes
import ResumePreview from "./ResumeThemes/ResumePreview";

function App() {
  return (
    <Routes>
      {/* Home */}
      <Route path="/" element={<Home />} />

      {/* Authentication */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Resume Builder */}
      <Route path="/resume" element={<ResumeBuilder />} />
      <Route path="/resume-preview" element={<ResumePreview />} />
      <Route path="/resume/:id" element={<ViewResume />} />
      <Route path="/edit/:id" element={<EditResume />} />

      {/* Portfolio Builder */}
      <Route path="/portfolio" element={<PortfolioBuilder />} />
      <Route
        path="/portfolio-preview"
        element={<PortfolioPreview />}
      />

      {/* Dashboard */}
      <Route path="/dashboard" element={<Dashboard />} />

      {/* Profile */}
      <Route path="/profile" element={<Profile />} />

      {/* AI Resume Analyzer */}
      <Route path="/ai-analyzer" element={<AIResumeAnalyzer />} />
    </Routes>
  );
}

export default App;