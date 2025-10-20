import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../glass/GlassCard';

// Template data
const templates = [
  {
    id: 1,
    title: "CLASSIC DARK MODE",
    description: "Suitable for professionals who prefer a sleek, timeless look.",
    image: "https://brandpacks.com/wp-content/uploads/edd/2024/01/portfolio-template-indd-00.jpg",
    size: "medium"
  },
  {
    id: 2,
    title: "MODERN PORTFOLIO",
    description: "Perfect for creatives showcasing visual projects with style.",
    image: "https://brandpacks.com/wp-content/uploads/edd/2024/01/portfolio-template-indd-00.jpg",
    size: "large"
  },
  {
    id: 3,
    title: "MINIMAL ELEGANCE",
    description: "Clean and simple design for those who value clarity.",
    image: "https://brandpacks.com/wp-content/uploads/edd/2024/01/portfolio-template-indd-00.jpg",
    size: "medium"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2
    }
  }
};

const cardVariants = {
  hidden: { 
    opacity: 0, 
    y: 50,
    scale: 0.9
  },
  visible: { 
    opacity: 1, 
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

function TemplatesSection() {
  return (
    <section className="relative min-h-screen py-16 md:py-20 lg:py-24 overflow-hidden bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {/* Animated gradient orbs */}
        <motion.div 
          animate={{ 
            x: [0, 50, 0],
            y: [0, -30, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            duration: 15, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-40 -left-20 w-80 h-80 bg-gradient-to-br from-blue-300/30 to-purple-300/30 dark:from-blue-600/20 dark:to-purple-600/20 rounded-full blur-3xl transition-colors duration-300"
        />
        <motion.div 
          animate={{ 
            x: [0, -50, 0],
            y: [0, 50, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{ 
            duration: 20, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute -top-40 left-1/2 w-96 h-96 bg-gradient-to-br from-pink-300/30 to-orange-300/30 dark:from-pink-600/20 dark:to-orange-600/20 rounded-full blur-3xl transition-colors duration-300"
        />
        <motion.div 
          animate={{ 
            x: [0, 30, 0],
            y: [0, -40, 0],
            scale: [1, 1.15, 1]
          }}
          transition={{ 
            duration: 18, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-20 right-1/4 w-72 h-72 bg-gradient-to-br from-cyan-300/30 to-blue-300/30 dark:from-cyan-600/20 dark:to-blue-600/20 rounded-full blur-3xl transition-colors duration-300"
        />

        {/* Large background text */}
        <div className="absolute top-20 left-0 right-0 flex justify-center pointer-events-none">
          <h3 className="text-[120px] sm:text-[200px] md:text-[300px] lg:text-[400px] font-bold text-gray-200/40 dark:text-gray-700/40 select-none leading-none transition-colors duration-300">
            TEMPLATE
          </h3>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 md:mb-6 bg-gradient-to-r from-gray-900 via-blue-900 to-gray-900 dark:from-gray-100 dark:via-blue-200 dark:to-gray-100 bg-clip-text text-transparent transition-all duration-300"
          >
            Designs That Speak for You
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed font-light transition-colors duration-300"
          >
            From bold layouts to minimal styles, find the perfect template that highlights your unique portfolio
          </motion.p>
        </div>

        {/* Templates Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12 md:mb-16"
        >
          {templates.map((template, idx) => (
            <motion.div
              key={template.id}
              variants={cardVariants}
              className={`group ${
                idx === 1 && templates.length === 3
                  ? 'md:col-span-2 lg:col-span-1'
                  : ''
              }`}
            >
              <GlassCard
                width="w-full"
                height="h-auto"
                borderRadius="rounded-2xl"
                className="overflow-hidden bg-white/80 dark:bg-gray-800/80 backdrop-blur-md border border-white/50 dark:border-gray-700/50 transition-all duration-300 hover:shadow-2xl hover:border-white/70 dark:hover:border-gray-600/70"
              >
                <div className="relative">
                  {/* Image Container */}
                  <div className="relative overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 transition-colors duration-300">
                    <div className={`w-full ${template.size === 'large' ? 'h-80 md:h-96' : 'h-72 md:h-80'} bg-gray-300 dark:bg-gray-600 flex items-center justify-center transition-colors duration-300`}>
                      {/* Placeholder - replace with actual image */}
                      <div className="text-gray-400 dark:text-gray-500 text-center p-4 transition-colors duration-300">
                        <svg className="w-16 h-16 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span className="text-sm">Template Preview</span>
                      </div>
                      {/* Uncomment and use your actual images */}
                      {/* <img 
                        src={template.image} 
                        alt={template.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      /> */}
                    </div>
                    
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>

                  {/* Content */}
                  <div className="p-5 md:p-6">
                    <h3 className="text-lg md:text-xl font-bold mb-2 text-gray-800 dark:text-gray-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                      {template.title}
                    </h3>
                    <p className="text-sm md:text-base text-gray-600 dark:text-gray-300 mb-4 line-clamp-2 transition-colors duration-300">
                      {template.description}
                    </p>

                    {/* Buttons */}
                    <div className="flex gap-3">
                      <button className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-700 dark:to-purple-700 text-white px-4 py-2.5 rounded-xl text-sm font-semibold shadow-lg shadow-blue-500/30 dark:shadow-blue-600/20 hover:shadow-xl hover:shadow-blue-500/40 dark:hover:shadow-blue-600/30 transition-all duration-300 hover:-translate-y-0.5">
                        Edit
                      </button>
                      <button className="flex-1 bg-white/80 dark:bg-gray-700/80 backdrop-blur-sm text-gray-700 dark:text-gray-300 px-4 py-2.5 rounded-xl text-sm font-semibold border border-gray-300 dark:border-gray-600 hover:bg-white dark:hover:bg-gray-600 hover:border-gray-400 dark:hover:border-gray-500 transition-all duration-300 hover:-translate-y-0.5">
                        Preview
                      </button>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative group bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-700 dark:to-purple-700 text-white px-8 md:px-12 py-4 md:py-5 rounded-2xl text-base md:text-lg font-semibold shadow-2xl shadow-blue-500/50 dark:shadow-blue-600/30 overflow-hidden transition-all duration-300"
          >
            <span className="relative z-10">Browse All Templates</span>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-700 dark:to-pink-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <motion.div
              animate={{ 
                x: ['-100%', '100%']
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatDelay: 0.5
              }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}

export default TemplatesSection;