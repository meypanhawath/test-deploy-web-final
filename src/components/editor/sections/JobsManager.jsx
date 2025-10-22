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
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-800">Experience</h3>
        <button
          onClick={() => setIsAdding(true)}
          className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors cursor-pointer font-medium shadow-sm"
        >
          Add Job
        </button>
      </div>

      {isAdding && (
        <div className="mb-6 p-6 border border-gray-200 rounded-xl bg-white shadow-sm">
          <h4 className="font-semibold text-gray-800 mb-4">Add New Job</h4>
          <div className="space-y-4">
            {/* Job Role Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Job Role
              </label>
              <input
                type="text"
                placeholder="Enter job role"
                value={newJob.role}
                onChange={(e) => setNewJob({ ...newJob, role: e.target.value })}
                className="w-full px-4 py-3 text-sm border border-gray-300 rounded-xl
                         focus:ring-2 focus:ring-purple-500 focus:border-purple-500
                         transition-all duration-200 placeholder-gray-400
                         hover:border-gray-400 shadow-sm"
              />
            </div>

            {/* Company Name Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Company Name
              </label>
              <input
                type="text"
                placeholder="Enter company name"
                value={newJob.company_name}
                onChange={(e) => setNewJob({ ...newJob, company_name: e.target.value })}
                className="w-full px-4 py-3 text-sm border border-gray-300 rounded-xl
                         focus:ring-2 focus:ring-purple-500 focus:border-purple-500
                         transition-all duration-200 placeholder-gray-400
                         hover:border-gray-400 shadow-sm"
              />
            </div>

            {/* Date Inputs */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Start Date
                </label>
                <input
                  type="date"
                  value={newJob.started_at}
                  onChange={(e) => setNewJob({ ...newJob, started_at: e.target.value })}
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
                  value={newJob.ended_at}
                  onChange={(e) => setNewJob({ ...newJob, ended_at: e.target.value })}
                  className="w-full px-4 py-3 text-sm border border-gray-300 rounded-xl
                           focus:ring-2 focus:ring-purple-500 focus:border-purple-500
                           transition-all duration-200 hover:border-gray-400 shadow-sm"
                />
              </div>
            </div>

            {/* Job Status Checkbox */}
            <div className="flex items-center space-x-3 p-3 border border-gray-200 rounded-xl hover:border-gray-300 transition-colors">
              <input
                type="checkbox"
                checked={newJob.is_ended}
                onChange={(e) => setNewJob({ ...newJob, is_ended: e.target.checked })}
                className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
              />
              <label className="text-sm font-medium text-gray-700">
                This job has ended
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
                <span>Save Job</span>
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
        {jobs?.map((job) => (
          <div key={job.id} className="p-6 border border-gray-200 rounded-xl hover:border-gray-300 transition-colors bg-white shadow-sm">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                {/* Job Role Input */}
                <input
                  type="text"
                  value={job.role || ''}
                  onChange={(e) => handleUpdate(job.id, 'role', e.target.value)}
                  className="w-full px-3 py-2 text-lg font-semibold border border-transparent hover:border-gray-300 rounded-lg 
                           focus:border-purple-500 focus:ring-1 focus:ring-purple-500
                           transition-all duration-200 bg-transparent mb-2"
                  placeholder="Job Role"
                />
                
                {/* Company Name Input */}
                <input
                  type="text"
                  value={job.company_name || ''}
                  onChange={(e) => handleUpdate(job.id, 'company_name', e.target.value)}
                  className="w-full px-3 py-2 text-sm text-gray-700 border border-transparent hover:border-gray-300 rounded-lg 
                           focus:border-purple-500 focus:ring-1 focus:ring-purple-500
                           transition-all duration-200 bg-transparent"
                  placeholder="Company Name"
                />
              </div>
              
              {/* Delete Button */}
              <button
                onClick={() => handleDelete(job.id)}
                className="ml-4 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200 flex-shrink-0 cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>

            {/* Date Inputs */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-2">
                  Start Date
                </label>
                <input
                  type="date"
                  value={job.started_at || ''}
                  onChange={(e) => handleUpdate(job.id, 'started_at', e.target.value)}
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
                  value={job.ended_at || ''}
                  onChange={(e) => handleUpdate(job.id, 'ended_at', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg
                           focus:ring-1 focus:ring-purple-500 focus:border-purple-500
                           transition-all duration-200 hover:border-gray-400"
                />
              </div>
            </div>

            {/* Job Status Checkbox */}
            <div className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors">
              <input
                type="checkbox"
                checked={job.is_ended || false}
                onChange={(e) => handleUpdate(job.id, 'is_ended', e.target.checked)}
                className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
              />
              <label className="text-sm font-medium text-gray-700">
                Job has ended
              </label>
            </div>
          </div>
        ))}
        
        {(!jobs || jobs.length === 0) && !isAdding && (
          <div className="text-center py-8 border-2 border-dashed border-gray-300 rounded-xl bg-gray-50">
            <svg className="w-12 h-12 text-gray-400 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <p className="text-gray-500">No job entries yet.</p>
            <p className="text-sm text-gray-400 mt-1">Click "Add Job" to get started</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default JobsManager;