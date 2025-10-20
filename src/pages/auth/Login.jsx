import React, { useState } from "react";
import GlassBG from "../../components/glass/GlassBG";
import {
  signInWithPopup,
  GoogleAuthProvider,
  FacebookAuthProvider,
  GithubAuthProvider,
} from "firebase/auth";
import { auth } from "../../firebase/config";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import { FcGoogle } from "react-icons/fc";
import { FaGithub, FaFacebook, FaEye, FaEyeSlash } from "react-icons/fa";
import loginIllustration from "../../assets/loginimage.png";

const BASE_URL = import.meta.env.VITE_BASE_URL;

// Zod schema for login
const loginSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  password: z
    .string()
    .min(6, { message: "Password must be at least 6 characters" }),
});

export default function LoginForm() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Helper: try common token keys and nested shapes
  const extractToken = (data) => {
    if (!data) return null;
    const candidates = [
      data.token,
      data.accessToken,
      data.access_token,
      data.jwt,
      data?.data?.token,
      data?.data?.accessToken,
      data?.data?.access_token,
      data?.result?.token,
    ];
    return candidates.find(Boolean) || null;
  };

  // Handle API Login (debug-friendly)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);

    const result = loginSchema.safeParse(form);
    if (!result.success) {
      setMessage(result.error.errors[0].message);
      return;
    }

    setLoading(true);
    try {
      console.log("BASE_URL:", BASE_URL);
      const url = `${BASE_URL}/auth/login`;
      console.log("Sending POST to:", url);

      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.email,
          password: form.password,
        }),
      });

      console.log("HTTP status:", res.status, res.statusText);

      // Read raw text first so we can show non-JSON responses too
      const text = await res.text();
      console.log("Raw response text:", text);

      let data;
      try {
        data = text ? JSON.parse(text) : {};
      } catch (err) {
        console.warn("Response is not JSON:", err);
        data = { raw: text };
      }

      console.log("Parsed response object:", data);

      if (!res.ok) {
        // Prefer server message if present
        const serverMessage =
          data?.message || data?.error || data?.errors?.[0] || "Login failed";
        console.error("Login failed:", serverMessage);
        setMessage(serverMessage);
        setLoading(false);
        return;
      }

      // Flexible token extraction
      const token = extractToken(data);
      if (token) {
        localStorage.setItem("token", token);
        console.log("Saved token to localStorage:", token);
      } else {
        console.warn(
          "No token found in response. Keys:",
          Object.keys(data || {})
        );
      }

      // refreshToken (optional)
      if (data.refreshToken || data.refresh_token || data?.data?.refreshToken) {
        const rt =
          data.refreshToken || data.refresh_token || data?.data?.refreshToken;
        localStorage.setItem("refreshToken", rt);
        console.log("Saved refreshToken:", rt);
      }

      // Save user object (flexible)
      const userObj = data.user || data.data?.user || data?.userData || null;

      if (userObj) {
        const userData = {
          name:
            userObj.name ||
            userObj.username ||
            userObj.fullName ||
            form.email.split("@")[0],
          email: userObj.email || form.email,
          photoURL: userObj.photoURL || userObj.avatar || null,
        };
        localStorage.setItem("user", JSON.stringify(userData));
        console.log("Saved user:", userData);
      } else {
        // If backend doesn't return user but you want something for navbar:
        const fallbackUser = {
          name: form.email.split("@")[0],
          email: form.email,
        };
        localStorage.setItem("user", JSON.stringify(fallbackUser));
        console.log("Saved fallback user:", fallbackUser);
      }

      setMessage("Login successful! Redirecting...");
      // Full reload to ensure Navbar (if you prefer navigate without reload, use context)
      window.location.href = "/";
    } catch (err) {
      console.error("Fetch/login error:", err);
      setMessage("Something went wrong. Check console and Network tab.");
    } finally {
      setLoading(false);
    }
  };

  // Handle social login with Firebase
  const handleSocialLogin = async (provider) => {
    setLoading(true);
    setMessage(null);
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      // Save user info to localStorage for Navbar
      const userData = {
        name: user.displayName || user.email.split("@")[0],
        email: user.email,
        photoURL: user.photoURL,
        isFirebase: true,
      };
      localStorage.setItem("user", JSON.stringify(userData));
      console.log("Firebase social login saved user:", userData);

      setMessage("Login successful! Redirecting...");
      window.location.href = "/";
    } catch (err) {
      console.error("Social login error:", err);
      setMessage(err.message || "Social login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 overflow-hidden px-4 py-8 sm:px-6 lg:px-8">
      <GlassBG />

      <div className="relative z-10 flex flex-col lg:flex-row w-full max-w-6xl bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl overflow-hidden">
        {/* Left Illustration - Hidden on mobile, visible on tablet and up */}
        <div className="hidden lg:flex lg:w-1/2 items-center justify-center bg-gradient-to-br from-blue-200/50 to-purple-200/50 p-8 xl:p-12">
          <img
            src={loginIllustration}
            alt="login illustration"
            className="max-w-md xl:max-w-lg drop-shadow-2xl"
          />
        </div>

        {/* Right Form - Full width on mobile, half on desktop */}
        <form
          onSubmit={handleSubmit}
          className="w-full lg:w-1/2 p-6 sm:p-10 lg:p-12 xl:p-16 flex flex-col justify-center"
        >
          <h1 className="text-3xl sm:text-4xl font-semibold text-center text-gray-800 mb-8 lg:mb-10">
            Login to your account
          </h1>

          {/* Email */}
          <div className="mb-6 lg:mb-8">
            <label className="block text-sm sm:text-base font-medium text-gray-600 mb-2">
              Email
            </label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter email"
              className="w-full border-b-2 border-gray-300 bg-transparent focus:border-purple-500 outline-none py-3 text-base sm:text-lg"
              required
            />
          </div>

          {/* Password */}
          <div className="mb-6 lg:mb-8 relative">
            <label className="block text-sm sm:text-base font-medium text-gray-600 mb-2">
              Password
            </label>
            <input
              name="password"
              type={showPassword ? "text" : "password"}
              value={form.password}
              onChange={handleChange}
              placeholder="Enter password"
              className="w-full border-b-2 border-gray-300 bg-transparent focus:border-purple-500 outline-none py-3 pr-12 text-base sm:text-lg"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-2 top-11 text-gray-500 hover:text-gray-700 transition"
            >
              {showPassword ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
            </button>
          </div>

          {/* Login button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 sm:py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-500 text-white font-medium text-base sm:text-lg shadow-lg hover:opacity-90 transition disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          {/* Divider */}
          <div className="flex items-center my-6 lg:my-8">
            <hr className="flex-1 border-gray-300" />
            <span className="px-3 text-gray-500 text-sm">or login with</span>
            <hr className="flex-1 border-gray-300" />
          </div>

          {/* Social logins - Stack on mobile, row on larger screens */}
          <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 mb-6 lg:mb-8">
            <button
              type="button"
              onClick={() => handleSocialLogin(new GoogleAuthProvider())}
              className="flex items-center justify-center gap-2 border border-gray-300 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full hover:bg-gray-50 transition disabled:opacity-50 text-sm sm:text-base"
              disabled={loading}
            >
              <FcGoogle size={20} /> Google
            </button>
            <button
              type="button"
              onClick={() => handleSocialLogin(new GithubAuthProvider())}
              className="flex items-center justify-center gap-2 border border-gray-300 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full hover:bg-gray-50 transition disabled:opacity-50 text-sm sm:text-base"
              disabled={loading}
            >
              <FaGithub size={20} /> Github
            </button>
            <button
              type="button"
              onClick={() => handleSocialLogin(new FacebookAuthProvider())}
              className="flex items-center justify-center gap-2 border border-gray-300 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full hover:bg-gray-50 transition text-blue-600 disabled:opacity-50 text-sm sm:text-base"
              disabled={loading}
            >
              <FaFacebook size={20} /> Facebook
            </button>
          </div>

          {/* Sign up link */}
          <p className="text-center text-sm sm:text-base text-gray-600">
            Don't have an account?{" "}
            <button
              type="button"
              className="text-purple-600 hover:underline font-medium"
              onClick={() => navigate("/auth/register")}
            >
              Sign Up
            </button>
          </p>

          {/* Error / success message */}
          {message && (
            <div
              className={`mt-4 text-center text-sm sm:text-base ${
                message.includes("successful")
                  ? "text-green-500"
                  : "text-red-500"
              }`}
            >
              {message}
            </div>
          )}
        </form>
      </div>
    </div>
  );
}