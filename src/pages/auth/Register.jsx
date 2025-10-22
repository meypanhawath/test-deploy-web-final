import React, { useEffect, useMemo, useRef, useState } from "react";
import GlassBG from "../../components/glass/GlassBG";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import { FaEye, FaEyeSlash, FaGithub, FaFacebook } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import {
  signInWithPopup,
  GoogleAuthProvider,
  FacebookAuthProvider,
  GithubAuthProvider,
} from "firebase/auth";
import { auth } from "../../firebase/config";
import loginIllustration from "../../assets/loginimage.png";
import useDarkMode from "../../utils/useDarkMode";

const registerSchema = z
  .object({
    username: z.string().min(2, { message: "Username is required" }),
    email: z.string().email({ message: "Invalid email address" }),
    password: z.string().min(6, { message: "Password must be at least 6 characters" }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

const BASE_URL = import.meta.env.VITE_BASE_URL;

export default function RegisterForm() {
  const { darkMode } = useDarkMode();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState("");
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const refs = {
    username: useRef(null),
    email: useRef(null),
    password: useRef(null),
    confirmPassword: useRef(null),
  };

  useEffect(() => {
    if (!message) return;
    const t = setTimeout(() => setMessage(null), 6000);
    return () => clearTimeout(t);
  }, [message]);

  // Live password strength
  useEffect(() => {
    const value = form.password || "";
    if (!value) return setPasswordStrength("");
    if (value.length < 6) setPasswordStrength("Weak");
    else if (/[A-Z]/.test(value) && /\d/.test(value) && /[^A-Za-z0-9]/.test(value))
      setPasswordStrength("Strong");
    else setPasswordStrength("Medium");
  }, [form.password]);

  // Validate form (used on blur and submit)
  const validateForm = () => {
    const result = registerSchema.safeParse(form);
    if (result.success) {
      setErrors({});
      return true;
    }
    const flat = result.error.flatten();
    const fieldErrors = Object.fromEntries(
      Object.entries(flat.fieldErrors).map(([k, v]) => [k, v?.[0] || ""])
    );
    setErrors(fieldErrors);
    return false;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((t) => ({ ...t, [name]: true }));
    validateForm();
  };

  const firstInvalidField = useMemo(() => {
    const order = ["username", "email", "password", "confirmPassword"];
    return order.find((f) => errors[f]);
  }, [errors]);

  useEffect(() => {
    if (firstInvalidField && refs[firstInvalidField]?.current) {
      refs[firstInvalidField].current.focus();
    }
  }, [firstInvalidField]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);

    setTouched({ username: true, email: true, password: true, confirmPassword: true });
    const ok = validateForm();
    if (!ok) return;

    setLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: form.username,
          email: form.email,
          password: form.password,
          confirm_password: form.confirmPassword,
          first_name: "",
          last_name: "",
          about_me: "",
          profile: "",
        }),
      });

      const text = await res.text();
      let data = {};
      try {
        data = text ? JSON.parse(text) : {};
      } catch {
        data = { raw: text };
      }

      if (!res.ok) {
        const serverMsg =
          data?.message ||
          data?.error ||
          data?.errors?.[0] ||
          (typeof data === "string" ? data : null) ||
          "Registration failed";
        setMessage({ type: "error", text: serverMsg });
        return;
      }

      navigate("/auth/login", {
        replace: true,
        state: { flash: "Account created. Please login." },
      });
    } catch {
      setMessage({ type: "error", text: "Something went wrong. Please try again." });
    } finally {
      setLoading(false);
    }
  };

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
      navigate("/", { replace: true });
    } catch (err) {
      setMessage({ type: "error", text: err.message || "Social login failed" });
    } finally {
      setLoading(false);
    }
  };

  const isSubmitDisabled =
    loading ||
    !form.username ||
    !form.email ||
    !form.password ||
    !form.confirmPassword ||
    !!firstInvalidField;

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 overflow-hidden p-4 pt-20">
      <GlassBG />
      <div className="relative z-10 flex w-full max-w-4xl bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl overflow-hidden dark:bg-gray-800/30">
        {/* Left Illustration */}
        <div className="hidden md:flex w-1/2 items-center justify-center bg-gradient-to-br from-blue-200/50 to-purple-200/50 dark:from-blue-900/30 dark:to-purple-900/30 p-6 md:p-8">
          <img
            src={loginIllustration}
            alt="register illustration"
            className="max-w-xs md:max-w-sm drop-shadow-2xl"
          />
        </div>

        {/* Right Form */}
        <form onSubmit={handleSubmit} className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-center dark:bg-gray-800/20">
          <h1 className="text-2xl md:text-3xl font-semibold text-center text-gray-800 dark:text-white mb-8">
            Create your account
          </h1>

          {/* Username */}
          <div className="mb-5">
            <label htmlFor="username" className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">
              Username
            </label>
            <input
              ref={refs.username}
              id="username"
              name="username"
              value={form.username}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Enter username"
              autoComplete="username"
              autoCapitalize="none"
              spellCheck={false}
              aria-invalid={!!(touched.username && errors.username)}
              aria-describedby="username-error"
              className={`w-full border-b-2 bg-transparent outline-none py-2 px-2 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 ${
                touched.username && errors.username
                  ? "border-red-400 focus:border-red-500 dark:border-red-500 dark:focus:border-red-400"
                  : "border-gray-300 focus:border-purple-500 dark:border-gray-600 dark:focus:border-purple-400"
              }`}
              required
            />
            {touched.username && errors.username && (
              <p id="username-error" className="mt-2 text-xs text-red-600 dark:text-red-400">
                {errors.username}
              </p>
            )}
          </div>

          {/* Email */}
          <div className="mb-5">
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
              className={`w-full border-b-2 bg-transparent outline-none py-2 px-2 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 ${
                touched.email && errors.email
                  ? "border-red-400 focus:border-red-500 dark:border-red-500 dark:focus:border-red-400"
                  : "border-gray-300 focus:border-purple-500 dark:border-gray-600 dark:focus:border-purple-400"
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
          <div className="mb-5 relative">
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
              placeholder="Create a password"
              autoComplete="new-password"
              aria-invalid={!!(touched.password && errors.password)}
              aria-describedby="password-error"
              className={`w-full border-b-2 bg-transparent outline-none py-2 px-2 pr-10 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 ${
                touched.password && errors.password
                  ? "border-red-400 focus:border-red-500 dark:border-red-500 dark:focus:border-red-400"
                  : "border-gray-300 focus:border-purple-500 dark:border-gray-600 dark:focus:border-purple-400"
              }`}
              required
            />
            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword((s) => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
            {touched.password && errors.password && (
              <p id="password-error" className="mt-2 text-xs text-red-600 dark:text-red-400">
                {errors.password}
              </p>
            )}
          </div>

          {form.password && (
            <div className="mb-5">
              <div className="h-1.5 w-full rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
                <div
                  className={`h-full transition-all ${
                    passwordStrength === "Weak"
                      ? "bg-red-500 w-1/3"
                      : passwordStrength === "Medium"
                      ? "bg-yellow-500 w-2/3"
                      : "bg-green-500 w-full"
                  }`}
                />
              </div>
              <p
                className={`text-xs mt-2 ${
                  passwordStrength === "Weak"
                    ? "text-red-500 dark:text-red-400"
                    : passwordStrength === "Medium"
                    ? "text-yellow-600 dark:text-yellow-400"
                    : "text-green-600 dark:text-green-400"
                }`}
              >
                Password strength: {passwordStrength}
              </p>
            </div>
          )}

          {/* Confirm Password */}
          <div className="mb-5 relative">
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-2">
              Confirm Password
            </label>
            <input
              ref={refs.confirmPassword}
              id="confirmPassword"
              name="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              value={form.confirmPassword}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Confirm your password"
              autoComplete="new-password"
              aria-invalid={!!(touched.confirmPassword && errors.confirmPassword)}
              aria-describedby="confirmPassword-error"
              className={`w-full border-b-2 bg-transparent outline-none py-2 px-2 pr-10 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 ${
                touched.confirmPassword && errors.confirmPassword
                  ? "border-red-400 focus:border-red-500 dark:border-red-500 dark:focus:border-red-400"
                  : "border-gray-300 focus:border-purple-500 dark:border-gray-600 dark:focus:border-purple-400"
              }`}
              required
            />
            <button
              type="button"
              aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
              onClick={() => setShowConfirmPassword((s) => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
            {touched.confirmPassword && errors.confirmPassword && (
              <p id="confirmPassword-error" className="mt-2 text-xs text-red-600 dark:text-red-400">
                {errors.confirmPassword}
              </p>
            )}
          </div>

          {/* Register button */}
          <button
            type="submit"
            disabled={isSubmitDisabled}
            className={`w-full py-3 rounded-2xl text-white font-medium shadow-lg transition mt-2 ${
              isSubmitDisabled
                ? "bg-purple-400 dark:bg-purple-600 cursor-not-allowed"
                : "bg-gradient-to-r from-purple-600 to-indigo-500 hover:opacity-90"
            }`}
          >
            {loading ? "Registering..." : "Create Account"}
          </button>

          {/* Divider */}
          <div className="flex items-center my-6">
            <hr className="flex-1 border-gray-300 dark:border-gray-600" />
            <span className="px-3 text-gray-500 dark:text-gray-400 text-sm">or sign up with</span>
            <hr className="flex-1 border-gray-300 dark:border-gray-600" />
          </div>

          {/* Social logins */}
          <div className="flex justify-center gap-3 mb-6">
            <button
              type="button"
              onClick={() => handleSocialLogin(new GoogleAuthProvider())}
              className="flex items-center gap-2 border border-gray-300 dark:border-gray-600 px-3 py-2 rounded-full hover:bg-gray-50 dark:hover:bg-gray-700 transition disabled:opacity-60 text-sm dark:text-white"
              disabled={loading}
            >
              <FcGoogle size={18} /> Google
            </button>
            <button
              type="button"
              onClick={() => handleSocialLogin(new GithubAuthProvider())}
              className="flex items-center gap-2 border border-gray-300 dark:border-gray-600 px-3 py-2 rounded-full hover:bg-gray-50 dark:hover:bg-gray-700 transition disabled:opacity-60 text-sm dark:text-white"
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

          {/* Helper link */}
          <p className="mt-4 text-center text-sm text-gray-600 dark:text-gray-300">
            Already have an account?{" "}
            <button
              type="button"
              className="text-purple-600 dark:text-purple-400 hover:underline font-medium cursor-pointer"
              onClick={() => navigate("/auth/login")}
            >
              Login
            </button>
          </p>

          {/* Message */}
          {message && (
            <div
              className={`mt-4 p-3 rounded-lg text-center text-sm ${
                message.type === "success" 
                  ? "text-green-800 bg-green-100 border border-green-200 dark:text-green-300 dark:bg-green-900/30 dark:border-green-800" 
                  : "text-red-800 bg-red-100 border border-red-200 dark:text-red-300 dark:bg-red-900/30 dark:border-red-800"
              }`}
            >
              {message.text}
            </div>
          )}
        </form>
      </div>
    </div>
  );
}