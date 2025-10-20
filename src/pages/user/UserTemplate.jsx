import React, { useState, useEffect } from "react";

const UserTemplate = () => {
  const [portfolio, setPortfolio] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch portfolio with token
  const userPortfolio = async () => {
    try {
      const token = localStorage.getItem("token");
      const refreshToken = localStorage.getItem("refreshToken");

      if (!token) {
        throw new Error("No access token found. Please log in.");
      }

      const res = await fetch(
        `https://portbuild-api.srengchipor.dev/porfolios/me`,
        {
          headers: {  
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (res.status === 401 && refreshToken) {
        // 🔄 Try refresh flow if access token expired
        console.log("Access token expired, trying refresh...");

        const refreshRes = await fetch(
          `https://portbuild-api.srengchipor.dev/auth/refresh`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ refreshToken }),
          }
        );

        if (!refreshRes.ok) throw new Error("Failed to refresh token");

        const refreshData = await refreshRes.json();
        const newToken =
          refreshData.accessToken ||
          refreshData.access_token ||
          refreshData.token;

        if (!newToken) throw new Error("No new token from refresh");

        // Save new token
        localStorage.setItem("token", newToken);

        // Retry original request with new token
        const retryRes = await fetch(
          `https://portbuild-api.srengchipor.dev/porfolios/me`,
          {
            headers: {
              Authorization: `Bearer ${newToken}`,
              "Content-Type": "application/json",
            },
          }
        );

        if (!retryRes.ok) throw new Error("Failed after refresh retry");
        const retryData = await retryRes.json();
        setPortfolio(retryData);
      } else if (!res.ok) {
        throw new Error("Failed to fetch portfolio");
      } else {
        const data = await res.json();
        setPortfolio(data);
      }
    } catch (err) {
      setError(err.message);
      console.error("Error fetching user portfolio:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    userPortfolio();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 transition-colors duration-200">
        <div className="text-gray-800 dark:text-gray-200">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 transition-colors duration-200">
        <div className="text-red-500 dark:text-red-400">Error: {error}</div>
      </div>
    );
  }

  if (!portfolio || !portfolio.data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 transition-colors duration-200">
        <div className="text-gray-800 dark:text-gray-200">No portfolio data found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 pt-50 transition-colors duration-200">
      <div className="max-w-2xl w-full px-4">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800 dark:text-white">
          User Portfolio
        </h2>

        {/* User Info */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-4 transition-colors duration-200">
          <h3 className="text-xl font-bold mb-2 text-gray-800 dark:text-white">
            {portfolio.data.user.first_name} {portfolio.data.user.last_name}
          </h3>
          <p className="text-gray-600 dark:text-gray-300 mb-1">
            <strong className="text-gray-800 dark:text-gray-200">Username:</strong> {portfolio.data.user.username}
          </p>
          <p className="text-gray-600 dark:text-gray-300 mb-1">
            <strong className="text-gray-800 dark:text-gray-200">Email:</strong> {portfolio.data.user.email}
          </p>
        </div>

        {/* Education */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-4 transition-colors duration-200">
          <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">Education</h3>
          {portfolio.data.education && portfolio.data.education.length > 0 ? (
            portfolio.data.education.map((edu) => (
              <div
                key={edu.id}
                className="mb-4 pb-4 border-b dark:border-gray-700 last:border-b-0 last:mb-0 last:pb-0 transition-colors duration-200"
              >
                <div className="flex gap-5 items-center">
                  <img 
                    src={edu.institute_url === "string" ? "https://static.vecteezy.com/system/resources/previews/024/983/914/non_2x/simple-user-default-icon-free-png.png" : edu.institute_url} 
                    className="w-15 mb-3 rounded" 
                    alt={`${edu.institute_name} logo`} 
                  />
                  <p className="text-gray-800 dark:text-gray-200 font-semibold">
                    {edu.degree_name} at {edu.institute_name}
                  </p>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {edu.started_at} to {edu.is_completed ? edu.ended_at : "Present"}
                </p>
                {!edu.is_completed && (
                  <span className="inline-block bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs px-2 py-1 rounded mt-1 transition-colors duration-200">
                    In Progress
                  </span>
                )}
              </div>
            ))
          ) : (
            <p className="text-gray-500 dark:text-gray-400">No education information provided</p>
          )}
        </div>

        {/* Jobs */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-4 transition-colors duration-200">
          <h3 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">Work Experience</h3>
          {portfolio.data.jobs && portfolio.data.jobs.length > 0 ? (
            portfolio.data.jobs.map((job) => (
              <div
                key={job.id}
                className="mb-4 pb-4 border-b dark:border-gray-700 last:border-b-0 last:mb-0 last:pb-0 transition-colors duration-200"
              >
                <p className="text-gray-800 dark:text-gray-200 font-semibold">{job.company_name}</p>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {job.started_at} to {job.is_ended ? job.ended_at : "Present"}
                </p>
                {!job.is_ended && (
                  <span className="inline-block bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs px-2 py-1 rounded mt-1 transition-colors duration-200">
                    In Progress
                  </span>
                )}
              </div>
            ))
          ) : (
            <p className="text-gray-500 dark:text-gray-400">No work experience provided</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserTemplate;