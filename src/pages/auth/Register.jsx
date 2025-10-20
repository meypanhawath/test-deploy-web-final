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

// Zod schema for register
const registerSchema = z
  .object({
    username: z.string().min(2, { message: "Username is required" }),
    email: z.string().email({ message: "Invalid email address" }),
    password: z
      .string()
      .min(6, { message: "Password must be at least 6 characters" }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

const BASE_URL = import.meta.env.VITE_BASE_URL;

export default function RegisterForm() {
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
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    // Password strength check
    if (name === "password") {
      if (value.length < 6) setPasswordStrength("Weak");
      else if (
        /[A-Z]/.test(value) &&
        /\d/.test(value) &&
        /[^A-Za-z0-9]/.test(value)
      ) {
        setPasswordStrength("Strong");
      } else {
        setPasswordStrength("Medium");
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);

    const result = registerSchema.safeParse(form);
    if (!result.success) {
      setMessage(result.error.errors[0].message);
      return;
    }

    setLoading(true);
    try {
      console.log("Registering user...");
      const res = await fetch(`${BASE_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: form.username,
          email: form.email,
          password: form.password,
          confirm_password: form.confirmPassword,
        }),
      });

      const data = await res.json();
      console.log("Register response:", data);
      
      if (!res.ok) {
        setMessage(data.message || `Registration failed: ${res.status}`);
        setLoading(false);
        return;
      }
      
      // ✅ AUTO-LOGIN AFTER SUCCESSFUL REGISTRATION WITH PROPER TOKEN STORAGE
      setMessage("Registration successful! Logging you in...");
      
      try {
        const loginRes = await fetch(`${BASE_URL}/auth/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: form.email,
            password: form.password,
          }),
        });

        const loginData = await loginRes.json();
        console.log("Auto-login response:", loginData);

        if (loginRes.ok && loginData?.data?.access_token) {
          // ✅ PROPER TOKEN STORAGE WITH REFRESH TOKEN
          localStorage.setItem("token", loginData.data.access_token);
          console.log("✅ Saved access token");
          
          if (loginData?.data?.refresh_token) {
            localStorage.setItem("refreshToken", loginData.data.refresh_token);
            console.log("✅ Saved refresh token");
          } else {
            console.warn("No refresh token in login response");
          }
          
          if (loginData?.data?.user) {
            const userData = {
              id: loginData.data.user.id,
              name: loginData.data.user.name || loginData.data.user.username || form.username,
              email: loginData.data.user.email || form.email,
              photoURL: loginData.data.user.photoURL || null,
            };
            localStorage.setItem("user", JSON.stringify(userData));
            console.log("✅ Saved user data:", userData);
          }
          
          setMessage("Registration successful! Redirecting...");
          setTimeout(() => window.location.href = "/", 1000);
        } else {
          setMessage("Registration successful! Please login manually.");
          setTimeout(() => navigate("/auth/login"), 1500);
        }
      } catch (loginError) {
        console.error("Auto-login failed:", loginError);
        setMessage("Registration successful! Please login manually.");
        setTimeout(() => navigate("/auth/login"), 1500);
      }
    } catch (error) {
      console.error("Registration error:", error);
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Handle social register with Backend Registration
  const handleSocialRegister = async (provider) => {
    setLoading(true);
    setMessage(null);
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      console.log("Firebase user:", user);

      // ✅ REGISTER USER IN YOUR BACKEND SYSTEM
      try {
        const registerRes = await fetch(`${BASE_URL}/auth/register`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            username: user.displayName?.replace(/\s+/g, '') || user.email.split('@')[0],
            email: user.email,
            password: "social-auth-" + Date.now(),
            confirm_password: "social-auth-" + Date.now(),
          }),
        });

        const registerData = await registerRes.json();
        console.log("Backend registration response:", registerData);

        if (registerRes.ok) {
          console.log("✅ User registered in backend successfully");
          
          // ✅ AUTO-LOGIN AFTER REGISTRATION WITH PROPER TOKEN STORAGE
          const loginRes = await fetch(`${BASE_URL}/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              email: user.email,
              password: "social-auth-" + Date.now(),
            }),
          });

          const loginData = await loginRes.json();
          if (loginRes.ok && loginData?.data?.access_token) {
            localStorage.setItem("token", loginData.data.access_token);
            if (loginData?.data?.refresh_token) {
              localStorage.setItem("refreshToken", loginData.data.refresh_token);
            }
            localStorage.setItem("user", JSON.stringify(loginData.data.user));
            console.log("✅ Auto-login successful after social registration");
          }
        } else {
          console.log("ℹ️ User might already exist in backend:", registerData.message);
        }

        // Save user info to localStorage
        const userData = {
          name: user.displayName || user.email.split("@")[0],
          email: user.email,
          photoURL: user.photoURL,
          isFirebase: true,
        };
        localStorage.setItem("user", JSON.stringify(userData));

        setMessage("Registration successful! Redirecting...");
        setTimeout(() => window.location.href = "/", 1000);
      } catch (regError) {
        console.log("Registration attempt:", regError.message);
        setMessage("Registration completed! Redirecting...");
        setTimeout(() => window.location.href = "/", 1000);
      }
    } catch (err) {
      console.error("Social registration error:", err);
      setMessage(err.message || "Social registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 overflow-hidden py-8">
      <GlassBG />
      <div className="relative z-10 flex flex-col lg:flex-row w-full max-w-6xl mx-4 bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl overflow-hidden">
        {/* Left Illustration */}
        <div className="hidden lg:flex lg:w-1/2 items-center justify-center bg-gradient-to-br from-blue-200/50 to-purple-200/50 p-12">
          <img
            src={loginIllustration}
            alt="register illustration"
            className="max-w-md xl:max-w-lg drop-shadow-2xl"
          />
        </div>

        {/* Right Form */}
        <form
          onSubmit={handleSubmit}
          className="w-full lg:w-1/2 p-8 sm:p-12 lg:p-16 flex flex-col justify-center"
        >
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-center text-gray-800 mb-8 lg:mb-10">
            Create your account
          </h1>

          {/* Username */}
          <div className="mb-6 lg:mb-8">
            <label className="block text-sm sm:text-base font-medium text-gray-600 mb-2">
              Username
            </label>
            <input
              name="username"
              value={form.username}
              onChange={handleChange}
              placeholder="Enter username"
              className="w-full text-base lg:text-lg border-b-2 border-gray-300 bg-transparent focus:border-purple-500 outline-none py-2 lg:py-3"
              required
            />
          </div>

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
              className="w-full text-base lg:text-lg border-b-2 border-gray-300 bg-transparent focus:border-purple-500 outline-none py-2 lg:py-3"
              required
            />
          </div>

          {/* Password */}
          <div className="mb-2 relative">
            <label className="block text-sm sm:text-base font-medium text-gray-600 mb-2">
              Password
            </label>
            <input
              name="password"
              type={showPassword ? "text" : "password"}
              value={form.password}
              onChange={handleChange}
              placeholder="Create a password"
              className="w-full text-base lg:text-lg border-b-2 border-gray-300 bg-transparent focus:border-purple-500 outline-none py-2 lg:py-3 pr-10"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-2 top-10 sm:top-11 text-gray-500 hover:text-gray-700"
            >
              {showPassword ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
            </button>
          </div>
          {/* Password strength */}
          {form.password && (
            <p
              className={`text-sm sm:text-base mb-6 lg:mb-8 ${
                passwordStrength === "Weak"
                  ? "text-red-500"
                  : passwordStrength === "Medium"
                  ? "text-yellow-500"
                  : "text-green-500"
              }`}
            >
              Password strength: {passwordStrength}
            </p>
          )}

          {/* Confirm Password */}
          <div className="mb-6 lg:mb-8 relative">
            <label className="block text-sm sm:text-base font-medium text-gray-600 mb-2">
              Confirm Password
            </label>
            <input
              name="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
              className="w-full text-base lg:text-lg border-b-2 border-gray-300 bg-transparent focus:border-purple-500 outline-none py-2 lg:py-3 pr-10"
              required
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-2 top-10 sm:top-11 text-gray-500 hover:text-gray-700"
            >
              {showConfirmPassword ? (
                <FaEyeSlash size={20} />
              ) : (
                <FaEye size={20} />
              )}
            </button>
          </div>

          {/* Register button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 lg:py-4 text-base lg:text-lg rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-500 text-white font-medium shadow-lg hover:opacity-90 transition disabled:opacity-50"
          >
            {loading ? "Registering..." : "Create Account"}
          </button>

          {/* Divider */}
          <div className="flex items-center my-6 lg:my-8">
            <hr className="flex-1 border-gray-300" />
            <span className="px-3 text-gray-500 text-sm lg:text-base">or</span>
            <hr className="flex-1 border-gray-300" />
          </div>

          {/* Social logins */}
          <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 mb-6 lg:mb-8">
            <button
              type="button"
              onClick={() => handleSocialRegister(new GoogleAuthProvider())}
              className="flex items-center justify-center gap-2 border border-gray-300 px-4 py-2.5 lg:py-3 rounded-full hover:bg-gray-50 transition text-sm lg:text-base disabled:opacity-50"
              disabled={loading}
            >
              <FcGoogle size={20} /> Google
            </button>
            <button
              type="button"
              onClick={() => handleSocialRegister(new GithubAuthProvider())}
              className="flex items-center justify-center gap-2 border border-gray-300 px-4 py-2.5 lg:py-3 rounded-full hover:bg-gray-50 transition text-sm lg:text-base disabled:opacity-50"
              disabled={loading}
            >
              <FaGithub size={20} /> Github
            </button>
            <button
              type="button"
              onClick={() => handleSocialRegister(new FacebookAuthProvider())}
              className="flex items-center justify-center gap-2 border border-gray-300 px-4 py-2.5 lg:py-3 rounded-full hover:bg-gray-50 transition text-blue-600 text-sm lg:text-base disabled:opacity-50"
              disabled={loading}
            >
              <FaFacebook size={20} /> Facebook
            </button>
          </div>

          {/* Sign in */}
          <p className="text-center text-sm lg:text-base text-gray-600">
            Already have an account?{" "}
            <button
              type="button"
              className="text-purple-600 hover:underline font-medium"
              onClick={() => navigate("/auth/login")}
            >
              Sign in
            </button>
          </p>

          {/* Error / success message */}
          {message && (
            <div className={`mt-4 text-center text-sm lg:text-base ${
              message.includes("successful") ? "text-green-500" : "text-red-500"
            }`}>
              {message}
            </div>
          )}
        </form>
      </div>
    </div>
  );
}