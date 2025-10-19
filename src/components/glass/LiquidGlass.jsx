import React, { useState } from 'react';

const LiquidGlassCard = ({ 
  children, 
  className = '', 
  intensity = 'medium',
  animated = true,
  hoverEffect = true,
  blur = true
}) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!animated) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  const blurIntensity = {
    light: 'backdrop-blur-md',
    medium: 'backdrop-blur-lg',
    heavy: 'backdrop-blur-xl'
  };

  const backgroundOpacity = {
    light: 'bg-white/5',
    medium: 'bg-white/10',
    heavy: 'bg-white/15'
  };

  const borderIntensity = {
    light: 'border-white/15',
    medium: 'border-white/20',
    heavy: 'border-white/25'
  };

  return (
    <div 
      className={`
        relative overflow-hidden rounded-3xl 
        ${borderIntensity[intensity]}
        shadow-glass
        transition-all duration-500
        ${hoverEffect ? 'hover:shadow-glass-hover hover:border-white/30 hover:scale-[1.02]' : ''}
        ${blur ? blurIntensity[intensity] : ''}
        ${backgroundOpacity[intensity]}
        ${className}
      `}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Animated background gradient */}
      {animated && (
        <div 
          className="absolute inset-0 opacity-0 transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, 
                        rgba(120, 119, 198, 0.3) 0%, 
                        rgba(255, 255, 255, 0) 50%)`,
            transform: isHovered ? 'scale(1.2)' : 'scale(1)',
            transition: 'transform 0.5s ease',
            opacity: isHovered ? 0.3 : 0
          }}
        />
      )}
      
      {/* Glass reflection effect */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/10 to-transparent rounded-t-3xl" />
      
      {/* Content container */}
      <div className="relative z-10 p-6 text-white">
        {children}
      </div>
    </div>
  );
};

// Example usage component - just the cards without background
const GlassCardExamples = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      
      {/* Basic Glass Card */}
      <LiquidGlassCard>
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-white/10 flex items-center justify-center">
            <span className="text-2xl">✨</span>
          </div>
          <h3 className="text-xl font-semibold mb-2">Basic Glass</h3>
          <p className="text-white/70 text-sm">
            Clean glass card with subtle effects and elegant appearance.
          </p>
        </div>
      </LiquidGlassCard>

      {/* Animated Glass Card */}
      <LiquidGlassCard animated={true} intensity="heavy" hoverEffect={true}>
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-r from-cyan-400/20 to-blue-500/20 flex items-center justify-center border border-cyan-400/30">
            <span className="text-2xl">⚡</span>
          </div>
          <h3 className="text-xl font-semibold mb-2">Animated Glass</h3>
          <p className="text-white/70 text-sm">
            Interactive card with mouse-following gradients.
          </p>
          <button className="mt-4 px-6 py-2 rounded-xl bg-white/10 border border-white/20 hover:bg-white/20 transition-all duration-300">
            Explore
          </button>
        </div>
      </LiquidGlassCard>

      {/* Light Glass Card */}
      <LiquidGlassCard intensity="light">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-white/5 flex items-center justify-center">
            <span className="text-2xl">💎</span>
          </div>
          <h3 className="text-xl font-semibold mb-2">Light Glass</h3>
          <p className="text-white/70 text-sm">
            Subtle glass effect for minimal designs.
          </p>
        </div>
      </LiquidGlassCard>

      {/* Stats Glass Card */}
      <LiquidGlassCard intensity="medium" className="md:col-span-2 lg:col-span-1">
        <div className="space-y-4">
          <h3 className="text-xl font-semibold mb-4">Performance Stats</h3>
          <div className="flex justify-between items-center">
            <span className="text-white/70">Speed</span>
            <span className="font-semibold">94%</span>
          </div>
          <div className="w-full bg-white/10 rounded-full h-2">
            <div className="bg-gradient-to-r from-cyan-400 to-blue-500 h-2 rounded-full w-11/12"></div>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-white/70">Reliability</span>
            <span className="font-semibold">99%</span>
          </div>
          <div className="w-full bg-white/10 rounded-full h-2">
            <div className="bg-gradient-to-r from-green-400 to-cyan-500 h-2 rounded-full w-full"></div>
          </div>
        </div>
      </LiquidGlassCard>

      {/* Profile Glass Card */}
      <LiquidGlassCard hoverEffect={true} className="flex items-center space-x-4">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-purple-400/30 to-pink-400/30 border border-purple-400/30 flex items-center justify-center">
          <span className="text-xl">👤</span>
        </div>
        <div>
          <h3 className="font-semibold text-lg">Helen Young</h3>
          <p className="text-white/60 text-sm">Product Designer</p>
          <div className="flex space-x-2 mt-2">
            <span className="px-2 py-1 bg-white/10 rounded-lg text-xs">UI/UX</span>
            <span className="px-2 py-1 bg-white/10 rounded-lg text-xs">Figma</span>
          </div>
        </div>
      </LiquidGlassCard>

      {/* CTA Glass Card */}
      <LiquidGlassCard intensity="heavy" className="text-center">
        <h3 className="text-2xl font-bold mb-3">Ready to Start?</h3>
        <p className="text-white/70 mb-6">
          Join thousands of designers using our platform
        </p>
        <div className="flex space-x-3 justify-center">
          <button className="px-6 py-3 rounded-xl bg-white text-slate-900 font-semibold hover:bg-gray-100 transition-colors duration-300">
            Get Started
          </button>
          <button className="px-6 py-3 rounded-xl border border-white/30 text-white font-semibold hover:bg-white/10 transition-colors duration-300">
            Learn More
          </button>
        </div>
      </LiquidGlassCard>

    </div>
  );
};

export { LiquidGlassCard, GlassCardExamples };
export default LiquidGlassCard;