import React, { useState } from "react";
import GlassBG from "../../components/glass/GlassBG";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import { FcGoogle } from "react-icons/fc";
import { FaGithub, FaFacebook, FaEye, FaEyeSlash } from "react-icons/fa";
import loginIllustration from "../../assets/loginimage.png";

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
  const [showModal, setShowModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [registeredUser, setRegisteredUser] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    if (name === "password") {
      if (value.length < 6) setPasswordStrength("Weak");
      else if (/[A-Z]/.test(value) && /\d/.test(value) && /[^A-Za-z0-9]/.test(value))
        setPasswordStrength("Strong");
      else setPasswordStrength("Medium");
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
          profile: "", // default string
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setMessage(data.message || "Registration failed");
        setLoading(false);
        return;
      }

      // Registration successful → show upload modal
      setRegisteredUser(data.data); // Store user info for profile update
      setShowModal(true);
    } catch {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // File select & preview
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setSelectedFile(file);
    setPreview(URL.createObjectURL(file));
  };

  // Convert file to base64
  const fileToBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result.split(",")[1]); // Remove prefix
      reader.onerror = (error) => reject(error);
    });

  // Upload profile
  const handleUpload = async () => {
    if (!selectedFile || !registeredUser) return;
    setUploading(true);
    try {
      const base64Str = await fileToBase64(selectedFile);

      const res = await fetch(`${BASE_URL}/users/${registeredUser.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ profile: base64Str }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Upload failed");

      alert("Profile updated successfully!");
      setShowModal(false);
      navigate("/auth/login");
    } catch (err) {
      console.error(err);
      alert("Failed to upload profile.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 overflow-hidden">
      <GlassBG />
      <div className="relative z-10 flex w-full max-w-4xl bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl overflow-hidden">
        {/* Left Illustration */}
        <div className="hidden md:flex w-1/2 items-center justify-center bg-gradient-to-br from-blue-200/50 to-purple-200/50 p-8">
          <img
            src={loginIllustration}
            alt="register illustration"
            className="max-w-xs md:max-w-sm drop-shadow-2xl"
          />
        </div>

        {/* Right Form */}
        <form
          onSubmit={handleSubmit}
          className="w-full md:w-1/2 p-10 flex flex-col justify-center"
        >
          <h1 className="text-3xl font-semibold text-center text-gray-800 mb-8">
            Create your account
          </h1>

          {/* Username */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-600">
              Username
            </label>
            <input
              name="username"
              value={form.username}
              onChange={handleChange}
              placeholder="Enter username"
              className="w-full border-b-2 border-gray-300 bg-transparent focus:border-purple-500 outline-none py-2"
              required
            />
          </div>

          {/* Email */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-600">
              Email
            </label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter email"
              className="w-full border-b-2 border-gray-300 bg-transparent focus:border-purple-500 outline-none py-2"
              required
            />
          </div>

          {/* Password */}
          <div className="mb-2 relative">
            <label className="block text-sm font-medium text-gray-600">
              Password
            </label>
            <input
              name="password"
              type={showPassword ? "text" : "password"}
              value={form.password}
              onChange={handleChange}
              placeholder="Create a password"
              className="w-full border-b-2 border-gray-300 bg-transparent focus:border-purple-500 outline-none py-2 pr-10"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-2 top-9 text-gray-500"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>
          {form.password && (
            <p
              className={`text-sm mb-6 ${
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
          <div className="mb-6 relative">
            <label className="block text-sm font-medium text-gray-600">
              Confirm Password
            </label>
            <input
              name="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
              className="w-full border-b-2 border-gray-300 bg-transparent focus:border-purple-500 outline-none py-2 pr-10"
              required
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-2 top-9 text-gray-500"
            >
              {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          {/* Register button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-500 text-white font-medium shadow-lg hover:opacity-90 transition"
          >
            {loading ? "Registering..." : "Create Account"}
          </button>

          {message && (
            <div className="mt-4 text-center text-sm text-red-500">{message}</div>
          )}
        </form>
      </div>

      {/* Upload Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md mx-4">
            <h2 className="text-xl font-semibold mb-4 text-center">Upload Profile Picture</h2>
            {preview ? (
              <img src={preview} alt="preview" className="w-32 h-32 mx-auto rounded-full object-cover mb-4" />
            ) : (
              <div className="w-32 h-32 mx-auto rounded-full bg-gray-200 flex items-center justify-center mb-4">
                No image selected
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="mb-4"
            />
            <div className="flex justify-between gap-3 mt-4">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500 transition"
              >
                Skip
              </button>
              <button
                onClick={handleUpload}
                disabled={uploading || !selectedFile}
                className={`flex-1 py-2 rounded-lg text-white transition ${
                  uploading ? "bg-blue-400" : "bg-blue-600 hover:bg-blue-700"
                }`}
              >
                {uploading ? "Uploading..." : "Upload"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
