export async function fetchWithAuth(url, options = {}) {
  // default to no-cache for API calls to avoid 304 responses from caches
  options = { cache: "no-store", ...options };

  const accessToken = localStorage.getItem("token");

  // Add Authorization header if accessToken exists
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
    ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
  };

  console.debug("[fetchWithAuth] request:", url, { accessTokenPresent: !!accessToken, options });

  let response = await fetch(url, {
    ...options,
    headers,
    // include credentials in case your backend uses cookies/sessions
    credentials: options.credentials || "same-origin",
  });

  // If token expired or invalid → refresh
  if (response.status === 401) {
    console.warn("[fetchWithAuth] 401, trying refresh token...");
    const refreshed = await tryRefreshToken();

    if (refreshed) {
      // Retry original request with new token
      const newAccessToken = localStorage.getItem("token");
      const retryHeaders = {
        ...headers,
        Authorization: `Bearer ${newAccessToken}`,
      };

      console.debug("[fetchWithAuth] retrying request with new token");
      response = await fetch(url, {
        ...options,
        headers: retryHeaders,
        credentials: options.credentials || "same-origin",
      });
    } else {
      // refresh failed → logout
      console.warn("[fetchWithAuth] refresh failed, logging out");
      logoutUser();
    }
  }

  console.debug("[fetchWithAuth] response status:", response.status, "url:", url);
  return response;
}

// Try to refresh the access token
async function tryRefreshToken() {
  const refreshToken = localStorage.getItem("refreshToken");
  if (!refreshToken) {
    console.warn("[tryRefreshToken] no refreshToken in storage");
    return false;
  }

  try {
    const API_BASE = import.meta.env.VITE_API_BASE_URL || "https://portbuild-api.srengchipor.dev";
    const endpoint = `${API_BASE.replace(/\/$/, "")}/auth/refresh`;

    // Try two possible payload shapes in case backend expects a different field name
    const payloads = [{ refresh_token: refreshToken }, { refreshToken: refreshToken }];

    for (const bodyPayload of payloads) {
      console.debug("[tryRefreshToken] attempting refresh with payload:", bodyPayload, "endpoint:", endpoint);
      const res = await fetch(endpoint, {
        method: "POST",
        cache: "no-store",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(bodyPayload),
        // use 'include' if server relies on cookies; otherwise same-origin
        credentials: "same-origin",
      });

      if (!res.ok) {
        console.debug("[tryRefreshToken] attempt failed status:", res.status);
        continue;
      }

      const data = await res.json();
      console.debug("[tryRefreshToken] response body:", data);

      // Accept multiple shapes: data.data.access_token | data.access_token | data.token
      const accessToken =
        data?.data?.access_token || data?.access_token || data?.token || data?.data?.token;
      const refreshTok =
        data?.data?.refresh_token || data?.refresh_token || data?.refreshToken || null;
      const user = data?.data?.user || data?.user || null;

      if (accessToken) {
        localStorage.setItem("token", accessToken);
        if (refreshTok) localStorage.setItem("refreshToken", refreshTok);
        if (user) localStorage.setItem("user", JSON.stringify(user));
        console.debug("[tryRefreshToken] refresh succeeded");
        return true;
      }
    }

    console.warn("[tryRefreshToken] all refresh attempts failed");
    return false;
  } catch (error) {
    console.error("[tryRefreshToken] error:", error);
    return false;
  }
}

// Handle logout cleanly
function logoutUser() {
  localStorage.removeItem("token");
  localStorage.removeItem("refreshToken");
  localStorage.removeItem("user");
  window.location.href = "/auth/login";
}
