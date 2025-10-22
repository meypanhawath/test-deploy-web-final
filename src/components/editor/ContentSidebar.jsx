import React, { useState } from 'react';
import { usePortfolio } from '../../hooks/usePortfolio';
import SectionManager from './SectionManager';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBriefcase, faGraduationCap, faLink, faRocket, faTools, faUser, faSave, faCheck } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from 'react-router-dom';

const ContentSidebar = () => {
  const [activeSection, setActiveSection] = useState('about');
  const [saveStatus, setSaveStatus] = useState('idle'); // 'idle', 'saving', 'success'
  const navigate = useNavigate();
  
  const sections = [
    { id: 'about', label: 'About Me', icon: <FontAwesomeIcon icon={faUser} /> },
    { id: 'education', label: 'Education', icon: <FontAwesomeIcon icon={faGraduationCap} /> },
    { id: 'jobs', label: 'Experience', icon: <FontAwesomeIcon icon={faBriefcase} /> },
    { id: 'skills', label: 'Skills', icon: <FontAwesomeIcon icon={faTools} /> },
    { id: 'projects', label: 'Projects', icon: <FontAwesomeIcon icon={faRocket} /> },
    { id: 'social', label: 'Social Links', icon: <FontAwesomeIcon icon={faLink} /> },
  ];

  const handleSaveTemplate = async () => {
    setSaveStatus('saving');
    
    try {
      // Simulate API call - replace with your actual save logic
      await new Promise(resolve => setTimeout(resolve, 1200));
      
      // Show success state
      setSaveStatus('success');
      
      // Navigate after showing success state
      setTimeout(() => {
        navigate('/user/dashboard');
      }, 800);
      
    } catch (error) {
      console.error('Error saving template:', error);
      setSaveStatus('idle');
      // Handle error (show toast, etc.)
    }
  };

  const getButtonContent = () => {
    switch (saveStatus) {
      case 'saving':
        return (
          <>
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            <span>Saving Template...</span>
          </>
        );
      case 'success':
        return (
          <>
            <FontAwesomeIcon icon={faCheck} className="w-5 h-5" />
            <span>Saved Successfully!</span>
          </>
        );
      default:
        return (
          <>
            <FontAwesomeIcon icon={faSave} className="w-4 h-4" />
            <span>Save Template & Go to Dashboard</span>
          </>
        );
    }
  };

  const getButtonStyles = () => {
    const baseStyles = "w-full py-3 px-4 rounded-xl font-semibold shadow-lg transition-all duration-300 flex items-center justify-center space-x-2";
    
    switch (saveStatus) {
      case 'saving':
        return `${baseStyles} bg-purple-500 text-white cursor-wait`;
      case 'success':
        return `${baseStyles} bg-green-500 text-white cursor-default`;
      default:
        return `${baseStyles} bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:from-purple-700 hover:to-indigo-700 hover:shadow-xl`;
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* Section Tabs */}
      <div className="grid grid-cols-3 border-b border-gray-200">
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => setActiveSection(section.id)}
            className={`flex-1 py-3 px-4 text-sm font-medium transition-colors ${
              activeSection === section.id
                ? 'text-primary border-b-2 border-primary bg-purple-50'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            <div className="flex flex-col items-center gap-1 cursor-pointer">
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

      {/* Save Template Button */}
      <div className="border-t border-gray-200 p-4 bg-white">
        <button
          onClick={handleSaveTemplate}
          disabled={saveStatus === 'saving' || saveStatus === 'success'}
          className={getButtonStyles()}
        >
          {getButtonContent()}
        </button>
        
        {/* Helper text */}
        <p className="text-xs text-gray-500 text-center mt-2">
          {saveStatus === 'success' ? 'Redirecting to dashboard...' : 'Your changes are auto-saved as you work'}
        </p>
      </div>
    </div>
  );
};

export default ContentSidebar;