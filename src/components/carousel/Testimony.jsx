import { useState, useEffect } from 'react';
import { Star } from 'lucide-react';

import yanut from '../../assets/Yanut.png';
import endy from '../../assets/Endy.png';
import nit from '../../assets/cher.png';

const testimonials = [
  {
    img: yanut,
    name: "Elon Mask",
    role: "CEO of Tesla & SpaceX",
    text: `"Crevo made my portfolio look world-class for free. Truly impressive."`,
  },
  {
    img: endy,
    name: "Creed Bratton",
    role: "Quality Assurance",
    text: `"Sleek, fast, and effortless. My site looks more professional than ever."`,
  },
  {
    img: nit,
    name: "Xavier Wilson",
    role: "Supportive Uncle & Advisor",
    text: `"Modern design and easy setup. I'm blown away by the quality!"`,
  },
  {
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
    name: "John Doe",
    role: "UI Designer",
    text: `"Elevated my portfolio for free. A game-changer."`,
  },
  {
    img: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop",
    name: "Sarah Chen",
    role: "Creative Director",
    text: `"The templates are stunning and so professional. Absolutely love it!"`
  },
  {
    img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop",
    name: "Marcus Johnson",
    role: "UX Designer",
    text: `"Incredibly intuitive platform. My portfolio has never looked better."`
  },
];

// GlassCard Component with enhanced dark mode
const GlassCard = ({ children, width, height, className }) => {
  return (
    <div className={`${width} ${height} ${className}`}>
      {children}
    </div>
  );
};

const Testimony = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [slidesPerView, setSlidesPerView] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Handle responsive slides per view
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setSlidesPerView(3); // Desktop: 3 cards
      } else if (window.innerWidth >= 768) {
        setSlidesPerView(2); // Tablet: 2 cards
      } else {
        setSlidesPerView(1); // Mobile: 1 card
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Auto-play functionality
  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 3000);

    return () => clearInterval(interval);
  }, [currentSlide, slidesPerView]);

  const handleNext = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentSlide((prev) => {
        const maxSlide = testimonials.length - slidesPerView;
        return prev >= maxSlide ? 0 : prev + 1;
      });
      setIsTransitioning(false);
    }, 300);
  };

  const handlePrev = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentSlide((prev) => {
        const maxSlide = testimonials.length - slidesPerView;
        return prev <= 0 ? maxSlide : prev - 1;
      });
      setIsTransitioning(false);
    }, 300);
  };

  const goToSlide = (index) => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentSlide(index);
      setIsTransitioning(false);
    }, 300);
  };

  return (
    <div className="w-full py-10 sm:py-14 md:py-20 relative bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
      {/* Background floating elements for dark mode */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-20 h-20 bg-blue-400/10 dark:bg-blue-600/5 rounded-full blur-2xl animate-float"></div>
        <div className="absolute top-1/4 right-20 w-16 h-16 bg-purple-400/10 dark:bg-purple-600/5 rounded-full blur-2xl animate-float [animation-delay:1s]"></div>
        <div className="absolute bottom-20 left-16 w-24 h-24 bg-green-400/10 dark:bg-green-600/5 rounded-full blur-2xl animate-float [animation-delay:2s]"></div>
      </div>

      <div className="w-full max-w-screen-xl mx-auto px-4 relative z-10">
        {/* Section Title */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 transition-colors duration-300">
            What Our Users Say
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto transition-colors duration-300">
            Discover why creators worldwide choose Crevo for their portfolios
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative overflow-hidden">
          <div 
            className={`flex transition-all h-110 duration-500 ease-in-out ${
               isTransitioning ? 'opacity-70' : 'opacity-100'
             }`}
            style={{
              transform: `translateX(-${currentSlide * (100 / slidesPerView)}%)`,
            }}
          >
            {testimonials.map((item, index) => (
              <div
                key={index}
                className="flex-shrink-0 px-2 md:px-3"
                style={{ width: `${100 / slidesPerView}%` }}
              >
                <GlassCard
                  width="w-full"
                  height="h-auto"
                  className="p-6 sm:p-8 md:p-10 rounded-3xl flex flex-col justify-between min-h-[240px] sm:min-h-[300px] md:min-h-[380px] shadow-xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-md border border-white/50 dark:border-gray-700/50 hover:scale-[1.03] transition-all duration-500 ease-in-out animate-fadeUp hover:shadow-2xl hover:border-white/70 dark:hover:border-gray-600/70"
                >
                  {/* Stars */}
                  <div className="flex gap-1 mb-4 justify-center">
                    {Array(5)
                      .fill(0)
                      .map((_, i) => (
                        <Star
                          key={i}
                          className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-400 fill-yellow-400 drop-shadow-sm dark:filter dark:brightness-110"
                        />
                      ))}
                  </div>

                  {/* Testimonial Text */}
                  <p className="text-center text-base sm:text-lg font-medium text-gray-800 dark:text-gray-200 mb-6 leading-relaxed transition-colors duration-300">
                    {item.text}
                  </p>

                  {/* Profile */}
                  <div className="flex flex-col items-center gap-3 mt-auto">
                    <img
                      src={item.img}
                      alt={item.name}
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover shadow-md border-2 border-white dark:border-gray-700 transition-colors duration-300"
                    />
                    <div className="text-center">
                      <h3 className="font-bold text-lg text-gray-900 dark:text-white transition-colors duration-300">
                        {item.name}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm transition-colors duration-300">
                        {item.role}
                      </p>
                    </div>
                  </div>
                </GlassCard>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={handlePrev}
            className="absolute left-10 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-all duration-300 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white z-20"
            aria-label="Previous testimonial"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={handleNext}
            className="absolute right-10 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-all duration-300 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white z-20"
            aria-label="Next testimonial"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {Array(testimonials.length - slidesPerView + 1)
            .fill(0)
            .map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentSlide === index
                    ? 'w-8 bg-primary dark:bg-purple-500'
                    : 'w-2 bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
        </div>
      </div>

      {/* Animation */}
      <style>{`
        @keyframes fadeUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeUp {
          animation: fadeUp 0.8s ease forwards;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(1deg); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Testimony;