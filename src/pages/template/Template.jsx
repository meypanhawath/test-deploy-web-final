import React, { useState, useEffect, useMemo, useRef } from "react";
import Element1 from "../../assets/element-section.png";
import Element2 from "../../assets/element2.svg";
import Element3 from "../../assets/element3.png";
import Element_1 from "../../assets/element-1.svg";
import Element_2 from "../../assets/element-1-1.svg";
import Element_3 from "../../assets/element-1-2.svg";
import Element_4 from "../../assets/element-1-3.svg";
import MobileFloating from "../../assets/mobile-element1.svg";
import TabletFloating from "../../assets/tablet-element.svg";
import { SecondaryBtn } from "../../components/button/Button";
import { FaSearch } from "react-icons/fa";
import { HeartIcon, Lock, Wrench } from "lucide-react";
import template1 from "../../assets/adri-2.png";
import template2 from "../../assets/card-img2.png";
import template3 from "../../assets/card-img3.png";
import template4 from "../../assets/card-img4.png";
import template5 from "../../assets/card-img5.png";
import template6 from "../../assets/card-img6.png";
import template7 from "../../assets/card-img7.png";
import template8 from "../../assets/card-img8.png";
import template9 from "../../assets/card-img9.png";
import template10 from "../../assets/card-img10.png";
import { Pagination } from "@mui/material";
import GlassBG from "../../components/glass/GlassBG";
import { useNavigate } from "react-router-dom";
import CrevoFooter from "../../components/footer/Footer";

const templateCards = {
  Latest: [
    {
      id: 1,
      title: "Adri",
      desc: "Suitable for professionals who prefer a sleek, timeless look.",
      image: template1,
    },
    {
      id: 2,
      title: "Creative Showcase",
      desc: "Ideal for artists and designers looking to showcase their work.",
      image: template2,
    },
    {
      id: 3,
      title: "Professional Resume",
      desc: "Perfect for job seekers wanting to highlight their skills and experience.",
      image: template3,
    },
    {
      id: 4,
      title: "Minimalist Design",
      desc: "Great for those who appreciate simplicity and elegance.",
      image: template4,
    },
    {
      id: 5,
      title: "Bold & Bright",
      desc: "Designed for those who want to make a statement with vibrant colors.",
      image: template5,
    },
  ],
  popular: [
    {
      id: 1,
      title: "Trending Portfolio - Adri",
      desc: "Most downloaded template this month with modern animations.",
      image: template1,
    },
    {
      id: 2,
      title: "Viral Creative",
      desc: "Social media favorite with engaging visual elements.",
      image: template2,
    },
    {
      id: 3,
      title: "Popular Resume",
      desc: "HR-approved template with proven success rate.",
      image: template3,
    },
    {
      id: 4,
      title: "Hot Portfolio",
      desc: "Trending among creative professionals worldwide.",
      image: template4,
    },
    {
      id: 5,
      title: "Community Choice",
      desc: "Highest rated template by our user community.",
      image: template5,
    },
    {
      id: 6,
      title: "Spotlight Design",
      desc: "Featured template with outstanding user feedback.",
      image: template6,
    },
    {
      id: 7,
      title: "Top Rated",
      desc: "Most loved template with 5-star ratings.",
      image: template7,
    },
    {
      id: 8,
      title: "Trending Now",
      desc: "Currently trending in the design community.",
      image: template8,
    },
    {
      id: 9,
      title: "Popular Choice",
      desc: "Widely used by professionals across industries.",
      image: template9,
    },
    {
      id: 10,
      title: "Fan Favorite",
      desc: "Beloved by users for its versatility and design.",
      image: template10,
    },
  ],
  recommend: [
    {
      id: 1,
      title: "Recommended - Adri",
      desc: "Personalized pick based on your industry and preferences.",
      image: template1,
    },
    {
      id: 2,
      title: "Editor's Choice",
      desc: "Hand-picked by our design team for exceptional quality.",
      image: template2,
    },
    {
      id: 3,
      title: "Best For You",
      desc: "Tailored recommendation for your skill level and goals.",
      image: template3,
    },
    {
      id: 4,
      title: "Industry Standard",
      desc: "Recommended by professionals in your field.",
      image: template4,
    },
    {
      id: 5,
      title: "Perfect Match",
      desc: "Algorithm-selected template that fits your style.",
      image: template5,
    },
    {
      id: 6,
      title: "Smart Suggestion",
      desc: "Intelligent recommendation based on your preferences.",
      image: template6,
    },
    {
      id: 7,
      title: "Curated Pick",
      desc: "Specially selected template for your portfolio needs.",
      image: template7,
    },
    {
      id: 8,
      title: "Recommended Plus",
      desc: "Premium recommendation with advanced features.",
      image: template8,
    },
  ],
};

const Template = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [activeTab, setActiveTab] = useState("Latest");
  const [favorites, setFavorites] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const itemsPerPage = 6;

  // Sync MUI dark mode styles with Tailwind's `.dark` class
  const [isDark, setIsDark] = useState(
    typeof document !== "undefined" &&
      document.documentElement.classList.contains("dark")
  );

  useEffect(() => {
    const root = document.documentElement;
    const update = () => setIsDark(root.classList.contains("dark"));
    update();
    const observer = new MutationObserver(update);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  // Toggle favorite status (safe functional update)
  const toggleFavorite = (template, category) => {
    const templateWithCategory = { ...template, category };
    setFavorites((prev) => {
      const exists = prev.some(
        (fav) => fav.id === template.id && fav.category === category
      );
      return exists
        ? prev.filter((fav) => !(fav.id === template.id && fav.category === category))
        : [...prev, templateWithCategory];
    });
  };

  // Check if template is favorited
  const isFavorite = (templateId, category) =>
    favorites.some((fav) => fav.id === templateId && fav.category === category);

  // Check if template is available (only ID 1 is available)
  const isTemplateAvailable = (templateId) => templateId === 1;

  // Derived data: tab data + search + pagination
  const rawTabData = useMemo(
    () => (activeTab === "favorites" ? favorites : templateCards[activeTab] || []),
    [activeTab, favorites]
  );

  const filteredData = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return rawTabData;
    return rawTabData.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q)
    );
  }, [rawTabData, searchTerm]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentTemplates = filteredData.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (_event, value) => {
    setCurrentPage(value);
    document.querySelector(".templates-grid")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleFilter = (tabName) => {
    setActiveTab(tabName);
    setCurrentPage(1);
  };

  const templateSection = useRef(null);
  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const navigate = useNavigate();

  // Handle template click - only allow ID 1
  const handleTemplateClick = (card) => {
    if (isTemplateAvailable(card.id)) {
      navigate(`/template/${card.id}`);
    }
    // Do nothing if template is not available
  };

  return (
    <>
      <section className="relative h-screen overflow-hidden lg:pt-[12.5rem] bg-white dark:bg-gray-900 transition-colors duration-300 dark:bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-900 via-gray-800 to-gray-900">
  <GlassBG />
  <section className="min-h-screen relative overflow-hidden">
    {/* Floating background elements */}
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute top-10 left-10 w-20 h-20 bg-blue-400/10 dark:bg-blue-600/5 rounded-full blur-2xl animate-float"></div>
      <div className="absolute top-1/4 right-20 w-16 h-16 bg-purple-400/10 dark:bg-purple-600/5 rounded-full blur-2xl animate-float [animation-delay:1s]"></div>
      <div className="absolute bottom-20 left-16 w-24 h-24 bg-green-400/10 dark:bg-green-600/5 rounded-full blur-2xl animate-float [animation-delay:2s]"></div>
    </div>

    {/* Desktop Layout - Your Original Exact Code */}
    <section className="hidden lg:block relative w-full h-screen flex flex-col items-center">
      <section className="relative w-full z-10 max-w-screen-xl container mx-auto py-20 flex flex-row gap-0 md:gap-20">
        {/* Left floating elements */}
        <section className="relative flex-1 flex flex-col justify-center gap-20 -top-[4.5rem] md:-top-5 md:gap-[7.5rem] lg:gap-40 left-2 md:left-7 lg:-left-20">
          <img
            className="w-10 md:w-60 lg:w-[25rem] rounded-sm animate-drift filter dark:brightness-110 dark:contrast-110 transition-all duration-300"
            src={MobileFloating}
            alt="personal"
          />
          <img
            className="w-10 md:w-60 lg:w-80 absolute rounded-sm left-5 md:left-20 lg:left-[7.5rem] animate-wobble delay-500 filter dark:brightness-110 dark:contrast-110 transition-all duration-300"
            src={Element2}
            alt="inspire"
          />
          <img
            className="w-10 md:w-60 opacity-0 md:opacity-100 lg:opacity-100 lg:w-80 rounded-sm md:animate-pulse lg:animate-pulse filter dark:brightness-110 dark:contrast-110 transition-all duration-300"
            src={Element1}
            alt="professional"
          />
          <img
            className="w-3 md:w-5 lg:w-10 absolute left-3 md:left-12 lg:left-40 top-7 md:top-12 lg:top-0 animate-pulse delay-500 filter dark:brightness-125 transition-all duration-300"
            src={Element_1}
            alt="inspire"
          />
          <img
            className="w-2 sm:w-0 md:w-4 lg:w-9 absolute left-[3.75rem] md:left-[3.75rem] lg:-left-10 top-3 md:top-0 lg:top-[13.75rem] animate-drift delay-300 filter dark:brightness-125 transition-all duration-300"
            src={Element_2}
            alt="inspire"
          />
        </section>

        {/* Center content */}
        <section className="flex flex-col gap-0 md:gap-4 w-fit">
          <h1 className="text-center text-2xl line-clamp-3 md:line-clamp-2 md:text-5xl lg:text-7xl font-heading text-gray-900 dark:text-white leading-tight transition-colors duration-300">
            Launching Your Portfolio <br />
            in Minutes
          </h1>
          <p className="line-clamp-2 text-xs md:text-xl text-center text-gray-800 dark:text-gray-300 transition-colors duration-300">
            Pick a template, personalize it, and share <br />
            your story with the world.
          </p>
        </section>

        {/* Right floating elements */}
        <section className="relative right-2 md:right-5 lg:-right-20 -top-10 flex-1 flex flex-col justify-center items-end gap-12 md:gap-30 lg:gap-60">
          <img
            className="w-10 md:w-60 lg:w-80 rounded-sm animate-float delay-200 filter dark:brightness-110 dark:contrast-110 transition-all duration-300"
            src={Element3}
            alt="personal"
          />
          <img
            className="w-10 md:w-60 lg:w-80 rounded-sm animate-wobble delay-500 filter dark:brightness-110 dark:contrast-110 transition-all duration-300"
            src={TabletFloating}
            alt="professional"
          />
          <img
            className="w-3 md:w-6 lg:w-8 absolute right-[3.75rem] md:right-20 lg:-right-[3.75rem] top-7 lg:top-[7.5rem] animate-bounce delay-[10s] filter dark:brightness-125 transition-all duration-300"
            src={Element_4}
            alt="inspire"
          />
          <img
            className="w-2 sm:w-20 md:w-6 lg:w-9 absolute right-4 md:right-10 md:top-[7.5rem] lg:top-[12.5rem] animate-pulse delay-300 filter dark:brightness-125 transition-all duration-300"
            src={Element_3}
            alt="inspire"
          />
        </section>
      </section>

      {/* CTA Section */}
      <section className="absolute mt-0 md:mt-10 lg:mt-20 flex flex-col gap-5 w-fit top-2/5 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <a
          href="#templateSection"
          className="text-center text-sm md:text-lg text-gray-600 dark:text-gray-400 transition-colors duration-300"
        >
          <button
            onClick={() => scrollToSection(templateSection)}
            className="w-fit md:w-32 lg:w-40 py-2 px-6 md:py-3 bg-primary dark:bg-purple-600 text-white rounded-full shadow-lg hover:scale-[1.02] transition-all duration-300 hover:shadow-xl hover:bg-hover-primary dark:hover:bg-purple-700"
          >
            Explore
          </button>
        </a>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={3}
          stroke="currentColor"
          className="w-4 md:w-8 lg:w-10 self-center opacity-70 text-primary dark:text-purple-400 animate-bow shadow-gray-300 dark:shadow-gray-700 shadow-md rounded-full transition-colors duration-300"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m0 0l-6-6m6 6l6-6" />
        </svg>
      </section>
    </section>

    {/* Tablet & Mobile Layout - Clean without floating elements */}
    <section className="lg:hidden relative w-full h-screen flex flex-col items-center justify-center px-6 sm:px-8">
      <div className="flex flex-col items-center text-center w-full max-w-2xl mx-auto pt-20">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading text-gray-900 dark:text-white leading-tight transition-colors duration-300 mb-6">
          Launching Your Portfolio <br />
          in Minutes
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl text-gray-800 dark:text-gray-300 transition-colors duration-300 mb-8 leading-relaxed">
          Pick a template, personalize it, and share <br />
          your story with the world.
        </p>

        {/* CTA Section */}
        <div className="flex flex-col items-center gap-6">
          <button
            onClick={() => scrollToSection(templateSection)}
            className="px-10 py-4 bg-primary dark:bg-purple-600 text-white text-lg font-semibold rounded-full shadow-lg hover:scale-105 transition-all duration-300 hover:shadow-xl hover:bg-hover-primary dark:hover:bg-purple-700 min-w-[180px]"
          >
            Explore
          </button>
          
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2.5}
            stroke="currentColor"
            className="w-8 h-8 opacity-70 text-primary dark:text-purple-400 animate-bounce"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m0 0l6.5-6.5M12 19.5l-6.5-6.5" />
          </svg>
        </div>
      </div>
    </section>

    <style>{`
      @media (min-width: 768px) {
        .templates-grid {
          grid-template-rows: repeat(2, 1fr);
        }
      }
      @keyframes float { 0% { transform: translateY(0px); } 50% { transform: translateY(-12px); } 100% { transform: translateY(0px); } }
      .animate-float { animation: float 5s ease-in-out infinite; }
      .delay-200 { animation-delay: 2s; }
      .delay-500 { animation-delay: 5s; }
      @keyframes spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      @keyframes wobble { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(8deg); } }
      .animate-spin-slow { animation: spin-slow 20s linear infinite; }
      .animate-wobble { animation: wobble 3s ease-in-out infinite; }
      @keyframes pulse { 0%, 100% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.1); opacity: 0.7; } }
      .animate-pulse-slow { animation: pulse 4s ease-in-out infinite; }
      @keyframes drift {
        0% { transform: translate(0,0); }
        25% { transform: translate(10px, -10px); }
        50% { transform: translate(0, -20px); }
        75% { transform: translate(-10px, -10px); }
        100% { transform: translate(0,0); }
      }
      .animate-drift { animation: drift 8s ease-in-out infinite; }
      @keyframes bow { 0%, 100% { transform: translateY(0); opacity: 0.6; } 50% { transform: translateY(60px); opacity: 1; } }
      .animate-bow { animation: bow 5s infinite; }
    `}</style>
  </section>
</section>


{/* Second section */}
      <section
  ref={templateSection}
  id="templateSection"
  className="max-w-screen-xl container mx-auto flex flex-col gap-8 md:gap-10 py-6 md:py-8 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900 transition-colors duration-300"
>
  {/* Header Section */}
  <article className="flex flex-col gap-4 md:gap-5 text-center">
    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold relative text-gray-900 dark:text-white transition-colors duration-300">
      Your{" "}
      <span className="text-purple-600 dark:text-purple-400 transition-colors duration-300">
        portfolio
      </span>{" "}
      start here
      {/* Desktop Underline */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 200 20"
        className="absolute top-10 sm:top-12 hidden md:block -bottom-1 w-40 sm:w-46 h-5 sm:h-6"
        transform="scale(1,-1)"
      >
        <path
          d="M 0 10 Q 100 30 200 10"
          stroke="#A78BFA"
          strokeWidth="4"
          fill="transparent"
          className="dark:stroke-purple-500 transition-colors duration-300"
        />
      </svg>
      {/* Mobile Underline */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 200 50"
        className="absolute top-8 sm:top-10 md:hidden -bottom-2 w-40 sm:w-46 h-5 sm:h-6"
        transform="scale(1,-1)"
      >
        <path
          d="M 0 10 Q 100 30 200 10"
          stroke="#A78BFA"
          strokeWidth="4"
          fill="transparent"
          className="dark:stroke-purple-500 transition-colors duration-300"
        />
      </svg>
    </h2>
    <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-300 transition-colors duration-300 max-w-2xl mx-auto leading-relaxed">
      Pick a template, customize it in minutes and launch your personal brand.
    </p>
  </article>

  {/* Filter & Search Section - Improved Responsive Layout */}
  <section className="flex flex-col gap-4 sm:gap-6 w-full px-2 sm:px-4 md:px-8 lg:px-12 py-4 sm:py-6 bg-white/60 dark:bg-gray-800/90 backdrop-blur-sm rounded-xl sm:rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 transition-all duration-300">
    
    {/* Mobile Layout: 3 buttons in first row, search + favorite in second row */}
    <div className="flex flex-col gap-3 md:hidden">
      {/* First Row: Latest, Popular, Recommend */}
      <div className="flex gap-2 w-full">
        {[
          { label: "Latest", type: "Latest" },
          { label: "Popular", type: "popular" },
          { label: "Recommend", type: "recommend" },
        ].map((btn) => (
          <SecondaryBtn
            key={btn.type}
            className="rounded-full px-4 py-2.5 text-xs font-medium hover:bg-purple-100 dark:hover:bg-purple-900/40 text-gray-900 dark:text-gray-200 border border-gray-200 dark:border-gray-600 hover:border-purple-300 dark:hover:border-purple-500 transition-all duration-200 hover:shadow-sm dark:hover:shadow-purple-900/20 flex-1 min-w-0 bg-white dark:bg-gray-800 text-center flex items-center justify-center"
            onClick={() => handleFilter(btn.type)}
          >
            {btn.label}
          </SecondaryBtn>
        ))}
      </div>

      {/* Second Row: Search + Favorite */}
      <div className="flex gap-2 w-full">
        <div className="relative flex-1">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 text-base transition-colors duration-300" />
          <input
            type="text"
            id="template-search"
            placeholder="Search templates..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full h-10 pl-10 pr-4 border border-gray-200 dark:border-gray-600 rounded-full focus:ring-2 focus:ring-purple-400 focus:border-purple-400 dark:focus:ring-purple-500 dark:focus:border-purple-500 transition-all text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-600 dark:placeholder-gray-400 shadow-sm dark:shadow-gray-900/50"
          />
        </div>

        <SecondaryBtn
          className="relative rounded-full px-4 py-2.5 text-xs font-medium hover:bg-purple-100 dark:hover:bg-purple-900/40 text-gray-900 dark:text-gray-200 border border-gray-200 dark:border-gray-600 hover:border-purple-300 dark:hover:border-purple-500 transition-all duration-200 hover:shadow-sm dark:hover:shadow-purple-900/20 group min-w-[100px] bg-white dark:bg-gray-800 text-center"
          onClick={() => handleFilter("favorites")}
        >
          Favorite
          {favorites.length > 0 && (
            <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-xs font-semibold rounded-full w-4 h-4 flex items-center justify-center shadow-sm dark:shadow-gray-900 group-hover:scale-110 transition-transform duration-200 text-[10px]">
              {favorites.length}
            </span>
          )}
        </SecondaryBtn>
      </div>
    </div>

    {/* Tablet Layout: 3 buttons in first row, search + favorite in second row */}
    <div className="hidden md:flex lg:hidden flex-col gap-3">
      {/* First Row: Latest, Popular, Recommend */}
      <div className="flex gap-3 w-full">
        {[
          { label: "Latest", type: "Latest" },
          { label: "Popular", type: "popular" },
          { label: "Recommend", type: "recommend" },
        ].map((btn) => (
          <SecondaryBtn
            key={btn.type}
            className="rounded-full px-5 py-2.5 text-sm font-medium hover:bg-purple-100 dark:hover:bg-purple-900/40 text-gray-900 dark:text-gray-200 border border-gray-200 dark:border-gray-600 hover:border-purple-300 dark:hover:border-purple-500 transition-all duration-200 hover:shadow-sm dark:hover:shadow-purple-900/20 flex-1 min-w-0 bg-white dark:bg-gray-800 text-center flex items-center justify-center"
            onClick={() => handleFilter(btn.type)}
          >
            {btn.label}
          </SecondaryBtn>
        ))}
      </div>

      {/* Second Row: Search + Favorite */}
      <div className="flex gap-3 w-full">
        <div className="relative flex-1">
          <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 text-lg transition-colors duration-300" />
          <input
            type="text"
            id="template-search"
            placeholder="Search templates..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full h-12 pl-12 pr-5 border border-gray-200 dark:border-gray-600 rounded-full focus:ring-2 focus:ring-purple-400 focus:border-purple-400 dark:focus:ring-purple-500 dark:focus:border-purple-500 transition-all text-base bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-600 dark:placeholder-gray-400 shadow-sm dark:shadow-gray-900/50"
          />
        </div>

        <SecondaryBtn
          className="relative rounded-full px-5 py-2.5 text-sm font-medium hover:bg-purple-100 dark:hover:bg-purple-900/40 text-gray-900 dark:text-gray-200 border border-gray-200 dark:border-gray-600 hover:border-purple-300 dark:hover:border-purple-500 transition-all duration-200 hover:shadow-sm dark:hover:shadow-purple-900/20 group min-w-[120px] bg-white dark:bg-gray-800 text-center flex items-center justify-center"
          onClick={() => handleFilter("favorites")}
        >
          Favorite
          {favorites.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-semibold rounded-full w-5 h-5 flex items-center justify-center shadow-sm dark:shadow-gray-900 group-hover:scale-110 transition-transform duration-200">
              {favorites.length}
            </span>
          )}
        </SecondaryBtn>
      </div>
    </div>

    {/* Desktop Layout: Original horizontal layout */}
    <div className="hidden lg:flex flex-row justify-between items-center gap-6 w-full">
      {/* Left Buttons */}
      <div className="flex gap-3">
        {[
          { label: "Latest", type: "Latest" },
          { label: "Popular", type: "popular" },
          { label: "Recommend", type: "recommend" },
        ].map((btn) => (
          <SecondaryBtn
            key={btn.type}
            className="rounded-full px-6 py-2.5 text-sm font-medium hover:bg-purple-100 dark:hover:bg-purple-900/40 text-gray-900 dark:text-gray-200 border border-gray-200 dark:border-gray-600 hover:border-purple-300 dark:hover:border-purple-500 transition-all duration-200 hover:shadow-sm dark:hover:shadow-purple-900/20 min-w-[120px] bg-white dark:bg-gray-800 text-center flex items-center justify-center"
            onClick={() => handleFilter(btn.type)}
          >
            {btn.label}
          </SecondaryBtn>
        ))}
      </div>

      {/* Right Search + Favorite */}
      <div className="flex gap-3">
        <div className="relative w-[380px]">
          <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 text-lg transition-colors duration-300" />
          <input
            type="text"
            id="template-search"
            placeholder="Search templates..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full h-12 pl-12 pr-5 border border-gray-200 dark:border-gray-600 rounded-full focus:ring-2 focus:ring-purple-400 focus:border-purple-400 dark:focus:ring-purple-500 dark:focus:border-purple-500 transition-all text-base bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-600 dark:placeholder-gray-400 shadow-sm dark:shadow-gray-900/50"
          />
        </div>

        <SecondaryBtn
          className="relative rounded-full px-6 py-2.5 text-sm font-medium hover:bg-purple-100 dark:hover:bg-purple-900/40 text-gray-900 dark:text-gray-200 border border-gray-200 dark:border-gray-600 hover:border-purple-300 dark:hover:border-purple-500 transition-all duration-200 hover:shadow-sm dark:hover:shadow-purple-900/20 group min-w-[120px] bg-white dark:bg-gray-800 text-center flex items-center justify-center"
          onClick={() => handleFilter("favorites")}
        >
          Favorite
          {favorites.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-semibold rounded-full w-5 h-5 flex items-center justify-center shadow-sm dark:shadow-gray-900 group-hover:scale-110 transition-transform duration-200">
              {favorites.length}
            </span>
          )}
        </SecondaryBtn>
      </div>
    </div>
  </section>

        {/* Templates Grid Section */}
        <section className="w-full min-h-screen flex flex-col gap-6 md:gap-8">
          {activeTab === "favorites" && favorites.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 sm:py-20 gap-3 sm:gap-4">
              <HeartIcon className="w-8 h-8 sm:w-12 sm:h-12 md:w-16 md:h-16 text-gray-300 dark:text-gray-600 transition-colors duration-300" />
              <h3 className="text-base sm:text-lg md:text-xl font-semibold text-gray-600 dark:text-gray-400 transition-colors duration-300">
                No favorites yet
              </h3>
              <p className="text-gray-500 dark:text-gray-500 text-sm sm:text-base px-4 sm:px-10 text-center max-w-md transition-colors duration-300">
                Click the heart icon on templates to add them to your favorites
              </p>
            </div>
          ) : filteredData.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 sm:py-20 gap-2">
              <h3 className="text-base sm:text-lg md:text-xl font-semibold text-gray-600 dark:text-gray-400">
                No results found
              </h3>
              <p className="text-gray-500 dark:text-gray-500 text-sm sm:text-base px-4 text-center max-w-md">
                Try adjusting your search or filters.
              </p>
            </div>
          ) : (
            <>
              <div className="templates-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 lg:gap-x-12 px-2 sm:px-4 md:px-6 lg:px-0">
                {currentTemplates.map((card) => (
                  <div
                    key={`${activeTab}-${card.id}`}
                    onClick={() => handleTemplateClick(card)}
                    className={`bg-white dark:bg-gray-800 rounded-lg sm:rounded-xl shadow-md dark:shadow-gray-900/50 pb-3 sm:pb-4 transform transition-all duration-300 border border-gray-100 dark:border-gray-700 hover:shadow-xl dark:hover:shadow-gray-800/50 relative ${
                      isTemplateAvailable(card.id) 
                        ? 'hover:scale-[1.02] sm:hover:scale-[1.03] cursor-pointer' 
                        : 'cursor-not-allowed opacity-80'
                    }`}
                  >
                    <div className="relative w-full h-48 sm:h-56 md:h-64 overflow-hidden rounded-t-lg sm:rounded-t-xl border-b border-gray-200 dark:border-gray-600 group">
                      <img
                        src={card.image}
                        alt={card.title}
                        className={`w-full h-full object-cover transition-transform duration-[5000ms] ease-linear ${
                          isTemplateAvailable(card.id) 
                            ? 'group-hover:-translate-y-[calc(100%-16rem)]' 
                            : ''
                        }`}
                      />
                      <div className={`absolute inset-0 transition-all duration-300 rounded-t-lg sm:rounded-t-xl ${
                        isTemplateAvailable(card.id) 
                          ? 'bg-black/0 group-hover:bg-black/10 dark:bg-white/0 dark:group-hover:bg-white/5' 
                          : 'bg-black/30 dark:bg-black/50'
                      }`} />
                      
                      {/* Maintenance Overlay for unavailable templates */}
                      {!isTemplateAvailable(card.id) && (
                        <div className="absolute inset-0 bg-black/60 dark:bg-black/70 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-t-lg sm:rounded-t-xl">
                          <div className="text-center p-4">
                            <div className="flex justify-center mb-3">
                              <div className="relative">
                                <Wrench className="w-8 h-8 text-white animate-spin" />
                                <Lock className="w-4 h-4 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
                              </div>
                            </div>
                            <h3 className="text-white font-semibold text-lg mb-2">
                              Under Maintenance
                            </h3>
                            <p className="text-gray-200 text-sm max-w-xs">
                              This template is currently being updated. Check back soon!
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                    
                    {/* Lock icon badge for unavailable templates */}
                    {!isTemplateAvailable(card.id) && (
                      <div className="absolute top-2 right-2 bg-yellow-500 text-white p-1.5 rounded-full shadow-lg">
                        <Lock className="w-3 h-3" />
                      </div>
                    )}

                    <section className="p-3 sm:p-4 relative flex flex-row">
                      <span className="flex flex-col gap-1 sm:gap-2 w-full">
                        <section className="flex justify-between items-start">
                          <h3 className={`text-lg sm:text-xl font-semibold uppercase transition-colors duration-300 line-clamp-1 ${
                            isTemplateAvailable(card.id) 
                              ? 'text-gray-900 dark:text-white' 
                              : 'text-gray-500 dark:text-gray-400'
                          }`}>
                            {card.title}
                            {!isTemplateAvailable(card.id) && (
                              <span className="ml-2 text-xs text-yellow-600 dark:text-yellow-400 font-normal">
                                (Coming Soon)
                              </span>
                            )}
                          </h3>
                          <button
                            aria-label="Toggle favorite"
                            aria-pressed={
                              isFavorite(
                                card.id,
                                activeTab === "favorites" ? card.category : activeTab
                              )
                                ? "true"
                                : "false"
                            }
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleFavorite(
                                card,
                                activeTab === "favorites" ? card.category : activeTab
                              );
                            }}
                            className="ml-2 p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200 flex-shrink-0"
                          >
                            <HeartIcon
                              className={`w-5 h-5 sm:w-6 sm:h-6 transition-colors duration-200 ${
                                isFavorite(
                                  card.id,
                                  activeTab === "favorites" ? card.category : activeTab
                                )
                                  ? "fill-red-500 text-red-500"
                                  : "text-gray-400 dark:text-gray-500 hover:text-red-500 dark:hover:text-red-400"
                              }`}
                            />
                          </button>
                        </section>
                        <p className={`text-sm sm:text-base transition-colors duration-300 line-clamp-2 ${
                          isTemplateAvailable(card.id) 
                            ? 'text-gray-600 dark:text-gray-300' 
                            : 'text-gray-400 dark:text-gray-500'
                        }`}>
                          {card.desc}
                        </p>
                      </span>
                    </section>
                  </div>
                ))}
              </div>

              {totalPages > 1 && (
                <div className="flex justify-center pt-4 sm:pt-5 pb-6 sm:pb-8">
                  <Pagination
                    count={totalPages}
                    page={currentPage}
                    onChange={handlePageChange}
                    color="primary"
                    size="medium"
                    sx={{
                      "& .MuiPaginationItem-root": {
                        fontSize: { xs: "0.875rem", sm: "1rem", md: "1.1rem" },
                        fontWeight: 500,
                        color: isDark ? "rgb(156, 163, 175)" : "rgb(107, 114, 128)",
                        "&:hover": {
                          backgroundColor: isDark ? "rgb(55, 65, 81)" : "rgb(243, 244, 246)",
                        },
                      },
                      "& .MuiPaginationItem-root.Mui-selected": {
                        backgroundColor: "#9333ea",
                        color: "white",
                        "&:hover": { backgroundColor: "#7c3aed" },
                      },
                      "& .MuiPaginationItem-root.Mui-selected:hover": { backgroundColor: "#7c3aed" },
                      "& .MuiPaginationItem-ellipsis": {
                        color: isDark ? "rgb(156, 163, 175)" : "rgb(107, 114, 128)",
                      },
                    }}
                  />
                </div>
              )}
            </>
          )}
        </section>
      </section>

      <CrevoFooter />
    </>
  );
};

export default Template;