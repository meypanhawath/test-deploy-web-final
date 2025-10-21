import React from "react";
import { Link } from "react-router-dom";

const draftProjects = [
  {
    id: "draft1",
    name: "Hey, I'm Ratana.",
    project_url: "bronze-chinchilla-ld6d8.squarespace.com",
    thumbnail:
      "https://marketplace.canva.com/EAFwckKNjDE/2/0/1600w/canva-black-white-grayscale-portfolio-presentation-vzScEqAI__M.jpg",
  },
  {
    id: "draft2",
    name: "Subscribe Now to Our Newsletter",
    project_url: "bronze-chinchilla-ld6d8.squarespace.com",
    thumbnail:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: "draft3",
    name: "BLOCK CHAIN TECHNOLOGY",
    project_url: "bronze-chinchilla-ld6d8.squarespace.com",
    thumbnail:
      "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80",
  },
];

const Draft = () => {
  const [darkMode, setDarkMode] = React.useState(false);

  // Check for dark mode preference on component mount
  React.useEffect(() => {
    const isDark = localStorage.getItem('darkMode') === 'true';
    setDarkMode(isDark);
    if (isDark) {
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    localStorage.setItem('darkMode', newDarkMode.toString());
    
    if (newDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-50 to-slate-100 dark:from-gray-900 dark:to-gray-800 p-8">
      <div className="max-w-7xl w-full bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden flex border border-gray-200 dark:border-gray-700">
        {/* Sidebar */}
        <div className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 p-6 flex flex-col">
          <div className="flex flex-col items-center text-center mb-8">
            <img
              src="https://png.pngtree.com/png-vector/20231019/ourmid/pngtree-user-profile-avatar-png-image_10211467.png"
              alt="Profile"
              className="w-20 h-20 rounded-full shadow-md mb-3 border border-gray-200 dark:border-gray-600"
            />
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Theoun</h2>
            <span className="text-base text-gray-600 dark:text-gray-400">Seyha</span>
          </div>

          <nav className="space-y-1 mb-8">
            <Link
              to="/user/dashboard"
              className="block w-full text-left px-4 py-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 text-sm font-medium transition-colors"
            >
              Dashboard
            </Link>
            <Link
              to="/user/asset"
              className="block w-full text-left px-4 py-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 text-sm font-medium transition-colors"
            >
              Asset
            </Link>
            <Link
              to="/user/profile"
              className="block w-full text-left px-4 py-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 text-sm font-medium transition-colors"
            >
              Account Setting
            </Link>
            <Link
              to="/user/draft"
              className="block w-full text-left px-4 py-2 rounded-lg bg-gray-900 dark:bg-gray-700 text-white dark:text-gray-100 text-sm font-medium transition-colors"
            >
              Draft
            </Link>
          </nav>

          {/* Dark Mode Toggle */}
          <div className="mb-4">
            <button
              onClick={toggleDarkMode}
              className="flex items-center justify-between w-full px-4 py-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <span className="text-sm font-medium">
                {darkMode ? 'Light Mode' : 'Dark Mode'}
              </span>
              {darkMode ? (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                </svg>
              )}
            </button>
          </div>

          <div className="mt-auto pt-4 border-t border-gray-200 dark:border-gray-700">
            <button className="flex items-center w-full px-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg text-gray-700 dark:text-gray-300 font-medium text-sm transition-colors">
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
        <div className="flex-1 p-8 bg-gray-50 dark:bg-gray-900">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Draft Projects
          </h1>
          <div className="space-y-4">
            {draftProjects.map((project) => (
              <div
                key={project.id}
                className="flex items-start gap-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4 transition-colors hover:shadow-md"
              >
                <img
                  src={project.thumbnail}
                  alt="Site Preview"
                  className="w-48 h-28 object-cover rounded-lg border border-gray-200 dark:border-gray-600 flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                    {project.name}
                  </h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                    {project.project_url}
                  </p>
                  <button className="px-4 py-2 bg-purple-600 dark:bg-purple-700 text-white rounded-lg hover:bg-purple-700 dark:hover:bg-purple-600 transition-colors">
                    Edit
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Draft;