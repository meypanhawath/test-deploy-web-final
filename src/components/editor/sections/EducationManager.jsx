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
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Education</h3>
        <button
          onClick={() => setIsAdding(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Add Education
        </button>
      </div>

      {isAdding && (
        <div className="mb-6 p-4 border border-gray-300 rounded-lg bg-gray-50">
          <h4 className="font-medium mb-3">Add New Education</h4>
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Degree Name"
              value={newEducation.degree_name}
              onChange={(e) => setNewEducation({ ...newEducation, degree_name: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded"
            />
            <input
              type="text"
              placeholder="Institute Name"
              value={newEducation.institute_name}
              onChange={(e) => setNewEducation({ ...newEducation, institute_name: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded"
            />
            <input
              type="url"
              placeholder="Institute URL"
              value={newEducation.institute_url}
              onChange={(e) => setNewEducation({ ...newEducation, institute_url: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="date"
                placeholder="Start Date"
                value={newEducation.started_at}
                onChange={(e) => setNewEducation({ ...newEducation, started_at: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded"
              />
              <input
                type="date"
                placeholder="End Date"
                value={newEducation.ended_at}
                onChange={(e) => setNewEducation({ ...newEducation, ended_at: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded"
              />
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={newEducation.is_completed}
                onChange={(e) => setNewEducation({ ...newEducation, is_completed: e.target.checked })}
                className="rounded"
              />
              <label className="text-sm">Completed</label>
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
        {education?.map((edu) => (
          <div key={edu.id} className="p-4 border border-gray-200 rounded-lg">
            <div className="flex justify-between items-start mb-2">
              <h4 className="font-medium">{edu.degree_name}</h4>
              <button
                onClick={() => handleDelete(edu.id)}
                className="text-red-600 hover:text-red-800 text-sm"
              >
                Delete
              </button>
            </div>
            <input
              type="text"
              value={edu.institute_name || ''}
              onChange={(e) => handleUpdate(edu.id, 'institute_name', e.target.value)}
              className="w-full p-1 mb-2 border border-transparent hover:border-gray-300 rounded focus:border-blue-500"
            />
            <input
              type="url"
              value={edu.institute_url || ''}
              onChange={(e) => handleUpdate(edu.id, 'institute_url', e.target.value)}
              className="w-full p-1 mb-2 border border-transparent hover:border-gray-300 rounded focus:border-blue-500"
              placeholder="Institute URL"
            />
            <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
              <input
                type="date"
                value={edu.started_at || ''}
                onChange={(e) => handleUpdate(edu.id, 'started_at', e.target.value)}
                className="p-1 border border-transparent hover:border-gray-300 rounded focus:border-blue-500"
              />
              <input
                type="date"
                value={edu.ended_at || ''}
                onChange={(e) => handleUpdate(edu.id, 'ended_at', e.target.value)}
                className="p-1 border border-transparent hover:border-gray-300 rounded focus:border-blue-500"
              />
            </div>
          </div>
        ))}
        
        {(!education || education.length === 0) && !isAdding && (
          <p className="text-gray-500 text-center py-4">No education entries yet.</p>
        )}
      </div>
    </div>
  );
};

export default EducationManager;