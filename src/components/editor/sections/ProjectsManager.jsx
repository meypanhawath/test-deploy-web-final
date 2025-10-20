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
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Projects</h3>
        <button
          onClick={() => setIsAdding(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Add Project
        </button>
      </div>

      {isAdding && (
        <div className="mb-6 p-4 border border-gray-300 rounded-lg bg-gray-50">
          <h4 className="font-medium mb-3">Add New Project</h4>
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Project Name"
              value={newProject.name}
              onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded"
            />
            <textarea
              placeholder="Project Description"
              value={newProject.description}
              onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
              rows={3}
              className="w-full p-2 border border-gray-300 rounded"
            />
            <input
              type="url"
              placeholder="Project URL"
              value={newProject.project_url}
              onChange={(e) => setNewProject({ ...newProject, project_url: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded"
            />
            <input
              type="url"
              placeholder="GitHub URL"
              value={newProject.github_url}
              onChange={(e) => setNewProject({ ...newProject, github_url: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded"
            />
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={newProject.is_opensource}
                  onChange={(e) => setNewProject({ ...newProject, is_opensource: e.target.checked })}
                  className="rounded"
                />
                <label className="text-sm">Open Source</label>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={newProject.is_published}
                  onChange={(e) => setNewProject({ ...newProject, is_published: e.target.checked })}
                  className="rounded"
                />
                <label className="text-sm">Published</label>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleAdd}
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
              >
                Save
              </button>
              <button
                onClick={() => setIsAdding(false)}
                className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {projects?.map((project) => (
          <div key={project.id} className="p-4 border border-gray-200 rounded-lg">
            <div className="flex justify-between items-start mb-2">
              <input
                type="text"
                value={project.name || ''}
                onChange={(e) => handleUpdate(project.id, 'name', e.target.value)}
                className="flex-1 p-1 border border-transparent hover:border-gray-300 rounded focus:border-blue-500 font-medium"
                placeholder="Project Name"
              />
              <button
                onClick={() => handleDelete(project.id)}
                className="text-red-600 hover:text-red-800 text-sm ml-2"
              >
                Delete
              </button>
            </div>
            
            <textarea
              value={project.description || ''}
              onChange={(e) => handleUpdate(project.id, 'description', e.target.value)}
              rows={3}
              className="w-full p-1 mb-2 border border-transparent hover:border-gray-300 rounded focus:border-blue-500"
              placeholder="Project Description"
            />
            
            <div className="grid grid-cols-2 gap-2 mb-2">
              <input
                type="url"
                value={project.project_url || ''}
                onChange={(e) => handleUpdate(project.id, 'project_url', e.target.value)}
                className="w-full p-1 text-sm border border-transparent hover:border-gray-300 rounded focus:border-blue-500"
                placeholder="Project URL"
              />
              <input
                type="url"
                value={project.github_url || ''}
                onChange={(e) => handleUpdate(project.id, 'github_url', e.target.value)}
                className="w-full p-1 text-sm border border-transparent hover:border-gray-300 rounded focus:border-blue-500"
                placeholder="GitHub URL"
              />
            </div>
            
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={project.is_opensource || false}
                  onChange={(e) => handleUpdate(project.id, 'is_opensource', e.target.checked)}
                  className="rounded"
                />
                <label className="text-gray-600">Open Source</label>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={project.is_published || false}
                  onChange={(e) => handleUpdate(project.id, 'is_published', e.target.checked)}
                  className="rounded"
                />
                <label className="text-gray-600">Published</label>
              </div>
            </div>
          </div>
        ))}
        
        {(!projects || projects.length === 0) && !isAdding && (
          <p className="text-gray-500 text-center py-4">No projects yet.</p>
        )}
      </div>
    </div>
  );
};

export default ProjectsManager;