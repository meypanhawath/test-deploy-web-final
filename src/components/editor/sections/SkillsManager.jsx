import React, { useState } from 'react';
import { usePortfolio } from '../../../hooks/usePortfolio';

const SkillsManager = ({ skills }) => {
  const { createSkill, updateSkill, deleteSkill } = usePortfolio();
  const [isAdding, setIsAdding] = useState(false);
  const [newSkill, setNewSkill] = useState({
    name: '',
    proficiency: 50,
    is_public: true,
    logo_url: '',
  });

  const handleAdd = async () => {
    const success = await createSkill(newSkill);
    if (success) {
      setNewSkill({
        name: '',
        proficiency: 50,
        is_public: true,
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

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Skills</h3>
        <button
          onClick={() => setIsAdding(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Add Skill
        </button>
      </div>

      {isAdding && (
        <div className="mb-6 p-4 border border-gray-300 rounded-lg bg-gray-50">
          <h4 className="font-medium mb-3">Add New Skill</h4>
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Skill Name"
              value={newSkill.name}
              onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded"
            />
            <div>
              <label className="block text-sm text-gray-600 mb-1">
                Proficiency: {newSkill.proficiency}%
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={newSkill.proficiency}
                onChange={(e) => setNewSkill({ ...newSkill, proficiency: parseInt(e.target.value) })}
                className="w-full"
              />
            </div>
            <input
              type="url"
              placeholder="Logo URL (optional)"
              value={newSkill.logo_url}
              onChange={(e) => setNewSkill({ ...newSkill, logo_url: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded"
            />
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={newSkill.is_public}
                onChange={(e) => setNewSkill({ ...newSkill, is_public: e.target.checked })}
                className="rounded"
              />
              <label className="text-sm">Public</label>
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

      <div className="space-y-3">
        {skills?.map((skill) => (
          <div key={skill.id} className="p-3 border border-gray-200 rounded-lg">
            <div className="flex justify-between items-start mb-2">
              <input
                type="text"
                value={skill.name || ''}
                onChange={(e) => handleUpdate(skill.id, 'name', e.target.value)}
                className="flex-1 p-1 border border-transparent hover:border-gray-300 rounded focus:border-blue-500 font-medium"
                placeholder="Skill Name"
              />
              <button
                onClick={() => handleDelete(skill.id)}
                className="text-red-600 hover:text-red-800 text-sm ml-2"
              >
                Delete
              </button>
            </div>
            
            <div className="mb-2">
              <label className="block text-xs text-gray-600 mb-1">
                Proficiency: {skill.proficiency || 0}%
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={skill.proficiency || 0}
                onChange={(e) => handleUpdate(skill.id, 'proficiency', parseInt(e.target.value))}
                className="w-full"
              />
            </div>
            
            <input
              type="url"
              value={skill.logo_url || ''}
              onChange={(e) => handleUpdate(skill.id, 'logo_url', e.target.value)}
              className="w-full p-1 text-xs border border-transparent hover:border-gray-300 rounded focus:border-blue-500"
              placeholder="Logo URL"
            />
            
            <div className="flex items-center gap-2 mt-2">
              <input
                type="checkbox"
                checked={skill.is_public || false}
                onChange={(e) => handleUpdate(skill.id, 'is_public', e.target.checked)}
                className="rounded"
              />
              <label className="text-xs text-gray-600">Public</label>
            </div>
          </div>
        ))}
        
        {(!skills || skills.length === 0) && !isAdding && (
          <p className="text-gray-500 text-center py-4">No skills yet.</p>
        )}
      </div>
    </div>
  );
};

export default SkillsManager;