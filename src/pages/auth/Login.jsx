import React, { useEffect, useMemo, useRef, useState } from "react";
import GlassBG from "../../components/glass/GlassBG";
import {
  signInWithPopup,
  GoogleAuthProvider,
  FacebookAuthProvider,
  GithubAuthProvider,
} from "firebase/auth";
import { auth } from "../../firebase/config";
import { useLocation, useNavigate } from "react-router-dom";
import { z } from "zod";
import { FcGoogle } from "react-icons/fc";
import { FaGithub, FaFacebook, FaEye, FaEyeSlash } from "react-icons/fa";
import loginIllustration from "../../assets/loginimage.png";
import useDarkMode from "../../utils/useDarkMode";

const BASE_URL = import.meta.env.VITE_BASE_URL;

// Zod schema for login validation
const loginSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
});

export default function LoginForm() {
  const { darkMode } = useDarkMode(); // Ensure dark mode is synced

  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [showPassword, setShowPassword] = useState(false);

  // UX additions
  const [touched, setTouched] = useState({ email: false, password: false });
  const [errors, setErrors] = useState({ email: "", password: "" });
  const [capsLock, setCapsLock] = useState(false);

  const refs = {
    email: useRef(null),
    password: useRef(null),
  };

  const navigate = useNavigate();
  const location = useLocation();

  // Pick up "flash" message from Register redirect
  useEffect(() => {
    const flash = location.state?.flash;
    if (flash) {
      setMessage(flash);
      // Clear the flash from history state
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const result = loginSchema.safeParse(form);
    if (result.success) {
      setErrors({ email: "", password: "" });
      return true;
    }
    const flat = result.error.flatten();
    const nextErrors = {
      email: flat.fieldErrors.email?.[0] || "",
      password: flat.fieldErrors.password?.[0] || "",
    };
    setErrors(nextErrors);
    return false;
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((t) => ({ ...t, [name]: true }));
    validateForm();
  };

  const firstInvalidField = useMemo(() => {
    return ["email", "password"].find((f) => errors[f]);
  }, [errors]);

  useEffect(() => {
    if (firstInvalidField && refs[firstInvalidField]?.current) {
      refs[firstInvalidField].current.focus();
    }
  }, [firstInvalidField]);

  // Helper: extract token from various shapes
  const extractToken = (data) => {
    if (!data) return null;
    const candidates = [
    data?.data?.access_token,  // ← Your API format
    data?.access_token,
    data?.data?.accessToken,
    data?.accessToken,
    data?.data?.token,
    data?.token,
    data?.jwt,
    ];
    return candidates.find(Boolean) || null;
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setMessage(null);

  setTouched({ email: true, password: true });
  const ok = validateForm();
  if (!ok) return;

  setLoading(true);
  try {
    const url = `${BASE_URL}/auth/login`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const text = await res.text();
    let data;
    try {
      data = text ? JSON.parse(text) : {};
    } catch {
      data = { raw: text };
    }

    console.log('🔐 Login API Response:', data); // Debug log

    if (!res.ok) {
      const serverMessage = data?.message || data?.error || data?.errors?.[0] || "Login failed";
      setMessage(serverMessage);
      setLoading(false);
      return;
    }

    // Extract access token
    const accessToken = data?.data?.access_token;
    if (accessToken) {
      localStorage.setItem("token", accessToken);
      console.log('✅ Access token stored');
    } else {
      console.warn('⚠️ No access token found in response');
    }

    // Extract refresh token - FIXED VERSION
    const refreshToken = data?.data?.refresh_token;
    if (refreshToken) {
      localStorage.setItem("refreshToken", refreshToken);
      console.log('✅ Refresh token stored:', refreshToken.substring(0, 10) + '...');
    } else {
      console.warn('⚠️ No refresh token found in response');
      console.log('🔍 Available data.data keys:', Object.keys(data.data || {}));
    }

    // Extract user data
    const userObj = data?.data?.user;
    if (userObj) {
      const userData = {
        id: userObj.id,
        name: userObj.first_name + ' ' + userObj.last_name,
        username: userObj.username,
        email: userObj.email,
        role: userObj.role,
        about_me: userObj.about_me,
        profile: userObj.profile,
        created_at: userObj.created_at,
        updated_at: userObj.updated_at
      };
      localStorage.setItem("user", JSON.stringify(userData));
      console.log('✅ User data stored');
    }

    setMessage("Login successful! Redirecting...");
    
    // Verify storage before redirect
    console.log('🔍 LocalStorage verification:', {
      token: !!localStorage.getItem("token"),
      refreshToken: !!localStorage.getItem("refreshToken"),
      user: !!localStorage.getItem("user")
    });
    
    window.location.href = "/";
  } catch (err) {
    console.error("❌ Login error:", err);
    setMessage("Something went wrong. Please try again.");
  } finally {
    setLoading(false);
  }
};

  // Firebase social login
  const handleSocialLogin = async (provider) => {
    setLoading(true);
    setMessage(null);
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      const userData = {
        name: user.displayName || user.email.split("@")[0],
        email: user.email,
        photoURL: user.photoURL,
        isFirebase: true,
      };
      localStorage.setItem("user", JSON.stringify(userData));
      setMessage("Login successful! Redirecting...");
      window.location.href = "/";
    } catch (err) {
      setMessage(err.message || "Social login failed");
    } finally {
      setLoading(false);
    }
  };

  const isSubmitDisabled =
    loading || !form.email || !form.password || !!firstInvalidField;

  return (
    <div className={`relative min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900`}>
      <GlassBG />
      <div className="relative z-10 flex w-full max-w-4xl bg-white/10 dark:bg-gray-900/20 backdrop-blur-2xl rounded-3xl shadow-2xl overflow-hidden border border-white/20 dark:border-gray-700/30">
        {/* Left Illustration */}
        <div className="hidden md:flex w-1/2 items-center justify-center bg-gradient-to-br from-blue-200/50 to-purple-200/50 dark:from-blue-900/30 dark:to-purple-900/30 p-8">
          <img
            src={loginIllustration}
            alt="login illustration"
            className="max-w-xs md:max-w-sm drop-shadow-2xl"
          />
        </div>

        {/* Right Form */}
        <form
          onSubmit={handleSubmit}
          className="w-full md:w-1/2 p-10 flex flex-col justify-center bg-white/5 dark:bg-gray-800/5"
        >
          <h1 className="text-3xl font-semibold text-center text-gray-800 dark:text-white mb-8">
            Login to your account
          </h1>

          {/* Email */}
          <div className="mb-6">
            <label htmlFor="email" className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">
              Email
            </label>
            <input
              ref={refs.email}
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Enter email"
              inputMode="email"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              aria-invalid={!!(touched.email && errors.email)}
              aria-describedby="email-error"
              className={`w-full border-b-2 bg-transparent outline-none py-2 px-2 text-gray-800 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 ${
                touched.email && errors.email
                  ? "border-red-400 dark:border-red-500 focus:border-red-500 dark:focus:border-red-400"
                  : "border-gray-300 dark:border-gray-600 focus:border-purple-500 dark:focus:border-purple-400"
              }`}
              required
            />
            {touched.email && errors.email && (
              <p id="email-error" className="mt-2 text-xs text-red-600 dark:text-red-400">
                {errors.email}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="mb-2 relative">
            <label htmlFor="password" className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">
              Password
            </label>
            <input
              ref={refs.password}
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              value={form.password}
              onChange={handleChange}
              onBlur={handleBlur}
              onKeyUp={(e) => setCapsLock(e.getModifierState?.("CapsLock"))}
              onKeyDown={(e) => setCapsLock(e.getModifierState?.("CapsLock"))}
              placeholder="Enter password"
              autoComplete="current-password"
              aria-invalid={!!(touched.password && errors.password)}
              aria-describedby="password-error"
              className={`w-full border-b-2 bg-transparent outline-none py-2 px-2 pr-10 text-gray-800 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 ${
                touched.password && errors.password
                  ? "border-red-400 dark:border-red-500 focus:border-red-500 dark:focus:border-red-400"
                  : "border-gray-300 dark:border-gray-600 focus:border-purple-500 dark:focus:border-purple-400"
              }`}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-2 top-[38px] text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
            {touched.password && errors.password && (
              <p id="password-error" className="mt-2 text-xs text-red-600 dark:text-red-400">
                {errors.password}
              </p>
            )}
            {form.password && capsLock && !errors.password && (
              <p className="mt-2 text-xs text-yellow-600 dark:text-yellow-400">Caps Lock is on</p>
            )}
          </div>

          {/* Helper row */}
          <div className="flex items-center justify-end mb-6">
            <button
              type="button"
              className="text-xs text-purple-600 dark:text-purple-400 hover:underline"
              onClick={() => navigate("/auth/forgot")}
            >
              Forgot password?
            </button>
          </div>

          {/* Login button */}
          <button
            type="submit"
            disabled={isSubmitDisabled}
            className={`w-full py-3 rounded-2xl text-white font-medium shadow-lg transition ${
              isSubmitDisabled
                ? "bg-purple-400 dark:bg-purple-500/50 cursor-not-allowed"
                : "bg-gradient-to-r from-purple-600 to-indigo-500 dark:from-purple-700 dark:to-indigo-600 hover:opacity-90"
            }`}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          {/* Divider */}
          <div className="flex items-center my-6">
            <hr className="flex-1 border-gray-300 dark:border-gray-600" />
            <span className="px-3 text-gray-500 dark:text-gray-400 text-sm">or login with</span>
            <hr className="flex-1 border-gray-300 dark:border-gray-600" />
          </div>

          {/* Social logins */}
          <div className="flex justify-center gap-3 mb-6">
            <button
              type="button"
              onClick={() => handleSocialLogin(new GoogleAuthProvider())}
              className="flex items-center gap-2 border border-gray-300 dark:border-gray-600 px-3 py-2 rounded-full hover:bg-gray-50 dark:hover:bg-gray-700 transition disabled:opacity-60 text-sm text-gray-700 dark:text-gray-300"
              disabled={loading}
            >
              <FcGoogle size={18} /> Google
            </button>
            <button
              type="button"
              onClick={() => handleSocialLogin(new GithubAuthProvider())}
              className="flex items-center gap-2 border border-gray-300 dark:border-gray-600 px-3 py-2 rounded-full hover:bg-gray-50 dark:hover:bg-gray-700 transition disabled:opacity-60 text-sm text-gray-700 dark:text-gray-300"
              disabled={loading}
            >
              <FaGithub size={18} /> Github
            </button>
            <button
              type="button"
              onClick={() => handleSocialLogin(new FacebookAuthProvider())}
              className="flex items-center gap-2 border border-gray-300 dark:border-gray-600 px-3 py-2 rounded-full hover:bg-gray-50 dark:hover:bg-gray-700 transition text-blue-600 dark:text-blue-400 disabled:opacity-60 text-sm"
              disabled={loading}
            >
              <FaFacebook size={18} /> Facebook
            </button>
          </div>

          {/* Sign up link */}
          <p className="text-center text-sm text-gray-600 dark:text-gray-400">
            Don't have an account?{" "}
            <button
              type="button"
              className="text-purple-600 dark:text-purple-400 hover:underline font-medium cursor-pointer"
              onClick={() => navigate("/auth/register")}
            >
              Sign Up
            </button>
          </p>

          {/* Message */}
          {message && (
            <div
              className={`mt-4 p-3 rounded-lg text-center text-sm ${
                message.toLowerCase().includes("success")
                  ? "text-green-800 dark:text-green-300 bg-green-100 dark:bg-green-900/30 border border-green-200 dark:border-green-800"
                  : "text-red-800 dark:text-red-300 bg-red-100 dark:bg-red-900/30 border border-red-200 dark:border-red-800"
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