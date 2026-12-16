/* =====================================================
   DEVFOLIO AI — CENTRAL API CLIENT
===================================================== */

export const API_URL = (
  import.meta.env.VITE_API_URL ||
  "http://localhost:5000"
).replace(/\/+$/, "");

let refreshPromise = null;
let authGeneration = 0;

/* =====================================================
   AUTH STORAGE
===================================================== */

export const getAccessToken = () => {
  return localStorage.getItem("token");
};

export const getStoredUser = () => {
  try {
    return JSON.parse(
      localStorage.getItem("user") || "null"
    );
  } catch {
    return null;
  }
};

export const saveAuthSession = (data) => {
  if (data.token) {
    localStorage.setItem("token", data.token);
  }

  if (data.user) {
    localStorage.setItem(
      "user",
      JSON.stringify(data.user)
    );
  }

  window.dispatchEvent(
    new Event("auth:updated")
  );
};

export const clearAuthSession = () => {
  authGeneration += 1;

  localStorage.removeItem("token");
  localStorage.removeItem("user");

  window.dispatchEvent(
    new Event("auth:cleared")
  );
};

/* =====================================================
   API URL BUILDER
===================================================== */

const buildUrl = (endpoint) => {
  const base = new URL(API_URL);

  const url = new URL(
    endpoint.startsWith("http")
      ? endpoint
      : `${API_URL}/${endpoint.replace(/^\/+/, "")}`
  );

  if (url.origin !== base.origin) {
    throw new Error("Invalid API origin.");
  }

  return url.toString();
};

/* =====================================================
   CHECK ACCESS TOKEN EXPIRY
===================================================== */

export const isTokenExpired = (token) => {
  if (!token) return true;

  try {
    const payload = token.split(".")[1];

    const normalized = payload
      .replace(/-/g, "+")
      .replace(/_/g, "/");

    const decoded = JSON.parse(
      atob(normalized)
    );

    if (!Number.isFinite(decoded.exp)) {
      return true;
    }

    return (
      decoded.exp * 1000 <= Date.now() + 30000
    );
  } catch {
    return true;
  }
};

/* =====================================================
   REFRESH ACCESS TOKEN
===================================================== */

export const refreshAccessToken = async () => {
  if (refreshPromise) {
    return refreshPromise;
  }

  const generation = authGeneration;

  refreshPromise = (async () => {
    try {
      const response = await fetch(
        `${API_URL}/api/auth/refresh`,
        {
          method: "POST",

          credentials: "include",

          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (
        response.status === 401 ||
        response.status === 403
      ) {
        if (generation === authGeneration) {
          clearAuthSession();
        }

        return null;
      }

      if (!response.ok) {
        throw new Error(
          "Unable to refresh session. Please retry."
        );
      }

      const data = await response.json();

      if (!data.success || !data.token) {
        throw new Error(
          "Invalid refresh response."
        );
      }

      if (generation !== authGeneration) {
        return null;
      }

      saveAuthSession(data);

      return data.token;

    } finally {
      refreshPromise = null;
    }
  })();

  return refreshPromise;
};

/* =====================================================
   BUILD AUTHENTICATED REQUEST
===================================================== */

const createRequestOptions = (
  options,
  token,
  authenticated
) => {
  const headers = new Headers(
    options.headers || {}
  );

  if (
    options.body &&
    typeof options.body === "string" &&
    !headers.has("Content-Type")
  ) {
    headers.set(
      "Content-Type",
      "application/json"
    );
  }

  headers.delete("Authorization");

  if (authenticated && token) {
    headers.set(
      "Authorization",
      `Bearer ${token}`
    );
  }

  return {
    ...options,
    headers,
    credentials: "include",
  };
};

/* =====================================================
   CENTRAL API FETCH
===================================================== */

export const apiFetch = async (
  endpoint,
  options = {},
  authenticated = true
) => {
  const url = buildUrl(endpoint);

  let token = getAccessToken();

  /* REFRESH BEFORE REQUEST IF NECESSARY */

  if (
    authenticated &&
    isTokenExpired(token)
  ) {
    token = await refreshAccessToken();
  }

  /* SEND ORIGINAL REQUEST */

  let response = await fetch(
    url,
    createRequestOptions(
      options,
      token,
      authenticated
    )
  );

  /* HANDLE EXPIRED OR INVALID TOKEN */

  if (
    response.status === 401 &&
    authenticated
  ) {
    const errorData = await response
      .clone()
      .json()
      .catch(() => ({}));

    const refreshableCodes = [
      "TOKEN_EXPIRED",
      "TOKEN_INVALID",
      "TOKEN_MISSING",
    ];

    if (
      refreshableCodes.includes(errorData.code)
    ) {
      const latestToken = getAccessToken();

      const newToken =
        latestToken &&
        latestToken !== token &&
        !isTokenExpired(latestToken)
          ? latestToken
          : await refreshAccessToken();

      /* RETRY ORIGINAL REQUEST ONCE */

      if (newToken) {
        response = await fetch(
          url,
          createRequestOptions(
            options,
            newToken,
            true
          )
        );
      }
    }

    if (
      errorData.code === "SESSION_REVOKED" ||
      errorData.code === "USER_NOT_FOUND"
    ) {
      clearAuthSession();
    }
  }

  return response;
};

/* =====================================================
   JSON RESPONSE HANDLER
===================================================== */

export const apiRequest = async (
  endpoint,
  options = {},
  authenticated = true
) => {
  const response = await apiFetch(
    endpoint,
    options,
    authenticated
  );

  const data = await response
    .json()
    .catch(() => ({}));

  if (!response.ok) {
    const error = new Error(
      data.message ||
      "Something went wrong."
    );

    error.status = response.status;
    error.code = data.code;
    error.data = data;

    throw error;
  }

  return data;
};

/* =====================================================
   API METHODS
===================================================== */

export const api = {
  get: (
    endpoint,
    options = {},
    authenticated = true
  ) =>
    apiRequest(
      endpoint,
      {
        ...options,
        method: "GET",
      },
      authenticated
    ),

  post: (
    endpoint,
    body,
    authenticated = true
  ) =>
    apiRequest(
      endpoint,
      {
        method: "POST",
        body:
          body instanceof FormData
            ? body
            : JSON.stringify(body),
      },
      authenticated
    ),

  put: (
    endpoint,
    body,
    authenticated = true
  ) =>
    apiRequest(
      endpoint,
      {
        method: "PUT",
        body:
          body instanceof FormData
            ? body
            : JSON.stringify(body),
      },
      authenticated
    ),

  patch: (
    endpoint,
    body,
    authenticated = true
  ) =>
    apiRequest(
      endpoint,
      {
        method: "PATCH",
        body:
          body instanceof FormData
            ? body
            : JSON.stringify(body),
      },
      authenticated
    ),

  delete: (
    endpoint,
    body,
    authenticated = true
  ) =>
    apiRequest(
      endpoint,
      {
        method: "DELETE",
        ...(body !== undefined
          ? { body: JSON.stringify(body) }
          : {}),
      },
      authenticated
    ),
};

/* =====================================================
   SECURE LOGOUT
===================================================== */

export const logoutUser = async () => {
  authGeneration += 1;

  if (refreshPromise) {
    await refreshPromise.catch(() => null);
  }

  const response = await fetch(
    `${API_URL}/api/auth/logout`,
    {
      method: "POST",
      credentials: "include",
    }
  );

  if (!response.ok) {
    throw new Error(
      "Logout failed. Please try again."
    );
  }

  clearAuthSession();
};

/* =====================================================
   DEFAULT EXPORT
===================================================== */

export default api;