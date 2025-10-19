// src/components/modal/LogoutModal.jsx
import React from "react";
import { clearAuthData } from "../../utils/auth";
import { useNavigate } from "react-router-dom";

export default function LogoutModal({ show, onClose }) {
  const navigate = useNavigate();

  if (!show) return null;

  const handleLogout = () => {
    clearAuthData();
    onClose();
    navigate("/auth/login", { replace: true });
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white/20 backdrop-blur-2xl rounded-3xl p-8 text-center shadow-2xl w-[90%] max-w-sm">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          Confirm Logout
        </h2>
        <p className="text-gray-600 mb-6">
          Are you sure you want to log out of your account?
        </p>
        <div className="flex justify-center gap-4">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-full bg-gray-400 text-white hover:bg-gray-500 transition"
          >
            Cancel
          </button>
          <button
            onClick={handleLogout}
            className="px-5 py-2 rounded-full bg-gradient-to-r from-purple-600 to-indigo-500 text-white hover:opacity-90 transition"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
