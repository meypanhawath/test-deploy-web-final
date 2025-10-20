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

  // ✅ Optional: Test token on mount (this triggers refresh automatically if needed)
  useEffect(() => {
    const testToken = async () => {
      const accessToken = localStorage.getItem("token");
      if (accessToken) {
        try {
          // prefer using a configured API base; fallback to relative path
          const apiBase = import.meta.env.VITE_API_BASE_URL || "";
          const res = await fetchWithAuth(`${apiBase}/api/user/me`); // adjust endpoint if needed

          if (!res.ok) {
            console.log("Access token invalid");
            return;
          }

          const ct = res.headers.get("content-type") || "";
          if (!ct.includes("application/json")) {
            console.warn("[testToken] expected JSON but got:", ct);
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
        className={`transition-transform duration-700 ${
          show ? "translate-y-0" : "-translate-y-40"
        } bg-white backdrop-blur-lg shadow-md`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          {/* Logo */}
          <img
            src={logo}
            alt="logo"
            className="w-28 cursor-pointer"
            onClick={() => navigate("/")}
          />

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-10 text-[#6840CE]">
            {menuLinks.map((link) => (
              <h2
                key={link.label}
                className="cursor-pointer text-lg font-medium hover:underline hover:underline-offset-4"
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
              className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition"
            >
              {darkMode ? (
                <FiSun className="text-yellow-500 text-xl" />
              ) : (
                <FiMoon className="text-gray-700 text-xl" />
              )}
            </motion.button>

            {user ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-3 p-2 rounded-full hover:bg-gray-100 transition-all"
                >
                  <img
                    src={user.photoURL || getDefaultAvatar(user.name || user.email)}
                    alt="profile"
                    className="w-10 h-10 rounded-full border-2 border-primary object-cover"
                  />
                </button>

                {dropdownOpen && (
                  <div className="absolute right-0 top-full mt-3 w-64 bg-white rounded-2xl shadow-lg border border-gray-200 py-4 z-50">
                    <div className="flex items-center gap-4 px-4 pb-4 border-b border-gray-200">
                      <img
                        src={user.photoURL || getDefaultAvatar(user.name || user.email)}
                        alt="profile"
                        className="w-12 h-12 rounded-full border-2 border-primary object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-black truncate">
                          {user.name || "User"}
                        </h3>
                        <p className="text-sm text-gray-600 truncate">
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
                        className="w-full flex items-center gap-2 px-4 py-2 text-left hover:bg-gray-100"
                      >
                        <FiUser /> Profile
                      </button>
                      <button
                        onClick={() => {
                          navigate("/dashboard");
                          setDropdownOpen(false);
                        }}
                        className="w-full flex items-center gap-2 px-4 py-2 text-left hover:bg-gray-100"
                      >
                        <MdDashboard /> Dashboard
                      </button>
                      <button
                        onClick={confirmLogout}
                        className="w-full flex items-center gap-2 px-4 py-2 text-left text-red-500 hover:bg-red-50 mt-2"
                      >
                        <FiLogOut /> Log Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <button
                  onClick={() => navigate("/auth/login")}
                  className="px-6 py-2 text-white rounded-full bg-primary hover:bg-hover-primary transition-all"
                >
                  Log in
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-3">
            <button
              onClick={() => setMobileMenu(!mobileMenu)}
              className="text-2xl text-gray-900"
            >
              {mobileMenu ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>

        {mobileMenu && (
          <div className="md:hidden bg-white p-4 flex flex-col gap-3 border-t border-gray-200">
            {menuLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => {
                  navigate(link.path);
                  setMobileMenu(false);
                }}
                className="text-lg font-medium text-[#6840CE]"
              >
                {link.label}
              </button>
            ))}

            {/* 🌙 Toggle for mobile */}
            <motion.button
              whileTap={{ scale: 0.8, rotate: 180 }}
              whileHover={{ scale: 1.2 }}
              transition={{ type: "spring", stiffness: 300 }}
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition self-start"
            >
              {darkMode ? (
                <FiSun className="text-yellow-500 text-xl" />
              ) : (
                <FiMoon className="text-gray-700 text-xl" />
              )}
            </motion.button>

            {user ? (
              <>
                <button
                  onClick={() => {
                    navigate("/user/profile");
                    setMobileMenu(false);
                  }}
                  className="text-[#6840CE]"
                >
                  Profile
                </button>
                <button
                  onClick={confirmLogout}
                  className="text-red-500"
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
                className="px-4 py-2 bg-primary text-white rounded-full"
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