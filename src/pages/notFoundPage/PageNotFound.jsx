import React from "react";
import { Link } from "react-router-dom";

const PageNotFound = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 text-center">
        {/* Animated 404 Number */}
        <div className="relative animate__animated animate__fadeIn animate__delay-1s">
          <h1 className="text-9xl font-bold text-gray-300 opacity-50 select-none animate__animated animate__bounceIn">
            404
          </h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <h1 className="text-8xl font-bold bg-gradient-to-r from-primary to-hover-primary bg-clip-text text-transparent animate-pulse animate__animated animate__fadeIn animate__delay-2s">
              404
            </h1>
          </div>
        </div>

        {/* Main Content */}
        <div className="space-y-4">
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight animate__animated animate__fadeIn animate__delay-2s">
            Page Not Found
          </h2>
          <p className="text-lg text-gray-600 max-w-sm mx-auto leading-relaxed animate__animated animate__fadeIn animate__delay-3s">
            Sorry, we couldn't find the page you're looking for. The page might
            have been moved, deleted, or you entered an incorrect URL.
          </p>
        </div>

        {/* Decorative Elements */}
        <div className="py-6">
          <div className="w-24 h-1 bg-gradient-to-r from-rose-400 to-orange-400 mx-auto rounded-full animate__animated animate__fadeIn animate__delay-3s"></div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            to="/"
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-primary hover:bg-hover-primary transition-all duration-200 transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-offset-2 animate__animated animate__fadeIn animate__delay-4s"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
              />
            </svg>
            Go to Homepage
          </Link>

          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center px-6 py-3 border border-gray-300 text-base font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 transition-all duration-200 transform hover:-translate-y-0.5 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400 animate__animated animate__fadeIn animate__delay-4s"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Go Back
          </button>
        </div>

        {/* Additional Help */}
        <div className="pt-8">
          <p className="text-sm text-gray-500 animate__animated animate__fadeIn animate__delay-5s">
            Need help?{" "}
            <a
              href="/contact"
              className="font-medium text-primary hover:text-hover-primary transition-colors duration-200"
            >
              Contact support
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default PageNotFound;