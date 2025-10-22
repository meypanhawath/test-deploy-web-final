import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faXTwitter,
  faInstagram,
  faYoutube,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons"; // Correct import
import logo from "../../assets/crevoV1-cropped.svg";
import istadLogo from "../../assets/ISTAD.png";
import { Link, useNavigate } from "react-router-dom";

const CrevoFooter = () => {
  const navigate = useNavigate();

  const handleLogoClick = () => {
    // Navigate to home page
    navigate('/');
    
    // Use setTimeout to ensure the page has loaded before scrolling
    setTimeout(() => {
      const homeHeroSection = document.getElementById('home-hero');
      if (homeHeroSection) {
        homeHeroSection.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }
    }, 100);
  };

  return (
    <footer className="bg-gradient-to-b from-white via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 border-t border-gray-100 dark:border-gray-800 py-8 sm:py-10 px-4 sm:px-8 md:px-12 relative overflow-hidden transition-colors duration-300">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-purple-100/30 via-pink-100/20 to-white/50 dark:from-purple-900/10 dark:via-pink-900/5 dark:to-gray-900/20 pointer-events-none" />

      {/* Floating background elements for dark mode */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-10 -left-10 w-32 h-32 bg-purple-200/20 dark:bg-purple-600/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-pink-200/20 dark:bg-pink-600/10 rounded-full blur-3xl animate-float [animation-delay:2s]"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-blue-200/10 dark:bg-blue-600/5 rounded-full blur-2xl animate-float [animation-delay:1s]"></div>
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* === Top Section === */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-16 mb-12 text-center sm:text-left">
          {/* Brand */}
          <div className="flex flex-col items-center sm:items-start">
            <button
              onClick={handleLogoClick}
              className="focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 rounded-lg transition-all duration-300"
            >
              <img
                src={logo}
                alt="Crevo Logo"
                className="w-24 sm:w-28 md:w-32 h-auto mb-4 filter dark:invert dark:brightness-0 dark:hue-rotate-180 transition-all duration-300 cursor-pointer hover:scale-105 transform"
              />
            </button>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6 font-[Nunito Sans] text-[14px] sm:text-[15px] md:text-[16px] transition-colors duration-300 text-center sm:text-left">
              Crevo empowers creators to design, manage, and share digital
              experiences beautifully and efficiently.
            </p>

            {/* Social Icons */}
            <div className="flex justify-center sm:justify-start space-x-3 sm:space-x-4 mt-2">
              {[
                { 
                  icon: faXTwitter, 
                  color: "hover:text-black dark:hover:text-white",
                  bgColor: "hover:bg-gray-100 dark:hover:bg-gray-700"
                },
                { 
                  icon: faInstagram, 
                  color: "hover:text-pink-500 dark:hover:text-pink-400",
                  bgColor: "hover:bg-pink-50 dark:hover:bg-pink-900/20"
                },
                { 
                  icon: faYoutube, 
                  color: "hover:text-red-500 dark:hover:text-red-400",
                  bgColor: "hover:bg-red-50 dark:hover:bg-red-900/20"
                },
                { 
                  icon: faLinkedin, 
                  color: "hover:text-blue-600 dark:hover:text-blue-400",
                  bgColor: "hover:bg-blue-50 dark:hover:bg-blue-900/20"
                },
              ].map((item, i) => (
                <a
                  key={i}
                  href="#"
                  className={`text-gray-500 dark:text-gray-400 ${item.color} ${item.bgColor} transition-all transform hover:scale-110 duration-200 bg-white dark:bg-gray-800 rounded-full p-2 sm:p-2.5 shadow-md hover:shadow-lg dark:shadow-gray-900/50 dark:hover:shadow-gray-800/50 border border-gray-200 dark:border-gray-700`}
                >
                  <FontAwesomeIcon icon={item.icon} size="lg" />
                </a>
              ))}
            </div>
          </div>

          {/* Template */}
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-purple-600 dark:text-purple-400 mb-5 tracking-wide transition-colors duration-300">
              Template
            </h3>
            <ul className="space-y-2 sm:space-y-3 font-[Nunito Sans]">
              {[
                { name: "Login", to: "/auth/login" },
                { name: "Sign Up", to: "/auth/register" },
                { name: "Dashboard", to: "/dashboard" },
              ].map((item, i) => (
                <li key={i}>
                  <Link
                    to={item.to}
                    className="flex items-center text-gray-600 dark:text-gray-300 hover:text-purple-700 dark:hover:text-purple-300 font-medium transition-all duration-200 px-2 py-1 rounded-lg hover:bg-purple-50 dark:hover:bg-purple-900/30 text-sm sm:text-base group"
                  >
                    {item.name}
                    <FontAwesomeIcon 
                      icon={faArrowUpRightFromSquare} 
                      className="ml-2 text-xs opacity-70 group-hover:opacity-100 transition-opacity duration-200" 
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About Us */}
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-purple-600 dark:text-purple-400 mb-5 tracking-wide transition-colors duration-300">
              About Us
            </h3>
            <ul className="space-y-2 sm:space-y-3 font-[Nunito Sans]">
              <li>
                <Link
                  to="/about"
                  className="flex items-center text-gray-600 dark:text-gray-300 hover:text-purple-700 dark:hover:text-purple-300 font-medium transition-all duration-200 px-2 py-1 rounded-lg hover:bg-purple-50 dark:hover:bg-purple-900/30 text-sm sm:text-base group"
                >
                  Privacy Policy
                  <FontAwesomeIcon 
                    icon={faArrowUpRightFromSquare} 
                    className="ml-2 text-xs opacity-70 group-hover:opacity-100 transition-opacity duration-200" 
                  />
                </Link>
              </li>
              <li>
                <Link
                  to="/support"
                  className="flex items-center text-gray-600 dark:text-gray-300 hover:text-purple-700 dark:hover:text-purple-300 font-medium transition-all duration-200 px-2 py-1 rounded-lg hover:bg-purple-50 dark:hover:bg-purple-900/30 text-sm sm:text-base group"
                >
                  Legal Notice
                  <FontAwesomeIcon 
                    icon={faArrowUpRightFromSquare} 
                    className="ml-2 text-xs opacity-70 group-hover:opacity-100 transition-opacity duration-200" 
                  />
                </Link>
              </li>
              <li>
                <Link
                  to="/support"
                  className="flex items-center text-gray-600 dark:text-gray-300 hover:text-purple-700 dark:hover:text-purple-300 font-medium transition-all duration-200 px-2 py-1 rounded-lg hover:bg-purple-50 dark:hover:bg-purple-900/30 text-sm sm:text-base group"
                >
                  Contact Support
                  <FontAwesomeIcon 
                    icon={faArrowUpRightFromSquare} 
                    className="ml-2 text-xs opacity-70 group-hover:opacity-100 transition-opacity duration-200" 
                  />
                </Link>
              </li>
            </ul>
          </div>

          {/* Sponsor */}
          <div className="flex flex-col items-center md:items-end justify-center text-center md:text-right">
            <span className="text-purple-600 dark:text-purple-400 text-base sm:text-lg font-semibold tracking-wide mb-3 sm:mb-4 transition-colors duration-300">
              Sponsored by ISTAD
            </span>
            <img
              src={istadLogo}
              alt="ISTAD Logo"
              className="w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 rounded-full shadow-lg ring-4 ring-purple-200 dark:ring-purple-800/60 hover:ring-pink-200 dark:hover:ring-pink-800/60 transition-all duration-300 border-2 border-white dark:border-gray-800 hover:scale-105 bg-white dark:bg-gray-800 p-2"
            />
          </div>
        </div>

        {/* === Bottom Section === */}
        <div className="border-t border-gray-200 dark:border-gray-700 pt-6 text-center font-[Nunito Sans] transition-colors duration-300">
          <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm md:text-base leading-relaxed transition-colors duration-300">
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold text-purple-600 dark:text-purple-400 transition-colors duration-300">
              Crevo
            </span>. All Rights Reserved.
          </p>
        </div>
      </div>

      {/* Animation */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-10px) scale(1.05); }
        }
        .animate-float {
          animation: float 8s ease-in-out infinite;
        }
      `}</style>
    </footer>
  );
};

export default CrevoFooter;