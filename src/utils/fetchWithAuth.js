export async function fetchWithAuth(url, options = {}) {
  // default to no-cache for API calls to avoid 304 responses from caches
  options = { cache: "no-store", ...options };

  const accessToken = localStorage.getItem("token");

  console.log('🔐 Fetching with auth:', url);
  console.log('🔐 Token exists:', !!accessToken);

  // Create headers object
  const headers = {
    ...(options.headers || {}),
    ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
  };

  // Only set Content-Type to JSON if body is not FormData
  // If body is FormData, let browser set Content-Type automatically with boundary
  if (!(options.body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
  }

  console.debug("[fetchWithAuth] request:", url, { 
    accessTokenPresent: !!accessToken, 
    isFormData: options.body instanceof FormData,
    options 
  });

  let response = await fetch(url, {
    ...options,
    headers,
    // include credentials in case your backend uses cookies/sessions
    credentials: options.credentials || "same-origin",
  });

  console.log('🔐 Response status:', response.status);

  // If token expired or invalid → refresh
  if (response.status === 401) {
    console.log('🔄 Token expired or invalid, attempting refresh...');
    const refreshed = await tryRefreshToken();

    if (refreshed) {
      console.log('✅ Token refreshed successfully');
      // Retry original request with new token
      const newAccessToken = localStorage.getItem("token");
      const retryHeaders = {
        ...headers,
        Authorization: `Bearer ${newAccessToken}`,
      };

      console.log('🔄 Retrying request with new token...');
      response = await fetch(url, {
        ...options,
        headers: retryHeaders,
        credentials: options.credentials || "same-origin",
      });
      console.log('🔐 Retry response status:', response.status);
    } else {
      // refresh failed → logout
      console.log('❌ Token refresh failed, logging out...');
      logoutUser();
      // Return the failed response instead of continuing
      return response;
    }
  }

  console.debug("[fetchWithAuth] response status:", response.status, "url:", url);
  return response;
}

// Try to refresh the access token
async function tryRefreshToken() {
  const refreshToken = localStorage.getItem("refreshToken");
  console.log('🔄 Refresh token exists:', !!refreshToken);
  
  if (!refreshToken) return false;

  try {
    const BASE_URL = import.meta.env.VITE_BASE_URL;
    console.log('🔄 Refreshing token with URL:', `${BASE_URL}/auth/refresh`);
    
    const res = await fetch(`${BASE_URL}/auth/refresh`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ refresh_token: refreshToken }),
    });

    console.log('🔄 Refresh response status:', res.status);

    if (!res.ok) {
      console.log('❌ Refresh failed with status:', res.status);
      return false;
    }

    const data = await res.json();
    console.log('🔄 Refresh response data:', data);

    if (data?.data?.access_token) {
      localStorage.setItem("token", data.data.access_token);
      localStorage.setItem("refreshToken", data.data.refresh_token);
      localStorage.setItem("user", JSON.stringify(data.data.user));
      console.log('✅ New tokens stored');
      return true;
    }
    console.log('❌ No access token in response');
    return false;
  } catch (error) {
    console.error("❌ Refresh token error:", error);
    return false;
  }
}

// Handle logout cleanly - PREVENT REDIRECT LOOPS
function logoutUser() {
  console.log('🚪 Logging out user...');
  
  // Only redirect if we're not already on the login page
  // const currentPath = window.location.pathname;
  // if (!currentPath.includes('/auth/login')) {
  //   localStorage.removeItem("token");
  //   localStorage.removeItem("refreshToken");
  //   localStorage.removeItem("user");
  //   window.location.href = "/auth/login";
  // }
}