import React from 'react';
import { usePortfolio } from '../../../hooks/usePortfolio';

const AboutManager = ({ user }) => {
  const { updateUser } = usePortfolio();

  const handleUpdate = (field, value) => {
    if (user?.id) {
      updateUser(user.id, { [field]: value });
    }
  };

  if (!user) {
    return <div>No user data found</div>;
  }

  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-800 mb-4">About Me</h3>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            First Name
          </label>
          <input
            type="text"
            value={user.first_name || ''}
            onChange={(e) => handleUpdate('first_name', e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Last Name
          </label>
          <input
            type="text"
            value={user.last_name || ''}
            onChange={(e) => handleUpdate('last_name', e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            About Me
          </label>
          <textarea
            value={user.about_me || ''}
            onChange={(e) => handleUpdate('about_me', e.target.value)}
            rows={4}
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Tell us about yourself..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <input
            type="email"
            value={user.email || ''}
            onChange={(e) => handleUpdate('email', e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>
    </div>
  );
};

export default AboutManager;