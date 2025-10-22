import React, { useState } from 'react';
import { usePortfolio } from '../../../hooks/usePortfolio';

const ProjectsManager = ({ projects }) => {
  const { createProject, updateProject, deleteProject } = usePortfolio();
  const [isAdding, setIsAdding] = useState(false);
  const [newProject, setNewProject] = useState({
    name: '',
    description: '',
    project_url: '',
    github_url: '',
    is_opensource: false,
    is_published: true,
    technologies: {},
  });

  const handleAdd = async () => {
    const success = await createProject(newProject);
    if (success) {
      setNewProject({
        name: '',
        description: '',
        project_url: '',
        github_url: '',
        is_opensource: false,
        is_published: true,
        technologies: {},
      });
      setIsAdding(false);
    }
  };

  const handleUpdate = (id, field, value) => {
    updateProject(id, { [field]: value });
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      await deleteProject(id);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-800">Projects</h3>
        <button
          onClick={() => setIsAdding(true)}
          className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors cursor-pointer font-medium shadow-sm"
        >
          Add Project
        </button>
      </div>

      {isAdding && (
        <div className="mb-6 p-6 border border-gray-200 rounded-xl bg-white shadow-sm">
          <h4 className="font-semibold text-gray-800 mb-4">Add New Project</h4>
          <div className="space-y-4">
            {/* Project Name Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Project Name
              </label>
              <input
                type="text"
                placeholder="Enter project name"
                value={newProject.name}
                onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
                className="w-full px-4 py-3 text-sm border border-gray-300 rounded-xl
                         focus:ring-2 focus:ring-purple-500 focus:border-purple-500
                         transition-all duration-200 placeholder-gray-400
                         hover:border-gray-400 shadow-sm"
              />
            </div>

            {/* Project Description Textarea */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Project Description
              </label>
              <textarea
                placeholder="Describe your project..."
                value={newProject.description}
                onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                rows={4}
                className="w-full px-4 py-3 text-sm border border-gray-300 rounded-xl
                         focus:ring-2 focus:ring-purple-500 focus:border-purple-500
                         transition-all duration-200 placeholder-gray-400
                         hover:border-gray-400 shadow-sm resize-none"
              />
            </div>

            {/* Project URL Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Project URL <span className="text-gray-400 text-xs">(optional)</span>
              </label>
              <div className="relative group">
                <input
                  type="url"
                  placeholder="https://your-project.com"
                  value={newProject.project_url}
                  onChange={(e) => setNewProject({ ...newProject, project_url: e.target.value })}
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

            {/* GitHub URL Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                GitHub URL <span className="text-gray-400 text-xs">(optional)</span>
              </label>
              <div className="relative group">
                <input
                  type="url"
                  placeholder="https://github.com/username/repo"
                  value={newProject.github_url}
                  onChange={(e) => setNewProject({ ...newProject, github_url: e.target.value })}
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
                          d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Checkbox Options */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center space-x-3 p-3 border border-gray-200 rounded-xl hover:border-gray-300 transition-colors">
                <input
                  type="checkbox"
                  checked={newProject.is_opensource}
                  onChange={(e) => setNewProject({ ...newProject, is_opensource: e.target.checked })}
                  className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
                />
                <label className="text-sm font-medium text-gray-700">
                  Open Source
                </label>
              </div>
              <div className="flex items-center space-x-3 p-3 border border-gray-200 rounded-xl hover:border-gray-300 transition-colors">
                <input
                  type="checkbox"
                  checked={newProject.is_published}
                  onChange={(e) => setNewProject({ ...newProject, is_published: e.target.checked })}
                  className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
                />
                <label className="text-sm font-medium text-gray-700">
                  Published
                </label>
              </div>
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
                <span>Save Project</span>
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
        {projects?.map((project) => (
          <div key={project.id} className="p-6 border border-gray-200 rounded-xl hover:border-gray-300 transition-colors bg-white shadow-sm">
            <div className="flex items-start justify-between mb-4">
              {/* Project Name Input */}
              <input
                type="text"
                value={project.name || ''}
                onChange={(e) => handleUpdate(project.id, 'name', e.target.value)}
                className="flex-1 px-3 py-2 text-lg font-semibold border border-transparent hover:border-gray-300 rounded-lg 
                         focus:border-purple-500 focus:ring-1 focus:ring-purple-500
                         transition-all duration-200 bg-transparent"
                placeholder="Project Name"
              />
              
              {/* Delete Button */}
              <button
                onClick={() => handleDelete(project.id)}
                className="ml-4 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200 flex-shrink-0 cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
            
            {/* Project Description Textarea */}
            <div className="mb-4">
              <label className="block text-xs font-medium text-gray-600 mb-2">
                Description
              </label>
              <textarea
                value={project.description || ''}
                onChange={(e) => handleUpdate(project.id, 'description', e.target.value)}
                rows={3}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg
                         focus:ring-1 focus:ring-purple-500 focus:border-purple-500
                         transition-all duration-200 placeholder-gray-400
                         hover:border-gray-400 resize-none"
                placeholder="Project description..."
              />
            </div>

            {/* URL Inputs */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-2">
                  Project URL
                </label>
                <div className="relative group">
                  <input
                    type="url"
                    value={project.project_url || ''}
                    onChange={(e) => handleUpdate(project.id, 'project_url', e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg
                             focus:ring-1 focus:ring-purple-500 focus:border-purple-500
                             transition-all duration-200 placeholder-gray-400
                             hover:border-gray-400
                             pr-8"
                    placeholder="Project URL"
                  />
                  <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
                    <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                            d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                    </svg>
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-2">
                  GitHub URL
                </label>
                <div className="relative group">
                  <input
                    type="url"
                    value={project.github_url || ''}
                    onChange={(e) => handleUpdate(project.id, 'github_url', e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg
                             focus:ring-1 focus:ring-purple-500 focus:border-purple-500
                             transition-all duration-200 placeholder-gray-400
                             hover:border-gray-400
                             pr-8"
                    placeholder="GitHub URL"
                  />
                  <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
                    <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                            d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Checkbox Options */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors">
                <input
                  type="checkbox"
                  checked={project.is_opensource || false}
                  onChange={(e) => handleUpdate(project.id, 'is_opensource', e.target.checked)}
                  className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
                />
                <label className="text-sm font-medium text-gray-700">
                  Open Source
                </label>
              </div>
              <div className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors">
                <input
                  type="checkbox"
                  checked={project.is_published || false}
                  onChange={(e) => handleUpdate(project.id, 'is_published', e.target.checked)}
                  className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
                />
                <label className="text-sm font-medium text-gray-700">
                  Published
                </label>
              </div>
            </div>
          </div>
        ))}
        
        {(!projects || projects.length === 0) && !isAdding && (
          <div className="text-center py-8 border-2 border-dashed border-gray-300 rounded-xl bg-gray-50">
            <svg className="w-12 h-12 text-gray-400 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
            <p className="text-gray-500">No projects yet.</p>
            <p className="text-sm text-gray-400 mt-1">Click "Add Project" to get started</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectsManager;