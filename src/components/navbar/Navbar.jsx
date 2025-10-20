import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import logo from "../../assets/crevoV1-cropped.svg";
import { FiUser, FiLogOut, FiMenu, FiX, FiMoon, FiSun } from "react-icons/fi";
import { MdDashboard } from "react-icons/md";
import { motion } from "framer-motion";

// ✅ Import your fetch helper
import { fetchWithAuth } from "../../utils/fetchWithAuth"; // <-- adjust path to your file

const Navbar = () => {
  const [show, setShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [user, setUser] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  // ✅ Load user from localStorage and Firebase
  useEffect(() => {
    const auth = getAuth();
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        console.error("Error parsing user");
      }
    }
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser({
          name: currentUser.displayName,
          email: currentUser.email,
          photoURL: currentUser.photoURL,
          isFirebase: true,
        });
      }
    });
    return () => unsubscribe();
  }, []);

  // ✅ Test token on mount (this triggers refresh automatically if needed)
  useEffect(() => {
    const testToken = async () => {
      const accessToken = localStorage.getItem("token");
      if (accessToken) {
        try {
          const apiBase = import.meta.env.VITE_API_BASE_URL || "";
          const res = await fetchWithAuth(`${apiBase}/api/user/me`);

          if (!res.ok) {
            console.log("Access token invalid or API error:", res.status);
            return;
          }

          const ct = res.headers.get("content-type") || "";
          if (!ct.includes("application/json")) {
            console.warn("[testToken] expected JSON but got:", ct);
            const text = await res.text();  // Read the raw response text
            console.log("Response body:", text);  // Log the response body
            return;
          }

          const data = await res.json();
          console.log("User revalidated:", data);
        } catch (err) {
          console.error("Token check failed:", err);
        }
      }
    };
    testToken();
  }, []);

  // ✅ Dropdown click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // ✅ Navbar hide on scroll
  useEffect(() => {
    const controlNavbar = () => {
      setShow(window.scrollY < lastScrollY);
      setLastScrollY(window.scrollY);
    };
    window.addEventListener("scroll", controlNavbar);
    return () => window.removeEventListener("scroll", controlNavbar);
  }, [lastScrollY]);

  // ✅ Initialize theme from storage or system preference
  useEffect(() => {
    const saved = localStorage.getItem("darkMode");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initial = saved !== null ? JSON.parse(saved) : prefersDark;
    setDarkMode(initial);
  }, []);

  // ✅ Apply/remove the .dark class on <html> and persist
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);

  // ✅ Logout — clear tokens too
  const confirmLogout = () => {
    const auth = getAuth();
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");
    signOut(auth);
    setUser(null);
    setDropdownOpen(false);
    navigate("/");
  };

  const getDefaultAvatar = (name) =>
    `https://ui-avatars.com/api/?name=${encodeURIComponent(
      name || "User"
    )}&background=6366f1&color=fff&bold=true&size=128`;

  const menuLinks = [
    { label: "Templates", path: "/templates" },
    { label: "About", path: "/about" },
    { label: "Support", path: "/support" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-30 transition-colors duration-300">
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`transition-transform duration-700 ${show ? "translate-y-0" : "-translate-y-40"} bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg shadow-md border-b border-gray-200 dark:border-gray-800`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          {/* Logo */}
          <img
            src={logo}
            alt="logo"
            className="w-28 cursor-pointer filter dark:invert dark:brightness-0 dark:hue-rotate-180 transition-all duration-300"
            onClick={() => navigate("/")}
          />

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-10">
            {menuLinks.map((link) => (
              <h2
                key={link.label}
                className="cursor-pointer text-lg font-medium text-[#6840CE] dark:text-white hover:underline hover:underline-offset-4 transition-colors duration-200"
                onClick={() => navigate(link.path)}
              >
                {link.label}
              </h2>
            ))}

            {/* 🌙 Toggle Button */}
            <motion.button
              whileTap={{ scale: 0.8, rotate: 180 }}
              whileHover={{ scale: 1.3, rotate: 20 }}
              transition={{ type: "spring", stiffness: 300 }}
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 dark:bg-slate-700 dark:hover:bg-slate-600 transition-all duration-300 border border-gray-300 dark:border-slate-600"
            >
              {darkMode ? (
                <FiSun className="text-yellow-400 text-xl" />
              ) : (
                <FiMoon className="text-gray-700 dark:text-gray-300 text-xl" />
              )}
            </motion.button>

            {user ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-3 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-700 transition-all duration-200"
                >
                  <img
                    src={user.photoURL || getDefaultAvatar(user.name || user.email)}
                    alt="profile"
                    className="w-10 h-10 rounded-full border-2 border-primary dark:border-purple-500 object-cover"
                  />
                </button>

                {dropdownOpen && (
                  <div className="absolute right-0 top-full mt-3 w-64 bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-gray-200 dark:border-slate-700 py-4 z-50 backdrop-blur-lg">
                    <div className="flex items-center gap-4 px-4 pb-4 border-b border-gray-200 dark:border-slate-700">
                      <img
                        src={user.photoURL || getDefaultAvatar(user.name || user.email)}
                        alt="profile"
                        className="w-12 h-12 rounded-full border-2 border-primary dark:border-purple-500 object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-black dark:text-white truncate">
                          {user.name || "User"}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-white truncate">
                          {user.email}
                        </p>
                      </div>
                    </div>

                    <div className="py-2">
                      <button
                        onClick={() => {
                          navigate("/user/profile");
                          setDropdownOpen(false);
                        }}
                        className="w-full flex items-center gap-2 px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-slate-700 text-gray-700 dark:text-white transition-colors duration-200"
                      >
                        <FiUser className="text-gray-600 dark:text-white" />
                        Profile
                      </button>
                      <button
                        onClick={() => {
                          navigate("/dashboard");
                          setDropdownOpen(false);
                        }}
                        className="w-full flex items-center gap-2 px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-slate-700 text-gray-700 dark:text-white transition-colors duration-200"
                      >
                        <MdDashboard className="text-gray-600 dark:text-white" />
                        Dashboard
                      </button>
                      <button
                        onClick={confirmLogout}
                        className="w-full flex items-center gap-2 px-4 py-2 text-left text-red-500 dark:text-white hover:bg-red-50 dark:hover:bg-red-900/20 mt-2 transition-colors duration-200"
                      >
                        <FiLogOut />
                        Log Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <button
                  onClick={() => navigate("/auth/login")}
                  className="px-6 py-2 text-white rounded-full bg-primary hover:bg-hover-primary dark:bg-purple-600 dark:hover:bg-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Log in
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-3">
            {/* 🌙 Toggle for mobile - moved before menu button */}
            <motion.button
              whileTap={{ scale: 0.8, rotate: 180 }}
              whileHover={{ scale: 1.2 }}
              transition={{ type: "spring", stiffness: 300 }}
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 dark:bg-slate-700 dark:hover:bg-slate-600 transition-all duration-300"
            >
              {darkMode ? (
                <FiSun className="text-yellow-400 text-xl" />
              ) : (
                <FiMoon className="text-gray-700 dark:text-gray-300 text-xl" />
              )}
            </motion.button>

            <button
              onClick={() => setMobileMenu(!mobileMenu)}
              className="text-2xl text-gray-900 dark:text-white p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors duration-200"
            >
              {mobileMenu ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenu && (
          <div className="md:hidden bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg p-4 flex flex-col gap-3 border-t border-gray-200 dark:border-slate-800">
            {menuLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => {
                  navigate(link.path);
                  setMobileMenu(false);
                }}
                className="text-lg font-medium text-[#6840CE] dark:text-white hover:text-purple-600 dark:hover:text-white transition-colors duration-200 text-left py-2 px-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800"
              >
                {link.label}
              </button>
            ))}

            {user ? (
              <>
                <button
                  onClick={() => {
                    navigate("/user/profile");
                    setMobileMenu(false);
                  }}
                  className="text-[#6840CE] dark:text-white hover:text-purple-600 dark:hover:text-white text-left py-2 px-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors duration-200"
                >
                  Profile
                </button>
                <button
                  onClick={() => {
                    navigate("/dashboard");
                    setMobileMenu(false);
                  }}
                  className="text-[#6840CE] dark:text-white hover:text-purple-600 dark:hover:text-white text-left py-2 px-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors duration-200"
                >
                  Dashboard
                </button>
                <button
                  onClick={confirmLogout}
                  className="text-red-500 dark:text-white hover:text-red-600 dark:hover:text-white text-left py-2 px-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors duration-200 mt-2"
                >
                  Log Out
                </button>
              </>
            ) : (
              <button
                onClick={() => {
                  navigate("/auth/login");
                  setMobileMenu(false);
                }}
                className="px-4 py-2 bg-primary dark:bg-purple-600 text-white rounded-full hover:bg-hover-primary dark:hover:bg-purple-700 transition-all duration-300 mt-2"
              >
                Log in
              </button>
            )}
          </div>
        )}
      </motion.nav>
    </header>
  );
};

export default Navbar;