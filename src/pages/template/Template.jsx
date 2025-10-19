import React, { useState } from "react";
import Navbar from "../../components/navbar/Navbar";
import Element1 from "../../assets/element-section.png";
import Element2 from "../../assets/element2.svg";
import Element3 from "../../assets/element3.png";
import Element4 from "../../assets/element7.svg";
import Element5 from "../../assets/element8.svg";
import Element_1 from "../../assets/element-1.svg";
import Element_2 from "../../assets/element-1-1.svg";
import Element_3 from "../../assets/element-1-2.svg";
import Element_4 from "../../assets/element-1-3.svg";
import MobileFloating from "../../assets/mobile-element1.svg";
import TabletFloating from "../../assets/tablet-element.svg";
import DesktopFloating from "../../assets/laptop-element.svg";
import PerspectiveGridBg from "../../assets/grid-bg.svg";
import MobilePerspectiveGridBg from "../../assets/mobile-grid-bg.svg";
import MediumPerspectiveGridBg from "../../assets/medium-grid-bg.svg";
import { SecondaryBtn } from "../../components/button/Button";
import { FaSearch } from "react-icons/fa";
import { HeartIcon } from "lucide-react";
import template1 from "../../assets/card-img1.png";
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
  templates: [
    {
      id: 1,
      title: "Modern Portfolio",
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
    {
      id: 6,
      title: "Dark Mode",
      desc: "Modern look that's easy on the eyes, especially in low-light environments.",
      image: template6,
    },
    {
      id: 7,
      title: "Corporate Blue",
      desc: "Professional template perfect for business professionals.",
      image: template6,
    },
    {
      id: 8,
      title: "Artistic Vision",
      desc: "Express your creativity with this vibrant artistic template.",
      image: template5,
    },
    {
      id: 9,
      title: "Tech Innovator",
      desc: "Modern tech-focused design for developers and engineers.",
      image: template4,
    },
    {
      id: 10,
      title: "Elegant Simplicity",
      desc: "A clean and simple design for those who value minimalism.",
      image: template3,
    },
    {
      id: 11,
      title: "Vibrant Portfolio",
      desc: "Showcase your work with bold colors and dynamic layouts.",
      image: template2,
    },
    {
      id: 12,
      title: "Classic Resume",
      desc: "A timeless design that highlights your professional journey.",
      image: template1,
    },
    {
      id: 13,
      title: "Creative Burst",
      desc: "A lively and colorful template for creative professionals.",
      image: template1,
    },
    {
      id: 14,
      title: "Sleek & Modern",
      desc: "A contemporary design for those who want to stand out.",
      image: template7,
    },
    {
      id: 15,
      title: "Professional Edge",
      desc: "A sharp and professional look for career-focused individuals.",
      image: template8,
    },
    {
      id: 16,
      title: "Artistic Flair",
      desc: "A unique and artistic design to showcase your creativity.",
      image: template9,
    },
    {
      id: 17,
      title: "Tech Savvy",
      desc: "A modern and tech-oriented template for IT professionals.",
      image: template10,
    },
    {
      id: 18,
      title: "Modern Portfolio",
      desc: "Suitable for professionals who prefer a sleek, timeless look.",
      image: template1,
    },
    {
      id: 19,
      title: "Creative Showcase",
      desc: "Ideal for artists and designers looking to showcase their work.",
      image: template2,
    },
    {
      id: 20,
      title: "Professional Resume",
      desc: "Perfect for job seekers wanting to highlight their skills and experience.",
      image: template3,
    },
    {
      id: 21,
      title: "Minimalist Design",
      desc: "Great for those who appreciate simplicity and elegance.",
      image: template4,
    },
    {
      id: 22,
      title: "Bold & Bright",
      desc: "Designed for those who want to make a statement with vibrant colors.",
      image: template5,
    },
    {
      id: 23,
      title: "Dark Mode",
      desc: "Modern look that's easy on the eyes, especially in low-light environments.",
      image: template6,
    },
    {
      id: 24,
      title: "Corporate Blue",
      desc: "Professional template perfect for business professionals.",
      image: template6,
    },
    {
      id: 25,
      title: "Artistic Vision",
      desc: "Express your creativity with this vibrant artistic template.",
      image: template5,
    },
    {
      id: 26,
      title: "Tech Innovator",
      desc: "Modern tech-focused design for developers and engineers.",
      image: template4,
    },
    {
      id: 27,
      title: "Elegant Simplicity",
      desc: "A clean and simple design for those who value minimalism.",
      image: template3,
    },
    {
      id: 28,
      title: "Vibrant Portfolio",
      desc: "Showcase your work with bold colors and dynamic layouts.",
      image: template2,
    },
    {
      id: 29,
      title: "Classic Resume",
      desc: "A timeless design that highlights your professional journey.",
      image: template1,
    },
    {
      id: 30,
      title: "Creative Burst",
      desc: "A lively and colorful template for creative professionals.",
      image: template1,
    },
    {
      id: 31,
      title: "Sleek & Modern",
      desc: "A contemporary design for those who want to stand out.",
      image: template7,
    },
    {
      id: 32,
      title: "Professional Edge",
      desc: "A sharp and professional look for career-focused individuals.",
      image: template8,
    },
    {
      id: 33,
      title: "Artistic Flair",
      desc: "A unique and artistic design to showcase your creativity.",
      image: template9,
    },
    {
      id: 34,
      title: "Tech Savvy",
      desc: "A modern and tech-oriented template for IT professionals.",
      image: template10,
    },
  ],
  popular: [
    {
      id: 1,
      title: "Trending Portfolio",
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
      title: "AI Recommended",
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
  const [activeTab, setActiveTab] = useState("templates");
  // New state for favorites
  const [favorites, setFavorites] = useState([]);
  const itemsPerPage = 6;

  // Toggle favorite status
  const toggleFavorite = (template, category) => {
    const templateWithCategory = { ...template, category };
    const isFavorited = favorites.some(
      (fav) => fav.id === template.id && fav.category === category
    );

    if (isFavorited) {
      setFavorites(
        favorites.filter(
          (fav) => !(fav.id === template.id && fav.category === category)
        )
      );
    } else {
      setFavorites([...favorites, templateWithCategory]);
    }
  };

  // Check if template is favorited
  const isFavorite = (templateId, category) => {
    return favorites.some(
      (fav) => fav.id === templateId && fav.category === category
    );
  };

  // Get current templates based on active tab
  const currentTemplateData =
    activeTab === "favorites" ? favorites : templateCards[activeTab];

  // Calculate pagination based on current tab data
  const totalPages = Math.ceil(currentTemplateData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentTemplates = currentTemplateData.slice(startIndex, endIndex);

  const handlePageChange = (event, value) => {
    setCurrentPage(value);
    document.querySelector(".templates-grid")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // Handle tab switching
  const handleFilter = (tabName) => {
    setActiveTab(tabName);
    setCurrentPage(1);
  };

  const templateSection = React.useRef(null);
  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const navigate = useNavigate();

  return (
    <>
      <section className="relative h-screen overflow-hidden lg:pt-50">
        <GlassBG />
        <div id="scrollProgress" class="absolute w-6xl scroll-indicator"></div>
        <section className="min-h-screen relative overflow-hidden">
          {/* <img
            className="absolute hidden md:hidden lg:flex text-pink opacity-40 inset-0 min-h-screen bg-[url('/pattern.svg')] bg-repeat w-full h-screen lg:top-10 md:-top-45 -top-15"
            src={PerspectiveGridBg}
          />
          <img
            className="absolute hidden lg:hidden md:flex text-pink opacity-40 inset-0 min-h-screen bg-[url('/pattern.svg')] bg-repeat w-full h-screen md:top-0"
            src={MediumPerspectiveGridBg}
          />
          <img
            className="absolute flex md:hidden lg:hidden text-pink opacity-40 inset-0 min-h-screen bg-[url('/pattern.svg')] bg-repeat w-full h-screen top-0"
            src={MobilePerspectiveGridBg}
          /> */}
          <section className="relative w-full h-screen flex flex-col items-center">
            <section className="relative w-full z-10 max-w-screen-xl container mx-auto py-20 flex flex-row gap-0 md:gap-20">
              <section className="relative flex-1 flex flex-col justify-center gap-20 -top-18 md:-top-5 md:gap-30 lg:gap-40 left-2 md:left-7 lg:-left-20">
                <img
                  className="w-10 md:w-60 lg:w-100 rounded-sm animate-drift"
                  src={MobileFloating}
                  alt="personal"
                />
                <img
                  className="w-10 md:w-60 lg:w-80 absolute rounded-sm left-5 md:left-20 lg:left-30 animate-wobble delay-500"
                  src={Element2}
                  alt="inspire"
                />
                <img
                  className="w-10 md:w-60 opacity-0 md:opacity-100 lg:opacity-100 lg:w-80 rounded-sm md:animate-pulse lg:animate-pulse"
                  src={Element1}
                  alt="professional"
                />
                <img
                  className="w-3 md:w-5 lg:w-10 absolute left-3 md:left-12 lg:left-40 top-7 md:top-12 lg:top-0 animate-pulse delay-500"
                  src={Element_1}
                  alt="inspire"
                />
                <img
                  className="w-2 sm:w-0 md:w-4 lg:w-9 absolute left-15 md:left-15 lg:-left-10 top-3 md:top-0 lg:top-55 animate-drift delay-300"
                  src={Element_2}
                  alt="inspire"
                />
                <style>{`
                @media (min-width: 768px) {
                  .templates-grid {
                    grid-template-rows: repeat(2, 1fr);
                }
                @keyframes float {
                  0% { transform: translateY(0px); }
                  50% { transform: translateY(-12px); }
                  100% { transform: translateY(0px); }
                }
                .animate-float {
                  animation: float 5s ease-in-out infinite;
                }
                .delay-200 {
                  animation-delay: 2s;
                }
                .delay-500 {
                  animation-delay: 5s;
                }
                @keyframes spin-slow {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                  }

                  @keyframes wobble {
                    0%, 100% { transform: rotate(0deg); }
                    50% { transform: rotate(8deg); }
                  }
                

                  .animate-spin-slow {
                    animation: spin-slow 20s linear infinite;
                  }
                  .animate-wobble {
                    animation: wobble 3s ease-in-out infinite;
                  }
                  @keyframes pulse {
                    0%, 100% { transform: scale(1); opacity: 1; }
                    50% { transform: scale(1.1); opacity: 0.7; }
                  }
                  .animate-pulse-slow {
                    animation: pulse 4s ease-in-out infinite;
                  }
                  @keyframes drift {
                  0% { transform: translate(0,0); }
                  25% { transform: translate(10px, -10px); }
                  50% { transform: translate(0, -20px); }
                  75% { transform: translate(-10px, -10px); }
                  100% { transform: translate(0,0); }
                }
                .animate-drift {
                  animation: drift 8s ease-in-out infinite;
                }
                  @keyframes bow {
                  0%, 100% { transform: translateY(0); opacity: 0.6; }
                  50% { transform: translateY(60px); opacity: 1; }
                }
                .animate-bow {
                  animation: bow 5s infinite;
                }
                @keyframes gradient {
                0% {
                  background-position: 0% 50%;
                }
                50% {
                  background-position: 100% 50%;
                }
                100% {
                  background-position: 0% 50%;
                }
              }
              .scroll-indicator {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 4px;
                background: linear-gradient(to right, #10b981, #8b5cf6);
                transform-origin: left;
                transform: scaleX(0);
                z-index: 9999;
                transition: transform 0.1s ease;
              }
              `}</style>
              </section>
              <section className="flex flex-col gap-0 md:gap-4 w-fit">
                <h1 className="text-center text-2xl line-clamp-3 md:line-clamp-2 md:text-5xl lg:text-7xl font-heading text-smoke dark:text-gray-900 leading-tight">
                  Launching Your Portfolio <br />
                  in Minutes
                </h1>
                <p className="line-clamp-2 text-xs md:text-xl text-center text-smoke dark:text-gray-500">
                  Pick a template, personalize it, and share <br />
                  your story with the world.
                </p>
              </section>
              <section className="relative right-2 md:right-5 lg:-right-20 -top-10 flex-1 flex flex-col justify-center items-end gap-12 md:gap-30 lg:gap-60">
                <img
                  className="w-10 md:w-60 lg:w-80 rounded-sm animate-float delay-200"
                  src={Element3}
                  alt="personal"
                />
                <img
                  className="w-10 md:w-60 opacity-0 md:opacity-100 lg:opacity-100 lg:w-80 rounded-sm absolute right-10 md:right-20 lg:right-40 lg:top-45 animate-drift"
                  src={Element5}
                  alt="inspire"
                />
                <img
                  className="w-10 md:w-60 lg:w-80 rounded-sm animate-wobble delay-500"
                  src={TabletFloating}
                  alt="professional"
                />
                <img
                  className="w-3 md:w-6 lg:w-8 absolute right-15 md:right-20 lg:-right-15 top-7 lg:top-30 animate-bounce delay-10000"
                  src={Element_4}
                  alt="inspire"
                />
                <img
                  className="w-2 sm:w-20 md:w-6 lg:w-9 absolute right-4 md:right-10 md:top-30 lg:top-50 animate-pulse delay-300"
                  src={Element_3}
                  alt="inspire"
                />
              </section>
            </section>
            <section className="absolute mt-0 md:mt-10 lg:mt-20 flex flex-col gap-5 w-fit top-2/5 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <a
                href="#templateSection"
                className="text-center text-sm md:text-lg text-gray-600"
              >
                <button
                  onClick={() => scrollToSection(templateSection)}
                  className="w-fit md:w-32 lg:w-40 py-2 px-6 md:py-3 bg-primary text-white rounded-full shadow-lg hover:scale-102 transition-shadow duration-500"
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
                className="w-4 md:w-8 lg:w-10 self-center opacity-70 text-primary animate-bow shadow-gray-300 shadow-md rounded-full"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 4v16m0 0l-6-6m6 6l6-6"
                />
              </svg>
            </section>
          </section>
        </section>
      </section>
      <section
        ref={templateSection}
        className="max-w-screen-xl container mx-auto flex flex-col gap-10"
      >
        <article className="flex flex-col gap-5 px-5 text-center">
          <h2 className="text-2xl md:text-5xl font-bold relative">
            Your <span className="text-purple-600">portfolio</span> start here
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 200 20"
              className="absolute top-12 hidden md:flex lg:flex md:left-[31%] lg:left-[38%] -bottom-1 w-46 h-6"
              transform="scale(1,-1)"
            >
              <path
                d="M 0 10 Q 100 30 200 10"
                stroke="#A78BFA"
                strokeWidth="4"
                fill="transparent"
              />
            </svg>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 200 50"
              className="absolute top-5 left-[15%] md:hidden lg:hidden -bottom-2 w-46 h-6"
              transform="scale(1,-1)"
            >
              <path
                d="M 0 10 Q 100 30 200 10"
                stroke="#A78BFA"
                strokeWidth="4"
                fill="transparent"
              />
            </svg>
          </h2>
          <p className="text-sm md:text-lg text-gray-500">
            Pick a template, customize it in minutes and launch your personal
            brand.
          </p>
        </article>
        <section className="flex flex-col lg:flex-row justify-between items-center gap-6 w-full px-4 md:px-10 lg:px-20 py-6 bg-white/50 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-100">
          {/* Left Buttons */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-3 w-full lg:w-auto">
            {[
              { label: "Templates", type: "templates" },
              { label: "Popular", type: "popular" },
              { label: "Recommend", type: "recommend" },
            ].map((btn) => (
              <SecondaryBtn
                key={btn.type}
                className="rounded-full px-6 py-2.5 text-sm font-medium hover:bg-purple-100 transition-all duration-200"
                onClick={() => handleFilter(btn.type)}
              >
                {btn.label}
              </SecondaryBtn>
            ))}
          </div>

          {/* Right Search + Favorite */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-end items-center w-full lg:w-auto">
            <div className="relative w-full sm:w-[320px] lg:w-[420px]">
              <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
              <input
                type="text"
                id="template-search"
                placeholder="Search templates..."
                className="w-full h-12 pl-12 pr-5 border border-gray-200 rounded-full focus:ring-2 focus:ring-purple-400 focus:border-purple-400 transition-all text-sm md:text-base"
              />
            </div>

            <SecondaryBtn
              className="relative rounded-full px-6 py-2.5 text-sm font-medium hover:bg-purple-100 transition-all duration-200"
              onClick={() => handleFilter("favorites")}
            >
              Favorite
              {favorites.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-semibold rounded-full w-5 h-5 flex items-center justify-center shadow-sm">
                  {favorites.length}
                </span>
              )}
            </SecondaryBtn>
          </div>
        </section>

        <section className="w-full min-h-screen flex flex-col gap-8">
          {activeTab === "favorites" && favorites.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
              <HeartIcon className="w-10 h-10 md:w-15 md:h-15 lg:w-20 lg:h-20 text-gray-300" />
              <h3 className="text-lg md:text-xl lg:text-2xl font-semibold text-gray-600">
                No favorites yet
              </h3>
              <p className="text-gray-500 text-md px-10 text-center">
                Click the heart icon on templates to add them to your favorites
              </p>
            </div>
          ) : (
            <>
              <div className="templates-grid grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-x-12 px-4 md:px-20 lg:px-0 gap-y-8">
                {currentTemplates.map((card) => (
                  <div
                    key={`${activeTab}-${card.id}`}
                    onClick={() => navigate('/user/setup/template?id=${card.id}')}
                    className="bg-white rounded-lg shadow-md pb-4 hover:scale-103 transform transition-transform duration-500"
                  >
                    <div className="relative w-full h-64 overflow-hidden rounded-t-lg border-gray-300 group cursor-pointer">
                      <img
                        src={card.image}
                        alt={card.title}
                        className="w-full h-auto object-cover transition-transform duration-5000 ease-linear group-hover:-translate-y-[calc(100%-16rem)]"
                      />
                    </div>
                    <section className="p-4 relative flex flex-row">
                      <span className="flex flex-col gap-2">
                        <section className="flex justify-between">
                          <h3 className="text-xl font-semibold uppercase">
                            {card.title}
                          </h3>
                          <button
          onClick={(e) => {
            e.stopPropagation(); // 🛑 Prevent navigating when clicking the heart
            toggleFavorite(
              card,
              activeTab === "favorites" ? card.category : activeTab
            );
          }}
          className="mr-3"
        >
                            <HeartIcon
                              className={`w-6 h-6 transition-colors ${
                                isFavorite(
                                  card.id,
                                  activeTab === "favorites"
                                    ? card.category
                                    : activeTab
                                )
                                  ? "fill-red-500 text-red-500"
                                  : "text-gray-400 hover:text-red-500"
                              }`}
                            />
                          </button>
                        </section>
                        <p className="text-gray-600 text-desc">{card.desc}</p>
                      </span>
                    </section>
                  </div>
                ))}
              </div>

              {/* Material-UI Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center pt-5 pb-8">
                  <Pagination
                    count={totalPages}
                    page={currentPage}
                    onChange={handlePageChange}
                    color="primary"
                    size="large"
                    sx={{
                      "& .MuiPaginationItem-root": {
                        fontSize: "1.1rem",
                        fontWeight: 500,
                      },
                      "& .Mui-selected": {
                        backgroundColor: "#9333ea !important",
                        color: "white",
                      },
                      "& .MuiPaginationItem-root:hover": {
                        backgroundColor: "#e5e7eb",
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