import React from "react";
// import upperImg from '../../assets/upperImg.png'
import Navbar from "../../components/navbar/Navbar";
import homeSection2 from "../../assets/homeSection2.png";
import homeBG2 from "../../assets/HomeBG-2.jpg"
import sampleHomeHero from "../../assets/sampleHomeHero.png";
import sampleHomeHeroV2 from "../../assets/heroV2.png";
import sampleHomeHeroV3 from "../../assets/heroV3.png";
import sampleHomeHeroV4 from "../../assets/heroV4.png";
import sampleHomeHeroV5 from "../../assets/sampleHomeHeroV2.jpg"
import bgSection2 from "../../assets/home-section-2.png";

import { motion } from "framer-motion";
import sampleVid from "../../assets/sampleVid2.mp4";
import templateSectionBG from "../../assets/home-template-section-bg.png";
import templateSection1 from "../../assets/home-template-section1.png";
import templateSection2 from "../../assets/home-template-section2.png";
import templateSection3 from "../../assets/home-template-section3.png";
import homePreview1 from "../../assets/homePreview1.png";
import homePreview2 from "../../assets/homePreview2.png";
import homePreview3 from "../../assets/homePreview3.png";
import chooseIcon from "../../assets/choose-icon.png";
import selectIcon from "../../assets/select-icon.png";
import customizeIcon from "../../assets/customize-icon.png";
import yellowStar from "../../assets/home-yellow-star.png";
import homeSection5 from "../../assets/home-section5-bg.png";
import happyCustomer from '../../assets/happy-customer.png'
// import ellipseTestimony from "../../assets/ellipse-testimony.png";
// import profile1 from "../../assets/profile-user1.jpg";
// import profile2 from "../../assets/profile-user2.jpg";
// import profile3 from "../../assets/profile-user3.png";  
// import sampleImg from '../../assets/Endy.png'

// Icon Import
import { FaStar } from "react-icons/fa";

// Swiper Import
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import { Navigation, Pagination } from "swiper/modules";



import "../../App.css";
import GlassCard from "../../components/glass/GlassCard";
import GlassBG from "../../components/glass/GlassBG";
import Test from "../../components/glass/Test";
import { PrimaryBtn, SecondaryBtn } from "../../components/button/Button";
import VantaBackground from "../../components/backgroundEffect/HaloBackground";
import VantaClouds from "../../components/backgroundEffect/CloudBackground";
import BirdBackground from "../../components/backgroundEffect/BirdBackground";
import GlassBackground from "../../components/glass/GlassBackground";
import Circle from "../../components/decoration/circle/Circle";
import Testimony from "../../components/carousel/Testimony";
import LiquidGlassCard, { GlassCardExamples } from "../../components/glass/LiquidGlass";
import AdvancedLiquidGlassCard from "../../components/glass/LiquidGlass";
import TypingHero from "../../components/typingHero/TypingHero";
import GlassCardDemo from "../../components/glass/LiquidGlass";
import CrevoFooter from "../../components/footer/Footer";
import FeaturesSection from "../../components/sections/FeaturesSection";
import TemplatesSection from "../../components/sections/TemplatesSection";
// import Footer from "../../components/footer/Footer";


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


const steps = [
  {
    title: "Choose",
    description: "Your Favorite Template",
    icon: chooseIcon,
    delay: 0,
  },
  {
    title: "Select",
    description: "Your Favorite Styles",
    icon: selectIcon,
    delay: 0.2,
  },
  {
    title: "Customize",
    description: "Your favorite website",
    icon: customizeIcon,
    delay: 0.4,
  },
];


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

const floatAnimation = {
  animate: {
    y: [0, -15, 0],
    transition: { yoyo: Infinity, duration: 3, ease: "easeInOut" },
  },
};


const Home = () => {
  return (
    <>
      {/* <video autoPlay loop muted className='absolute w-full h-full object-cover z-1'>
      <source src={sampleVid} type="video/mp4" />
    </video> */}
    
    {/* <GlassBG /> */}
      {/* <img
        className="absolute z-10 w-full h-[100vh]"
        src={sampleHomeHeroV5}
        alt=""
      /> */}

      {/* Hero section */}
      {/* <section className="h-[100vh] pt-30 relative overflow-hidden"> */}
        {/* Background with blur */}
        {/* <div className="absolute inset-0 -z-10"></div> */}

        {/* Content without blur */}
        {/* <div className="relative z-10"> */}
          {/* <img className='absolute -top-10 w-full -z-1 blur-2xl' src={upperImg} alt="" /> */}

          {/* <GlassCard
            width="w-full"
            height="h-[65vh]"
            className="max-w-screen-xl container relative mx-auto grid grid-cols-[2fr_1fr] bg-white/20 backdrop:blur-xl gap-10 items-center mt-[5%] py-20 px-10 rounded-2xl shadow-2xl "
          >
            <div>
              <h1 className="text-heading font-heading text-[#D0A236]">
                Build Your Professional{" "}
                <span className="text-primary">Portfolio</span> in Minutes{" "}
              </h1>
              <p className="text-desc font-desc my-desc">
                Crevo is redefining website design—its intuitive interface lets
                you create, manage, and customize your site with ease.
              </p>
              <div className="flex gap-5">
                <PrimaryBtn>Get started</PrimaryBtn>
                <SecondaryBtn>Test 1</SecondaryBtn>
              </div>
            </div>

          </GlassCard> */}


          {/* <div className="max-w-screen-xl container mx-auto mt-50">
              <h1 className="text-heading font-heading text-center">
                Build Your Creative{" "} <br></br>
                <span className="text-primary"> Portfolio</span> in Minutes{" "}
              </h1>
              <p className="text-xs md:text-2xl text-center font-desc my-desc px-50">
                Crevo is redefining website design its intuitive interface lets
                you create, manage, and customize your site with ease.
              </p>
              <div className="flex gap-5 justify-center">
                <PrimaryBtn>Get started</PrimaryBtn>
              </div>
          </div>

          
        </div>
      </section> */}

      <section className="relative min-h-screen overflow-hidden flex items-center">
      {/* Floating background elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-blue-400/30 rounded-full blur-xl animate-float"></div>
      <div className="absolute top-40 right-20 w-16 h-16 bg-purple-400/30 rounded-xl [animation-delay:1s] animate-float"></div>
      <div className="absolute bottom-40 left-20 w-24 h-24 bg-blue-400/20 rounded-full [animation-delay:2s] blur-xl animate-float"></div>
      <div className="absolute bottom-20 right-10 w-12 h-12 bg-green-400/20 rounded-full [animation-delay:1.5s] blur-xl animate-float"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-15 w-full">
        {/* ================= HERO CONTENT ================= */}
        <motion.div
          className="flex-1 text-center lg:text-left mt-20 lg:mt-0 md:-mt-5"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.8 }}
            
          >
          </motion.div>

          <motion.h1
            variants={fadeUp}
            transition={{ duration: 0.8 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold leading-tight text-gray-900"
          >
            Your <span className="text-primary">Portfolio</span>
            <span className="block">
              Your <span className="text-[#D0A236]">Story</span>
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.8 }}
            className="text-xl md:text-2xl max-w-2xl mx-auto lg:mx-0 mt-8 font-desc text-gray-700 text-justify"
          >
            Create a stunning portfolio that showcases your unique style and attracts dream clients.
          </motion.p>

          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mt-12"
          >
            <PrimaryBtn className="px-12 py-4 text-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              Get Started
            </PrimaryBtn>
          </motion.div>
        </motion.div>

        {/* ================= IMAGE / FLOATING 3D ================= */}
        <motion.div
          className="flex-1 relative w-full lg:w-auto"
          initial={{ opacity: 0, x: 50, rotateY: -10 }}
          whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Shadow / floating effect */}
          <motion.div
            className="absolute bottom-5 left-1/2 transform -translate-x-1/2 w-4/5 h-36 bg-gradient-to-t from-black/20 to-transparent rounded-full blur-3xl opacity-40 z-0"
            animate={{ scale: [1, 1.05, 1], y: [0, 5, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Floating Image */}
          <motion.img
            className="relative w-full lg:w-[36rem] h-auto rounded-xl shadow-2xl z-10"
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
      <section className="relative py-32 overflow-hidden">
      <GlassBG />
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl sm:text-5xl md:text-6xl font-heading text-center mb-20"
        >
          What We Offer
        </motion.h2>

        {/* Cards Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {offers.map((offer, idx) => (
            <motion.div key={idx} variants={cardVariants} transition={{ duration: 0.6 }}>
              <GlassCard width="w-full" height="h-56" className="flex flex-col p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl md:text-3xl font-title font-bold">{offer.title}</h3>
                  <img src={yellowStar} alt="" className="w-6 h-6 md:w-8 md:h-8" />
                </div>
                <p className="text-gray-700 text-sm md:text-base">{offer.description}</p>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Optional floating elements for background depth */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-10 left-10 w-20 h-20 bg-blue-400/20 rounded-full blur-2xl animate-float"></div>
        <div className="absolute top-1/4 right-20 w-16 h-16 bg-purple-400/20 rounded-full blur-2xl animate-float [animation-delay:1s]"></div>
        <div className="absolute bottom-20 left-16 w-24 h-24 bg-green-400/20 rounded-full blur-2xl animate-float [animation-delay:2s]"></div>
      </div>
    </section>

      <section className="relative">

      {/* Top Section: Primary BG */}
      <motion.div
        className="h-[50vh] bg-primary flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-accent font-bold text-white text-center mb-6">
          Start Your Creative Journey for Free
        </h2>
        <p className="text-white text-lg sm:text-xl md:text-2xl leading-relaxed max-w-3xl text-center">
          Build a stunning, professional portfolio with our powerful free plan—no credit card required and no time limit. Showcase your work with responsive templates and basic SEO tools for free.
        </p>
        <motion.button
          className="mt-8 bg-white text-primary px-8 py-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300"
          whileHover={{ scale: 1.05 }}
        >
          Get Started
        </motion.button>
      </motion.div>

    </section>

      {/* Section 6 */}
           <Testimony />

      <CrevoFooter />
    </>
  );
};

export default Home;
