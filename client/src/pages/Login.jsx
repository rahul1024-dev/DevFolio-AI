import "./Login.css";

import { Link, useNavigate } from "react-router-dom";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { useAuth } from "../context/AuthContext";

import BrandLogo from "../components/BrandLogo/BrandLogo";

import GoogleLegalConsent from "../components/GoogleLegalConsent/GoogleLegalConsent";

/* =====================================================
   LOGIN SHOWCASE SLIDES
===================================================== */

const slides = [
  {
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=85",
    label: "CAREER GROWTH",
    quote: "Your future isn't waiting. It's being built.",
    detail:
      "One platform. Every step toward your next opportunity.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1600&q=85",
    label: "AI RESUME BUILDER · COMING SOON",
    quote: "Build a resume that opens doors.",
    detail:
      "Turn your experience into a compelling first impression.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1600&q=85",
    label: "INTERVIEW PREPARATION · COMING SOON",
    quote: "Confidence begins with preparation.",
    detail:
      "Practice, improve, and walk in ready.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=85",
    label: "PORTFOLIO STUDIO",
    quote: "Your skills deserve to be seen.",
    detail:
      "Show the work that makes you stand out.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1600&q=85",
    label: "CAREER ROADMAP · COMING SOON",
    quote: "Every great career starts with a direction.",
    detail:
      "Discover your path and take the next step.",
  },
];

/* =====================================================
   LOGIN COMPONENT
===================================================== */

function Login() {
  const navigate = useNavigate();

  const { login, googleLogin } = useAuth();

  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [googleLoading, setGoogleLoading] =
    useState(false);

  const [slideIndex, setSlideIndex] =
    useState(0);

  const [errorMessage, setErrorMessage] =
    useState("");

  /* =====================================================
     GOOGLE LEGAL ACCEPTANCE STATE
  ===================================================== */

  const [showLegalConsent, setShowLegalConsent] =
    useState(false);

  const [legalError, setLegalError] =
    useState("");

  const googleButtonRef = useRef(null);

  const googleCallbackRef = useRef(null);

  const loginPendingRef = useRef(false);

  const pendingGoogleCredentialRef = useRef(null);

  /* =====================================================
     AUTOMATIC SHOWCASE SLIDESHOW
  ===================================================== */

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIndex(
        (index) => (index + 1) % slides.length
      );
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  /* =====================================================
     CLEAR TEMPORARY GOOGLE CREDENTIAL
  ===================================================== */

  useEffect(() => {
    return () => {
      pendingGoogleCredentialRef.current = null;
    };
  }, []);

  /* =====================================================
     INPUT CHANGE HANDLER
  ===================================================== */

  const handleChange = (event) => {
    const { name, value } = event.target;

    setUser((current) => ({
      ...current,
      [name]: value,
    }));

    setErrorMessage("");
  };

  /* =====================================================
     EMAIL AND PASSWORD LOGIN
  ===================================================== */

  const handleLogin = async (event) => {
    event.preventDefault();

    if (
      loading ||
      googleLoading ||
      showLegalConsent ||
      loginPendingRef.current
    ) {
      return;
    }

    setErrorMessage("");

    const email =
      user.email.trim().toLowerCase();

    if (!email || !user.password) {
      setErrorMessage(
        "Please enter your email and password."
      );

      return;
    }

    if (
      email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      setErrorMessage(
        "Please enter a valid email address."
      );

      return;
    }

    try {
      loginPendingRef.current = true;

      setLoading(true);

      const data = await login(
        email,
        user.password
      );

      /* ===============================================
         EMAIL VERIFICATION REQUIRED
      =============================================== */

      if (
        data?.requiresEmailVerification === true
      ) {
        if (
          typeof data.verificationToken !== "string" ||
          !data.verificationToken.trim() ||
          typeof data.email !== "string" ||
          !data.email.trim()
        ) {
          throw new Error(
            "Unable to initialize email verification. Please sign in again."
          );
        }

        // Clear password before navigation.

        setUser({
          email: "",
          password: "",
        });

        setShowPassword(false);

        /*
          Verification credentials are separate
          from normal authentication credentials.

          Never place the verification token
          in the URL or access-token storage.
        */

        navigate("/verify-email", {
          replace: true,

          state: {
            verificationToken:
              data.verificationToken,

            email:
              data.email,

            otpSent:
              data.otpSent === true,

            expiresIn:
              data.expiresIn ?? 600,

            resendAfter:
              data.resendAfter ?? 0,

            deliveryCode:
              data.deliveryCode || "",

            deliveryMessage:
              data.deliveryMessage ||
              (
                data.otpSent !== true
                  ? "Your verification email may not have been delivered. Request another code if needed."
                  : ""
              ),
          },
        });

        return;
      }

      /* ===============================================
         NORMAL AUTHENTICATED LOGIN
      =============================================== */

      if (
        !data?.success ||
        !data.token ||
        !data.user
      ) {
        throw new Error(
          data?.message ||
            "Unable to sign in."
        );
      }

      setUser({
        email: "",
        password: "",
      });

      setShowPassword(false);

      navigate("/home", {
        replace: true,
      });

    } catch (error) {
      const errorCode =
        error.code || error.data?.code;

      /* OWNER ACCOUNT PROTECTION */

      if (
        errorCode ===
        "OWNER_VERIFICATION_REQUIRED"
      ) {
        setErrorMessage(
          "Please use your verified Google account to sign in."
        );

        return;
      }

      /* INVALID VERIFICATION SESSION */

      if (
        errorCode ===
        "INVALID_VERIFICATION_SESSION"
      ) {
        setErrorMessage(
          "Unable to start email verification. Please try signing in again."
        );

        return;
      }

      /* GENERAL LOGIN ERROR */

      setErrorMessage(
        error.message ||
          "Something went wrong! Please try again."
      );

    } finally {
      loginPendingRef.current = false;

      setLoading(false);
    }
  };

  /* =====================================================
     INITIAL GOOGLE SIGN-IN
  ===================================================== */

  const handleGoogleCredential = useCallback(
    async (response) => {
      if (
        loginPendingRef.current ||
        pendingGoogleCredentialRef.current
      ) {
        return;
      }

      if (!response?.credential) {
        setErrorMessage(
          "Google sign-in failed. No credential was received."
        );

        return;
      }

      try {
        loginPendingRef.current = true;

        setGoogleLoading(true);

        setErrorMessage("");

        setLegalError("");

        /*
          Existing Google users can sign in normally.

          New Google users must explicitly accept
          the current legal documents.
        */

        await googleLogin(
          response.credential,
          false
        );

        setUser({
          email: "",
          password: "",
        });

        setShowPassword(false);

        navigate("/home", {
          replace: true,
        });

      } catch (error) {
        const errorCode =
          error.code || error.data?.code;

        if (
          errorCode ===
          "LEGAL_ACCEPTANCE_REQUIRED"
        ) {
          /*
            Keep the Google credential temporarily
            in memory only.
          */

          pendingGoogleCredentialRef.current =
            response.credential;

          setShowLegalConsent(true);

          setLegalError("");

          setErrorMessage("");

          return;
        }

        setErrorMessage(
          error.message ||
            "Unable to sign in with Google. Please try again."
        );

      } finally {
        loginPendingRef.current = false;

        setGoogleLoading(false);
      }
    },
    [navigate, googleLogin]
  );

  /* =====================================================
     ACCEPT LEGAL DOCUMENTS AND REGISTER
  ===================================================== */

  const handleAcceptGoogleTerms = async () => {
    if (loginPendingRef.current) {
      return;
    }

    const credential =
      pendingGoogleCredentialRef.current;

    if (!credential) {
      setShowLegalConsent(false);

      setErrorMessage(
        "Your Google sign-in session has expired. Please sign in again."
      );

      return;
    }

    try {
      loginPendingRef.current = true;

      setGoogleLoading(true);

      setLegalError("");

      /*
        AuthContext automatically includes
        the current legal document versions.
      */

      await googleLogin(
        credential,
        true
      );

      pendingGoogleCredentialRef.current = null;

      setShowLegalConsent(false);

      setLegalError("");

      setUser({
        email: "",
        password: "",
      });

      setShowPassword(false);

      navigate("/home", {
        replace: true,
      });

    } catch (error) {
      const errorCode =
        error.code || error.data?.code;

      if (
        error.status === 401 ||
        errorCode === "GOOGLE_TOKEN_EXPIRED" ||
        errorCode === "GOOGLE_TOKEN_INVALID" ||
        errorCode === "LEGAL_VERSION_MISMATCH"
      ) {
        pendingGoogleCredentialRef.current = null;

        setShowLegalConsent(false);

        setErrorMessage(
          "Your registration session is no longer valid. Please sign in with Google again."
        );

        return;
      }

      setLegalError(
        error.message ||
          "Unable to create your account. Please try again."
      );

    } finally {
      loginPendingRef.current = false;

      setGoogleLoading(false);
    }
  };

  /* =====================================================
     CANCEL GOOGLE REGISTRATION
  ===================================================== */

  const handleCancelGoogleRegistration = () => {
    if (loginPendingRef.current) {
      return;
    }

    pendingGoogleCredentialRef.current = null;

    setShowLegalConsent(false);

    setLegalError("");

    setErrorMessage("");

    window.google?.accounts?.id?.disableAutoSelect();
  };

  googleCallbackRef.current =
    handleGoogleCredential;

  /* =====================================================
     GOOGLE IDENTITY SERVICES
  ===================================================== */

  useEffect(() => {
    const clientId =
      import.meta.env.VITE_GOOGLE_CLIENT_ID;

    if (!clientId) {
      console.error(
        "VITE_GOOGLE_CLIENT_ID is missing from client .env"
      );

      return undefined;
    }

    let cancelled = false;

    const initializeGoogle = () => {
      if (
        cancelled ||
        !window.google?.accounts?.id ||
        !googleButtonRef.current
      ) {
        return;
      }

      window.google.accounts.id.initialize({
        client_id: clientId,

        callback: (response) =>
          googleCallbackRef.current?.(
            response
          ),

        ux_mode: "popup",

        auto_select: false,
      });

      googleButtonRef.current.innerHTML = "";

      const availableWidth =
        googleButtonRef.current.clientWidth ||
        360;

      window.google.accounts.id.renderButton(
        googleButtonRef.current,
        {
          type: "standard",

          theme: "filled_black",

          size: "large",

          text: "signin_with",

          shape: "rectangular",

          logo_alignment: "left",

          width: Math.min(
            360,
            availableWidth
          ),
        }
      );
    };

    if (window.google?.accounts?.id) {
      initializeGoogle();

      return () => {
        cancelled = true;
      };
    }

    const scriptSrc =
      "https://accounts.google.com/gsi/client";

    let script = document.querySelector(
      `script[src="${scriptSrc}"]`
    );

    if (!script) {
      script = document.createElement("script");

      script.src = scriptSrc;

      script.async = true;

      script.defer = true;

      document.head.appendChild(script);
    }

    const handleScriptError = () => {
      if (!cancelled) {
        setErrorMessage(
          "Google Sign-In is currently unavailable. You can still sign in using your email."
        );
      }
    };

    script.addEventListener(
      "load",
      initializeGoogle
    );

    script.addEventListener(
      "error",
      handleScriptError
    );

    if (window.google?.accounts?.id) {
      initializeGoogle();
    }

    return () => {
      cancelled = true;

      script.removeEventListener(
        "load",
        initializeGoogle
      );

      script.removeEventListener(
        "error",
        handleScriptError
      );
    };
  }, []);

  /* =====================================================
     LOGIN PAGE UI
  ===================================================== */

  return (
    <main className="login-page">

      {/* LEFT SIDE — CINEMATIC SHOWCASE */}

      <section
        className="login-showcase"
        aria-label="DevFolio-AI career features"
      >
        {slides.map((slide, index) => (
          <div
            key={slide.label}

            className={`login-showcase-slide ${
              slideIndex === index
                ? "is-active"
                : ""
            }`}

            style={{
              backgroundImage: `url("${slide.image}")`,
            }}

            aria-hidden={slideIndex !== index}
          />
        ))}

        <div className="login-showcase-shade" />

        {/* OFFICIAL DEVFOLIO-AI BRAND */}

        <Link
          to="/"
          className="login-showcase-logo"
          aria-label="DevFolio-AI Home"
        >
          <span
            className="login-logo-symbol"
            aria-hidden="true"
          >
            <BrandLogo
              size={38}
              className="login-official-logo"
            />
          </span>

          <span className="login-logo-brand">

            <span className="login-logo-name">
              DevFolio-AI
            </span>

            <span className="login-logo-tagline">
              AI Career Platform
            </span>

          </span>
        </Link>

        {/* SHOWCASE CONTENT */}

        <div
          className="login-showcase-copy"
          aria-live="off"
        >
          <div className="login-showcase-label">

            <span className="login-label-dot" />

            {slides[slideIndex].label}

          </div>

          <h2 key={`quote-${slideIndex}`}>
            “{slides[slideIndex].quote}”
          </h2>

          <p>
            {slides[slideIndex].detail}
          </p>

          {/* SLIDE NAVIGATION */}

          <div className="login-showcase-bottom">

            <div
              className="login-slide-dots"
              aria-label="Choose showcase image"
            >
              {slides.map((slide, index) => (
                <button
                  key={slide.label}

                  type="button"

                  className={`login-slide-dot ${
                    slideIndex === index
                      ? "active"
                      : ""
                  }`}

                  aria-label={`Show ${slide.label}`}

                  aria-pressed={
                    slideIndex === index
                  }

                  onClick={() =>
                    setSlideIndex(index)
                  }
                />
              ))}
            </div>

            <span className="login-slide-count">
              0{slideIndex + 1} / 0{slides.length}
            </span>

          </div>

        </div>

      </section>

      {/* RIGHT SIDE — LOGIN FORM */}

      <section className="login-form-panel">

        {/* GOOGLE LEGAL ACCEPTANCE PANEL */}

        {showLegalConsent && (
          <GoogleLegalConsent
            onAccept={handleAcceptGoogleTerms}

            onCancel={
              handleCancelGoogleRegistration
            }

            loading={googleLoading}

            error={legalError}
          />
        )}

        {/* NORMAL LOGIN FORM */}

        <div
          className="login-form-inner"

          style={
            showLegalConsent
              ? { display: "none" }
              : undefined
          }
        >

          {/* BACK TO HOME */}

          <Link
            className="login-back-link"
            to="/"
          >
            ← Back to Home
          </Link>

          {/* LOGIN HEADING */}

          <div className="login-form-heading">

            <span className="login-form-eyebrow">
              YOUR CAREER, YOUR NEXT CHAPTER
            </span>

            <h1>
              Welcome Back

              <span className="login-heading-period">
                .
              </span>
            </h1>

            <p>
              Sign in to continue building your
              professional future.
            </p>

          </div>

          {/* EMAIL AND PASSWORD FORM */}

          <form
            className="login-form"
            onSubmit={handleLogin}
          >

            {/* EMAIL FIELD */}

            <div className="login-field">

              <label htmlFor="email">
                EMAIL ADDRESS
              </label>

              <input
                id="email"

                type="email"

                name="email"

                placeholder="you@example.com"

                value={user.email}

                onChange={handleChange}

                autoComplete="email"

                maxLength={254}

                required

                disabled={
                  loading || googleLoading
                }
              />

            </div>

            {/* PASSWORD FIELD */}

            <div className="login-field">

              <div className="login-field-header">

                <label htmlFor="password">
                  PASSWORD
                </label>

                <button
                  type="button"

                  className="forgot-button"

                  onClick={() =>
                    navigate("/forgot-password")
                  }

                  disabled={
                    loading || googleLoading
                  }
                >
                  Forgot password?
                </button>

              </div>

              <div className="password-wrapper">

                <input
                  id="password"

                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }

                  name="password"

                  placeholder="Enter your password"

                  value={user.password}

                  onChange={handleChange}

                  autoComplete="current-password"

                  required

                  disabled={
                    loading || googleLoading
                  }
                />

                <button
                  type="button"

                  className="password-toggle"

                  onClick={() =>
                    setShowPassword(
                      (value) => !value
                    )
                  }

                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }

                  disabled={
                    loading || googleLoading
                  }
                >
                  {showPassword
                    ? "Hide"
                    : "Show"}
                </button>

              </div>

            </div>

            {/* ERROR MESSAGE */}

            {errorMessage && (
              <p
                className="login-error-message"
                role="alert"
              >
                {errorMessage}
              </p>
            )}

            {/* SIGN IN BUTTON */}

            <button
              className="login-button"

              type="submit"

              disabled={
                loading || googleLoading
              }

              aria-busy={loading}
            >
              {loading ? (
                <>
                  <span className="login-spinner" />

                  Signing in...
                </>
              ) : (
                <>
                  Sign In

                  <span aria-hidden="true">
                    →
                  </span>
                </>
              )}
            </button>

          </form>

          {/* GOOGLE SIGN IN */}

          <div className="login-divider">
            <span>
              OR CONTINUE WITH
            </span>
          </div>

          <div
            className="google-login-wrapper"

            aria-label="Google sign-in"

            aria-busy={googleLoading}
          >

            {googleLoading && (
              <div className="google-login-loading">
                Signing in with Google...
              </div>
            )}

            <div
              ref={googleButtonRef}

              className="google-login-target"

              inert={
                loading || googleLoading
                  ? true
                  : undefined
              }

              style={{
                pointerEvents:
                  loading || googleLoading
                    ? "none"
                    : "auto",

                opacity:
                  loading || googleLoading
                    ? 0.6
                    : 1,
              }}
            />

          </div>

          {/* SIGNUP LINK */}

          <p className="login-signup">
            New to DevFolio-AI?{" "}

            <Link to="/signup">
              Create an account
            </Link>
          </p>

          {/* FOOTER */}

          <p className="login-form-footer">
            Secure access to your career workspace.
          </p>

          <div className="login-release-label">

            <span className="login-release-dot" />

            EARLY ACCESS · V0.1

          </div>

        </div>

      </section>

    </main>
  );
}

export default Login;