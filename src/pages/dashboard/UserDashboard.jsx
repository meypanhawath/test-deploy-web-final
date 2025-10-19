import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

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
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 p-8">
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden flex">
        {/* Sidebar */}
        <div className="w-64 bg-white border-r border-gray-200 p-6 flex flex-col">
          <div className="flex flex-col items-center text-center mb-8">
            <img
              src="https://png.pngtree.com/png-vector/20231019/ourmid/pngtree-user-profile-avatar-png-image_10211467.png"
              alt="Profile"
              className="w-20 h-20 rounded-full shadow-md mb-3"
            />
            <h2 className="text-xl font-bold text-gray-900">Theoun</h2>
            <span className="text-base text-gray-600">Seyha</span>
          </div>

          <nav className="space-y-1 mb-8">
            <Link
              to="/dashboard"
              className="block w-full text-left px-4 py-2 rounded-lg bg-gray-900 text-white text-sm font-medium"
            >
              Dashboard
            </Link>
            <Link
              to="/domain"
              className="block w-full text-left px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-50 text-sm font-medium"
            >
              Domain
            </Link>
            <Link
              to="/user/profile"
              className="block w-full text-left px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-50 text-sm font-medium"
            >
              Account Setting
            </Link>
            <Link
              to="/draft"
              className="block w-full text-left px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-50 text-sm font-medium"
            >
              Draft
            </Link>
            <Link
              to="/dashboard/asset"
              className="block w-full text-left px-4 py-2 rounded-lg text-gray-700 hover:bg-gray-50 text-sm font-medium"
            >
              Asset
            </Link>
          </nav>

          <div className="mt-auto pt-8">
            <button
              onClick={() => {
                localStorage.removeItem("token");
                navigate("/auth/login");
              }}
              className="flex items-center w-full px-4 py-2 hover:bg-gray-50 rounded-lg text-gray-700 font-medium text-sm"
            >
              Logout
              <svg
                className="w-4 h-4 ml-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8 bg-gray-50">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Dashboard</h1>
            <p className="text-gray-500 text-sm">Published site</p>
          </div>

          {loading ? (
            <div className="flex justify-center items-center h-40">
              <div className="w-10 h-10 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
              <span className="ml-4 text-gray-500">Loading projects...</span>
            </div>
          ) : error ? (
            <div className="text-red-500 text-center p-4 bg-red-50 rounded-lg">
              {error}
            </div>
          ) : projects.length === 0 ? (
            // Show static demo projects if no projects
            <div className="space-y-4">
              {demoProjects.map((demoProject) => (
                <div
                  key={demoProject.id}
                  className="flex items-start gap-4 bg-white rounded-lg shadow-sm border border-gray-200 p-4"
                >
                  <img
                    src={demoProject.thumbnail}
                    alt="Site Preview"
                    className="w-48 h-28 object-cover rounded-lg border border-gray-200 flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-base text-gray-900 mb-1">
                      {demoProject.name}
                    </div>
                    <div className="text-gray-600 text-sm mb-1 truncate">
                      {demoProject.project_url}
                    </div>
                    <div className="text-gray-500 text-xs mb-3">
                      Website trial expires on{" "}
                      <span className="font-medium">Sep 3, 2025</span>
                    </div>
                    <div className="flex gap-3">
                      <a
                        href={demoProject.project_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-1.5 rounded-md font-medium text-sm transition-colors"
                      >
                        WEBSITE
                      </a>
                      <a
                        href={demoProject.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-white border border-gray-300 text-gray-700 px-5 py-1.5 rounded-md font-medium text-sm hover:bg-gray-50 transition-colors"
                      >
                        EDIT
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="flex items-start gap-4 bg-white rounded-lg shadow-sm border border-gray-200 p-4"
                >
                  <img
                    src={
                      project.thumbnail ||
                      "https://via.placeholder.com/200x120.png?text=No+Preview"
                    }
                    alt="Site Preview"
                    className="w-48 h-28 object-cover rounded-lg border border-gray-200 flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-base text-gray-900 mb-1">
                      {project.name || "Your Site Title"}
                    </div>
                    <div className="text-gray-600 text-sm mb-1 truncate">
                      {project.project_url ||
                        "bronze-chinchilla-t6d8.squarespace.com"}
                    </div>
                    <div className="text-gray-500 text-xs mb-3">
                      Website trial expires on{" "}
                      <span className="font-medium">Sep 3, 2025</span>
                    </div>
                    <div className="flex gap-3">
                      {project.project_url && (
                        <a
                          href={project.project_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-1.5 rounded-md font-medium text-sm transition-colors"
                        >
                          WEBSITE
                        </a>
                      )}
                      <a
                        href={project.github_url || "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-white border border-gray-300 text-gray-700 px-5 py-1.5 rounded-md font-medium text-sm hover:bg-gray-50 transition-colors"
                      >
                        EDIT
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
              <button className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 text-gray-600 hover:bg-gray-50 transition-colors">
                &lt;
              </button>
              <span className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-900 text-white text-sm font-medium">
                1
              </span>
              <button className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 text-gray-600 hover:bg-gray-50 transition-colors">
                &gt;
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;