import React, { useEffect, useState } from "react";
import { PrimaryBtn } from "../../components/button/Button";
import Support from "../../assets/Support.png";
import Logo from "../../assets/logo.svg";
import emailjs from "@emailjs/browser";
import GlassCard from "../../components/glass/GlassCard";

const Contact = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  useEffect(() => {
    if (successMsg) {
      const t = setTimeout(() => setSuccessMsg(""), 4000);
      return () => clearTimeout(t);
    }
  }, [successMsg]);

  const validate = () => {
    const errs = {};
    if (!formData.username.trim()) errs.username = "Username is required.";
    if (!formData.email.trim()) {
      errs.email = "Email is required.";
    } else {
      // simple email check
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!re.test(formData.email)) errs.email = "Enter a valid email.";
    }
    if (!formData.message.trim()) errs.message = "Message is required.";
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    setErrorMsg("");
    setSuccessMsg("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");
    if (isSubmitting) return;
    if (!validate()) {
      setErrorMsg("Please fix the highlighted fields.");
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setErrorMsg(
        "Email service is not configured. Contact admin or try later."
      );
      return;
    }

    setIsSubmitting(true);

    // Map to typical EmailJS template params; adjust to your template keys.
    const templateParams = {
      from_name: formData.username,
      reply_to: formData.email,
      message: formData.message,
      username: formData.username,
      user_email: formData.email,
    };

    try {
      await emailjs.send(serviceId, templateId, templateParams, publicKey);
      setFormData({ username: "", email: "", message: "" });
      setFieldErrors({});
      setSuccessMsg("Message sent successfully!");
    } catch (err) {
      console.error("EmailJS error:", err);
      setErrorMsg("Failed to send message. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-white via-blue-50 to-blue-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300">
      {/* Header Section */}
      <div className="text-center py-6 sm:py-8 md:py-10 px-4 sm:px-6 md:px-8">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-title font-bold text-gray-800 dark:text-white mb-3 sm:mb-4 tracking-tight drop-shadow-lg dark:drop-shadow-gray-900 transition-colors duration-300">
          Contact Us
        </h1>
        <p className="text-sm sm:text-base md:text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto mb-4 sm:mb-6 font-desc leading-relaxed transition-colors duration-300">
          Still have questions? We're here to help!
          <br />
          Get in touch with our support team.
        </p>
        <PrimaryBtn className="mt-2 text-sm sm:text-base">
          CHECK OUT OUR FAQs
        </PrimaryBtn>
      </div>

      {/* Glass Card Wrapper */}
      <GlassCard className="w-[90%] sm:w-[85%] md:w-[75%] lg:w-[70%] min-h-[70vh] md:h-[80vh] container mx-auto p-4 sm:p-6">
        <div className="max-w-6xl w-full mx-auto flex flex-col md:flex-row items-center justify-center gap-6 sm:gap-8 md:gap-10 p-2 sm:p-6 md:p-8 rounded-2xl overflow-hidden">
          {/* LEFT SIDE - Image (hidden on small screens to prioritize form) */}
          <div className="relative flex-1 hidden md:flex justify-center items-center w-full md:mb-0 md:pr-4 lg:pr-10">
            <div className="w-3/4 sm:w-2/3 md:w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg h-auto rounded-xl overflow-hidden flex items-center justify-center">
              <img
                src={Support}
                alt="Support"
                className="w-full h-auto object-contain filter dark:brightness-90 dark:contrast-110 transition-all duration-300"
              />
            </div>
          </div>

          {/* RIGHT SIDE - Contact Form */}
          <div className="flex-1 w-full max-w-md bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-xl shadow-xl dark:shadow-gray-900/50 p-4 sm:p-6 md:p-8 border border-white/50 dark:border-gray-700/50 transition-all duration-300">
            <div className="text-center mb-6 sm:mb-8">
              <div className="w-16 sm:w-20 h-10 sm:h-12 mx-auto mb-3 sm:mb-4">
                <img
                  src={Logo}
                  alt="Logo"
                  className="w-full h-full object-contain filter dark:invert dark:brightness-0 dark:hue-rotate-180 transition-all duration-300"
                />
              </div>
              <h2 className="text-lg sm:text-xl md:text-2xl font-disc text-gray-800 dark:text-white font-semibold leading-tight drop-shadow-lg dark:drop-shadow-gray-900 transition-colors duration-300">
                Feel Free To Share Your Concern!
              </h2>
            </div>

            {/* Contact Form */}
            <form
              className="space-y-4 sm:space-y-5 md:space-y-6"
              onSubmit={handleSubmit}
              aria-busy={isSubmitting}
              noValidate
            >
              <div aria-live="polite" className="min-h-[44px]">
                {errorMsg && (
                  <div className="text-red-600 dark:text-red-400 text-xs sm:text-sm text-center font-semibold bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg py-2 px-3 transition-colors duration-300">
                    {errorMsg}
                  </div>
                )}
                {successMsg && (
                  <div className="text-green-700 dark:text-green-400 text-xs sm:text-sm text-center font-semibold bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg py-2 px-3 transition-colors duration-300">
                    {successMsg}
                  </div>
                )}
              </div>

              {/* Username */}
              <div>
                <label
                  htmlFor="username"
                  className="block text-gray-700 dark:text-gray-300 font-disc mb-1 sm:mb-2 text-xs sm:text-sm md:text-base font-semibold transition-colors duration-300"
                >
                  Username{" "}
                  <span className="text-gray-500 dark:text-gray-400 text-opacity-60 transition-colors duration-300">
                    (required)
                  </span>
                </label>
                <input
                  id="username"
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="Enter username"
                  className={`w-full px-3 sm:px-4 py-2 sm:py-3 bg-white/60 dark:bg-gray-700/60 border rounded-lg focus:outline-none focus:border-purple-500 dark:focus:border-purple-400 text-gray-700 dark:text-white text-xs sm:text-sm md:text-base transition-all duration-300 placeholder-gray-500 dark:placeholder-gray-400 ${
                    fieldErrors.username 
                      ? "border-red-400 dark:border-red-500" 
                      : "border-gray-300 dark:border-gray-600"
                  }`}
                  required
                  disabled={isSubmitting}
                  aria-invalid={!!fieldErrors.username}
                  aria-describedby={
                    fieldErrors.username ? "err-username" : undefined
                  }
                />
                {fieldErrors.username && (
                  <div id="err-username" className="text-red-600 dark:text-red-400 text-xs mt-1 transition-colors duration-300">
                    {fieldErrors.username}
                  </div>
                )}
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-gray-700 dark:text-gray-300 font-disc mb-1 sm:mb-2 text-xs sm:text-sm md:text-base font-semibold transition-colors duration-300"
                >
                  Email{" "}
                  <span className="text-gray-500 dark:text-gray-400 text-opacity-60 transition-colors duration-300">
                    (required)
                  </span>
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter email"
                  className={`w-full px-3 sm:px-4 py-2 sm:py-3 bg-white/60 dark:bg-gray-700/60 border rounded-lg focus:outline-none focus:border-purple-500 dark:focus:border-purple-400 text-gray-700 dark:text-white text-xs sm:text-sm md:text-base transition-all duration-300 placeholder-gray-500 dark:placeholder-gray-400 ${
                    fieldErrors.email 
                      ? "border-red-400 dark:border-red-500" 
                      : "border-gray-300 dark:border-gray-600"
                  }`}
                  required
                  disabled={isSubmitting}
                  aria-invalid={!!fieldErrors.email}
                  aria-describedby={fieldErrors.email ? "err-email" : undefined}
                />
                {fieldErrors.email && (
                  <div id="err-email" className="text-red-600 dark:text-red-400 text-xs mt-1 transition-colors duration-300">
                    {fieldErrors.email}
                  </div>
                )}
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-gray-700 dark:text-gray-300 font-disc text-xs sm:text-sm md:text-base font-semibold transition-colors duration-300"
                >
                  Message{" "}
                  <span className="text-gray-500 dark:text-gray-400 text-opacity-60 transition-colors duration-300">
                    (required)
                  </span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Message"
                  rows={4}
                  className={`w-full mt-1 sm:mt-2 px-3 sm:px-4 py-2 sm:py-3 bg-white/60 dark:bg-gray-700/60 border rounded-lg focus:outline-none focus:border-purple-500 dark:focus:border-purple-400 focus:bg-white/80 dark:focus:bg-gray-700/80 text-gray-700 dark:text-white text-xs sm:text-sm md:text-base resize-none transition-all duration-300 placeholder-gray-500 dark:placeholder-gray-400 ${
                    fieldErrors.message 
                      ? "border-red-400 dark:border-red-500" 
                      : "border-gray-300 dark:border-gray-600"
                  }`}
                  required
                  disabled={isSubmitting}
                  aria-invalid={!!fieldErrors.message}
                  aria-describedby={
                    fieldErrors.message ? "err-message" : undefined
                  }
                />
                {fieldErrors.message && (
                  <div id="err-message" className="text-red-600 dark:text-red-400 text-xs mt-1 transition-colors duration-300">
                    {fieldErrors.message}
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <div className="text-center pt-2 sm:pt-3">
                <PrimaryBtn
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-2 sm:py-3 text-xs sm:text-sm md:text-lg rounded-lg font-semibold disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-300"
                >
                  {isSubmitting ? "Sending..." : "Send"}
                </PrimaryBtn>
              </div>
            </form>
          </div>
        </div>
      </GlassCard>
    </div>
  );
};

export default Contact;