import { API_URL } from "../../api/apiClient";

import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import {
  FiMail,
  FiArrowLeft,
  FiArrowRight,
  FiShield,
  FiCheckCircle,
  FiRefreshCw,
  FiAlertCircle,
  FiLock,
  FiEye,
  FiEyeOff,
  FiCheck,
} from "react-icons/fi";

import BrandLogo from "../../components/BrandLogo/BrandLogo";
import "./VerifyEmail.css";

/* =====================================================
   CONFIGURATION
===================================================== */



const OTP_LENGTH = 6;
const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_BYTES = 72;

const emptyOTP = () => Array(OTP_LENGTH).fill("");

/* =====================================================
   VERIFICATION API
===================================================== */

const verificationRequest = async (
  endpoint,
  verificationToken,
  body = {}
) => {
  const response = await fetch(
    `${API_URL}/api/auth/${endpoint}`,
    {
      method: "POST",
      credentials: "include",
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${verificationToken}`,
      },
      body: JSON.stringify(body),
    }
  );

  const data = await response.json().catch(() => ({}));

  if (!response.ok || data.success !== true) {
    const error = new Error(
      data.message ||
        "Something went wrong. Please try again."
    );

    error.code = data.code;
    error.status = response.status;
    error.retryAfter = Number(
      data.retryAfter ||
        response.headers.get("Retry-After") ||
        0
    );

    throw error;
  }

  return data;
};

/* =====================================================
   HELPER FUNCTIONS
===================================================== */

const formatTime = (seconds) => {
  const safeSeconds = Math.max(0, Math.floor(seconds));
  const minutes = Math.floor(safeSeconds / 60);
  const remainingSeconds = safeSeconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(
    remainingSeconds
  ).padStart(2, "0")}`;
};

const getPasswordBytes = (password) =>
  new TextEncoder().encode(password).length;

const getSeconds = (value, fallback = 0) => {
  const number = Number(value ?? fallback);

  return Number.isFinite(number)
    ? Math.max(0, number)
    : fallback;
};

const getCountdown = (deadline, currentTime) =>
  Math.max(0, Math.ceil((deadline - currentTime) / 1000));

/* =====================================================
   PASSWORD INPUT COMPONENT
===================================================== */

function PasswordField({
  id,
  label,
  value,
  onChange,
  visible,
  onToggle,
  disabled,
  placeholder,
}) {
  return (
    <div className="ve-password-field">
      <label htmlFor={id}>{label}</label>

      <div className="ve-password-input-wrapper">
        <FiLock className="ve-password-icon" />

        <input
          id={id}
          name={id}
          type={visible ? "text" : "password"}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete="new-password"
          disabled={disabled}
          maxLength={72}
          required
        />

        <button
          type="button"
          className="ve-password-toggle"
          onClick={onToggle}
          disabled={disabled}
          aria-label={
            visible
              ? `Hide ${label.toLowerCase()}`
              : `Show ${label.toLowerCase()}`
          }
          aria-pressed={visible}
        >
          {visible ? <FiEyeOff /> : <FiEye />}
        </button>
      </div>
    </div>
  );
}

/* =====================================================
   VERIFY EMAIL PAGE
===================================================== */

function VerifyEmail() {
  const navigate = useNavigate();
  const location = useLocation();

  /* Verification credentials remain in component memory. */

  const [verificationData, setVerificationData] =
    useState(() => location.state || {});

  const verificationToken =
    verificationData.verificationToken;

  const email = verificationData.email || "";

  /* Verification stages: otp, password, complete */

  const [step, setStep] = useState("otp");

  const [otp, setOtp] = useState(emptyOTP);

  const [passwordSetupToken, setPasswordSetupToken] =
    useState("");

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  /* Request state */

  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  const [sessionExpired, setSessionExpired] =
    useState(false);

  const [codeSent, setCodeSent] = useState(
    verificationData.otpSent === true
  );

  const [error, setError] = useState("");

  const [successMessage, setSuccessMessage] =
    useState("");

  const [deliveryMessage, setDeliveryMessage] = useState(
    verificationData.deliveryMessage || ""
  );

  /* Countdown state */

  const [resendDeadline, setResendDeadline] = useState(
    () =>
      Date.now() +
      getSeconds(verificationData.resendAfter) * 1000
  );

  const [expiryDeadline, setExpiryDeadline] = useState(
    () =>
      verificationData.otpSent === true
        ? Date.now() +
          getSeconds(verificationData.expiresIn, 600) * 1000
        : 0
  );

  const [passwordSetupDeadline, setPasswordSetupDeadline] =
    useState(0);

  const [currentTime, setCurrentTime] = useState(Date.now());

  const inputRefs = useRef([]);
  const passwordRef = useRef(null);
  const requestInProgress = useRef(false);

  /* =====================================================
     DERIVED VALUES
  ===================================================== */

  const busy = loading || resending;

  const verified = step === "complete";
  const otpVerified = step === "password";

  const resendCountdown = getCountdown(
    resendDeadline,
    currentTime
  );

  const expiryCountdown = getCountdown(
    expiryDeadline,
    currentTime
  );

  const passwordSetupCountdown = getCountdown(
    passwordSetupDeadline,
    currentTime
  );

  const otpComplete = otp.every((digit) =>
    /^\d$/.test(digit)
  );

  const passwordLengthValid =
    newPassword.length >= MIN_PASSWORD_LENGTH &&
    Boolean(newPassword.trim());

  const passwordBytesValid =
    getPasswordBytes(newPassword) <= MAX_PASSWORD_BYTES;

  const passwordValid =
    passwordLengthValid && passwordBytesValid;

  const passwordsMatch =
    confirmPassword.length > 0 &&
    newPassword === confirmPassword;

  const hasVerificationSession =
    typeof verificationToken === "string" &&
    verificationToken.length > 0 &&
    Boolean(email);

  const canVerifyOTP =
    hasVerificationSession &&
    step === "otp" &&
    otpComplete &&
    !busy &&
    !sessionExpired;

  const canCompleteVerification =
    hasVerificationSession &&
    step === "password" &&
    Boolean(passwordSetupToken) &&
    passwordSetupCountdown > 0 &&
    passwordValid &&
    passwordsMatch &&
    !busy &&
    !sessionExpired;

  /* =====================================================
     VALIDATE PAGE SESSION
  ===================================================== */

  useEffect(() => {
    if (!hasVerificationSession && !verified) {
      navigate("/login", { replace: true });
      return;
    }

    if (location.state?.verificationToken) {
      navigate("/verify-email", {
        replace: true,
        state: null,
      });
    }
  }, [
    hasVerificationSession,
    verified,
    location.state,
    navigate,
  ]);

  /* =====================================================
     INPUT FOCUS
  ===================================================== */

  useEffect(() => {
    if (
      !hasVerificationSession ||
      sessionExpired ||
      busy
    ) {
      return;
    }

    if (step === "otp") {
      inputRefs.current[0]?.focus();
    }

    if (step === "password") {
      passwordRef.current
        ?.querySelector("input")
        ?.focus();
    }
  }, [
    step,
    hasVerificationSession,
    sessionExpired,
    busy,
  ]);

  /* =====================================================
     COUNTDOWN TIMER
  ===================================================== */

  useEffect(() => {
    if (verified || sessionExpired) return;

    const timer = setInterval(() => {
      setCurrentTime(Date.now());
    }, 1000);

    return () => clearInterval(timer);
  }, [verified, sessionExpired]);

  /* =====================================================
     PASSWORD SETUP EXPIRATION
  ===================================================== */

  useEffect(() => {
    if (
      step !== "password" ||
      !passwordSetupDeadline ||
      busy ||
      sessionExpired
    ) {
      return;
    }

    if (currentTime >= passwordSetupDeadline) {
      setPasswordSetupToken("");
      setPasswordSetupDeadline(0);

      setNewPassword("");
      setConfirmPassword("");
      setShowPassword(false);
      setShowConfirmPassword(false);

      setOtp(emptyOTP());
      setExpiryDeadline(0);
      setSuccessMessage("");
      setDeliveryMessage("");

      setStep("otp");

      setError(
        "Your password setup session has expired. Request a new verification code."
      );
    }
  }, [
    step,
    currentTime,
    passwordSetupDeadline,
    busy,
    sessionExpired,
  ]);

  /* =====================================================
     CLEAR SENSITIVE VALUES
  ===================================================== */

  const clearPasswords = () => {
    setNewPassword("");
    setConfirmPassword("");
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  const clearSensitiveFields = () => {
    setOtp(emptyOTP());
    clearPasswords();
    setPasswordSetupToken("");
    setPasswordSetupDeadline(0);
  };

  const returnToOTPStep = (message) => {
    clearSensitiveFields();
    setExpiryDeadline(0);
    setSuccessMessage("");
    setDeliveryMessage("");
    setStep("otp");
    setError(message);
  };

  /* =====================================================
     HANDLE API ERRORS
  ===================================================== */

  const handleRequestError = (err) => {
    const message =
      err.message ||
      "Something went wrong. Please try again.";

    setError(message);
    setSuccessMessage("");

    if (
      Number.isFinite(err.retryAfter) &&
      err.retryAfter > 0
    ) {
      setResendDeadline(
        Date.now() + err.retryAfter * 1000
      );

      setCurrentTime(Date.now());
    }

    const expiredSetupCodes = [
      "PASSWORD_SETUP_TOKEN_INVALID",
      "PASSWORD_SETUP_TOKEN_EXPIRED",
      "PASSWORD_SETUP_UNAVAILABLE",
      "OTP_VERIFICATION_REQUIRED",
    ];

    if (expiredSetupCodes.includes(err.code)) {
      returnToOTPStep(
        "Your password setup session is no longer valid. Request a new verification code."
      );
      return;
    }

    const expiredSessionCodes = [
      "EMAIL_ALREADY_VERIFIED",
      "OWNER_VERIFICATION_REQUIRED",
      "GOOGLE_SIGNIN_REQUIRED",
      "USER_NOT_FOUND",
      "VERIFICATION_TOKEN_EXPIRED",
      "VERIFICATION_TOKEN_INVALID",
      "VERIFICATION_TOKEN_MISSING",
      "VERIFICATION_SESSION_REVOKED",
      "PASSWORD_SETUP_SESSION_REVOKED",
      "VERIFICATION_UNAVAILABLE",
    ];

    if (
      err.status === 401 ||
      expiredSessionCodes.includes(err.code)
    ) {
      setSessionExpired(true);
      clearSensitiveFields();
      setVerificationData({ email });
      return;
    }

    if (
      [
        "OTP_EXPIRED",
        "OTP_NOT_FOUND",
        "OTP_ATTEMPTS_EXCEEDED",
        "OTP_UNAVAILABLE",
        "OTP_DELIVERY_FAILED",
      ].includes(err.code)
    ) {
      setExpiryDeadline(0);
      setOtp(emptyOTP());
    }

    if (err.code === "OTP_INCORRECT") {
      setOtp(emptyOTP());
    }

    if (err.code === "PASSWORD_REUSE_NOT_ALLOWED") {
      clearPasswords();
    }
  };

  /* =====================================================
     OTP INPUT HANDLING
  ===================================================== */

  const fillDigits = (value, startIndex = 0) => {
    const digits = value
      .replace(/\D/g, "")
      .slice(0, OTP_LENGTH - startIndex)
      .split("");

    if (!digits.length) return;

    setOtp((previous) => {
      const updated = [...previous];

      digits.forEach((digit, index) => {
        updated[startIndex + index] = digit;
      });

      return updated;
    });

    const nextIndex = startIndex + digits.length;

    if (nextIndex < OTP_LENGTH) {
      inputRefs.current[nextIndex]?.focus();
    }

    /* Never move to password before backend verification. */

    setError("");
  };

  const handleChange = (index, value) => {
    if (busy || sessionExpired || step !== "otp") {
      return;
    }

    const digits = value.replace(/\D/g, "");

    if (!digits) {
      setOtp((previous) => {
        const updated = [...previous];
        updated[index] = "";
        return updated;
      });

      setError("");
      return;
    }

    if (digits.length >= OTP_LENGTH) {
      fillDigits(digits, 0);
      return;
    }

    fillDigits(digits, index);
  };

  /* =====================================================
     OTP KEYBOARD NAVIGATION
  ===================================================== */

  const handleKeyDown = (event, index) => {
    if (busy || sessionExpired || step !== "otp") {
      return;
    }

    if (event.key === "Backspace") {
      event.preventDefault();

      if (otp[index]) {
        setOtp((previous) => {
          const updated = [...previous];
          updated[index] = "";
          return updated;
        });
      } else if (index > 0) {
        setOtp((previous) => {
          const updated = [...previous];
          updated[index - 1] = "";
          return updated;
        });

        inputRefs.current[index - 1]?.focus();
      }

      setError("");
    }

    if (event.key === "ArrowLeft" && index > 0) {
      event.preventDefault();
      inputRefs.current[index - 1]?.focus();
    }

    if (
      event.key === "ArrowRight" &&
      index < OTP_LENGTH - 1
    ) {
      event.preventDefault();
      inputRefs.current[index + 1]?.focus();
    }
  };

  /* =====================================================
     PASTE COMPLETE OTP
  ===================================================== */

  const handlePaste = (event) => {
    event.preventDefault();

    if (busy || sessionExpired || step !== "otp") {
      return;
    }

    const pastedValue = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, OTP_LENGTH);

    if (!pastedValue) return;

    const updated = emptyOTP();

    pastedValue.split("").forEach((digit, index) => {
      updated[index] = digit;
    });

    setOtp(updated);
    setError("");

    const nextIndex = Math.min(
      pastedValue.length,
      OTP_LENGTH - 1
    );

    inputRefs.current[nextIndex]?.focus();
  };

  /* =====================================================
     STEP 1 — VERIFY OTP ONLY
  ===================================================== */

  const handleVerifyOTP = async (event) => {
    event.preventDefault();

    if (
      requestInProgress.current ||
      step !== "otp" ||
      sessionExpired ||
      !hasVerificationSession
    ) {
      return;
    }

    if (!otpComplete) {
      setError(
        "Please enter the complete six-digit code."
      );
      return;
    }

    requestInProgress.current = true;

    setLoading(true);
    setError("");
    setSuccessMessage("");

    try {
      const response = await verificationRequest(
        "verify-email",
        verificationToken,
        {
          otp: otp.join(""),
        }
      );

      if (
        response.otpVerified !== true ||
        response.requiresPasswordSetup !== true ||
        response.emailVerified !== false ||
        typeof response.passwordSetupToken !== "string" ||
        !/^[a-f0-9]{64}$/.test(
          response.passwordSetupToken
        )
      ) {
        throw new Error(
          "OTP verification could not be confirmed. Please sign in again."
        );
      }

      const now = Date.now();

      const setupSeconds = Math.min(
        300,
        getSeconds(response.expiresIn, 300)
      );

      if (setupSeconds <= 0) {
        returnToOTPStep(
          "Your password setup session has expired. Request another code."
        );
        return;
      }

      setPasswordSetupToken(
        response.passwordSetupToken
      );

      setPasswordSetupDeadline(
        now + setupSeconds * 1000
      );

      setCurrentTime(now);

      setOtp(emptyOTP());
      setExpiryDeadline(0);
      setDeliveryMessage("");
      clearPasswords();

      setSuccessMessage(
        "OTP verified successfully. Create your new password."
      );

      /* Password fields appear only after API success. */

      setStep("password");

    } catch (err) {
      handleRequestError(err);

    } finally {
      setLoading(false);
      requestInProgress.current = false;
    }
  };

  /* =====================================================
     STEP 2 — COMPLETE PASSWORD SETUP
  ===================================================== */

  const handleCompleteVerification = async (event) => {
    event.preventDefault();

    if (
      requestInProgress.current ||
      step !== "password" ||
      sessionExpired ||
      !hasVerificationSession
    ) {
      return;
    }

    if (
      !passwordSetupToken ||
      Date.now() >= passwordSetupDeadline
    ) {
      returnToOTPStep(
        "Your password setup session has expired. Request another code."
      );
      return;
    }

    if (!passwordLengthValid) {
      setError(
        "Your new password must contain at least 8 characters."
      );
      return;
    }

    if (!passwordBytesValid) {
      setError(
        "Your password must not exceed 72 UTF-8 bytes."
      );
      return;
    }

    if (!passwordsMatch) {
      setError("Passwords do not match.");
      return;
    }

    requestInProgress.current = true;

    setLoading(true);
    setError("");
    setSuccessMessage("");

    try {
      const response = await verificationRequest(
        "complete-verification",
        verificationToken,
        {
          passwordSetupToken,
          newPassword,
          confirmPassword,
        }
      );

      if (
        response.emailVerified !== true ||
        response.passwordUpdated !== true
      ) {
        throw new Error(
          "Account verification could not be confirmed. Please sign in again."
        );
      }

      clearSensitiveFields();

      setStep("complete");

      /* Remove consumed verification credentials. */

      setVerificationData({ email });

    } catch (err) {
      handleRequestError(err);

    } finally {
      setLoading(false);
      requestInProgress.current = false;
    }
  };

  /* =====================================================
     RESEND OTP
  ===================================================== */

  const handleResend = async () => {
    if (
      requestInProgress.current ||
      resendCountdown > 0 ||
      step !== "otp" ||
      sessionExpired ||
      !hasVerificationSession
    ) {
      return;
    }

    requestInProgress.current = true;

    setResending(true);
    setError("");
    setSuccessMessage("");
    setDeliveryMessage("");

    try {
      const response = await verificationRequest(
        "resend-otp",
        verificationToken
      );

      if (response.otpSent !== true) {
        throw new Error(
          "Email delivery could not be confirmed."
        );
      }

      const now = Date.now();

      setCurrentTime(now);

      setResendDeadline(
        now +
          getSeconds(response.resendAfter, 60) * 1000
      );

      setExpiryDeadline(
        now +
          getSeconds(response.expiresIn, 600) * 1000
      );

      clearSensitiveFields();

      setCodeSent(true);

      setSuccessMessage(
        "A new verification code has been sent."
      );

    } catch (err) {
      handleRequestError(err);

    } finally {
      setResending(false);
      requestInProgress.current = false;
    }
  };

  /* =====================================================
     RETURN TO LOGIN
  ===================================================== */

  const handleContinue = () => {
    if (busy) return;

    clearSensitiveFields();

    setVerificationData({});

    navigate("/login", {
      replace: true,
      state: null,
    });
  };

  if (
    !hasVerificationSession &&
    !verified &&
    !sessionExpired
  ) {
    return null;
  }

  /* =====================================================
     PAGE UI
  ===================================================== */

  return (
    <main className="ve-page">

      <div className="ve-background-grid" />
      <div className="ve-background-glow" />

      {/* HEADER */}

      <header className="ve-header">

        <Link to="/" className="ve-brand">
          <BrandLogo size={40} />

          <div className="ve-brand-text">
            <strong>DevFolio-AI</strong>
            <span>AI CAREER PLATFORM</span>
          </div>
        </Link>

        <div className="ve-header-status">
          <span />
          Secure verification
        </div>

      </header>

      {/* MAIN CONTENT */}

      <section className="ve-main">

        <div className="ve-card">

          <div className="ve-card-top">

            <span className="ve-eyebrow">
              ACCOUNT SECURITY
            </span>

            <span className="ve-step">
              {step === "otp"
                ? "01 — 02"
                : "02 — 02"}
            </span>

          </div>

          {/* PROGRESS */}

          <div className="ve-progress">

            <div
              className={`ve-progress-fill ${
                verified || otpVerified
                  ? "completed"
                  : ""
              }`}
            />

          </div>

          {/* SUCCESS SCREEN */}

          {verified ? (

            <div
              className="ve-success-screen"
              role="status"
            >

              <div className="ve-success-icon">
                <FiCheckCircle />
              </div>

              <span className="ve-success-label">
                VERIFICATION COMPLETE
              </span>

              <h1>
                You're verified<span>.</span>
              </h1>

              <p>
                Your email has been verified and your
                account password has been updated
                successfully.
              </p>

              <div className="ve-verified-email">
                <FiCheckCircle />
                <span>{email}</span>
              </div>

              <div className="ve-success-details">

                <div>
                  <FiCheck />
                  Email ownership verified
                </div>

                <div>
                  <FiCheck />
                  New password secured
                </div>

                <div>
                  <FiCheck />
                  Previous sessions invalidated
                </div>

              </div>

              <button
                type="button"
                className="ve-primary-button"
                onClick={handleContinue}
              >
                Sign in with new password
                <FiArrowRight />
              </button>

            </div>

          ) : sessionExpired ? (

            /* EXPIRED SESSION SCREEN */

            <div className="ve-session-expired">

              <div className="ve-mail-icon">
                <FiShield />
              </div>

              <div className="ve-heading">

                <h1>
                  Sign in again<span>.</span>
                </h1>

                <p>
                  Your verification session cannot
                  continue. Please return to sign in.
                </p>

              </div>

              {error && (
                <div className="ve-error" role="alert">
                  <FiAlertCircle />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="button"
                className="ve-primary-button"
                onClick={handleContinue}
              >
                Return to sign in
                <FiArrowRight />
              </button>

            </div>

          ) : (

            <>

              {/* DYNAMIC STEP HEADING */}

              <div className="ve-mail-icon">
                {otpVerified ? <FiLock /> : <FiMail />}
              </div>

              <div className="ve-heading">

                <h1>
                  {otpVerified
                    ? "Secure your account"
                    : "Verify your email"}
                  <span>.</span>
                </h1>

                <p>
                  {otpVerified
                    ? "Create a new password to complete your account verification."
                    : codeSent
                      ? "Enter the six-digit verification code sent to your email."
                      : "Enter your verification code or request a new one."}
                </p>

              </div>

              {/* EMAIL ADDRESS */}

              <div className="ve-email-box">

                {otpVerified
                  ? <FiCheckCircle />
                  : <FiMail />}

                <div>

                  <span>
                    {otpVerified
                      ? "EMAIL OWNERSHIP CONFIRMED"
                      : "VERIFYING EMAIL"}
                  </span>

                  <strong>{email}</strong>

                </div>

              </div>

              {deliveryMessage && step === "otp" && (

                <div className="ve-notice" role="status">
                  <FiAlertCircle />
                  <span>{deliveryMessage}</span>
                </div>

              )}

              {/* =========================================
                  STEP 1 — OTP FORM
              ========================================= */}

              {step === "otp" && (

                <form
                  onSubmit={handleVerifyOTP}
                  aria-busy={busy}
                >

                  <div className="ve-otp-label">

                    <span>VERIFICATION CODE</span>

                    <span className="ve-otp-count">
                      {otp.filter(Boolean).length} / 6
                    </span>

                  </div>

                  <div
                    className="ve-otp-inputs"
                    role="group"
                    aria-label="Six-digit verification code"
                  >

                    {otp.map((digit, index) => (

                      <input
                        key={index}

                        ref={(element) => {
                          inputRefs.current[index] =
                            element;
                        }}

                        type="text"
                        inputMode="numeric"

                        autoComplete={
                          index === 0
                            ? "one-time-code"
                            : "off"
                        }

                        pattern="[0-9]*"

                        aria-label={
                          `Verification digit ${index + 1}`
                        }

                        value={digit}
                        disabled={busy}

                        className={
                          digit
                            ? "ve-otp-input filled"
                            : "ve-otp-input"
                        }

                        onChange={(event) =>
                          handleChange(
                            index,
                            event.target.value
                          )
                        }

                        onKeyDown={(event) =>
                          handleKeyDown(event, index)
                        }

                        onFocus={(event) =>
                          event.target.select()
                        }

                        onPaste={handlePaste}
                      />

                    ))}

                  </div>

                  {/* OTP EXPIRATION */}

                  <div className="ve-expiry">

                    <span
                      className={
                        expiryCountdown === 0
                          ? "ve-expiry-dot expired"
                          : "ve-expiry-dot"
                      }
                    />

                    {!codeSent && expiryDeadline === 0
                      ? "Request a new code if you haven't received one."
                      : expiryCountdown > 0
                        ? `Estimated code validity: ${formatTime(
                            expiryCountdown
                          )}`
                        : "Your code may have expired. Request a new one."}

                  </div>

                  {/* OTP ERRORS */}

                  {error && (

                    <div
                      className="ve-error"
                      role="alert"
                    >
                      <FiAlertCircle />
                      <span>{error}</span>
                    </div>

                  )}

                  {successMessage && (

                    <div
                      className="ve-success-message"
                      role="status"
                    >
                      <FiCheckCircle />
                      <span>{successMessage}</span>
                    </div>

                  )}

                  {/* VERIFY OTP BUTTON */}

                  <button
                    type="submit"
                    className="ve-primary-button"
                    disabled={!canVerifyOTP}
                  >

                    {loading ? (

                      <>
                        <span className="ve-spinner" />
                        Verifying OTP...
                      </>

                    ) : (

                      <>
                        Verify OTP
                        <FiArrowRight />
                      </>

                    )}

                  </button>

                </form>

              )}

              {/* =========================================
                  STEP 2 — PASSWORD SETUP FORM

                  Rendered only after successful OTP
                  verification from the backend.
              ========================================= */}

              {step === "password" && (

                <form
                  onSubmit={handleCompleteVerification}
                  aria-busy={busy}
                >

                  <div
                    className="ve-success-message"
                    role="status"
                  >
                    <FiCheckCircle />

                    <span>
                      OTP verified successfully.
                    </span>
                  </div>

                  <section
                    className="ve-password-section"
                    ref={passwordRef}
                    aria-labelledby="ve-password-heading"
                  >

                    <div className="ve-password-heading">

                      <div className="ve-lock-box">
                        <FiLock />
                      </div>

                      <div>

                        <h2 id="ve-password-heading">
                          Create your new password
                        </h2>

                        <p>
                          Choose a password different
                          from your previous password.
                        </p>

                      </div>

                    </div>

                    <PasswordField
                      id="newPassword"
                      label="New password"
                      value={newPassword}
                      visible={showPassword}
                      disabled={busy}
                      placeholder="Enter new password"

                      onChange={(event) => {
                        setNewPassword(
                          event.target.value
                        );
                        setError("");
                      }}

                      onToggle={() =>
                        setShowPassword(
                          (previous) => !previous
                        )
                      }
                    />

                    {/* PASSWORD REQUIREMENTS */}

                    <div className="ve-password-rules">

                      <span
                        className={
                          passwordLengthValid
                            ? "ve-rule valid"
                            : "ve-rule"
                        }
                      >
                        <FiCheckCircle />
                        At least 8 characters
                      </span>

                      <span
                        className={
                          newPassword && passwordBytesValid
                            ? "ve-rule valid"
                            : "ve-rule"
                        }
                      >
                        <FiCheckCircle />
                        Maximum 72 UTF-8 bytes
                      </span>

                    </div>

                    <PasswordField
                      id="confirmPassword"
                      label="Confirm password"
                      value={confirmPassword}
                      visible={showConfirmPassword}
                      disabled={busy}
                      placeholder="Confirm new password"

                      onChange={(event) => {
                        setConfirmPassword(
                          event.target.value
                        );
                        setError("");
                      }}

                      onToggle={() =>
                        setShowConfirmPassword(
                          (previous) => !previous
                        )
                      }
                    />

                    {confirmPassword && (

                      <div
                        className={
                          passwordsMatch
                            ? "ve-password-match matched"
                            : "ve-password-match unmatched"
                        }
                        aria-live="polite"
                      >

                        {passwordsMatch
                          ? <FiCheckCircle />
                          : <FiAlertCircle />}

                        {passwordsMatch
                          ? "Passwords match"
                          : "Passwords do not match"}

                      </div>

                    )}

                  </section>

                  {/* PASSWORD SETUP COUNTDOWN */}

                  <div className="ve-expiry">

                    <span
                      className={
                        passwordSetupCountdown === 0
                          ? "ve-expiry-dot expired"
                          : "ve-expiry-dot"
                      }
                    />

                    Password setup expires in{" "}
                    {formatTime(passwordSetupCountdown)}

                  </div>

                  {/* PASSWORD SETUP ERRORS */}

                  {error && (

                    <div
                      className="ve-error"
                      role="alert"
                    >
                      <FiAlertCircle />
                      <span>{error}</span>
                    </div>

                  )}

                  {/* COMPLETE VERIFICATION BUTTON */}

                  <button
                    type="submit"
                    className="ve-primary-button"
                    disabled={!canCompleteVerification}
                  >

                    {loading ? (

                      <>
                        <span className="ve-spinner" />
                        Securing your account...
                      </>

                    ) : (

                      <>
                        Secure account
                        <FiArrowRight />
                      </>

                    )}

                  </button>

                </form>

              )}

              {/* RESEND CODE — OTP STEP ONLY */}

              {step === "otp" && (

                <>

                  <div className="ve-resend">

                    <span>
                      Didn't receive the code?
                    </span>

                    <button
                      type="button"
                      onClick={handleResend}
                      disabled={
                        resendCountdown > 0 || busy
                      }
                    >

                      <FiRefreshCw
                        className={
                          resending
                            ? "ve-rotating"
                            : ""
                        }
                      />

                      {resending
                        ? "Sending..."
                        : resendCountdown > 0
                          ? `Resend in ${formatTime(
                              resendCountdown
                            )}`
                          : "Resend code"}

                    </button>

                  </div>

                  <div className="ve-help-text">
                    Check your spam or junk folder
                    if the email hasn't arrived.
                  </div>

                </>

              )}

              <div className="ve-divider" />

              <button
                type="button"
                className="ve-back-link"
                onClick={handleContinue}
                disabled={busy}
              >
                <FiArrowLeft />
                Back to sign in
              </button>

            </>

          )}

        </div>

        {/* SECURITY NOTE */}

        <div className="ve-security-note">

          <FiShield />

          <span>
            Your account security matters to us.
          </span>

        </div>

      </section>

      {/* FOOTER */}

      <footer className="ve-footer">

        <span>
          © {new Date().getFullYear()} DevFolio-AI
        </span>

        <div className="ve-footer-links">

          <Link to="/privacy-policy">
            Privacy
          </Link>

          <Link to="/terms-of-service">
            Terms
          </Link>

          <a href="mailto:devfolioai.team@gmail.com">
            Support
          </a>

        </div>

        <span className="ve-release">
          EARLY ACCESS · V0.1
        </span>

      </footer>

    </main>
  );
}

export default VerifyEmail;
