import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Sidebar from "../../components/sidebar/Sidebar";
import CrevoFooter from "../../components/footer/Footer";

const UserDashboard = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProjects = async () => {
      setLoading(true);
      setError("");
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(
          "https://portbuild-api.srengchipor.dev/projects/me",
          {
            headers: token ? { Authorization: `Bearer ${token}` } : {},
          }
        );

        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.message || "Failed to fetch projects");
        }

        setProjects(data.data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const demoProjects = [
    {
      id: "demo1",
      name: "Demo Portfolio Site",
      project_url: "https://demo.portacraft.site",
      github_url: "https://github.com/portacraft/demo",
      thumbnail:
        "https://marketplace.canva.com/EAFwckKNjDE/2/0/1600w/canva-black-white-grayscale-portfolio-presentation-vzScEqAI__M.jpg",
    },
    {
      id: "demo2",
      name: "Demo Blog Site",
      project_url: "https://demo-blog.portacraft.site",
      github_url: "https://github.com/portacraft/demo-blog",
      thumbnail:
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: "demo3",
      name: "Demo Shop Site",
      project_url: "https://demo-shop.portacraft.site",
      github_url: "https://github.com/portacraft/demo-shop",
      thumbnail:
        "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20">
      <div className="flex">
        {/* Sidebar */}
        <Sidebar />
        
        {/* Main Content - Updated to match UserProfile structure */}
        <main className="flex-1 lg:ml-80 min-h-screen">
          <div className="p-4 sm:p-6 lg:p-8">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Dashboard
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Manage your published sites and projects
              </p>
            </div>

            {/* Projects Section */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Published Sites
                </h2>
              </div>
              
              <div className="p-6">
                {loading ? (
                  <div className="flex flex-col items-center justify-center py-12">
                    <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                    <span className="text-gray-500 dark:text-gray-400">Loading projects...</span>
                  </div>
                ) : error ? (
                  <div className="text-red-500 dark:text-red-400 text-center p-6 bg-red-50 dark:bg-red-900/20 rounded-lg">
                    <div className="flex items-center justify-center mb-2">
                      <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="font-medium">Error loading projects</span>
                    </div>
                    <p className="text-sm">{error}</p>
                  </div>
                ) : projects.length === 0 ? (
                  // Show static demo projects if no projects
                  <div className="space-y-6">
                    {demoProjects.map((demoProject) => (
                      <div
                        key={demoProject.id}
                        className="flex flex-col lg:flex-row items-start gap-6 bg-gray-50 dark:bg-gray-700/50 rounded-lg p-6 border border-gray-200 dark:border-gray-600"
                      >
                        <img
                          src={demoProject.thumbnail}
                          alt="Site Preview"
                          className="w-full lg:w-48 h-40 lg:h-32 object-cover rounded-lg border border-gray-300 dark:border-gray-600 flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="font-semibold text-lg text-gray-900 dark:text-white mb-2">
                            {demoProject.name}
                          </div>
                          <div className="text-gray-600 dark:text-gray-300 text-sm mb-2 truncate">
                            {demoProject.project_url}
                          </div>
                          <div className="text-gray-500 dark:text-gray-400 text-sm mb-4">
                            Website trial expires on{" "}
                            <span className="font-medium text-gray-700 dark:text-gray-300">Sep 3, 2025</span>
                          </div>
                          <div className="flex flex-wrap gap-3">
                            <a
                              href={demoProject.project_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="bg-primary hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-medium text-sm transition-colors flex items-center gap-2"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                              </svg>
                              VISIT WEBSITE
                            </a>
                            <a
                              href={demoProject.github_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="bg-white dark:bg-gray-600 border border-gray-300 dark:border-gray-500 text-gray-700 dark:text-gray-300 px-6 py-2.5 rounded-lg font-medium text-sm hover:bg-gray-50 dark:hover:bg-gray-500 transition-colors flex items-center gap-2"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                              </svg>
                              EDIT PROJECT
                            </a>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-6">
                    {projects.map((project) => (
                      <div
                        key={project.id}
                        className="flex flex-col lg:flex-row items-start gap-6 bg-gray-50 dark:bg-gray-700/50 rounded-lg p-6 border border-gray-200 dark:border-gray-600"
                      >
                        <img
                          src={
                            project.thumbnail ||
                            "https://via.placeholder.com/200x120.png?text=No+Preview"
                          }
                          alt="Site Preview"
                          className="w-full lg:w-48 h-40 lg:h-32 object-cover rounded-lg border border-gray-300 dark:border-gray-600 flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="font-semibold text-lg text-gray-900 dark:text-white mb-2">
                            {project.name || "Your Site Title"}
                          </div>
                          <div className="text-gray-600 dark:text-gray-300 text-sm mb-2 truncate">
                            {project.project_url ||
                              "bronze-chinchilla-t6d8.squarespace.com"}
                          </div>
                          <div className="text-gray-500 dark:text-gray-400 text-sm mb-4">
                            Website trial expires on{" "}
                            <span className="font-medium text-gray-700 dark:text-gray-300">Sep 3, 2025</span>
                          </div>
                          <div className="flex flex-wrap gap-3">
                            {project.project_url && (
                              <a
                                href={project.project_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-primary hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-medium text-sm transition-colors flex items-center gap-2"
                              >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                </svg>
                                VISIT WEBSITE
                              </a>
                            )}
                            <a
                              href={project.github_url || "#"}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="bg-white dark:bg-gray-600 border border-gray-300 dark:border-gray-500 text-gray-700 dark:text-gray-300 px-6 py-2.5 rounded-lg font-medium text-sm hover:bg-gray-50 dark:hover:bg-gray-500 transition-colors flex items-center gap-2"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                              </svg>
                              EDIT PROJECT
                            </a>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Pagination */}
                {!loading && !error && projects.length > 0 && (
                  <div className="flex justify-center items-center mt-8 gap-2">
                    <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                    <span className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary text-white text-sm font-medium">
                      1
                    </span>
                    <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Projects</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                      {loading ? "..." : projects.length}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Sites</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                      {loading ? "..." : projects.filter(p => p.project_url).length}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">In Draft</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">0</p>
                  </div>
                  <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-orange-600 dark:text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      <CrevoFooter />
    </div>
  );
};

export default UserDashboard;