import React from 'react';
import { usePortfolio } from '../../hooks/usePortfolio';
import ModernTemplate from '../templatePortfolio/ModernTemplate';

const PreviewArea = () => {
  const { portfolioData, styles, isEditing } = usePortfolio();

  // Apply CSS variables for dynamic styling
  React.useEffect(() => {
    const root = document.documentElement;
    
    console.log('🎨 Applying styles:', styles); // Debug log
    
    // Convert Tailwind color classes to actual CSS values
    const colorMap = {
      'blue-600': '#2563eb',
      'green-600': '#16a34a', 
      'purple-600': '#9333ea',
      'red-600': '#dc2626',
      'gray-700': '#374151',
      'gray-800': '#1f2937',
      'blue-900': '#1e3a8a',
      'red-500': '#ef4444',
      'yellow-500': '#eab308',
      'pink-500': '#ec4899',
    };

    const primaryColor = colorMap[styles.colors.primary] || '#2563eb';
    const secondaryColor = colorMap[styles.colors.secondary] || '#374151';
    const accentColor = colorMap[styles.colors.accent] || '#ef4444';

    root.style.setProperty('--primary-color', primaryColor);
    root.style.setProperty('--secondary-color', secondaryColor);
    root.style.setProperty('--accent-color', accentColor);
    
    console.log('🎨 CSS Variables set:', { primaryColor, secondaryColor, accentColor });

  }, [styles]);

  if (!portfolioData) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center text-gray-500">
          <p>No portfolio data available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-full mx-auto">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <ModernTemplate 
          data={portfolioData} 
          styles={styles}
          isEditing={isEditing}
        />
      </div>
    </div>
  );
};

export default PreviewArea;