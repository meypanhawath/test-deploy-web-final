import React, { useState } from 'react';
import { usePortfolio } from '../../../hooks/usePortfolio';

const JobsManager = ({ jobs }) => {
  const { createJob, updateJob, deleteJob } = usePortfolio();
  const [isAdding, setIsAdding] = useState(false);
  const [newJob, setNewJob] = useState({
    role: '',
    company_name: '',
    started_at: '',
    ended_at: '',
    is_ended: false,
  });

  const handleAdd = async () => {
    const success = await createJob(newJob);
    if (success) {
      setNewJob({
        role: '',
        company_name: '',
        started_at: '',
        ended_at: '',
        is_ended: false,
      });
      setIsAdding(false);
    }
  };

  const handleUpdate = (id, field, value) => {
    updateJob(id, { [field]: value });
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this job?')) {
      await deleteJob(id);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Experience</h3>
        <button
          onClick={() => setIsAdding(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Add Job
        </button>
      </div>

      {isAdding && (
        <div className="mb-6 p-4 border border-gray-300 rounded-lg bg-gray-50">
          <h4 className="font-medium mb-3">Add New Job</h4>
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Job Role"
              value={newJob.role}
              onChange={(e) => setNewJob({ ...newJob, role: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded"
            />
            <input
              type="text"
              placeholder="Company Name"
              value={newJob.company_name}
              onChange={(e) => setNewJob({ ...newJob, company_name: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="date"
                placeholder="Start Date"
                value={newJob.started_at}
                onChange={(e) => setNewJob({ ...newJob, started_at: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded"
              />
              <input
                type="date"
                placeholder="End Date"
                value={newJob.ended_at}
                onChange={(e) => setNewJob({ ...newJob, ended_at: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded"
              />
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={newJob.is_ended}
                onChange={(e) => setNewJob({ ...newJob, is_ended: e.target.checked })}
                className="rounded"
              />
              <label className="text-sm">This job has ended</label>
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
        {jobs?.map((job) => (
          <div key={job.id} className="p-4 border border-gray-200 rounded-lg">
            <div className="flex justify-between items-start mb-2">
              <h4 className="font-medium">{job.role}</h4>
              <button
                onClick={() => handleDelete(job.id)}
                className="text-red-600 hover:text-red-800 text-sm"
              >
                Delete
              </button>
            </div>
            <input
              type="text"
              value={job.company_name || ''}
              onChange={(e) => handleUpdate(job.id, 'company_name', e.target.value)}
              className="w-full p-1 mb-2 border border-transparent hover:border-gray-300 rounded focus:border-blue-500"
              placeholder="Company Name"
            />
            <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
              <input
                type="date"
                value={job.started_at || ''}
                onChange={(e) => handleUpdate(job.id, 'started_at', e.target.value)}
                className="p-1 border border-transparent hover:border-gray-300 rounded focus:border-blue-500"
              />
              <input
                type="date"
                value={job.ended_at || ''}
                onChange={(e) => handleUpdate(job.id, 'ended_at', e.target.value)}
                className="p-1 border border-transparent hover:border-gray-300 rounded focus:border-blue-500"
              />
            </div>
            <div className="flex items-center gap-2 mt-2">
              <input
                type="checkbox"
                checked={job.is_ended || false}
                onChange={(e) => handleUpdate(job.id, 'is_ended', e.target.checked)}
                className="rounded"
              />
              <label className="text-sm">Job ended</label>
            </div>
          </div>
        ))}
        
        {(!jobs || jobs.length === 0) && !isAdding && (
          <p className="text-gray-500 text-center py-4">No job entries yet.</p>
        )}
      </div>
    </div>
  );
};

export default JobsManager;