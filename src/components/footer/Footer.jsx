import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faXTwitter,
  faInstagram,
  faYoutube,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";
import logo from "../../assets/crevoV1-cropped.svg";
import istadLogo from "../../assets/ISTAD.png";
import { Link } from "react-router-dom";

const CrevoFooter = () => {
  return (
    <footer className="bg-gradient-to-b from-white via-purple-50 to-pink-50 border-t border-gray-100 py-5 sm:py-5 px-4 sm:px-8 md:px-12 relative overflow-hidden">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-purple-100/30 via-pink-100/20 to-white/50 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        {/* === Top Section === */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-16 mb-12 text-center sm:text-left">
          {/* Brand */}
          <div>
            <img
              src={logo}
              alt="Crevo Logo"
              className="w-24 sm:w-28 md:w-32 h-auto mx-auto sm:mx-0 mb-4"
            />
            <p className="text-gray-600 leading-relaxed mb-6 font-[Nunito Sans] text-[14px] sm:text-[15px] md:text-[16px]">
              Crevo empowers creators to design, manage, and share digital
              experiences beautifully and efficiently.
            </p>

            {/* Social Icons */}
            <div className="flex justify-center sm:justify-start space-x-3 sm:space-x-4 mt-2">
              {[
                { icon: faXTwitter, color: "hover:text-black" },
                { icon: faInstagram, color: "hover:text-pink-500" },
                { icon: faYoutube, color: "hover:text-red-500" },
                { icon: faLinkedin, color: "hover:text-blue-600" },
              ].map((item, i) => (
                <a
                  key={i}
                  href="#"
                  className={`text-gray-500 ${item.color} transition-all transform hover:scale-125 duration-200 bg-white rounded-full p-2 sm:p-2.5 shadow hover:shadow-lg`}
                >
                  <FontAwesomeIcon icon={item.icon} size="lg" />
                </a>
              ))}
            </div>
          </div>

          {/* Template */}
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-primary mb-5 tracking-wide">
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
                    className="block text-gray-600 hover:text-purple-700 font-medium transition-colors duration-200 px-2 py-1 rounded hover:bg-purple-50 text-sm sm:text-base"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About Us */}
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-primary mb-5 tracking-wide">
              About Us
            </h3>
            <ul className="space-y-2 sm:space-y-3 font-[Nunito Sans]">
              <li>
                <Link
                  to="/about"
                  className="block text-gray-600 hover:text-purple-700 font-medium transition-colors duration-200 px-2 py-1 rounded hover:bg-purple-50 text-sm sm:text-base"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/support"
                  className="block text-gray-600 hover:text-purple-700 font-medium transition-colors duration-200 px-2 py-1 rounded hover:bg-purple-50 text-sm sm:text-base"
                >
                  Legal Notice
                </Link>
              </li>
            </ul>
          </div>

          {/* Sponsor */}
          <div className="flex flex-col items-center md:items-end justify-center text-center md:text-right">
            <span className="text-primary text-base sm:text-lg font-semibold tracking-wide mb-3 sm:mb-2">
              Sponsored by ISTAD
            </span>
            <img
              src={istadLogo}
              alt="ISTAD Logo"
              className="w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 rounded-full shadow-lg ring-4 ring-purple-200 hover:ring-pink-200 transition-all duration-300 border-2 border-white"
            />
          </div>
        </div>

        {/* === Bottom Section === */}
        <div className="border-t border-gray-200 pt-6 text-center font-[Nunito Sans]">
          <p className="text-gray-500 text-xs sm:text-sm md:text-base leading-relaxed">
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold text-primary">Crevo</span>. All
            Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default CrevoFooter;