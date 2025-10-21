import React, { useState } from 'react';
import { usePortfolio } from '../../hooks/usePortfolio';
import SectionManager from './SectionManager';

const ContentSidebar = () => {
  const [activeSection, setActiveSection] = useState('about');
  
  const sections = [
    { id: 'about', label: 'About Me', icon: '👤' },
    { id: 'education', label: 'Education', icon: '🎓' },
    { id: 'jobs', label: 'Experience', icon: '💼' },
    { id: 'skills', label: 'Skills', icon: '🛠️' },
    { id: 'projects', label: 'Projects', icon: '🚀' },
    { id: 'social', label: 'Social Links', icon: '🔗' },
  ];

  return (
    <div className="h-full flex flex-col">
      {/* Section Tabs */}
      <div className="flex border-b border-gray-200 flex-wrap">
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => setActiveSection(section.id)}
            className={`flex-1 py-3 px-4 text-sm font-medium transition-colors ${
              activeSection === section.id
                ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            <div className="flex flex-col items-center gap-1">
              <span className="text-lg">{section.icon}</span>
              <span>{section.label}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Section Content */}
      <div className="flex-1 overflow-y-auto">
        <SectionManager section={activeSection} />
      </div>
    </div>
  );
};

export default ContentSidebar;