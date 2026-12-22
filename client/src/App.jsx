
import "./App.css";
import SEO from "./components/SEO/SEO";

import { lazy, Suspense } from "react";

import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// =====================================================
// AUTHENTICATION
// =====================================================

import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";

// =====================================================
// HOMEPAGE — IMMEDIATE LOADING
// =====================================================

import Home from "./pages/Home";

// =====================================================
// AUTHENTICATION — LAZY LOADING
// =====================================================

const Login = lazy(() => import("./pages/Login"));

const Signup = lazy(() => import("./pages/Signup"));

const ForgotPassword = lazy(() =>
  import("./pages/ForgotPassword")
);

const ResetPassword = lazy(() =>
  import("./pages/ResetPassword")
);

const VerifyEmail = lazy(() =>
  import("./pages/Auth/VerifyEmail")
);

// =====================================================
// PUBLIC LEGAL PAGES
// =====================================================

const PrivacyPolicy = lazy(() =>
  import("./pages/Legal/PrivacyPolicy")
);

const TermsOfService = lazy(() =>
  import("./pages/Legal/TermsOfService")
);

const CookiePolicy = lazy(() =>
  import("./pages/Legal/CookiePolicy")
);

const DataDeletion = lazy(() =>
  import("./pages/Legal/DataDeletion")
);

// =====================================================
// RESUME
// =====================================================

const ResumeBuilder = lazy(() =>
  import("./pages/ResumeBuilder")
);

const EditResume = lazy(() =>
  import("./pages/EditResume")
);

const MyResumes = lazy(() =>
  import("./pages/MyResumes")
);

const ResumePreview = lazy(() =>
  import("./components/ResumeThemes/ResumePreview")
);

// =====================================================
// PORTFOLIO
// =====================================================

const PortfolioBuilder = lazy(() =>
  import("./pages/PortfolioBuilder")
);

const PortfolioPreview = lazy(() =>
  import("./pages/PortfolioPreview")
);

const PublicPortfolio = lazy(() =>
  import("./pages/PublicPortfolio")
);

const MyPortfolios = lazy(() =>
  import("./pages/MyPortfolios")
);

// =====================================================
// DASHBOARD / PROFILE
// =====================================================

const Dashboard = lazy(() =>
  import("./pages/Dashboard")
);

const Profile = lazy(() =>
  import("./pages/Profile")
);

const AIResumeAnalyzer = lazy(() =>
  import("./pages/AIResumeAnalyzer")
);

// =====================================================
// CAREER ROADMAP
// =====================================================

const CareerRoadmap = lazy(() =>
  import("./pages/CareerRoadmap")
);

// =====================================================
// CAREER PREPARATION
// =====================================================

const CareerPreparation = lazy(() =>
  import("./pages/CareerPreparation")
);

const CareerExperience = lazy(() =>
  import("./pages/CareerExperience")
);

const CareerRoleSelection = lazy(() =>
  import("./pages/CareerRoleSelection")
);

// =====================================================
// INTERVIEW PREPARATION
// =====================================================

const InterviewPreparationMethod = lazy(() =>
  import("./pages/InterviewPreparationMethod")
);

const InterviewTypes = lazy(() =>
  import("./pages/InterviewTypes")
);

const InterviewPractice = lazy(() =>
  import("./pages/InterviewPractice")
);

const QuestionBankPreparation = lazy(() =>
  import("./pages/QuestionBankPreparation")
);

const InterviewResults = lazy(() =>
  import("./pages/InterviewResults")
);

// =====================================================
// GROUP DISCUSSION
// =====================================================

const GroupDiscussion = lazy(() =>
  import("./pages/GroupDiscussion")
);

// =====================================================
// PREMIUM PAGE LOADER
// =====================================================

function PageLoader() {
  return (
    <div
      className="df-route-loader"
      role="status"
      aria-live="polite"
    >
      <div className="df-route-loader-content">

        <div
          className="df-route-loader-brand"
          aria-hidden="true"
        >
          DevFolio<span>AI</span>
        </div>

        <div
          className="df-route-loader-track"
          aria-hidden="true"
        >
          <div className="df-route-loader-progress" />
        </div>

        <p>Loading page...</p>

      </div>
    </div>
  );
}

// =====================================================
// APPLICATION ROUTES
// =====================================================

function AppContent() {
  return (
    <Suspense fallback={<PageLoader />}>

      <Routes>

        {/* PUBLIC WEBSITE */}

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/home"
          element={<Navigate to="/" replace />}
        />

        {/* PUBLIC AUTHENTICATION */}

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/signup"
          element={<Signup />}
        />

        {/* EMAIL VERIFICATION */}

        <Route
          path="/verify-email"
          element={<VerifyEmail />}
        />

        {/* PASSWORD RECOVERY */}

        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />

        <Route
          path="/reset-password"
          element={<ResetPassword />}
        />

        {/* PUBLIC LEGAL PAGES */}

        <Route
          path="/privacy-policy"
          element={<PrivacyPolicy />}
        />

        <Route
          path="/terms-of-service"
          element={<TermsOfService />}
        />

        <Route
          path="/cookie-policy"
          element={<CookiePolicy />}
        />

        <Route
          path="/data-deletion"
          element={<DataDeletion />}
        />

        {/* PUBLIC PORTFOLIOS */}

        <Route
          path="/portfolio/:username"
          element={<PublicPortfolio />}
        />

        {/* ===========================================
            EARLY ACCESS V0.1
            AUTHENTICATED USERS
        =========================================== */}

        <Route element={<ProtectedRoute />}>

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          <Route
            path="/profile"
            element={<Profile />}
          />

          <Route
            path="/portfolio"
            element={<PortfolioBuilder />}
          />

          <Route
            path="/portfolio-preview"
            element={<PortfolioPreview />}
          />

          <Route
            path="/my-portfolios"
            element={<MyPortfolios />}
          />

        </Route>

        {/* ===========================================
            PRIVATE DEVELOPMENT
            VERIFIED OWNER ACCOUNTS ONLY
        =========================================== */}

        <Route element={<ProtectedRoute ownerOnly />}>

          {/* AI RESUME BUILDER */}

          <Route
            path="/resume"
            element={<ResumeBuilder />}
          />

          <Route
            path="/resume-preview"
            element={<ResumePreview />}
          />

          <Route
            path="/edit/:id"
            element={<EditResume />}
          />

          <Route
            path="/my-resumes"
            element={<MyResumes />}
          />

          {/* LEGACY RESUME ROUTE */}

          <Route
            path="/resume/:id"
            element={
              <Navigate
                to="/my-resumes"
                replace
              />
            }
          />

          {/* AI RESUME ANALYZER */}

          <Route
            path="/ai-analyzer"
            element={<AIResumeAnalyzer />}
          />

          {/* CAREER ROADMAP */}

          <Route
            path="/career-roadmap"
            element={<CareerRoadmap />}
          />

          {/* CAREER PREPARATION */}

          <Route
            path="/career-preparation"
            element={<CareerPreparation />}
          />

          <Route
            path="/career-preparation/:type"
            element={<CareerExperience />}
          />

          <Route
            path="/career-preparation/:type/role"
            element={<CareerRoleSelection />}
          />

          {/* INTERVIEW PREPARATION */}

          <Route
            path="/career-preparation/interview/method"
            element={<InterviewPreparationMethod />}
          />

          <Route
            path="/career-preparation/interview/types"
            element={<InterviewTypes />}
          />

          {/* LEGACY INTERVIEW ROUTE */}

          <Route
            path="/career-preparation/interview/prepare"
            element={<InterviewTypes />}
          />

          <Route
            path="/career-preparation/interview/practice"
            element={<InterviewPractice />}
          />

          <Route
            path="/career-preparation/interview/question-bank"
            element={<QuestionBankPreparation />}
          />

          <Route
            path="/career-preparation/interview/results"
            element={<InterviewResults />}
          />

          {/* AI GROUP DISCUSSION */}

          <Route
            path="/group-discussion"
            element={<GroupDiscussion />}
          />

        </Route>

        {/* FALLBACK ROUTE */}

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>

    </Suspense>
  );
}

// =====================================================
// ROOT APPLICATION
// =====================================================

function App() {
  return (
    <AuthProvider>
      <SEO />
      <AppContent />
    </AuthProvider>
  );
}

export default App;
