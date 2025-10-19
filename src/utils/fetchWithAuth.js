export async function fetchWithAuth(url, options = {}) {
  const accessToken = localStorage.getItem("token");

  // Add Authorization header if accessToken exists
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
    ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
  };

  let response = await fetch(url, {
    ...options,
    headers,
  });

  // If token expired or invalid → refresh
  if (response.status === 401) {
    const refreshed = await tryRefreshToken();

    if (refreshed) {
      // Retry original request with new token
      const newAccessToken = localStorage.getItem("token");
      const retryHeaders = {
        ...headers,
        Authorization: `Bearer ${newAccessToken}`,
      };

      response = await fetch(url, {
        ...options,
        headers: retryHeaders,
      });
    } else {
      // refresh failed → logout
      logoutUser();
    }
  }

  return response;
}

// Try to refresh the access token
async function tryRefreshToken() {
  const refreshToken = localStorage.getItem("refreshToken");
  if (!refreshToken) return false;

  try {
    const res = await fetch("https://portbuild-api.srengchipor.dev/auth/refresh", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ refresh_token: refreshToken }),
    });

    if (!res.ok) return false;

    const data = await res.json();
    if (data?.data?.access_token) {
      localStorage.setItem("token", data.data.access_token);
      localStorage.setItem("refreshToken", data.data.refresh_token);
      localStorage.setItem("user", JSON.stringify(data.data.user));
      return true;
    }
    return false;
  } catch (error) {
    console.error("Refresh token error:", error);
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
