
import {
  Navigate,
  Outlet,
  useLocation,
} from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

import "./ProtectedRoute.css";

/* =====================================================
   DEVFOLIO-AI — ROUTE PROTECTION

   ownerOnly = false:
   All authenticated users can access.

   ownerOnly = true:
   Only verified owner accounts with private
   development permissions can access.
===================================================== */

function ProtectedRoute({ ownerOnly = false }) {
  const location = useLocation();

  const {
    user,
    isAuthenticated,
    loading,
    authError,
    retryAuth,
  } = useAuth();

  /* =====================================================
     SESSION LOADING
  ===================================================== */

  if (loading) {
    return (
      <div className="auth-guard-screen">
        <div className="auth-guard-content">

          <div className="auth-guard-spinner" />

          <h2>DevFolio AI</h2>

          <p>Securing your workspace...</p>

        </div>
      </div>
    );
  }

  /* =====================================================
     TEMPORARY CONNECTION ERROR
  ===================================================== */

  if (authError) {
    return (
      <div className="auth-guard-screen">
        <div className="auth-guard-content">

          <div className="auth-guard-error-icon">
            !
          </div>

          <h2>Connection interrupted</h2>

          <p>
            We couldn't verify your session.
            Please check your connection and try again.
          </p>

          <button
            type="button"
            className="auth-guard-retry"
            onClick={retryAuth}
          >
            Try Again
          </button>

        </div>
      </div>
    );
  }

  /* =====================================================
     UNAUTHENTICATED USER
  ===================================================== */

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  /* =====================================================
     PRIVATE DEVELOPMENT PERMISSIONS

     Permissions are obtained from the authenticated
     user returned by the backend.

     Frontend checks control navigation only.
     Backend middleware remains the security boundary.
  ===================================================== */

  const hasDevelopmentAccess =
    user?.role === "owner" &&
    user?.isOwner === true &&
    user?.emailVerified === true &&
    user?.bypassFeatureRestrictions === true;

  /* =====================================================
     OWNER-ONLY ROUTE PROTECTION

     Regular users cannot open unreleased pages,
     including through manually entered URLs.
  ===================================================== */

  if (ownerOnly && !hasDevelopmentAccess) {
    return (
      <Navigate
        to="/dashboard"
        replace
        state={{
          featureUnavailable: true,
          message:
            "This feature will be available in a future release.",
          attemptedPath: location.pathname,
        }}
      />
    );
  }

  /* =====================================================
     ACCESS GRANTED
  ===================================================== */

  return <Outlet />;
}

export default ProtectedRoute;

