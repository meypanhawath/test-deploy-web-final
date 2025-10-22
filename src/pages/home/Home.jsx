import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";

import homeSection2 from "../../assets/homeSection2.png";
import yellowStar from "../../assets/home-yellow-star.png";

import "../../App.css";
import GlassCard from "../../components/glass/GlassCard";
import GlassBG from "../../components/glass/GlassBG";
import { PrimaryBtn } from "../../components/button/Button";
import Testimony from "../../components/carousel/Testimony";
import CrevoFooter from "../../components/footer/Footer";
import FeaturesSection from "../../components/sections/FeaturesSection";
import TemplatesSection from "../../components/sections/TemplatesSection";

const containerVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, staggerChildren: 0.2 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const offers = [
  {
    title: "Mobile responsive",
    description:
      "Your website is automatically adapted on all devices, and you can decide what is visible on mobile or not.",
  },
  {
    title: "Translation",
    description:
      "Install different languages and translate the content directly from any page.",
  },
  {
    title: "Free-to-use imagery",
    description:
      "Discover a wide range of illustrations and high resolution photos available on the Unsplash library to prettify your website.",
  },
  {
    title: "SEO",
    description:
      "Don't just build a website, build an audience. Our integrated SEO suite guides you to optimize every page.",
  },
  {
    title: "Shapes and animations",
    description:
      "Get stunning visual effects and animate blocks, texts, and backgrounds.",
  },
  {
    title: "Analytics",
    description:
      "Learn more about your visitors and act accordingly with our analytic dashboard.",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0 },
};

const Home = () => {
  // Auto-sync dark mode with OS preference only if no saved preference exists
  useEffect(() => {
    if (localStorage.getItem("darkMode") !== null) return; // Navbar controls theme if saved
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      document.documentElement.classList.toggle("dark", mq.matches);
    };
    apply();

    if (mq.addEventListener) {
      mq.addEventListener("change", apply);
    } else {
      mq.addListener(apply); // Safari fallback
    }

    return () => {
      if (mq.removeEventListener) {
        mq.removeEventListener("change", apply);
      } else {
        mq.removeListener(apply);
      }
    };
  }, []);



  return (
    <div id="home-hero" className="min-h-screen bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-100 transition-colors duration-300">
      <section className="relative min-h-screen overflow-hidden flex items-center bg-gradient-to-br from-blue-50 to-white dark:from-gray-800 dark:to-gray-900">
        <div className="absolute top-20 left-10 w-20 h-20 bg-blue-400/30 dark:bg-blue-600/20 rounded-full blur-xl animate-float"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-purple-400/30 dark:bg-purple-600/20 rounded-xl [animation-delay:1s] animate-float"></div>
        <div className="absolute bottom-40 left-20 w-24 h-24 bg-blue-400/20 dark:bg-blue-500/10 rounded-full [animation-delay:2s] blur-xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-12 h-12 bg-green-400/20 dark:bg-green-500/10 rounded-full [animation-delay:1.5s] blur-xl animate-float"></div>
        
        {/* Additional dark mode floating elements */}
        <div className="absolute top-1/3 left-1/4 w-8 h-8 bg-orange-400/20 dark:bg-orange-500/10 rounded-full [animation-delay:0.5s] blur-lg animate-float"></div>
        <div className="absolute bottom-1/3 right-1/4 w-10 h-10 bg-pink-400/20 dark:bg-pink-500/10 rounded-full [animation-delay:1.2s] blur-lg animate-float"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-16 w-full">
          {/* hero content */}
          <motion.div
            className="flex-1 text-center lg:text-left mt-20 lg:mt-0 md:-mt-5"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.h1
              variants={fadeUp}
              transition={{ duration: 0.8 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold leading-tight text-gray-900 dark:text-white"
            >
              Your <span className="text-primary dark:text-white">Portfolio</span>
              <span className="block">
                Your <span className="text-[#D0A236] dark:text-yellow-400">Story</span>
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.8 }}
              className="text-xl md:text-2xl max-w-2xl mx-auto lg:mx-0 mt-8 font-desc text-gray-700 dark:text-gray-300 text-justify"
            >
              Create a stunning portfolio that showcases your unique style and attracts dream clients.
            </motion.p>

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mt-12"
            >
              <PrimaryBtn className="px-12 py-4 text-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 dark:bg-blue-600 dark:hover:bg-blue-700 dark:text-white">
                Get Started
              </PrimaryBtn>
            </motion.div>
          </motion.div>

          {/* image */}
          <motion.div
            className="flex-1 relative w-full lg:w-auto"
            initial={{ opacity: 0, x: 50, rotateY: -10 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.div
              className="absolute bottom-5 left-1/2 transform -translate-x-1/2 w-4/5 h-36 bg-gradient-to-t from-black/20 to-transparent dark:from-white/10 dark:to-transparent rounded-full blur-3xl opacity-40 z-0"
              animate={{ scale: [1, 1.05, 1], y: [0, 5, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.img
              className="relative w-full lg:w-[36rem] h-auto rounded-xl shadow-2xl z-10 border border-gray-200 dark:border-gray-700"
              src={homeSection2}
              alt="home-section-2"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        </div>
      </section>

      {/* Section 2 */}
      <FeaturesSection />

      {/* Section 3 */}
      <TemplatesSection />

      {/* Section 4 */}
      <section className="relative py-32 overflow-hidden bg-gray-50 dark:bg-gray-800/50 transition-colors duration-300">
        <GlassBG />
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl md:text-6xl font-heading text-center mb-20 text-gray-900 dark:text-white"
          >
            What We Offer
          </motion.h2>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {offers.map((offer, idx) => (
              <motion.div key={idx} variants={cardVariants} transition={{ duration: 0.6 }}>
                <GlassCard 
                  width="w-full" 
                  height="h-56" 
                  className="flex flex-col p-6 bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg border border-gray-200 dark:border-gray-700 transition-colors duration-300"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl md:text-3xl font-title font-bold text-gray-900 dark:text-white">
                      {offer.title}
                    </h3>
                    <img 
                      src={yellowStar} 
                      alt="" 
                      className="w-6 h-6 md:w-8 md:h-8 filter dark:invert dark:brightness-200" 
                    />
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 text-sm md:text-base leading-relaxed">
                    {offer.description}
                  </p>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <div className="absolute inset-0 -z-10">
          <div className="absolute top-10 left-10 w-20 h-20 bg-blue-400/20 dark:bg-blue-600/10 rounded-full blur-2xl animate-float"></div>
          <div className="absolute top-1/4 right-20 w-16 h-16 bg-purple-400/20 dark:bg-purple-600/10 rounded-full blur-2xl animate-float [animation-delay:1s]"></div>
          <div className="absolute bottom-20 left-16 w-24 h-24 bg-green-400/20 dark:bg-green-600/10 rounded-full blur-2xl animate-float [animation-delay:2s]"></div>
        </div>
      </section>

      <Testimony />
      <CrevoFooter />
    </div>
  );
};

export default Home;