import React, { useState } from 'react';
import { usePortfolio } from '../../../hooks/usePortfolio';

const EducationManager = ({ education }) => {
  const { createEducation, updateEducation, deleteEducation } = usePortfolio();
  const [isAdding, setIsAdding] = useState(false);
  const [newEducation, setNewEducation] = useState({
    degree_name: '',
    institute_name: '',
    institute_url: '',
    started_at: '',
    ended_at: '',
    is_completed: false,
  });

  const handleAdd = async () => {
    const success = await createEducation(newEducation);
    if (success) {
      setNewEducation({
        degree_name: '',
        institute_name: '',
        institute_url: '',
        started_at: '',
        ended_at: '',
        is_completed: false,
      });
      setIsAdding(false);
    }
  };

  const handleUpdate = (id, field, value) => {
    updateEducation(id, { [field]: value });
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this education entry?')) {
      await deleteEducation(id);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-800">Education</h3>
        <button
          onClick={() => setIsAdding(true)}
          className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors cursor-pointer font-medium shadow-sm"
        >
          Add Education
        </button>
      </div>

      {isAdding && (
        <div className="mb-6 p-6 border border-gray-200 rounded-xl bg-white shadow-sm">
          <h4 className="font-semibold text-gray-800 mb-4">Add New Education</h4>
          <div className="space-y-4">
            {/* Degree Name Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Degree Name
              </label>
              <input
                type="text"
                placeholder="Enter degree name"
                value={newEducation.degree_name}
                onChange={(e) => setNewEducation({ ...newEducation, degree_name: e.target.value })}
                className="w-full px-4 py-3 text-sm border border-gray-300 rounded-xl
                         focus:ring-2 focus:ring-purple-500 focus:border-purple-500
                         transition-all duration-200 placeholder-gray-400
                         hover:border-gray-400 shadow-sm"
              />
            </div>

            {/* Institute Name Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Institute Name
              </label>
              <input
                type="text"
                placeholder="Enter institute name"
                value={newEducation.institute_name}
                onChange={(e) => setNewEducation({ ...newEducation, institute_name: e.target.value })}
                className="w-full px-4 py-3 text-sm border border-gray-300 rounded-xl
                         focus:ring-2 focus:ring-purple-500 focus:border-purple-500
                         transition-all duration-200 placeholder-gray-400
                         hover:border-gray-400 shadow-sm"
              />
            </div>

            {/* Institute URL Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Institute URL <span className="text-gray-400 text-xs">(optional)</span>
              </label>
              <div className="relative group">
                <input
                  type="url"
                  placeholder="https://example.com"
                  value={newEducation.institute_url}
                  onChange={(e) => setNewEducation({ ...newEducation, institute_url: e.target.value })}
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
            </div>

            {/* Date Inputs */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Start Date
                </label>
                <input
                  type="date"
                  value={newEducation.started_at}
                  onChange={(e) => setNewEducation({ ...newEducation, started_at: e.target.value })}
                  className="w-full px-4 py-3 text-sm border border-gray-300 rounded-xl
                           focus:ring-2 focus:ring-purple-500 focus:border-purple-500
                           transition-all duration-200 hover:border-gray-400 shadow-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  End Date
                </label>
                <input
                  type="date"
                  value={newEducation.ended_at}
                  onChange={(e) => setNewEducation({ ...newEducation, ended_at: e.target.value })}
                  className="w-full px-4 py-3 text-sm border border-gray-300 rounded-xl
                           focus:ring-2 focus:ring-purple-500 focus:border-purple-500
                           transition-all duration-200 hover:border-gray-400 shadow-sm"
                />
              </div>
            </div>

            {/* Completion Checkbox */}
            <div className="flex items-center space-x-3 p-3 border border-gray-200 rounded-xl hover:border-gray-300 transition-colors">
              <input
                type="checkbox"
                checked={newEducation.is_completed}
                onChange={(e) => setNewEducation({ ...newEducation, is_completed: e.target.checked })}
                className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
              />
              <label className="text-sm font-medium text-gray-700">
                Education Completed
              </label>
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
                <span>Save Education</span>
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
        {education?.map((edu) => (
          <div key={edu.id} className="p-6 border border-gray-200 rounded-xl hover:border-gray-300 transition-colors bg-white shadow-sm">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                {/* Degree Name Input */}
                <input
                  type="text"
                  value={edu.degree_name || ''}
                  onChange={(e) => handleUpdate(edu.id, 'degree_name', e.target.value)}
                  className="w-full px-3 py-2 text-lg font-semibold border border-transparent hover:border-gray-300 rounded-lg 
                           focus:border-purple-500 focus:ring-1 focus:ring-purple-500
                           transition-all duration-200 bg-transparent mb-2"
                  placeholder="Degree Name"
                />
                
                {/* Institute Name Input */}
                <input
                  type="text"
                  value={edu.institute_name || ''}
                  onChange={(e) => handleUpdate(edu.id, 'institute_name', e.target.value)}
                  className="w-full px-3 py-2 text-sm text-gray-700 border border-transparent hover:border-gray-300 rounded-lg 
                           focus:border-purple-500 focus:ring-1 focus:ring-purple-500
                           transition-all duration-200 bg-transparent"
                  placeholder="Institute Name"
                />
              </div>
              
              {/* Delete Button */}
              <button
                onClick={() => handleDelete(edu.id)}
                className="ml-4 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200 flex-shrink-0 cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
            
            {/* Institute URL Input */}
            <div className="mb-4">
              <label className="block text-xs font-medium text-gray-600 mb-2">
                Institute URL
              </label>
              <div className="relative group">
                <input
                  type="url"
                  value={edu.institute_url || ''}
                  onChange={(e) => handleUpdate(edu.id, 'institute_url', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg
                           focus:ring-1 focus:ring-purple-500 focus:border-purple-500
                           transition-all duration-200 placeholder-gray-400
                           hover:border-gray-400
                           pr-8"
                  placeholder="https://example.com"
                />
                <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
                  <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                          d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Date Inputs */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-2">
                  Start Date
                </label>
                <input
                  type="date"
                  value={edu.started_at || ''}
                  onChange={(e) => handleUpdate(edu.id, 'started_at', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg
                           focus:ring-1 focus:ring-purple-500 focus:border-purple-500
                           transition-all duration-200 hover:border-gray-400"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-2">
                  End Date
                </label>
                <input
                  type="date"
                  value={edu.ended_at || ''}
                  onChange={(e) => handleUpdate(edu.id, 'ended_at', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg
                           focus:ring-1 focus:ring-purple-500 focus:border-purple-500
                           transition-all duration-200 hover:border-gray-400"
                />
              </div>
            </div>

            {/* Completion Checkbox */}
            <div className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors">
              <input
                type="checkbox"
                checked={edu.is_completed || false}
                onChange={(e) => handleUpdate(edu.id, 'is_completed', e.target.checked)}
                className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
              />
              <label className="text-sm font-medium text-gray-700">
                Education Completed
              </label>
            </div>
          </div>
        ))}
        
        {(!education || education.length === 0) && !isAdding && (
          <div className="text-center py-8 border-2 border-dashed border-gray-300 rounded-xl bg-gray-50">
            <svg className="w-12 h-12 text-gray-400 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
            </svg>
            <p className="text-gray-500">No education entries yet.</p>
            <p className="text-sm text-gray-400 mt-1">Click "Add Education" to get started</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default EducationManager;