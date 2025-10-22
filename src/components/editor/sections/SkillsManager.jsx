import React, { useState } from 'react';
import { usePortfolio } from '../../../hooks/usePortfolio';

const SkillsManager = ({ skills }) => {
  const { createSkill, updateSkill, deleteSkill } = usePortfolio();
  const [isAdding, setIsAdding] = useState(false);
  const [newSkill, setNewSkill] = useState({
    name: '',
    proficiency: 50,
    logo_url: '',
  });

  // Popular skill logos with common technologies
  const popularLogos = [
    {
      name: 'JavaScript',
      url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg'
    },
    {
      name: 'Python',
      url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg'
    },
    {
      name: 'React',
      url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg'
    },
    {
      name: 'Node.js',
      url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg'
    },
    {
      name: 'HTML5',
      url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg'
    },
    {
      name: 'CSS3',
      url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg'
    },
    {
      name: 'Git',
      url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg'
    },
    {
      name: 'GitHub',
      url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg'
    },
    {
      name: 'TypeScript',
      url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg'
    },
    {
      name: 'MongoDB',
      url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg'
    }
  ];

  const handleAdd = async () => {
    const success = await createSkill(newSkill);
    if (success) {
      setNewSkill({
        name: '',
        proficiency: 50,
        logo_url: '',
      });
      setIsAdding(false);
    }
  };

  const handleUpdate = (id, field, value) => {
    updateSkill(id, { [field]: value });
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this skill?')) {
      await deleteSkill(id);
    }
  };

  const handleLogoSelect = (logoUrl, logoName) => {
    setNewSkill({ 
      ...newSkill, 
      logo_url: logoUrl,
      name: newSkill.name || logoName // Auto-fill name if empty
    });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-800">Skills</h3>
        <button
          onClick={() => setIsAdding(true)}
          className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors cursor-pointer font-medium shadow-sm"
        >
          Add Skill
        </button>
      </div>

      {isAdding && (
        <div className="mb-6 p-6 border border-gray-200 rounded-xl bg-white shadow-sm">
          <h4 className="font-semibold text-gray-800 mb-4">Add New Skill</h4>
          <div className="space-y-4">
            {/* Skill Name Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Skill Name
              </label>
              <input
                type="text"
                placeholder="Enter skill name"
                value={newSkill.name}
                onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
                className="w-full px-4 py-3 text-sm border border-gray-300 rounded-xl
                         focus:ring-2 focus:ring-purple-500 focus:border-purple-500
                         transition-all duration-200 placeholder-gray-400
                         hover:border-gray-400 shadow-sm"
              />
            </div>

            {/* Proficiency Slider */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-3">
                <label className="block text-sm font-medium text-gray-700">
                  Proficiency Level
                </label>
                <span className="text-sm font-semibold bg-gray-100 text-gray-800 px-3 py-1 rounded-full">
                  {newSkill.proficiency}%
                </span>
              </div>
              
              <input
                type="range"
                min="0"
                max="100"
                step="25"
                value={newSkill.proficiency}
                onChange={(e) => setNewSkill({ ...newSkill, proficiency: parseInt(e.target.value) })}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider-steps"
                list="steps"
              />
              
              {/* Step labels */}
              <div className="flex justify-between w-full mt-2 px-1">
                <span className="text-xs text-gray-500">Beginner</span>
                <span className="text-xs text-gray-500">Basic</span>
                <span className="text-xs text-gray-500">Intermediate</span>
                <span className="text-xs text-gray-500">Advanced</span>
                <span className="text-xs text-gray-500">Expert</span>
              </div>

              <style jsx>{`
                .slider-steps::-webkit-slider-thumb {
                  appearance: none;
                  height: 20px;
                  width: 20px;
                  border-radius: 50%;
                  background: #6B36D0;
                  cursor: pointer;
                  border: 3px solid #ffffff;
                  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
                  transition: all 0.2s ease;
                }
                .slider-steps::-webkit-slider-thumb:hover {
                  transform: scale(1.1);
                  background: #50299B;
                }
                .slider-steps::-moz-range-thumb {
                  height: 20px;
                  width: 20px;
                  border-radius: 50%;
                  background: #6B36D0;
                  cursor: pointer;
                  border: 3px solid #ffffff;
                  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
                }
              `}</style>
            </div>

            {/* Enhanced Logo URL Input with Popular Logos */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Logo <span className="text-gray-400 text-xs">(optional)</span>
              </label>
              
              {/* Popular Logos Grid */}
              <div className="mb-4">
                <p className="text-xs text-gray-500 mb-3">Choose from popular skills:</p>
                <div className="grid grid-cols-5 gap-2">
                  {popularLogos.map((logo, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => handleLogoSelect(logo.url, logo.name)}
                      className={`p-2 border rounded-lg transition-all duration-200 flex flex-col items-center justify-center group cursor-pointer
                        ${newSkill.logo_url === logo.url 
                          ? 'border-purple-500 bg-purple-50 ring-1 ring-purple-500' 
                          : 'border-gray-200 hover:border-purple-300 hover:bg-purple-25'}`}
                    >
                      <img 
                        src={logo.url} 
                        alt={logo.name}
                        className="w-6 h-6 object-contain mb-1"
                      />
                      <span className="text-xs text-gray-600 group-hover:text-purple-600 truncate w-full text-center">
                        {logo.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom URL Input */}
              <div className="relative group">
                <input
                  type="url"
                  placeholder="Or enter custom logo URL..."
                  value={newSkill.logo_url}
                  onChange={(e) => setNewSkill({ ...newSkill, logo_url: e.target.value })}
                  className="w-full px-4 py-3 text-sm border border-gray-300 rounded-xl
                           focus:ring-2 focus:ring-purple-500 focus:border-purple-500
                           transition-all duration-200 placeholder-gray-400
                           hover:border-gray-400 shadow-sm
                           pr-10"
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <svg className="w-4 h-4 text-gray-400 group-hover:text-purple-500 transition-colors" 
                       fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                          d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                </div>
              </div>
              
              {/* Logo Preview */}
              {newSkill.logo_url && (
                <div className="mt-3 flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-10 h-10 bg-white border rounded-lg flex items-center justify-center shadow-sm">
                    <img 
                      src={newSkill.logo_url} 
                      alt="Logo preview" 
                      className="w-6 h-6 object-contain"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'block';
                      }}
                    />
                    <svg className="w-4 h-4 text-gray-400 hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <span className="text-xs text-green-600 flex items-center">
                      <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Logo preview available
                    </span>
                    <p className="text-xs text-gray-500 mt-1">
                      {popularLogos.find(logo => logo.url === newSkill.logo_url) 
                        ? `Selected: ${popularLogos.find(logo => logo.url === newSkill.logo_url).name}`
                        : 'Custom logo URL'
                      }
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setNewSkill({ ...newSkill, logo_url: '' })}
                    className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              )}
            </div>

            {/* Buttons */}
            <div className="flex gap-3 pt-2">
              <button
                onClick={handleAdd}
                className="flex-1 px-4 py-3 bg-purple-600 text-white rounded-xl 
                         hover:bg-purple-700 focus:ring-2 focus:ring-purple-500 focus:ring-offset-2
                         transition-all duration-200 font-medium shadow-sm
                         flex items-center justify-center space-x-2 cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Save Skill</span>
              </button>
              <button
                onClick={() => setIsAdding(false)}
                className="flex-1 px-4 py-3 bg-white text-gray-700 border border-gray-300 rounded-xl 
                         hover:bg-gray-50 hover:border-gray-400 focus:ring-2 focus:ring-gray-500 focus:ring-offset-2
                         transition-all duration-200 font-medium shadow-sm cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {skills?.map((skill) => (
          <div key={skill.id} className="p-4 border border-gray-200 rounded-xl hover:border-gray-300 transition-colors bg-white shadow-sm">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3 flex-1">
                {/* Skill Logo */}
                {skill.logo_url && (
                  <div className="flex-shrink-0 w-8 h-8 bg-gray-100 rounded-lg border flex items-center justify-center shadow-sm">
                    <img 
                      src={skill.logo_url} 
                      alt={skill.name} 
                      className="w-5 h-5 object-contain"
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />
                  </div>
                )}
                
                {/* Skill Name Input */}
                <input
                  type="text"
                  value={skill.name || ''}
                  onChange={(e) => handleUpdate(skill.id, 'name', e.target.value)}
                  className="flex-1 px-3 py-2 text-sm border border-transparent hover:border-gray-300 rounded-lg 
                           focus:border-purple-500 focus:ring-1 focus:ring-purple-500 font-medium
                           transition-all duration-200 bg-transparent"
                  placeholder="Skill Name"
                />
              </div>
              
              {/* Delete Button */}
              <button
                onClick={() => handleDelete(skill.id)}
                className="ml-3 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200 cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
            
            {/* Proficiency Slider for Existing Skill */}
            <div className="mb-4">
              <div className="flex justify-between items-center mb-3">
                <label className="block text-sm font-medium text-gray-700">
                  Proficiency Level
                </label>
                <span className="text-sm font-semibold bg-gray-100 text-gray-800 px-3 py-1 rounded-full">
                  {skill.proficiency || 0}%
                </span>
              </div>
              
              <input
                type="range"
                min="0"
                max="100"
                step="25"
                value={skill.proficiency || 0}
                onChange={(e) => handleUpdate(skill.id, 'proficiency', parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider-steps"
              />
              
              {/* Step labels */}
              <div className="flex justify-between w-full mt-2 px-1">
                <span className="text-xs text-gray-500">Beginner</span>
                <span className="text-xs text-gray-500">Basic</span>
                <span className="text-xs text-gray-500">Intermediate</span>
                <span className="text-xs text-gray-500">Advanced</span>
                <span className="text-xs text-gray-500">Expert</span>
              </div>
            </div>
            
            {/* Logo URL Input for Existing Skill */}
            <div className="mb-3">
              <label className="block text-xs font-medium text-gray-600 mb-2">
                Logo URL
              </label>
              <div className="relative group">
                <input
                  type="url"
                  value={skill.logo_url || ''}
                  onChange={(e) => handleUpdate(skill.id, 'logo_url', e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg
                           focus:ring-1 focus:ring-purple-500 focus:border-purple-500
                           transition-all duration-200 placeholder-gray-400
                           hover:border-gray-400
                           pr-8"
                  placeholder="https://example.com/logo.png"
                />
                <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
                  <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                          d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                </div>
              </div>
            </div>
            
          </div>
        ))}
        
        {(!skills || skills.length === 0) && !isAdding && (
          <div className="text-center py-8 border-2 border-dashed border-gray-300 rounded-xl bg-gray-50">
            <svg className="w-12 h-12 text-gray-400 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
            </svg>
            <p className="text-gray-500">No skills added yet.</p>
            <p className="text-sm text-gray-400 mt-1">Click "Add Skill" to get started</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SkillsManager;