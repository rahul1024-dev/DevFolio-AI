import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";

import {
  api,
  getAccessToken,
  getStoredUser,
  saveAuthSession,
  clearAuthSession,
  refreshAccessToken,
  logoutUser,
  isTokenExpired,
} from "../api/apiClient";

/* =====================================================
   AUTH CONTEXT
===================================================== */

const AuthContext = createContext(null);

/* =====================================================
   LEGAL DOCUMENT VERSIONS
===================================================== */

const LEGAL_VERSIONS = Object.freeze({
  terms: "1.0",
  privacy: "1.0",
});

/* =====================================================
   EMAIL VERIFICATION RESPONSE
===================================================== */

const getVerificationData = (data) => {
  if (
    data?.success !== true ||
    data.requiresEmailVerification !== true
  ) {
    return null;
  }

  if (
    typeof data.verificationToken !== "string" ||
    !data.verificationToken.trim() ||
    typeof data.email !== "string" ||
    !data.email.trim()
  ) {
    const error = new Error(
      "Unable to initialize email verification. Please sign in again."
    );

    error.code = "INVALID_VERIFICATION_SESSION";

    throw error;
  }

  return {
    success: true,

    requiresEmailVerification: true,

    verificationToken:
      data.verificationToken,

    email: data.email,

    otpSent: data.otpSent === true,

    expiresIn: Math.max(
      0,
      Number(data.expiresIn) || 600
    ),

    resendAfter: Math.max(
      0,
      Number(data.resendAfter) || 0
    ),

    deliveryCode:
      data.deliveryCode || "",

    deliveryMessage:
      data.deliveryMessage || "",

    message:
      data.message ||
      "Please verify your email address.",
  };
};

/* =====================================================
   AUTH PROVIDER
===================================================== */

export function AuthProvider({ children }) {
  const [user, setUser] =
    useState(getStoredUser);

  const [token, setToken] =
    useState(getAccessToken);

  const [loading, setLoading] =
    useState(true);

  const [authError, setAuthError] =
    useState(null);

  /* =====================================================
     SYNCHRONIZE AUTH STATE
  ===================================================== */

  const syncAuthState = useCallback(() => {
    setUser(getStoredUser());
    setToken(getAccessToken());
  }, []);

  /* =====================================================
     CLEAR LOCAL AUTHENTICATION
  ===================================================== */

  const resetAuthState = useCallback(() => {
    clearAuthSession();

    setUser(null);
    setToken(null);
    setAuthError(null);
  }, []);

  /* =====================================================
     INITIALIZE AUTHENTICATION
  ===================================================== */

  const initializeAuth = useCallback(async () => {
    setLoading(true);
    setAuthError(null);

    try {
      let currentToken = getAccessToken();

      if (
        !currentToken ||
        isTokenExpired(currentToken)
      ) {
        currentToken =
          await refreshAccessToken();
      }

      if (!currentToken) {
        resetAuthState();
        return;
      }

      const data = await api.get(
        "/api/auth/me"
      );

      if (!data.success || !data.user) {
        throw new Error(
          "Unable to verify authentication."
        );
      }

      saveAuthSession({
        token: getAccessToken(),
        user: data.user,
      });

      syncAuthState();

    } catch (error) {
      console.error(
        "Authentication initialization error:",
        error.message
      );

      if (
        error.status === 401 ||
        error.status === 403 ||
        error.code ===
          "EMAIL_VERIFICATION_REQUIRED" ||
        error.code ===
          "OWNER_VERIFICATION_REQUIRED"
      ) {
        resetAuthState();

      } else {
        setAuthError(
          error.message ||
            "Unable to connect to the server."
        );
      }

    } finally {
      syncAuthState();
      setLoading(false);
    }
  }, [
    syncAuthState,
    resetAuthState,
  ]);

  /* =====================================================
     AUTHENTICATION EVENTS
  ===================================================== */

  useEffect(() => {
    const handleAuthUpdated = () => {
      syncAuthState();
      setAuthError(null);
    };

    const handleAuthCleared = () => {
      setUser(null);
      setToken(null);
      setAuthError(null);
    };

    const handleStorageChange = (event) => {
      if (
        event.key === "token" ||
        event.key === "user" ||
        event.key === null
      ) {
        syncAuthState();
      }
    };

    window.addEventListener(
      "auth:updated",
      handleAuthUpdated
    );

    window.addEventListener(
      "auth:cleared",
      handleAuthCleared
    );

    window.addEventListener(
      "storage",
      handleStorageChange
    );

    initializeAuth();

    return () => {
      window.removeEventListener(
        "auth:updated",
        handleAuthUpdated
      );

      window.removeEventListener(
        "auth:cleared",
        handleAuthCleared
      );

      window.removeEventListener(
        "storage",
        handleStorageChange
      );
    };
  }, [
    initializeAuth,
    syncAuthState,
  ]);

  /* =====================================================
     EMAIL AND PASSWORD LOGIN
  ===================================================== */

  const login = useCallback(
    async (email, password) => {
      setAuthError(null);

      const data = await api.post(
        "/api/auth/login",
        {
          email,
          password,
        },
        false
      );

      /* ===============================================
         EMAIL VERIFICATION REQUIRED

         An unverified account receives only a
         temporary verification token.

         Never save this token as an access token.
      =============================================== */

      const verificationData =
        getVerificationData(data);

      if (verificationData) {
        await logoutUser();

        resetAuthState();

        return verificationData;
      }

      /* ===============================================
         NORMAL AUTHENTICATED LOGIN
      =============================================== */

      if (
        !data.success ||
        !data.token ||
        !data.user
      ) {
        throw new Error(
          data.message || "Login failed."
        );
      }

      saveAuthSession({
        token: data.token,
        user: data.user,
      });

      syncAuthState();

      return data;
    },
    [
      syncAuthState,
      resetAuthState,
    ]
  );

  /* =====================================================
     GOOGLE LOGIN WITH LEGAL ACCEPTANCE
  ===================================================== */

  const googleLogin = useCallback(
    async (
      credential,
      acceptedTerms = false
    ) => {
      setAuthError(null);

      if (
        typeof credential !== "string" ||
        !credential.trim()
      ) {
        throw new Error(
          "Google credential is required."
        );
      }

      const data = await api.post(
        "/api/auth/google",
        {
          credential,

          acceptedTerms:
            acceptedTerms === true,

          ...(acceptedTerms === true
            ? {
                termsVersion:
                  LEGAL_VERSIONS.terms,

                privacyPolicyVersion:
                  LEGAL_VERSIONS.privacy,
              }
            : {}),
        },
        false
      );

      if (
        !data.success ||
        !data.token ||
        !data.user
      ) {
        throw new Error(
          data.message ||
            "Google login failed."
        );
      }

      saveAuthSession({
        token: data.token,
        user: data.user,
      });

      syncAuthState();

      return data;
    },
    [syncAuthState]
  );

  /* =====================================================
     SIGNUP WITH LEGAL ACCEPTANCE
  ===================================================== */

  const signup = useCallback(
    async (userData) => {
      setAuthError(null);

      /* LEGAL ACCEPTANCE VALIDATION */

      if (
        userData?.acceptedTerms !== true
      ) {
        const error = new Error(
          "Please accept the Terms of Service and acknowledge the Privacy Policy."
        );

        error.code =
          "LEGAL_ACCEPTANCE_REQUIRED";

        throw error;
      }

      /* CREATE ACCOUNT */

      const data = await api.post(
        "/api/auth/signup",
        {
          ...userData,

          acceptedTerms: true,

          termsVersion:
            LEGAL_VERSIONS.terms,

          privacyPolicyVersion:
            LEGAL_VERSIONS.privacy,
        },
        false
      );

      /* EMAIL VERIFICATION REQUIRED */

      const verificationData =
        getVerificationData(data);

      if (verificationData) {
        await logoutUser();

        resetAuthState();

        return verificationData;
      }

      /* DEVELOPMENT MODE COMPATIBILITY */

      if (!data.success) {
        throw new Error(
          data.message ||
            "Unable to create account."
        );
      }

      return data;
    },
    [resetAuthState]
  );

  /* =====================================================
     SECURE LOGOUT
  ===================================================== */

  const logout = useCallback(async () => {
    try {
      await logoutUser();

      resetAuthState();

    } catch (error) {
      setAuthError(
        error.message ||
          "Logout failed."
      );

      throw error;
    }
  }, [resetAuthState]);

  /* =====================================================
     UPDATE USER
  ===================================================== */

  const updateUser = useCallback(
    (updatedUser) => {
      const currentUser =
        getStoredUser();

      if (!currentUser) {
        return;
      }

      const mergedUser = {
        ...currentUser,
        ...updatedUser,
      };

      saveAuthSession({
        user: mergedUser,
      });

      syncAuthState();
    },
    [syncAuthState]
  );

  /* =====================================================
     RELOAD USER PROFILE
  ===================================================== */

  const refreshUser = useCallback(async () => {
    try {
      const data = await api.get(
        "/api/auth/me"
      );

      if (data.success && data.user) {
        saveAuthSession({
          user: data.user,
        });

        syncAuthState();

        return data.user;
      }

      return null;

    } catch (error) {
      if (
        error.code ===
          "EMAIL_VERIFICATION_REQUIRED" ||
        error.code ===
          "OWNER_VERIFICATION_REQUIRED" ||
        error.code ===
          "SESSION_REVOKED" ||
        error.status === 401
      ) {
        resetAuthState();
      }

      throw error;
    }
  }, [
    syncAuthState,
    resetAuthState,
  ]);

  /* =====================================================
     EMAIL VERIFICATION STATUS
  ===================================================== */

  const isEmailVerified =
    user?.emailVerified === true;

  /* =====================================================
     LEGAL ACCEPTANCE STATUS
  ===================================================== */

  const hasCurrentLegalAcceptance = Boolean(
    user?.termsAcceptedAt &&
    user?.privacyAcknowledgedAt &&
    user?.termsVersion ===
      LEGAL_VERSIONS.terms &&
    user?.privacyPolicyVersion ===
      LEGAL_VERSIONS.privacy
  );

  /* =====================================================
     CONTEXT VALUE
  ===================================================== */

  const value = useMemo(
    () => ({
      user,

      token,

      loading,

      authError,

      isAuthenticated: Boolean(
        user &&
        token &&
        !loading &&
        !authError
      ),

      isEmailVerified,

      hasCurrentLegalAcceptance,

      legalVersions: LEGAL_VERSIONS,

      login,

      googleLogin,

      signup,

      logout,

      updateUser,

      refreshUser,

      retryAuth: initializeAuth,
    }),
    [
      user,
      token,
      loading,
      authError,
      isEmailVerified,
      hasCurrentLegalAcceptance,
      login,
      googleLogin,
      signup,
      logout,
      updateUser,
      refreshUser,
      initializeAuth,
    ]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

/* =====================================================
   CUSTOM AUTH HOOK
===================================================== */

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider."
    );
  }

  return context;
}

export default AuthContext;