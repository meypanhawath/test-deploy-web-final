import React, { useState } from 'react';
import { usePortfolio } from '../../../hooks/usePortfolio';

const SocialManager = ({ socialAccounts }) => {
  const { createSocialAccount, updateSocialAccount, deleteSocialAccount } = usePortfolio();
  const [isAdding, setIsAdding] = useState(false);
  const [newSocial, setNewSocial] = useState({
    name: '',
    url: '',
    image_url: '',
    is_public: true,
  });

  const commonPlatforms = [
    { name: 'GitHub', url: 'https://github.com/', image: '🐱' },
    { name: 'LinkedIn', url: 'https://linkedin.com/in/', image: '💼' },
    { name: 'Twitter', url: 'https://twitter.com/', image: '🐦' },
    { name: 'Instagram', url: 'https://instagram.com/', image: '📷' },
    { name: 'Facebook', url: 'https://facebook.com/', image: '👥' },
    { name: 'YouTube', url: 'https://youtube.com/', image: '🎥' },
    { name: 'Portfolio', url: 'https://', image: '🌐' },
  ];

  const handleAdd = async () => {
    const success = await createSocialAccount(newSocial);
    if (success) {
      setNewSocial({
        name: '',
        url: '',
        image_url: '',
        is_public: true,
      });
      setIsAdding(false);
    }
  };

  const handlePlatformSelect = (platform) => {
    setNewSocial({
      ...newSocial,
      name: platform.name,
      url: platform.url,
    });
  };

  const handleUpdate = (id, field, value) => {
    updateSocialAccount(id, { [field]: value });
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this social account?')) {
      await deleteSocialAccount(id);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Social Links</h3>
        <button
          onClick={() => setIsAdding(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Add Social
        </button>
      </div>

      {isAdding && (
        <div className="mb-6 p-4 border border-gray-300 rounded-lg bg-gray-50">
          <h4 className="font-medium mb-3">Add Social Account</h4>
          
          <div className="mb-4">
            <p className="text-sm text-gray-600 mb-2">Quick Select:</p>
            <div className="flex flex-wrap gap-2">
              {commonPlatforms.map((platform) => (
                <button
                  key={platform.name}
                  onClick={() => handlePlatformSelect(platform)}
                  className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-lg hover:bg-white transition-colors"
                >
                  <span>{platform.image}</span>
                  <span className="text-sm">{platform.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <input
              type="text"
              placeholder="Platform Name"
              value={newSocial.name}
              onChange={(e) => setNewSocial({ ...newSocial, name: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded"
            />
            <input
              type="url"
              placeholder="Profile URL"
              value={newSocial.url}
              onChange={(e) => setNewSocial({ ...newSocial, url: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded"
            />
            <input
              type="url"
              placeholder="Icon/Image URL (optional)"
              value={newSocial.image_url}
              onChange={(e) => setNewSocial({ ...newSocial, image_url: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded"
            />
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={newSocial.is_public}
                onChange={(e) => setNewSocial({ ...newSocial, is_public: e.target.checked })}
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
        {socialAccounts?.map((social) => (
          <div key={social.id} className="p-3 border border-gray-200 rounded-lg">
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center gap-3 flex-1">
                {social.image_url ? (
                  <img 
                    src={social.image_url} 
                    alt="" 
                    className="w-6 h-6 rounded"
                  />
                ) : (
                  <div className="w-6 h-6 bg-gray-200 rounded flex items-center justify-center text-xs">
                    🔗
                  </div>
                )}
                <input
                  type="text"
                  value={social.name || ''}
                  onChange={(e) => handleUpdate(social.id, 'name', e.target.value)}
                  className="flex-1 p-1 border border-transparent hover:border-gray-300 rounded focus:border-blue-500 font-medium"
                  placeholder="Platform Name"
                />
              </div>
              <button
                onClick={() => handleDelete(social.id)}
                className="text-red-600 hover:text-red-800 text-sm ml-2"
              >
                Delete
              </button>
            </div>
            
            <input
              type="url"
              value={social.url || ''}
              onChange={(e) => handleUpdate(social.id, 'url', e.target.value)}
              className="w-full p-1 mb-2 text-sm border border-transparent hover:border-gray-300 rounded focus:border-blue-500"
              placeholder="Profile URL"
            />
            
            <input
              type="url"
              value={social.image_url || ''}
              onChange={(e) => handleUpdate(social.id, 'image_url', e.target.value)}
              className="w-full p-1 text-xs border border-transparent hover:border-gray-300 rounded focus:border-blue-500"
              placeholder="Icon URL"
            />
            
            <div className="flex items-center gap-2 mt-2">
              <input
                type="checkbox"
                checked={social.is_public || false}
                onChange={(e) => handleUpdate(social.id, 'is_public', e.target.checked)}
                className="rounded"
              />
              <label className="text-xs text-gray-600">Public</label>
            </div>
          </div>
        ))}
        
        {(!socialAccounts || socialAccounts.length === 0) && !isAdding && (
          <p className="text-gray-500 text-center py-4">No social accounts yet.</p>
        )}
      </div>
    </div>
  );
};

export default SocialManager;