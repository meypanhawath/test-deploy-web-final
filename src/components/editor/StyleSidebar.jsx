import React from 'react';
import { usePortfolio } from '../../hooks/usePortfolio';

const StyleSidebar = () => {
  const { styles, updateStyles } = usePortfolio();

  const fontOptions = [
    { value: 'inter', label: 'Inter', class: 'font-sans' },
    { value: 'roboto', label: 'Roboto', class: 'font-sans' },
    { value: 'open-sans', label: 'Open Sans', class: 'font-sans' },
    { value: 'lato', label: 'Lato', class: 'font-sans' },
    { value: 'montserrat', label: 'Montserrat', class: 'font-sans' },
  ];

  const colorOptions = {
    primary: [
      { value: 'blue-600', label: 'Blue', color: '#2563eb', bg: 'bg-blue-600', text: 'text-blue-600' },
      { value: 'green-600', label: 'Green', color: '#16a34a', bg: 'bg-green-600', text: 'text-green-600' },
      { value: 'purple-600', label: 'Purple', color: '#9333ea', bg: 'bg-purple-600', text: 'text-purple-600' },
      { value: 'red-600', label: 'Red', color: '#dc2626', bg: 'bg-red-600', text: 'text-red-600' },
    ],
    secondary: [
      { value: 'gray-700', label: 'Dark Gray', color: '#374151', bg: 'bg-gray-700', text: 'text-gray-700' },
      { value: 'gray-800', label: 'Darker Gray', color: '#1f2937', bg: 'bg-gray-800', text: 'text-gray-800' },
      { value: 'blue-900', label: 'Navy', color: '#1e3a8a', bg: 'bg-blue-900', text: 'text-blue-900' },
    ],
    accent: [
      { value: 'red-500', label: 'Red', color: '#ef4444', bg: 'bg-red-500', text: 'text-red-500' },
      { value: 'yellow-500', label: 'Yellow', color: '#eab308', bg: 'bg-yellow-500', text: 'text-yellow-500' },
      { value: 'pink-500', label: 'Pink', color: '#ec4899', bg: 'bg-pink-500', text: 'text-pink-500' },
    ],
  };

  const layoutOptions = [
    { value: 'centered', label: 'Centered', icon: '↔️' },
    { value: 'left-aligned', label: 'Left Aligned', icon: '⬅️' },
    { value: 'two-column', label: 'Two Column', icon: '📊' },
  ];

  const handleStyleChange = (type, value) => {
    if (type === 'font') {
      updateStyles({ fontFamily: value });
    } else if (type === 'layout') {
      updateStyles({ layout: value });
    } else if (type.startsWith('color-')) {
      const colorType = type.replace('color-', '');
      updateStyles({ 
        colors: { ...styles.colors, [colorType]: value } 
      });
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-6 border-b pb-2">
        🎨 Style Customization
      </h2>
      
      {/* Font Family */}
      <div className="mb-8">
        <label className="block text-sm font-medium text-gray-700 mb-3">
          📝 Font Family
        </label>
        <div className="grid grid-cols-2 gap-2">
          {fontOptions.map((font) => (
            <button
              key={font.value}
              onClick={() => handleStyleChange('font', font.value)}
              className={`p-3 rounded-lg border-2 text-sm font-medium transition-all ${
                styles.fontFamily === font.value
                  ? 'border-blue-500 bg-blue-50 text-blue-700 ring-2 ring-blue-200'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
              }`}
            >
              {font.label}
            </button>
          ))}
        </div>
      </div>

      {/* Primary Color */}
      <div className="mb-8">
        <label className="block text-sm font-medium text-gray-700 mb-3">
          🎯 Primary Color
        </label>
        <div className="flex gap-3 flex-wrap">
          {colorOptions.primary.map((color) => (
            <button
              key={color.value}
              onClick={() => handleStyleChange('color-primary', color.value)}
              className={`w-10 h-10 rounded-full border-2 transition-all transform hover:scale-110 ${
                styles.colors.primary === color.value 
                  ? 'border-gray-800 ring-2 ring-offset-2 ring-blue-500 scale-110' 
                  : 'border-gray-300 hover:border-gray-400'
              }`}
              style={{ backgroundColor: color.color }}
              title={color.label}
            />
          ))}
        </div>
        <div className="mt-2 text-xs text-gray-500">
          Selected: {colorOptions.primary.find(c => c.value === styles.colors.primary)?.label}
        </div>
      </div>

      {/* Secondary Color */}
      <div className="mb-8">
        <label className="block text-sm font-medium text-gray-700 mb-3">
          🖌️ Secondary Color
        </label>
        <div className="flex gap-3 flex-wrap">
          {colorOptions.secondary.map((color) => (
            <button
              key={color.value}
              onClick={() => handleStyleChange('color-secondary', color.value)}
              className={`w-10 h-10 rounded-full border-2 transition-all transform hover:scale-110 ${
                styles.colors.secondary === color.value 
                  ? 'border-gray-800 ring-2 ring-offset-2 ring-blue-500 scale-110' 
                  : 'border-gray-300 hover:border-gray-400'
              }`}
              style={{ backgroundColor: color.color }}
              title={color.label}
            />
          ))}
        </div>
        <div className="mt-2 text-xs text-gray-500">
          Selected: {colorOptions.secondary.find(c => c.value === styles.colors.secondary)?.label}
        </div>
      </div>

      {/* Accent Color */}
      <div className="mb-8">
        <label className="block text-sm font-medium text-gray-700 mb-3">
          ✨ Accent Color
        </label>
        <div className="flex gap-3 flex-wrap">
          {colorOptions.accent.map((color) => (
            <button
              key={color.value}
              onClick={() => handleStyleChange('color-accent', color.value)}
              className={`w-10 h-10 rounded-full border-2 transition-all transform hover:scale-110 ${
                styles.colors.accent === color.value 
                  ? 'border-gray-800 ring-2 ring-offset-2 ring-blue-500 scale-110' 
                  : 'border-gray-300 hover:border-gray-400'
              }`}
              style={{ backgroundColor: color.color }}
              title={color.label}
            />
          ))}
        </div>
        <div className="mt-2 text-xs text-gray-500">
          Selected: {colorOptions.accent.find(c => c.value === styles.colors.accent)?.label}
        </div>
      </div>

      {/* Layout */}
      <div className="mb-8">
        <label className="block text-sm font-medium text-gray-700 mb-3">
          📐 Layout
        </label>
        <div className="grid grid-cols-1 gap-2">
          {layoutOptions.map((layout) => (
            <button
              key={layout.value}
              onClick={() => handleStyleChange('layout', layout.value)}
              className={`p-3 rounded-lg border-2 text-left transition-all ${
                styles.layout === layout.value
                  ? 'border-blue-500 bg-blue-50 text-blue-700 ring-2 ring-blue-200'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-lg">{layout.icon}</span>
                <span className="font-medium">{layout.label}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Preview Button */}
      <button
        onClick={() => window.open('/preview', '_blank')}
        className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:opacity-90 transition-all shadow-lg"
      >
        👀 Preview Portfolio
      </button>

      {/* Current Styles Display */}
      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <h3 className="text-sm font-medium text-gray-700 mb-2">Current Styles:</h3>
        <div className="text-xs text-gray-600 space-y-1">
          <div>Font: {styles.fontFamily}</div>
          <div>Primary: {styles.colors.primary}</div>
          <div>Secondary: {styles.colors.secondary}</div>
          <div>Accent: {styles.colors.accent}</div>
          <div>Layout: {styles.layout}</div>
        </div>
      </div>
    </div>
  );
};

export default StyleSidebar;