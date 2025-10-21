import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { PrimaryBtn } from "../../components/button/Button";
import ActiveSupport from "../../assets/ActiveSupport.png";
import Logo from "../../assets/logo.svg";
import ChatBot from "../../components/chat/ChatBot";
import GlassBG from "../../components/glass/GlassBG";
import Contact from "./Contact";
import CrevoFooter from "../../components/footer/Footer";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error, info) {
    console.error("ErrorBoundary caught:", error, info);
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback || (
        <div className="text-red-600 dark:text-red-400 text-center py-4 transition-colors duration-300">
          Something went wrong.
        </div>
      );
    }
    return this.props.children;
  }
}

const Support = () => {
  const [openItems, setOpenItems] = useState(new Set());
  const [showAllFAQs, setShowAllFAQs] = useState(false);

  const faqItems = [
    {
      id: 1,
      question: "What is Crevo and do I need coding to use it?",
      answer:
        "Crevo provides modern website templates that are easy to use. No coding is required, but you can customize further with HTML, CSS, or JavaScript if you want.",
      category: "basics",
    },
    {
      id: 2,
      question: "Do I need a website builder with Crevo templates?",
      answer:
        "Not always. You can use Crevo templates directly or with popular builders like WordPress, Webflow, or Wix for easier editing.",
      category: "basics",
    },
    {
      id: 3,
      question: "Do I need a domain and hosting?",
      answer:
        "Yes, if you want a professional site (e.g., www.mybusiness.com). Many builders let you connect your domain easily.",
      category: "technical",
    },
    {
      id: 4,
      question: "Can I customize the design of my template?",
      answer:
        "Yes. You can change colors, fonts, images, and layouts. All Crevo templates are responsive, so your site will look great on desktop and mobile.",
      category: "customization",
    },
    {
      id: 5,
      question: "What if I need help setting up my website?",
      answer:
        "Every template comes with documentation. If you need more support, our team is ready to assist you through the Contact page.",
      category: "support",
    },
  ];

  const toggleItem = (id) => {
    setOpenItems((prev) => {
      const newSet = new Set(prev);
      newSet.has(id) ? newSet.delete(id) : newSet.add(id);
      return newSet;
    });
  };

  // Show only 3 FAQs on mobile, all on desktop or when expanded
  const displayedFAQs = showAllFAQs ? faqItems : faqItems.slice(0, 3);

  return (
    <div className="relative min-h-0 md:min-h-screen flex flex-col sm:pt-10 md:pt-25 lg:pt-20 pt-25 bg-white dark:bg-gray-900 transition-colors duration-300">
      {/* Header Section */}
      <div className="text-center py-4 sm:py-6 md:py-10 lg:py-12 xl:py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-5xl font-title font-bold text-gray-800 dark:text-white mb-3 sm:mb-4 md:mb-5 tracking-tight drop-shadow-lg dark:drop-shadow-gray-900 transition-colors duration-300">
          Frequently Asked Questions
        </h1>
        <p className="text-xs sm:text-sm md:text-base lg:text-lg text-gray-700 dark:text-gray-300 max-w-full sm:max-w-lg md:max-w-xl lg:max-w-2xl xl:max-w-3xl mx-auto mb-4 sm:mb-5 md:mb-6 font-desc leading-relaxed px-2 sm:px-4 transition-colors duration-300">
          Find answers to common questions about Crevo templates and getting
          started.
        </p>

        {/* Quick Stats - Hidden on mobile, visible on tablet+ */}
        <div className="hidden sm:flex flex-wrap justify-center gap-4 md:gap-6 lg:gap-8 mt-6 md:mt-8">
          {/* Card 1 */}
          <div className="bg-white/50 dark:bg-gray-800/70 backdrop-blur-md rounded-xl px-6 py-5 shadow-lg dark:shadow-gray-900/50 transform transition duration-500 hover:scale-105 hover:shadow-2xl dark:hover:shadow-purple-900/30 animate-fadeIn w-36 sm:w-40 md:w-44 lg:w-48 border border-gray-100 dark:border-gray-700/50 hover:border-purple-200 dark:hover:border-purple-500/30 transition-all duration-300">
            <div className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-purple-600 dark:text-purple-400 text-center transition-colors duration-300">
              {faqItems.length}+
            </div>
            <div className="text-sm md:text-base text-gray-700 dark:text-gray-300 mt-2 text-center tracking-wide transition-colors duration-300">
              FAQs
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white/50 dark:bg-gray-800/70 backdrop-blur-md rounded-xl px-6 py-5 shadow-lg dark:shadow-gray-900/50 transform transition duration-500 hover:scale-105 hover:shadow-2xl dark:hover:shadow-purple-900/30 animate-fadeIn delay-150 w-36 sm:w-40 md:w-44 lg:w-48 border border-gray-100 dark:border-gray-700/50 hover:border-purple-200 dark:hover:border-purple-500/30 transition-all duration-300">
            <div className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-purple-600 dark:text-purple-400 text-center transition-colors duration-300">
              24/7
            </div>
            <div className="text-sm md:text-base text-gray-700 dark:text-gray-300 mt-2 text-center tracking-wide transition-colors duration-300">
              Support
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white/50 dark:bg-gray-800/70 backdrop-blur-md rounded-xl px-6 py-5 shadow-lg dark:shadow-gray-900/50 transform transition duration-500 hover:scale-105 hover:shadow-2xl dark:hover:shadow-purple-900/30 animate-fadeIn delay-300 w-36 sm:w-40 md:w-44 lg:w-48 border border-gray-100 dark:border-gray-700/50 hover:border-purple-200 dark:hover:border-purple-500/30 transition-all duration-300">
            <div className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-purple-600 dark:text-purple-400 text-center transition-colors duration-300">
              ASAP
            </div>
            <div className="text-sm md:text-base text-gray-700 dark:text-gray-300 mt-2 text-center tracking-wide transition-colors duration-300">
              Response Time
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-5xl lg:max-w-6xl xl:max-w-7xl w-full mx-auto flex-1 px-4 sm:px-6 lg:px-8 space-y-3 sm:space-y-4 mb-6 sm:mb-8 md:mb-12">
        {/* Search Bar - Optional */}
        <div className="mb-6 sm:mb-8">
          <div className="relative max-w-2xl mx-auto">
            {/* <input
              type="text"
              placeholder="Search FAQs..."
              className="w-full px-4 sm:px-5 md:px-6 py-3 sm:py-3.5 md:py-4 text-sm sm:text-base bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-600 rounded-full shadow-md focus:outline-none focus:ring-2 focus:ring-purple-400 dark:focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
            />
            <svg
              className="absolute right-4 sm:right-5 md:right-6 top-1/2 -translate-y-1/2 w-5 h-5 sm:w-6 sm:h-6 text-gray-400 dark:text-gray-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg> */}
          </div>
        </div>

        {/* FAQ Items */}
        {displayedFAQs.map((item, index) => (
          <div
            key={item.id}
            className="bg-white dark:bg-gray-800 bg-opacity-80 dark:bg-opacity-80 backdrop-blur-sm rounded-xl sm:rounded-2xl shadow-md dark:shadow-gray-900/50 hover:shadow-xl dark:hover:shadow-gray-800/50 transition-all duration-300 border-l-4 sm:border-l-6 md:border-l-8 border-purple-500 dark:border-purple-400 animate-fade-in"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <button
              onClick={() => toggleItem(item.id)}
              className="w-full px-3 sm:px-4 md:px-5 lg:px-6 xl:px-8 py-3 sm:py-4 md:py-5 lg:py-6 text-left flex items-start sm:items-center justify-between hover:bg-white dark:hover:bg-gray-700 hover:bg-opacity-50 dark:hover:bg-opacity-50 rounded-xl sm:rounded-2xl transition-all duration-200 group"
              aria-expanded={openItems.has(item.id)}
              aria-controls={`faq-answer-${item.id}`}
            >
              <span className="text-xs sm:text-sm md:text-base lg:text-lg font-medium text-gray-800 dark:text-gray-200 pr-3 sm:pr-4 leading-snug sm:leading-normal group-hover:text-purple-700 dark:group-hover:text-purple-300 transition-colors duration-200">
                {item.question}
              </span>
              <div className="flex-shrink-0 w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 bg-purple-100 dark:bg-purple-900/50 rounded-full flex items-center justify-center transition-all duration-200 group-hover:bg-purple-200 dark:group-hover:bg-purple-800 group-hover:scale-110">
                {openItems.has(item.id) ? (
                  <Minus className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-purple-600 dark:text-purple-400" />
                ) : (
                  <Plus className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-purple-600 dark:text-purple-400" />
                )}
              </div>
            </button>
            <div
              id={`faq-answer-${item.id}`}
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                openItems.has(item.id)
                  ? "max-h-[500px] opacity-100"
                  : "max-h-0 opacity-0"
              }`}
            >
              <div className="px-3 sm:px-4 md:px-5 lg:px-6 xl:px-8 pb-3 sm:pb-4 md:pb-5 lg:pb-6 pt-1 sm:pt-2">
                <p className="text-xs sm:text-sm md:text-base text-gray-700 dark:text-gray-300 leading-relaxed transition-colors duration-300">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        ))}

        {/* Show More/Less Button - Only visible on mobile */}
        {faqItems.length > 3 && (
          <div className="flex justify-center mt-4 sm:mt-6 md:hidden">
            <button
              onClick={() => setShowAllFAQs(!showAllFAQs)}
              className="px-6 py-2.5 bg-purple-600 dark:bg-purple-700 text-white text-sm font-medium rounded-full shadow-md hover:bg-purple-700 dark:hover:bg-purple-600 hover:shadow-lg transition-all duration-300 flex items-center gap-2"
            >
              {showAllFAQs ? (
                <>
                  Show Less
                  <Minus className="w-4 h-4" />
                </>
              ) : (
                <>
                  Show More ({faqItems.length - 3} more)
                  <Plus className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        )}

        {/* Desktop: Show all FAQs */}
        {!showAllFAQs && (
          <div className="hidden md:block">
            {faqItems.slice(3).map((item, index) => (
              <div
                key={item.id}
                className="bg-white dark:bg-gray-800 bg-opacity-80 dark:bg-opacity-80 backdrop-blur-sm rounded-xl sm:rounded-2xl shadow-md dark:shadow-gray-900/50 hover:shadow-xl dark:hover:shadow-gray-800/50 transition-all duration-300 border-l-4 sm:border-l-6 md:border-l-8 border-purple-500 dark:border-purple-400 mt-3 sm:mt-4 animate-fade-in"
                style={{ animationDelay: `${(index + 3) * 100}ms` }}
              >
                <button
                  onClick={() => toggleItem(item.id)}
                  className="w-full px-3 sm:px-4 md:px-5 lg:px-6 xl:px-8 py-3 sm:py-4 md:py-5 lg:py-6 text-left flex items-start sm:items-center justify-between hover:bg-white dark:hover:bg-gray-700 hover:bg-opacity-50 dark:hover:bg-opacity-50 rounded-xl sm:rounded-2xl transition-all duration-200 group"
                  aria-expanded={openItems.has(item.id)}
                  aria-controls={`faq-answer-${item.id}`}
                >
                  <span className="text-xs sm:text-sm md:text-base lg:text-lg font-medium text-gray-800 dark:text-gray-200 pr-3 sm:pr-4 leading-snug sm:leading-normal group-hover:text-purple-700 dark:group-hover:text-purple-300 transition-colors duration-200">
                    {item.question}
                  </span>
                  <div className="flex-shrink-0 w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 bg-purple-100 dark:bg-purple-900/50 rounded-full flex items-center justify-center transition-all duration-200 group-hover:bg-purple-200 dark:group-hover:bg-purple-800 group-hover:scale-110">
                    {openItems.has(item.id) ? (
                      <Minus className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-purple-600 dark:text-purple-400" />
                    ) : (
                      <Plus className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-purple-600 dark:text-purple-400" />
                    )}
                  </div>
                </button>
                <div
                  id={`faq-answer-${item.id}`}
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    openItems.has(item.id)
                      ? "max-h-[500px] opacity-100"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="px-3 sm:px-4 md:px-5 lg:px-6 xl:px-8 pb-3 sm:pb-4 md:pb-5 lg:pb-6 pt-1 sm:pt-2">
                    <p className="text-xs sm:text-sm md:text-base text-gray-700 dark:text-gray-300 leading-relaxed transition-colors duration-300">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Still Have Questions Section */}
      <div className="bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-900/20 dark:to-blue-900/20 py-8 sm:py-10 md:py-12 lg:py-16 px-4 sm:px-6 lg:px-8 mb-8 sm:mb-10 md:mb-12 transition-colors duration-300">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 dark:text-white mb-3 sm:mb-4 transition-colors duration-300">
            Still Have Questions?
          </h2>
          <p className="text-xs sm:text-sm md:text-base lg:text-lg text-gray-700 dark:text-gray-300 mb-4 sm:mb-6 md:mb-8 max-w-2xl mx-auto px-4 transition-colors duration-300">
            Our support team is here to help you with any questions or concerns
            you may have.
          </p>
          <PrimaryBtn className="px-6 sm:px-8 md:px-10 py-2.5 sm:py-3 md:py-3.5 text-sm sm:text-base md:text-lg">
            Contact Support
          </PrimaryBtn>
        </div>
      </div>

      {/* Contact Section */}
      <div className="w-full px-2 sm:px-4 lg:px-6 xl:px-8 my-6 sm:my-8 md:my-10">
        <ErrorBoundary
          fallback={
            <div className="text-red-600 dark:text-red-400 text-center py-4 px-4 text-sm sm:text-base transition-colors duration-300">
              Contact form failed to load. Please refresh or try again later.
            </div>
          }
        >
          <Contact />
        </ErrorBoundary>
      </div>

      {/* ChatBot Section */}
      <ErrorBoundary
        fallback={
          <div className="fixed bottom-3 right-3 sm:bottom-4 sm:right-4 md:bottom-6 md:right-6 z-50">
            <div className="bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400 rounded-lg px-3 sm:px-4 py-2 shadow text-xs sm:text-sm transition-colors duration-300">
              ChatBot unavailable
            </div>
          </div>
        }
      >
        <div className="fixed bottom-3 right-3 sm:bottom-4 sm:right-4 md:bottom-6 md:right-6 lg:bottom-8 lg:right-8 z-50">
          <ChatBot />
        </div>
      </ErrorBoundary>

      {/* Footer */}
      <CrevoFooter />

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  );
};

export default Support;