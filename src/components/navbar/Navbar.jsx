import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import logoV2 from "../../assets/logoV2.png";
import GlassBG from "../glass/GlassBG";
import { FiUser, FiEdit, FiSettings, FiLogOut, FiMoon, FiSun } from "react-icons/fi";
import { MdDashboard } from "react-icons/md";

const Navbar = () => {
  const [show, setShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [user, setUser] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  // Get user data from localStorage or Firebase
useEffect(() => {
  const auth = getAuth();

  // Check localStorage first (API login)
  const storedUser = localStorage.getItem("user");
  if (storedUser) {
    try {
      setUser(JSON.parse(storedUser));
    } catch (error) {
      console.error("Error parsing stored user:", error);
    }
  }

  // Then listen for Firebase users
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


  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    const auth = getAuth();
    
    // Clear all stored data
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");
    
    // Firebase logout
    signOut(auth);
    
    // Reset state
    setUser(null);
    setDropdownOpen(false);
    
    // Navigate to home
    navigate("/");
  };

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    // You can add theme switching logic here
    document.documentElement.classList.toggle('dark');
  };

  const getDefaultAvatar = (name) => {
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(name || 'User')}&background=6366f1&color=fff&bold=true&size=128`;
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY) {
        setShow(false);
      } else {
        setShow(true);
      }
      setLastScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <header className="relative z-30">
      <nav
        className={`sticky top-6 transition-transform duration-700 ${
          show ? "translate-y-0" : "-translate-y-40"
        }`}
      >
        <div
          className="max-w-7xl w-250 mx-auto absolute left-115 top-10 flex items-center justify-between px-8 py-4 rounded-full
          bg-white/10 backdrop-blur-xl shadow-lg border border-white/20"
        >
          {/* Logo */}
          <img
            className="w-50 cursor-pointer transition-transform duration-300 hover:scale-105"
            src={logoV2}
            alt="logo"
            onClick={() => navigate("/")}
          />

          {/* Links */}
          <div className="flex items-center gap-10">
            {["Templates", "About", "Support"].map((item) => (
              <h2
                key={item}
                className="cursor-pointer text-lg font-medium transition-all duration-300 text-primary 
                hover:text-hover-primary hover:underline hover:underline-offset-4 hover:scale-105 hover:translate-y-[-10%]"
                onClick={() =>
                  navigate(`/${item.toLowerCase().replace(" ", "")}`)
                }
              >
                {item}
              </h2>
            ))}

            {/* Auth Section */}
            {user ? (
              <div className="relative" ref={dropdownRef}>
                {/* User Profile Button */}
                <button
                  onClick={toggleDropdown}
                  className="flex items-center gap-3 p-2 rounded-full transition-all duration-300 
                  hover:bg-white/20 hover:scale-105 group"
                >
                  <img
                    src={user.photoURL || getDefaultAvatar(user.name || user.email)}
                    alt="profile"
                    className="w-10 h-10 rounded-full border-2 border-primary 
                    group-hover:border-white transition-all duration-300 object-cover cursor-pointer"
                  />
                  {/* <span className="text-primary font-medium group-hover:text-black cursor-pointer">
                    {user.name || user.email?.split('@')[0]}
                  </span> */}
                </button>

                {/* Dropdown Menu */}
                {dropdownOpen && (
                  <div className="absolute right-0 top-full mt-3 w-80 bg-white/10 backdrop-blur-xl 
                  rounded-2xl shadow-2xl border border-white/20 py-4 z-50">
                    {/* User Info Section */}
                    <div className="flex items-center gap-4 px-6 pb-4 border-b border-white/20">
                      <img
                        src={user.photoURL || getDefaultAvatar(user.name || user.email)}
                        alt="profile"
                        className="w-16 h-16 rounded-full border-2 border-primary object-cover"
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

                    {/* Menu Items */}
                    <div className="py-2">
                      {[
                        { icon: FiUser, label: "Profile", action: () => navigate("/user/profile") },
                        { icon: FiEdit, label: "Edit Profile", action: () => navigate("/profile/edit") },
                        { icon: MdDashboard, label: "Dashboard", action: () => navigate("/dashboard") },
                        { icon: darkMode ? FiSun : FiMoon, label: darkMode ? "Light Mode" : "Dark Mode", action: toggleTheme },
                        { icon: FiSettings, label: "Settings", action: () => navigate("/settings") },
                      ].map((item, index) => (
                        <button
                          key={index}
                          onClick={() => {
                            item.action();
                            setDropdownOpen(false);
                          }}
                          className="w-full flex items-center gap-3 px-6 py-3 text-left text-black cursor-pointer 
                          hover:bg-white/20 transition-all duration-200 group"
                        >
                          <item.icon className="text-lg group-hover:scale-110 transition-transform" />
                          <span>{item.label}</span>
                        </button>
                      ))}

                      {/* Logout Button */}
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-6 py-3 text-left text-red-400 
                        hover:bg-red-500/20 transition-all duration-200 group mt-2 border-t border-gray-300 cursor-pointer"
                      >
                        <FiLogOut className="text-lg group-hover:scale-110 transition-transform" />
                        <span>Log Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                className="px-6 py-2 text-white cursor-pointer rounded-full text-lg font-medium bg-primary 
                hover:shadow-[inset_100px_0_0_0_#FFFFFF00] outline-2 outline-primary transition-all duration-400 
                hover:scale-110 hover:bg-transparent hover:text-primary hover:outline-2 hover:outline-primary"
                onClick={() => navigate("/auth/login")}
              >
                Log in
              </button>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;