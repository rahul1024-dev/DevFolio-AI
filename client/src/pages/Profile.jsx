
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { api, logoutUser } from "../api/apiClient";

import "./Profile.css";

/* =====================================================
   WORKSPACE ICONS
===================================================== */

const icons = {
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
    </>
  ),

  lock: (
    <>
      <rect x="4" y="10" width="16" height="12" rx="3" />
      <path d="M8 10V6a4 4 0 0 1 8 0v4" />
      <path d="M12 15v3" />
    </>
  ),

  portfolio: (
    <>
      <rect x="3" y="6" width="18" height="15" rx="2" />
      <path d="M8 6V3h8v3M3 12h18M10 12v2h4v-2" />
    </>
  ),

  document: (
    <>
      <path d="M6 3h8l5 5v13H6z" />
      <path d="M14 3v6h5M9 13h7M9 17h7" />
    </>
  ),

  shield: (
    <>
      <path d="M12 3 3 7v5c0 5 4 8 9 10 5-2 9-5 9-10V7z" />
      <path d="m8 12 3 3 5-6" />
    </>
  ),

  logout: (
    <path d="M10 3H4v18h6M9 12h12M17 8l4 4-4 4" />
  ),

  arrow: <path d="m9 18 6-6-6-6" />,

  check: <path d="m5 12 4 4L19 6" />,

  warning: (
    <>
      <path d="m12 3 10 18H2z" />
      <path d="M12 9v5M12 17h.01" />
    </>
  ),

  close: <path d="m6 6 12 12M18 6 6 18" />,

  dashboard: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </>
  ),

  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
};

function Icon({ name, size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
}

/* =====================================================
   PASSWORD INPUT
===================================================== */

function PasswordInput({
  id,
  label,
  value,
  onChange,
  disabled,
  autoComplete = "current-password",
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="ps-field">
      <label htmlFor={id}>{label}</label>

      <div className="ps-password-input">
        <input
          id={id}
          type={visible ? "text" : "password"}
          value={value}
          onChange={(event) =>
            onChange(event.target.value)
          }
          disabled={disabled}
          autoComplete={autoComplete}
          placeholder={label}
          maxLength={72}
          required
        />

        <button
          type="button"
          disabled={disabled}
          onClick={() =>
            setVisible((previous) => !previous)
          }
          aria-label={`${visible ? "Hide" : "Show"} ${label}`}
        >
          {visible ? "Hide" : "Show"}
        </button>
      </div>
    </div>
  );
}

/* =====================================================
   SETTINGS ROW
===================================================== */

function SettingsRow({
  icon,
  title,
  description,
  children,
}) {
  return (
    <div className="ps-settings-row">
      <div className="ps-row-icon">
        <Icon name={icon} />
      </div>

      <div className="ps-row-content">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>

      <div className="ps-row-action">
        {children}
      </div>
    </div>
  );
}

/* =====================================================
   COUNTDOWN HELPER
===================================================== */

function formatCountdown(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remaining = seconds % 60;

  return `${minutes}:${String(remaining).padStart(2, "0")}`;
}

function getDuration(value, fallback) {
  const duration = Number(value);

  return Number.isFinite(duration) && duration > 0
    ? duration
    : fallback;
}

/* =====================================================
   PROFILE PAGE
===================================================== */

function Profile() {
  const navigate = useNavigate();

  /* ACCOUNT INFORMATION */

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);

  /* PASSWORD MANAGEMENT */

  const [showPasswordSection, setShowPasswordSection] =
    useState(false);

  const [currentPassword, setCurrentPassword] =
    useState("");

  const [newPassword, setNewPassword] =
    useState("");

  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [passwordLoading, setPasswordLoading] =
    useState(false);

  const [passwordError, setPasswordError] =
    useState("");

  const [passwordSuccess, setPasswordSuccess] =
    useState("");

  const [forgotLoading, setForgotLoading] =
    useState(false);

  /* ACCOUNT DELETION */

  const [showDeleteModal, setShowDeleteModal] =
    useState(false);

  const [deleteStep, setDeleteStep] =
    useState("request");

  const [deleteOTP, setDeleteOTP] =
    useState("");

  const [deletionToken, setDeletionToken] =
    useState("");

  const [deleteConfirmation, setDeleteConfirmation] =
    useState("");

  const [deleteLoading, setDeleteLoading] =
    useState(false);

  const [deleteError, setDeleteError] =
    useState("");

  const [deleteSuccess, setDeleteSuccess] =
    useState("");

  /* OTP AND AUTHORIZATION TIMERS */

  const [otpExpiresAt, setOtpExpiresAt] =
    useState(0);

  const [resendAvailableAt, setResendAvailableAt] =
    useState(0);

  const [tokenExpiresAt, setTokenExpiresAt] =
    useState(0);

  const [clock, setClock] =
    useState(Date.now());

  /* REFERENCES */

  const deleteDialogRef = useRef(null);
  const deleteButtonRef = useRef(null);
  const otpInputRef = useRef(null);
  const confirmationInputRef = useRef(null);

  const deleteRequestRef = useRef(false);
  const passwordRequestRef = useRef(false);

  /* ACCOUNT PERMISSIONS */

  const hasPassword = user?.hasPassword === true;

  const isOwner =
    user?.emailVerified === true &&
    user?.isOwner === true &&
    user?.bypassFeatureRestrictions === true;

  /* COUNTDOWN VALUES */

  const otpRemaining = Math.max(
    0,
    Math.ceil((otpExpiresAt - clock) / 1000)
  );

  const resendRemaining = Math.max(
    0,
    Math.ceil((resendAvailableAt - clock) / 1000)
  );

  const tokenRemaining = Math.max(
    0,
    Math.ceil((tokenExpiresAt - clock) / 1000)
  );

  /* =====================================================
     LOAD AUTHENTICATED PROFILE
  ===================================================== */

  useEffect(() => {
    let active = true;

    async function loadProfile() {
      try {
        const data = await api.get("/api/auth/me");

        const account = data?.user || data?.data;

        if (!account?.email) {
          throw new Error(
            "Unable to load account information."
          );
        }

        if (active) {
          setUser(account);
          setLoadError("");
        }
      } catch (error) {
        if (!active) return;

        if (error.status === 401) {
          navigate("/login", {
            replace: true,
          });

          return;
        }

        setLoadError(
          error.message ||
            "Unable to load your profile."
        );
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadProfile();

    return () => {
      active = false;
    };
  }, [navigate]);

  /* =====================================================
     SECURE LOGOUT
  ===================================================== */

  const handleLogout = async () => {
    if (loggingOut) return;

    try {
      setLoggingOut(true);

      await logoutUser();

      navigate("/login", {
        replace: true,
      });
    } catch {
      setLoadError(
        "Unable to complete logout. Please try again."
      );
    } finally {
      setLoggingOut(false);
    }
  };

  /* =====================================================
     PASSWORD MANAGEMENT
  ===================================================== */

  const resetPasswordForm = () => {
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setPasswordError("");
    setPasswordSuccess("");
  };

  const togglePasswordSection = () => {
    if (passwordLoading || forgotLoading) return;

    resetPasswordForm();

    setShowPasswordSection(
      (previous) => !previous
    );
  };

  const handlePasswordSubmit = async (event) => {
    event.preventDefault();

    if (passwordRequestRef.current) return;

    setPasswordError("");
    setPasswordSuccess("");

    if (
      hasPassword &&
      !currentPassword.trim()
    ) {
      setPasswordError(
        "Enter your current password."
      );

      return;
    }

    if (
      hasPassword &&
      new TextEncoder().encode(currentPassword).length > 72
    ) {
      setPasswordError(
        "Current password is invalid."
      );

      return;
    }

    if (
      newPassword.length < 8 ||
      !newPassword.trim()
    ) {
      setPasswordError(
        "Password must contain at least 8 characters."
      );

      return;
    }

    if (
      new TextEncoder().encode(newPassword).length > 72
    ) {
      setPasswordError(
        "Password must not exceed 72 UTF-8 bytes."
      );

      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError(
        "Passwords do not match."
      );

      return;
    }

    if (
      hasPassword &&
      currentPassword === newPassword
    ) {
      setPasswordError(
        "Choose a password different from your current password."
      );

      return;
    }

    passwordRequestRef.current = true;
    setPasswordLoading(true);

    try {
      const endpoint = hasPassword
        ? "/api/auth/change-password"
        : "/api/auth/set-password";

      const payload = hasPassword
        ? {
            currentPassword,
            newPassword,
            confirmPassword,
          }
        : {
            newPassword,
            confirmPassword,
          };

      await api.put(endpoint, payload);

      resetPasswordForm();

      await logoutUser();

      navigate("/login", {
        replace: true,
        state: {
          message:
            "Password updated successfully. Please sign in again.",
        },
      });
    } catch (error) {
      setPasswordError(
        error.message ||
          "Unable to update your password."
      );
    } finally {
      passwordRequestRef.current = false;
      setPasswordLoading(false);
    }
  };

  /* =====================================================
     FORGOT PASSWORD
  ===================================================== */

  const handleForgotPassword = async () => {
    if (forgotLoading || !user?.email) return;

    setPasswordError("");
    setPasswordSuccess("");
    setForgotLoading(true);

    try {
      const data = await api.post(
        "/api/auth/forgot-password",
        {
          email: user.email,
        },
        false
      );

      setPasswordSuccess(
        data.message ||
          "If eligible, a password reset link will be sent to your email."
      );
    } catch (error) {
      setPasswordError(
        error.message ||
          "Unable to request a reset link."
      );
    } finally {
      setForgotLoading(false);
    }
  };

  /* =====================================================
     RESET ACCOUNT DELETION STATE
  ===================================================== */

  const resetDeletionState = () => {
    setDeleteStep("request");
    setDeleteOTP("");
    setDeletionToken("");
    setDeleteConfirmation("");
    setDeleteError("");
    setDeleteSuccess("");
    setOtpExpiresAt(0);
    setTokenExpiresAt(0);
    setClock(Date.now());
  };

  /* =====================================================
     OPEN ACCOUNT DELETION MODAL
  ===================================================== */

  const openDeleteModal = () => {
    if (
      deleteRequestRef.current ||
      passwordRequestRef.current ||
      forgotLoading ||
      loggingOut
    ) {
      return;
    }

    resetDeletionState();
    setShowDeleteModal(true);
  };

  /* =====================================================
     CLOSE ACCOUNT DELETION MODAL
  ===================================================== */

  const closeDeleteModal = () => {
    if (deleteRequestRef.current) return;

    setShowDeleteModal(false);
    resetDeletionState();
  };

  /* =====================================================
     MODAL ACCESSIBILITY
  ===================================================== */

  useEffect(() => {
    if (!showDeleteModal) return;

    const dialog = deleteDialogRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow =
        previousOverflow;

      if (dialog?.open) {
        dialog.close();
      }

      deleteButtonRef.current?.focus();
    };
  }, [showDeleteModal]);

  /* =====================================================
     OTP AND TOKEN COUNTDOWN
  ===================================================== */

  useEffect(() => {
    if (!showDeleteModal) return;

    setClock(Date.now());

    const timer = window.setInterval(() => {
      setClock(Date.now());
    }, 1000);

    return () => {
      window.clearInterval(timer);
    };
  }, [showDeleteModal]);

  /* =====================================================
     FOCUS CURRENT STEP INPUT
  ===================================================== */

  useEffect(() => {
    if (!showDeleteModal || deleteLoading) return;

    if (deleteStep === "verify") {
      otpInputRef.current?.focus();
    }

    if (deleteStep === "confirm") {
      confirmationInputRef.current?.focus();
    }
  }, [
    showDeleteModal,
    deleteStep,
    deleteLoading,
  ]);

  /* =====================================================
     HANDLE SERVER RETRY LIMIT
  ===================================================== */

  const applyDeletionRetryLimit = (error) => {
    const retryAfter = Number(
      error?.data?.retryAfter ||
      error?.retryAfter ||
      0
    );

    if (
      Number.isFinite(retryAfter) &&
      retryAfter > 0
    ) {
      setClock(Date.now());

      setResendAvailableAt((previous) =>
        Math.max(
          previous,
          Date.now() + retryAfter * 1000
        )
      );
    }
  };

  /* =====================================================
     STEP 1 — REQUEST ACCOUNT DELETION OTP
  ===================================================== */

  const handleRequestDeletionOTP = async () => {
    if (deleteRequestRef.current) return;

    if (Date.now() < resendAvailableAt) {
      return;
    }

    if (user?.emailVerified !== true) {
      setDeleteError(
        "Please verify your email address before requesting account deletion."
      );

      return;
    }

    deleteRequestRef.current = true;

    setDeleteLoading(true);
    setDeleteError("");
    setDeleteSuccess("");

    try {
      const data = await api.post(
        "/api/auth/delete-account/request-otp",
        {}
      );

      if (
        data?.success !== true ||
        data?.otpSent !== true
      ) {
        throw new Error(
          "Unable to confirm that the verification code was sent."
        );
      }

      const now = Date.now();

      const expiresIn = getDuration(
        data.expiresIn,
        300
      );

      const resendAfter = getDuration(
        data.resendAfter,
        60
      );

      setClock(now);

      setOtpExpiresAt(
        now + expiresIn * 1000
      );

      setResendAvailableAt(
        now + resendAfter * 1000
      );

      setDeleteOTP("");
      setDeletionToken("");
      setTokenExpiresAt(0);
      setDeleteConfirmation("");

      setDeleteStep("verify");

      setDeleteSuccess(
        "Verification code sent to your registered email."
      );
    } catch (error) {
      applyDeletionRetryLimit(error);

      setDeleteError(
        error.message ||
          "Unable to send verification code. Please try again."
      );
    } finally {
      deleteRequestRef.current = false;
      setDeleteLoading(false);
    }
  };

  /* =====================================================
     STEP 2 — VERIFY ACCOUNT DELETION OTP
  ===================================================== */

  const handleVerifyDeletionOTP = async () => {
    if (deleteRequestRef.current) return;

    setDeleteError("");
    setDeleteSuccess("");

    if (!/^\d{6}$/.test(deleteOTP)) {
      setDeleteError(
        "Enter a valid six-digit verification code."
      );

      return;
    }

    if (Date.now() >= otpExpiresAt) {
      setDeleteError(
        "Your verification code has expired. Request a new code."
      );

      return;
    }

    deleteRequestRef.current = true;
    setDeleteLoading(true);

    try {
      const data = await api.post(
        "/api/auth/delete-account/verify-otp",
        {
          otp: deleteOTP,
        }
      );

      if (
        data?.success !== true ||
        data?.otpVerified !== true ||
        typeof data.deletionToken !== "string" ||
        !/^[a-f0-9]{64}$/.test(data.deletionToken)
      ) {
        throw new Error(
          "Account deletion verification failed."
        );
      }

      const now = Date.now();

      const expiresIn = getDuration(
        data.expiresIn,
        300
      );

      setClock(now);

      /* KEEP TOKEN ONLY IN REACT STATE */

      setDeletionToken(
        data.deletionToken
      );

      setTokenExpiresAt(
        now + expiresIn * 1000
      );

      setDeleteOTP("");
      setDeleteConfirmation("");
      setOtpExpiresAt(0);

      setDeleteStep("confirm");

      setDeleteSuccess(
        "Identity verified successfully."
      );
    } catch (error) {
      setDeleteOTP("");

      const code =
        error?.code ||
        error?.data?.code;

      if (
        code === "DELETION_OTP_EXPIRED" ||
        code === "DELETION_OTP_ATTEMPTS_EXCEEDED"
      ) {
        setOtpExpiresAt(0);
      }

      setDeleteError(
        error.message ||
          "Unable to verify your code."
      );
    } finally {
      deleteRequestRef.current = false;
      setDeleteLoading(false);
    }
  };

  /* =====================================================
     RESTART ACCOUNT DELETION VERIFICATION
  ===================================================== */

  const restartDeletionVerification = () => {
    if (deleteRequestRef.current) return;

    resetDeletionState();
  };

  /* =====================================================
     DELETE API REQUEST
  ===================================================== */

  async function apiRequestForDeletion(payload) {
    const { apiRequest } = await import(
      "../api/apiClient"
    );

    return apiRequest(
      "/api/auth/delete-account",
      {
        method: "DELETE",
        body: JSON.stringify(payload),
      }
    );
  }

  /* =====================================================
     STEP 3 — PERMANENT ACCOUNT DELETION
  ===================================================== */

  const handleDeleteAccount = async () => {
    if (deleteRequestRef.current) return;

    setDeleteError("");
    setDeleteSuccess("");

    if (deleteConfirmation !== "DELETE") {
      setDeleteError(
        "Type DELETE exactly to confirm permanent account deletion."
      );

      return;
    }

    if (
      typeof deletionToken !== "string" ||
      !/^[a-f0-9]{64}$/.test(deletionToken) ||
      Date.now() >= tokenExpiresAt
    ) {
      resetDeletionState();

      setDeleteError(
        "Your authorization has expired. Verify your email again."
      );

      return;
    }

    deleteRequestRef.current = true;
    setDeleteLoading(true);

    try {
      const data = await apiRequestForDeletion({
        confirmation: "DELETE",
        deletionToken,
      });

      if (
        data?.success !== true ||
        data?.accountDeleted !== true
      ) {
        throw new Error(
          "Account deletion could not be confirmed."
        );
      }
    } catch (error) {
      const code =
        error?.code ||
        error?.data?.code;

      if (
        code === "INVALID_DELETION_TOKEN" ||
        code === "DELETION_AUTHORIZATION_INVALID"
      ) {
        resetDeletionState();
      }

      setDeleteError(
        error.message ||
          "Unable to delete your account."
      );

      deleteRequestRef.current = false;
      setDeleteLoading(false);

      return;
    }

    /* =====================================================
       SERVER CONFIRMED ACCOUNT DELETION
    ===================================================== */

    resetDeletionState();
    setShowDeleteModal(false);

    /* REMOVE KNOWN USER-SPECIFIC LOCAL DATA */

    try {
      const userId = user?._id || user?.id;

      if (userId) {
        localStorage.removeItem(
          `resumeData_${userId}`
        );
      }
    } catch {
      // Storage errors must not prevent sign-out.
    }

    /* CLEAR AUTHENTICATION SESSION */

    try {
      await logoutUser();
    } catch {
      // The account has already been deleted server-side.
    } finally {
      deleteRequestRef.current = false;
      setDeleteLoading(false);

      navigate("/login", {
        replace: true,
        state: {
          message:
            "Your account has been deleted. Uploaded media is scheduled for cleanup.",
        },
      });
    }
  };

  /* =====================================================
     HANDLE CURRENT ACCOUNT DELETION STEP
  ===================================================== */

  const handleDeletionSubmit = async (event) => {
    event.preventDefault();

    if (deleteRequestRef.current) return;

    if (deleteStep === "request") {
      return handleRequestDeletionOTP();
    }

    if (deleteStep === "verify") {
      return handleVerifyDeletionOTP();
    }

    if (deleteStep === "confirm") {
      return handleDeleteAccount();
    }
  };

  /* =====================================================
     LOADING STATE
  ===================================================== */

  if (loading) {
    return (
      <div className="ps-page">
        <div className="ps-loading">
          <div className="ps-spinner" />

          <h2>Loading your account</h2>

          <p>Please wait a moment.</p>
        </div>
      </div>
    );
  }

  /* =====================================================
     ACCOUNT UNAVAILABLE
  ===================================================== */

  if (!user) {
    return (
      <div className="ps-page">
        <div className="ps-loading">
          <Icon name="user" size={32} />

          <h2>Account unavailable</h2>

          <p>
            {loadError ||
              "Please sign in to continue."}
          </p>

          <button
            className="ps-btn ps-btn-primary"
            onClick={() => navigate("/login")}
          >
            Sign in
          </button>
        </div>
      </div>
    );
  }

  /* =====================================================
     ACCOUNT INFORMATION
  ===================================================== */

  const name = user.name || "DevFolio User";

  const provider =
    user.authProvider === "both"
      ? "Google and password"
      : user.authProvider === "google"
      ? "Google"
      : "Email and password";

  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) =>
      part.charAt(0).toUpperCase()
    )
    .join("");

  /* =====================================================
     ACCOUNT DELETION BUTTON STATE
  ===================================================== */

  const deletionSubmitDisabled =
    deleteLoading ||
    user.emailVerified !== true ||
    (
      deleteStep === "request" &&
      resendRemaining > 0
    ) ||
    (
      deleteStep === "verify" &&
      (
        deleteOTP.length !== 6 ||
        otpRemaining === 0
      )
    ) ||
    (
      deleteStep === "confirm" &&
      (
        deleteConfirmation !== "DELETE" ||
        !deletionToken ||
        tokenRemaining === 0
      )
    );

  const deletionButtonLabel = deleteLoading
    ? deleteStep === "request"
      ? "Sending code..."
      : deleteStep === "verify"
      ? "Verifying..."
      : "Deleting..."
    : deleteStep === "request"
    ? resendRemaining > 0
      ? `Send code in ${resendRemaining}s`
      : "Send verification code"
    : deleteStep === "verify"
    ? "Verify code"
    : "Permanently delete";

  /* =====================================================
     MAIN PROFILE WORKSPACE
  ===================================================== */

  return (
    <div className="ps-page">
      <div className="ps-container">

        {/* PAGE HEADER */}

        <header className="ps-page-header">
          <div>
            <span className="ps-eyebrow">
              YOUR WORKSPACE / SETTINGS
            </span>

            <h1>Account settings</h1>

            <p>
              Manage your identity, security and
              personal data.
            </p>
          </div>

          <button
            className="ps-btn"
            onClick={() => navigate("/dashboard")}
          >
            <Icon name="dashboard" size={16} />

            Dashboard
          </button>
        </header>

        {/* ACCOUNT IDENTITY */}

        <section className="ps-identity-card">
          <div className="ps-identity">

            <div className="ps-avatar">
              {initials}
            </div>

            <div className="ps-identity-info">
              <h2>{name}</h2>

              <p>{user.email}</p>

              <div className="ps-identity-badges">

                <span className="ps-badge">
                  {isOwner
                    ? "Owner"
                    : "Early Access"}
                </span>

                {user.emailVerified === true ? (
                  <span className="ps-verified">
                    <Icon name="check" size={14} />

                    Verified email
                  </span>
                ) : (
                  <span className="ps-unverified">
                    Email not verified
                  </span>
                )}
              </div>
            </div>
          </div>

          <button
            className="ps-btn"
            onClick={handleLogout}
            disabled={
              loggingOut ||
              passwordLoading ||
              deleteLoading
            }
          >
            <Icon name="logout" size={17} />

            {loggingOut
              ? "Signing out..."
              : "Sign out"}
          </button>
        </section>

        {loadError && (
          <div className="ps-error" role="alert">
            {loadError}
          </div>
        )}

        <div className="ps-workspace">

          {/* SIDEBAR */}

          <aside className="ps-sidebar">

            <span className="ps-sidebar-label">
              SETTINGS
            </span>

            <a href="#personal">
              <Icon name="user" size={17} />

              Personal information
            </a>

            <a href="#security">
              <Icon name="lock" size={17} />

              Password & security
            </a>

            <a href="#workspace">
              <Icon name="portfolio" size={17} />

              Your workspace
            </a>

            <a href="#privacy">
              <Icon name="shield" size={17} />

              Privacy & data
            </a>

            <a
              href="#danger"
              className="ps-danger-link"
            >
              <Icon name="warning" size={17} />

              Delete account
            </a>
          </aside>

          <main className="ps-content">

            {/* PERSONAL INFORMATION */}

            <section
              id="personal"
              className="ps-section"
            >
              <div className="ps-section-heading">
                <h2>Personal information</h2>

                <p>
                  Your registered account details.
                </p>
              </div>

              <div className="ps-panel">

                <div className="ps-info-row">
                  <span>Full name</span>

                  <strong>{name}</strong>
                </div>

                <div className="ps-info-row">
                  <span>Email address</span>

                  <strong>{user.email}</strong>
                </div>

                <div className="ps-info-row">
                  <span>Sign-in method</span>

                  <strong>{provider}</strong>
                </div>

                <div className="ps-info-row">
                  <span>Account access</span>

                  <strong>
                    {isOwner
                      ? "Owner access"
                      : "Early Access"}
                  </strong>
                </div>

              </div>
            </section>

            {/* PASSWORD AND SECURITY */}

            <section
              id="security"
              className="ps-section"
            >
              <div className="ps-section-heading">
                <h2>Password & security</h2>

                <p>
                  Protect access to your
                  DevFolio-AI account.
                </p>
              </div>

              <div className="ps-panel">

                <SettingsRow
                  icon="lock"
                  title="Account password"
                  description={
                    hasPassword
                      ? "Update your existing account password."
                      : "Create a password for email sign-in."
                  }
                >
                  <button
                    className="ps-btn"
                    onClick={togglePasswordSection}
                    disabled={
                      passwordLoading ||
                      forgotLoading ||
                      loggingOut
                    }
                  >
                    {showPasswordSection
                      ? "Close"
                      : hasPassword
                      ? "Change password"
                      : "Set password"}
                  </button>
                </SettingsRow>

                {showPasswordSection && (
                  <form
                    className="ps-password-form"
                    onSubmit={handlePasswordSubmit}
                  >
                    {hasPassword && (
                      <>
                        <PasswordInput
                          id="ps-current-password"
                          label="Current password"
                          value={currentPassword}
                          onChange={setCurrentPassword}
                          disabled={passwordLoading}
                        />

                        <button
                          type="button"
                          className="ps-text-button"
                          onClick={handleForgotPassword}
                          disabled={
                            forgotLoading ||
                            passwordLoading
                          }
                        >
                          {forgotLoading
                            ? "Sending reset link..."
                            : "Forgot your password?"}
                        </button>
                      </>
                    )}

                    <PasswordInput
                      id="ps-new-password"
                      label="New password"
                      value={newPassword}
                      onChange={setNewPassword}
                      disabled={passwordLoading}
                      autoComplete="new-password"
                    />

                    <small className="ps-help">
                      Use at least 8 characters.
                    </small>

                    <PasswordInput
                      id="ps-confirm-password"
                      label="Confirm new password"
                      value={confirmPassword}
                      onChange={setConfirmPassword}
                      disabled={passwordLoading}
                      autoComplete="new-password"
                    />

                    <p className="ps-help">
                      Updating your password requires
                      you to sign in again.
                    </p>

                    {passwordError && (
                      <div
                        className="ps-error"
                        role="alert"
                      >
                        {passwordError}
                      </div>
                    )}

                    {passwordSuccess && (
                      <div
                        className="ps-success"
                        role="status"
                      >
                        {passwordSuccess}
                      </div>
                    )}

                    <div className="ps-form-actions">

                      <button
                        type="button"
                        className="ps-btn"
                        onClick={togglePasswordSection}
                        disabled={
                          passwordLoading ||
                          forgotLoading
                        }
                      >
                        Cancel
                      </button>

                      <button
                        type="submit"
                        className="ps-btn ps-btn-primary"
                        disabled={
                          passwordLoading ||
                          forgotLoading
                        }
                      >
                        {passwordLoading
                          ? "Saving..."
                          : "Save password"}
                      </button>

                    </div>
                  </form>
                )}

                <SettingsRow
                  icon="shield"
                  title="Email verification"
                  description={
                    user.emailVerified
                      ? "Your registered email has been verified."
                      : "Your email verification is incomplete."
                  }
                >
                  <span className="ps-badge">
                    {user.emailVerified
                      ? "Verified"
                      : "Not verified"}
                  </span>
                </SettingsRow>

              </div>
            </section>

            {/* WORKSPACE */}

            <section
              id="workspace"
              className="ps-section"
            >
              <div className="ps-section-heading">
                <h2>Your workspace</h2>

                <p>
                  Manage your professional presence.
                </p>
              </div>

              <div className="ps-panel">

                <SettingsRow
                  icon="portfolio"
                  title="Portfolio Studio"
                  description="Create a professional portfolio."
                >
                  <Link
                    className="ps-arrow-link"
                    to="/portfolio"
                  >
                    Open

                    <Icon name="arrow" size={16} />
                  </Link>
                </SettingsRow>

                <SettingsRow
                  icon="portfolio"
                  title="My portfolios"
                  description="Manage your saved and published portfolios."
                >
                  <Link
                    className="ps-arrow-link"
                    to="/my-portfolios"
                  >
                    Open

                    <Icon name="arrow" size={16} />
                  </Link>
                </SettingsRow>

                {isOwner && (
                  <>
                    <SettingsRow
                      icon="document"
                      title="Resume Builder"
                      description="Create your professional resume."
                    >
                      <Link
                        className="ps-arrow-link"
                        to="/resume"
                      >
                        Open

                        <Icon name="arrow" size={16} />
                      </Link>
                    </SettingsRow>

                    <SettingsRow
                      icon="document"
                      title="My resumes"
                      description="Manage your saved resumes."
                    >
                      <Link
                        className="ps-arrow-link"
                        to="/my-resumes"
                      >
                        Open

                        <Icon name="arrow" size={16} />
                      </Link>
                    </SettingsRow>
                  </>
                )}

              </div>
            </section>

            {/* PRIVACY AND DATA */}

            <section
              id="privacy"
              className="ps-section"
            >
              <div className="ps-section-heading">
                <h2>Privacy & data</h2>

                <p>
                  Understand how your information
                  is handled.
                </p>
              </div>

              <div className="ps-panel">

                {[
                  [
                    "Privacy Policy",
                    "/privacy-policy",
                  ],
                  [
                    "Terms of Service",
                    "/terms-of-service",
                  ],
                  [
                    "Cookie Policy",
                    "/cookie-policy",
                  ],
                  [
                    "Data Deletion Policy",
                    "/data-deletion",
                  ],
                ].map(([title, path]) => (
                  <Link
                    className="ps-policy-row"
                    key={path}
                    to={path}
                  >
                    <span>{title}</span>

                    <Icon name="arrow" size={17} />
                  </Link>
                ))}

              </div>
            </section>

            {/* DANGER ZONE */}

            <section
              id="danger"
              className="ps-section"
            >
              <div className="ps-section-heading">

                <h2 className="ps-danger-heading">
                  Danger zone
                </h2>

                <p>
                  Manage irreversible account actions.
                </p>

              </div>

              <div className="ps-danger-panel">

                <SettingsRow
                  icon="warning"
                  title="Delete account"
                  description="Permanently remove your account, portfolios and associated data. Email verification is required."
                >
                  <button
                    ref={deleteButtonRef}
                    className="ps-btn ps-btn-danger-outline"
                    onClick={openDeleteModal}
                    disabled={
                      passwordLoading ||
                      forgotLoading ||
                      loggingOut
                    }
                  >
                    Delete account
                  </button>
                </SettingsRow>

              </div>
            </section>

          </main>
        </div>

        {/* FOOTER */}

        <footer className="ps-footer">
          <span>DevFolio-AI</span>

          <span>Early Access V0.1</span>
        </footer>

      </div>

      {/* =================================================
          ACCOUNT DELETION MODAL
      ================================================= */}

      {showDeleteModal && (
        <dialog
          ref={deleteDialogRef}
          className="ps-delete-dialog"
          aria-labelledby="ps-delete-title"
          aria-describedby="ps-delete-description"
          onCancel={(event) => {
            event.preventDefault();
            closeDeleteModal();
          }}
        >
          <form onSubmit={handleDeletionSubmit}>

            {/* MODAL HEADER */}

            <div className="ps-modal-top">

              <div className="ps-warning-icon">
                <Icon
                  name={
                    deleteStep === "verify"
                      ? "mail"
                      : deleteStep === "confirm"
                      ? "shield"
                      : "warning"
                  }
                  size={25}
                />
              </div>

              <button
                type="button"
                className="ps-icon-button"
                aria-label="Close deletion dialog"
                onClick={closeDeleteModal}
                disabled={deleteLoading}
              >
                <Icon name="close" />
              </button>

            </div>

            {/* STEP INDICATOR */}

            <span className="ps-eyebrow">
              SECURE ACCOUNT DELETION / STEP{" "}
              {deleteStep === "request"
                ? "1"
                : deleteStep === "verify"
                ? "2"
                : "3"}{" "}
              OF 3
            </span>

            {/* MODAL TITLE */}

            <h2 id="ps-delete-title">
              {deleteStep === "request"
                ? "Delete your account"
                : deleteStep === "verify"
                ? "Verify your identity"
                : "Confirm permanent deletion"}
            </h2>

            {/* MODAL DESCRIPTION */}

            <p id="ps-delete-description">
              {deleteStep === "request"
                ? "Account deletion is permanent. Verify your registered email address to continue."
                : deleteStep === "verify"
                ? "Enter the six-digit security code sent to your registered email address."
                : "Your identity has been verified. Confirm that you want to permanently delete your account."}
            </p>

            {/* ACCOUNT EMAIL */}

            <div className="ps-delete-email">
              <span>ACCOUNT TO DELETE</span>

              <strong>{user.email}</strong>
            </div>

            {/* ==========================================
                STEP 1 — REVIEW AND REQUEST OTP
            ========================================== */}

            {deleteStep === "request" && (
              <>
                <div className="ps-delete-list">

                  {[
                    "Your DevFolio-AI account",
                    "Saved and published portfolios",
                    "Saved resumes and career progress",
                    "Uploaded media, scheduled for cleanup",
                    "All active login sessions",
                  ].map((item) => (
                    <div key={item}>
                      <Icon
                        name="check"
                        size={16}
                      />

                      <span>{item}</span>
                    </div>
                  ))}

                </div>

                <div className="ps-notice">

                  <Icon name="shield" size={20} />

                  <div>
                    <strong>
                      Secure email verification
                    </strong>

                    <p>
                      We will send a six-digit
                      verification code to your
                      registered email address.
                      Never share this code with anyone.
                    </p>
                  </div>

                </div>

                {user.emailVerified !== true && (
                  <div
                    className="ps-error"
                    role="alert"
                  >
                    Your email must be verified
                    before continuing.

                    <p>
                      <a href="mailto:devfolioai.team@gmail.com?subject=Account%20deletion%20request">
                        Contact support
                      </a>
                    </p>
                  </div>
                )}
              </>
            )}

            {/* ==========================================
                STEP 2 — VERIFY EMAIL OTP
            ========================================== */}

            {deleteStep === "verify" && (
              <>
                <div className="ps-field">

                  <label htmlFor="ps-delete-otp">
                    Verification code
                  </label>

                  <input
                    ref={otpInputRef}
                    id="ps-delete-otp"
                    className="ps-otp-input"
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    pattern="[0-9]{6}"
                    maxLength={6}
                    placeholder="000000"
                    value={deleteOTP}
                    disabled={deleteLoading}
                    onChange={(event) =>
                      setDeleteOTP(
                        event.target.value
                          .replace(/\D/g, "")
                          .slice(0, 6)
                      )
                    }
                    required
                  />

                  <div className="ps-otp-meta">

                    <small className="ps-help">
                      {otpRemaining > 0
                        ? `Code expires in ${formatCountdown(
                            otpRemaining
                          )}`
                        : "Verification code expired"}
                    </small>

                    <button
                      type="button"
                      className="ps-text-button"
                      onClick={handleRequestDeletionOTP}
                      disabled={
                        deleteLoading ||
                        resendRemaining > 0
                      }
                    >
                      {resendRemaining > 0
                        ? `Resend in ${resendRemaining}s`
                        : "Resend code"}
                    </button>

                  </div>
                </div>

                <div className="ps-notice">

                  <Icon name="shield" size={20} />

                  <div>
                    <strong>
                      Didn't receive your code?
                    </strong>

                    <p>
                      Check your inbox and spam
                      folder. Make sure you are
                      using your registered
                      email account.
                    </p>
                  </div>

                </div>
              </>
            )}

            {/* ==========================================
                STEP 3 — FINAL CONFIRMATION
            ========================================== */}

            {deleteStep === "confirm" && (
              <>
                <div className="ps-notice">

                  <Icon name="shield" size={20} />

                  <div>
                    <strong>
                      {tokenRemaining > 0
                        ? "Identity verified"
                        : "Authorization expired"}
                    </strong>

                    <p>
                      {tokenRemaining > 0
                        ? `Authorization expires in ${formatCountdown(
                            tokenRemaining
                          )}.`
                        : "Request a new verification code to continue."}
                    </p>
                  </div>

                </div>

                {tokenRemaining > 0 ? (
                  <>
                    <div className="ps-delete-list">
                      <div>
                        <Icon
                          name="warning"
                          size={16}
                        />

                        <span>
                          Your account and associated
                          data will be permanently
                          removed.
                        </span>
                      </div>

                      <div>
                        <Icon
                          name="warning"
                          size={16}
                        />

                        <span>
                          Published portfolio links
                          will no longer be available.
                        </span>
                      </div>
                    </div>

                    <div className="ps-field">

                      <label htmlFor="ps-delete-confirmation">
                        Type <strong>DELETE</strong> to confirm
                      </label>

                      <input
                        ref={confirmationInputRef}
                        id="ps-delete-confirmation"
                        type="text"
                        value={deleteConfirmation}
                        onChange={(event) =>
                          setDeleteConfirmation(
                            event.target.value
                          )
                        }
                        autoComplete="off"
                        spellCheck={false}
                        placeholder="DELETE"
                        disabled={deleteLoading}
                        maxLength={6}
                        required
                      />

                      <small className="ps-help">
                        This action cannot be undone.
                      </small>

                    </div>
                  </>
                ) : (
                  <button
                    type="button"
                    className="ps-btn"
                    disabled={deleteLoading}
                    onClick={restartDeletionVerification}
                  >
                    Verify again
                  </button>
                )}
              </>
            )}

            {/* ERROR MESSAGE */}

            {deleteError && (
              <div
                className="ps-error"
                role="alert"
              >
                {deleteError}
              </div>
            )}

            {/* SUCCESS MESSAGE */}

            {deleteSuccess && !deleteError && (
              <div
                className="ps-success"
                role="status"
              >
                {deleteSuccess}
              </div>
            )}

            {/* MODAL ACTIONS */}

            <div className="ps-modal-actions">

              <button
                type="button"
                className="ps-btn"
                onClick={closeDeleteModal}
                disabled={deleteLoading}
              >
                Cancel
              </button>

              <button
                type="submit"
                className={
                  deleteStep === "confirm"
                    ? "ps-btn ps-btn-danger"
                    : "ps-btn ps-btn-primary"
                }
                disabled={deletionSubmitDisabled}
              >
                {deletionButtonLabel}
              </button>

            </div>

          </form>
        </dialog>
      )}

    </div>
  );
}

export default Profile;




