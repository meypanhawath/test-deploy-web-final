import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, Bot, User, Send, X } from "lucide-react";

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GEMINI_API_URL = import.meta.env.VITE_GEMINI_API_URL;

if (!GEMINI_API_KEY || !GEMINI_API_URL) {
  throw new Error("Missing GEMINI_API_KEY or GEMINI_API_URL in environment variables.");
}

export default function ChatBot() {
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "Hello! I'm your Crevo AI assistant. I can help you understand how to create your portfolio, choose templates, or answer any questions about our platform!",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const messagesEndRef = useRef(null);

  // Enhanced quick suggestions focused on explaining Crevo
  const suggestions = {
    "What is Crevo?": "Crevo is a platform that helps you create a professional portfolio website in minutes. Just pick a template, customize it with your content, and share your personal brand with the world!",
    "How does it work?": "1. Browse templates → 2. Select your favorite → 3. Customize with your content → 4. Launch & share! It's that simple!",
    "View templates": "We have templates for portfolios, resumes, creative showcases, and business profiles. All mobile-friendly with dark/light mode!",
    "Need help getting started?": "I recommend starting with the 'Recommend' tab for AI-suggested templates, or just pick any template to try customizing - you can always change it later!",
    "Is it free?": "Crevo offers free templates to get started! You can create and customize your portfolio without any cost.",
  };

  // Common questions and their prepared answers
  const commonQuestions = {
    "what is crevo": "Crevo is your quick portfolio builder! Think of it like Canva but specifically for professional portfolios. No coding needed - just pick, customize, and launch!",
    "how to start": "The easiest way is to browse templates and click on any that you like. You'll be able to preview and customize it immediately!",
    "templates": "We have templates for every profession: Creative portfolios for designers, professional resumes for job seekers, modern layouts for developers, and more!",
    "cost": "You can start building your portfolio for free! We believe everyone should have access to a beautiful online presence.",
    "help": "I'm here to guide you! Whether you're unsure which template to choose or how to customize it, just ask me anything!",
    "features": "✨ Template gallery • One-click customization • Mobile-friendly • Dark/Light mode • AI recommendations • Fast publishing • No technical skills needed!",
  };

  // Auto-scroll to latest message
  useEffect(() => {
    const timeout = setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);

    return () => clearTimeout(timeout);
  }, [messages]);

  const handleSuggestionClick = (q) => {
    setMessages((msgs) => [
      ...msgs,
      { role: "user", text: q },
      { role: "bot", text: suggestions[q] },
    ]);
  };

  // Enhanced message handler with prepared responses for common questions
  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userText = input.trim().toLowerCase();
    setMessages((msgs) => [...msgs, { role: "user", text: input.trim() }]);
    setInput("");
    setLoading(true);

    try {
      // Check for common questions first
      const matchedQuestion = Object.keys(commonQuestions).find(question => 
        userText.includes(question)
      );

      if (matchedQuestion) {
        // Use prepared response for common questions
        setTimeout(() => {
          setMessages((msgs) => [
            ...msgs, 
            { role: "bot", text: commonQuestions[matchedQuestion] }
          ]);
          setLoading(false);
        }, 1000);
        return;
      }

      // Use Gemini API for other questions
      const res = await fetch(GEMINI_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${GEMINI_API_KEY}`,
        },
        body: JSON.stringify({
          prompt: {
            text: `You are Crevo AI assistant. Crevo is a portfolio website builder platform. 
            Users can browse templates, customize them, and launch their portfolios quickly.
            
            Context about Crevo:
            - Portfolio website builder
            - Template-based system
            - No coding required
            - Mobile-friendly designs
            - Dark/Light mode support
            - Quick customization
            - Free to start
            
            User question: ${userText}
            
            Respond helpfully and focus on portfolio creation, templates, and website building. 
            If you're not sure about something related to Crevo, suggest they contact support.`,
          },
          model: "gemini-1.5-flash-latest",
        }),
      });

      if (!res.ok) {
        const errorDetails = await res.json();
        throw new Error(
          `API error: ${res.status} ${res.statusText} - ${JSON.stringify(
            errorDetails
          )}`
        );
      }

      const data = await res.json();
      const botText =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ??
        "I'm not sure about that, but I'd be happy to help you with template selection or portfolio creation!";

      setMessages((msgs) => [...msgs, { role: "bot", text: botText }]);
    } catch (error) {
      console.error("Error sending message:", error);
      // Fallback responses for common scenarios
      let fallbackResponse = "⚠️ I'm having trouble connecting right now. ";
      
      if (userText.includes('template') || userText.includes('design')) {
        fallbackResponse += "In the meantime, you can browse our template gallery - we have designs for portfolios, resumes, and creative profiles!";
      } else if (userText.includes('how') || userText.includes('start')) {
        fallbackResponse += "To get started, just click on any template you like and begin customizing it with your content!";
      } else {
        fallbackResponse += "You can try browsing templates or check our quick suggestions below!";
      }
      
      setMessages((msgs) => [
        ...msgs,
        { role: "bot", text: fallbackResponse },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Button */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-10 right-10 bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform z-50"
          aria-label="Open chat assistant"
        >
          <MessageSquare className="h-6 w-6" />
        </button>
      )}

      {/* Popup Chat Window */}
      {open && (
        <div className="fixed bottom-20 right-6 w-96 bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[600px] font-sans z-50">
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-4 text-white flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center mr-3">
                <Bot className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <h1 className="font-bold text-lg">Crevo Assistant</h1>
                <p className="text-xs opacity-80">
                  {loading ? "Thinking..." : "Here to help!"}
                </p>
              </div>
            </div>
            <button 
              onClick={() => setOpen(false)} 
              className="hover:opacity-80 transition-opacity"
              aria-label="Close chat"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-gray-50">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {msg.role === "bot" && (
                  <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center mr-2 flex-shrink-0">
                    <Bot className="h-5 w-5 text-purple-600" />
                  </div>
                )}
                <div
                  className={`p-3 rounded-2xl max-w-[80%] ${
                    msg.role === "user"
                      ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-br-none"
                      : "bg-white text-gray-800 shadow-sm rounded-bl-none border border-gray-100"
                  }`}
                >
                  {msg.text}
                </div>
                {msg.role === "user" && (
                  <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center ml-2 flex-shrink-0">
                    <User className="h-5 w-5 text-white" />
                  </div>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions */}
          {!loading && messages[messages.length - 1]?.role === "bot" && (
            <div className="mt-4 px-4">
              <p className="text-xs text-gray-500 mb-2 ml-1">Quick help:</p>
              <div className="flex flex-wrap gap-2">
                {Object.keys(suggestions).map((q, i) => (
                  <button
                    key={i}
                    onClick={() => handleSuggestionClick(q)}
                    className="px-3 py-2 text-sm bg-white text-purple-600 rounded-full border border-purple-200 hover:bg-purple-50 shadow-sm transition-all duration-150 hover:shadow-md"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Typing Animation */}
          {loading && (
            <div className="flex justify-start px-4 py-2">
              <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center mr-2 flex-shrink-0">
                <Bot className="h-5 w-5 text-purple-600" />
              </div>
              <div className="p-3 rounded-2xl bg-white text-gray-800 shadow-sm border border-gray-100 flex items-center">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                  <div
                    className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: "200ms" }}
                  />
                  <div
                    className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: "400ms" }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Input */}
          <form
            onSubmit={sendMessage}
            className="border-t border-gray-200 bg-gray-50 p-4"
          >
            <div className="flex items-center">
              <input
                className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent shadow-inner"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={loading ? "Crevo Assistant is thinking..." : "Ask about templates, features, or how to start..."}
                disabled={loading}
                aria-label="Ask Crevo assistant"
              />
              <button
                type="submit"
                className="ml-2 p-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-full hover:from-purple-700 hover:to-indigo-700 disabled:opacity-50 shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center"
                disabled={loading || !input.trim()}
                aria-label="Send message"
              >
                <Send className="h-5 w-5" />
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}