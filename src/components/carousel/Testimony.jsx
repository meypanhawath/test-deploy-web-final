import { useState, useEffect } from 'react';
import { Star } from 'lucide-react';


import yanut from '../../assets/Yanut.png'
import endy from '../../assets/Endy.png'
import nit from '../../assets/cher.png'
// import nit from '../../assets/Endy.png'
// import nit from '../../assets/Endy.png'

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

// GlassCard Component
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
    <div className="w-full py-10 sm:py-14 md:py-20 relative">
      <div className="w-full max-w-screen-xl mx-auto px-4">
        {/* Carousel Container */}
        <div className="relative overflow-hidden">
          <div 
            className={`flex transition-all h-100 duration-500 ease-in-out ${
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
                  className="p-6 sm:p-8 md:p-10 rounded-3xl flex flex-col justify-between min-h-[240px] sm:min-h-[300px] md:min-h-[380px] shadow-xl bg-white/80 backdrop-blur-md border border-white/50 hover:scale-[1.03] transition-all duration-500 ease-in-out animate-fadeUp"
                >
                  {/* Stars */}
                  <div className="flex gap-1 mb-4 justify-center">
                    {Array(5)
                      .fill(0)
                      .map((_, i) => (
                        <Star
                          key={i}
                          className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-400 fill-yellow-400 drop-shadow-sm"
                        />
                      ))}
                  </div>

                  {/* Testimonial Text */}
                  <p className="text-center text-base sm:text-lg font-medium text-gray-800 mb-6 leading-relaxed">
                    {item.text}
                  </p>

                  {/* Profile */}
                  <div className="flex flex-col items-center gap-3 mt-auto">
                    <img
                      src={item.img}
                      alt={item.name}
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover shadow-md"
                    />
                    <div className="text-center">
                      <h3 className="font-bold text-lg">{item.name}</h3>
                      <p className="text-gray-600 text-sm">{item.role}</p>
                    </div>
                  </div>
                </GlassCard>
              </div>
            ))}
          </div>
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
                    ? 'w-8 bg-primary'
                    : 'w-2 bg-gray-300 hover:bg-gray-400'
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
      `}</style>
    </div>
  );
};

export default Testimony;