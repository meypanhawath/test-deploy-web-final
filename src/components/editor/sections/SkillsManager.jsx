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
    { 
      name: 'GitHub', 
      url: 'https://github.com/', 
      logo_url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' 
    },
    { 
      name: 'LinkedIn', 
      url: 'https://linkedin.com/in/', 
      logo_url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg' 
    },
    { 
      name: 'Twitter', 
      url: 'https://twitter.com/', 
      logo_url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/twitter/twitter-original.svg' 
    },
    { 
      name: 'Instagram', 
      url: 'https://instagram.com/', 
      logo_url: 'https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png' 
    },
    { 
      name: 'Facebook', 
      url: 'https://facebook.com/', 
      logo_url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/facebook/facebook-original.svg' 
    },
    { 
      name: 'YouTube', 
      url: 'https://youtube.com/', 
      logo_url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/youtube/youtube-original.svg' 
    },
    { 
      name: 'Portfolio', 
      url: 'https://', 
      logo_url: 'https://cdn-icons-png.flaticon.com/512/1006/1006771.png' 
    },
    { 
      name: 'Discord', 
      url: 'https://discord.gg/', 
      logo_url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/discord/discord-original.svg' 
    },
    { 
      name: 'Telegram', 
      url: 'https://t.me/', 
      logo_url: 'https://cdn-icons-png.flaticon.com/512/2111/2111646.png' 
    },
    { 
      name: 'Reddit', 
      url: 'https://reddit.com/user/', 
      logo_url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/reddit/reddit-original.svg' 
    },
    { 
      name: 'Medium', 
      url: 'https://medium.com/@', 
      logo_url: 'https://cdn-icons-png.flaticon.com/512/2111/2111505.png' 
    },
    { 
      name: 'Dev.to', 
      url: 'https://dev.to/', 
      logo_url: 'https://res.cloudinary.com/practicaldev/image/fetch/s--WlYpQqOR--/c_fill,f_auto,fl_progressive,h_320,q_auto,w_320/https://dev-to-uploads.s3.amazonaws.com/uploads/organization/profile_image/1/0e6e6b02-537a-4172-bc7c-3e20945b0e61.png' 
    },
    { 
      name: 'Stack Overflow', 
      url: 'https://stackoverflow.com/users/', 
      logo_url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/stackoverflow/stackoverflow-original.svg' 
    },
    { 
      name: 'GitLab', 
      url: 'https://gitlab.com/', 
      logo_url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/gitlab/gitlab-original.svg' 
    },
    { 
      name: 'Behance', 
      url: 'https://behance.net/', 
      logo_url: 'https://cdn-icons-png.flaticon.com/512/733/733594.png' 
    },
    { 
      name: 'Dribbble', 
      url: 'https://dribbble.com/', 
      logo_url: 'https://cdn-icons-png.flaticon.com/512/733/733585.png' 
    },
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
      image_url: platform.logo_url,
    });
  };

  const handleLogoSelect = (logoUrl, platformName) => {
    setNewSocial({ 
      ...newSocial, 
      image_url: logoUrl,
      name: newSocial.name || platformName // Auto-fill name if empty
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
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-800">Social Links</h3>
        <button
          onClick={() => setIsAdding(true)}
          className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors cursor-pointer font-medium shadow-sm"
        >
          Add Social
        </button>
      </div>

      {isAdding && (
        <div className="mb-6 p-6 border border-gray-200 rounded-xl bg-white shadow-sm">
          <h4 className="font-semibold text-gray-800 mb-4">Add Social Account</h4>
          
          {/* Quick Select Platform Buttons with Real Logos */}
          <div className="mb-6">
            <p className="text-sm font-medium text-gray-700 mb-3">Quick Select Platform</p>
            <div className="grid grid-cols-4 gap-3">
              {commonPlatforms.map((platform) => (
                <button
                  key={platform.name}
                  onClick={() => handlePlatformSelect(platform)}
                  className={`flex flex-col items-center gap-2 p-3 border rounded-xl transition-all duration-200 group
                    ${newSocial.name === platform.name 
                      ? 'border-purple-500 bg-purple-50 ring-1 ring-purple-500' 
                      : 'border-gray-200 hover:border-purple-300 hover:bg-purple-25'}`}
                >
                  <div className="w-8 h-8 flex items-center justify-center">
                    <img 
                      src={platform.logo_url} 
                      alt={platform.name}
                      className="w-6 h-6 object-contain"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        const fallback = document.createElement('div');
                        fallback.className = 'w-6 h-6 bg-gray-200 rounded flex items-center justify-center text-xs';
                        fallback.textContent = platform.name.charAt(0);
                        e.target.parentNode.appendChild(fallback);
                      }}
                    />
                  </div>
                  <span className="text-xs text-gray-600 group-hover:text-purple-600 font-medium">
                    {platform.name}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {/* Platform Name Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Platform Name
              </label>
              <input
                type="text"
                placeholder="Enter platform name"
                value={newSocial.name}
                onChange={(e) => setNewSocial({ ...newSocial, name: e.target.value })}
                className="w-full px-4 py-3 text-sm border border-gray-300 rounded-xl
                         focus:ring-2 focus:ring-purple-500 focus:border-purple-500
                         transition-all duration-200 placeholder-gray-400
                         hover:border-gray-400 shadow-sm"
              />
            </div>

            {/* Profile URL Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Profile URL
              </label>
              <div className="relative group">
                <input
                  type="url"
                  placeholder="https://example.com/username"
                  value={newSocial.url}
                  onChange={(e) => setNewSocial({ ...newSocial, url: e.target.value })}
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

            {/* Enhanced Icon URL Input with Popular Logos */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Icon URL <span className="text-gray-400 text-xs">(optional)</span>
              </label>
              
              {/* Popular Logos Grid */}
              <div className="mb-4">
                <p className="text-xs text-gray-500 mb-3">Choose from popular platforms:</p>
                <div className="grid grid-cols-4 gap-2">
                  {commonPlatforms.map((platform, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => handleLogoSelect(platform.logo_url, platform.name)}
                      className={`p-2 border rounded-lg transition-all duration-200 flex flex-col items-center justify-center group
                        ${newSocial.image_url === platform.logo_url 
                          ? 'border-purple-500 bg-purple-50 ring-1 ring-purple-500' 
                          : 'border-gray-200 hover:border-purple-300 hover:bg-purple-25'}`}
                    >
                      <img 
                        src={platform.logo_url} 
                        alt={platform.name}
                        className="w-6 h-6 object-contain mb-1"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          const fallback = document.createElement('div');
                          fallback.className = 'w-6 h-6 bg-gray-200 rounded flex items-center justify-center text-xs font-medium';
                          fallback.textContent = platform.name.charAt(0);
                          e.target.parentNode.appendChild(fallback);
                        }}
                      />
                      <span className="text-xs text-gray-600 group-hover:text-purple-600 truncate w-full text-center">
                        {platform.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom URL Input */}
              <div className="relative group">
                <input
                  type="url"
                  placeholder="Or enter custom icon URL..."
                  value={newSocial.image_url}
                  onChange={(e) => setNewSocial({ ...newSocial, image_url: e.target.value })}
                  className="w-full px-4 py-3 text-sm border border-gray-300 rounded-xl
                           focus:ring-2 focus:ring-purple-500 focus:border-purple-500
                           transition-all duration-200 placeholder-gray-400
                           hover:border-gray-400 shadow-sm
                           pr-10"
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <svg className="w-4 h-4 text-gray-400 group-hover:text-purple-500 transition-colors" 
                       fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
              
              {/* Logo Preview */}
              {newSocial.image_url && (
                <div className="mt-3 flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-10 h-10 bg-white border rounded-lg flex items-center justify-center shadow-sm">
                    <img 
                      src={newSocial.image_url} 
                      alt="Icon preview" 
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
                      Icon preview available
                    </span>
                    <p className="text-xs text-gray-500 mt-1">
                      {commonPlatforms.find(platform => platform.logo_url === newSocial.image_url) 
                        ? `Selected: ${commonPlatforms.find(platform => platform.logo_url === newSocial.image_url).name}`
                        : 'Custom icon URL'
                      }
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setNewSocial({ ...newSocial, image_url: '' })}
                    className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              )}
            </div>

            {/* Public Checkbox */}
            <div className="flex items-center space-x-3 p-3 border border-gray-200 rounded-xl hover:border-gray-300 transition-colors">
              <input
                type="checkbox"
                checked={newSocial.is_public}
                onChange={(e) => setNewSocial({ ...newSocial, is_public: e.target.checked })}
                className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
              />
              <label className="text-sm font-medium text-gray-700">
                Make this link public
              </label>
            </div>

            {/* Buttons */}
            <div className="flex gap-3 pt-2">
              <button
                onClick={handleAdd}
                className="flex-1 px-4 py-3 bg-purple-600 text-white rounded-xl 
                         hover:bg-purple-700 focus:ring-2 focus:ring-purple-500 focus:ring-offset-2
                         transition-all duration-200 font-medium shadow-sm
                         flex items-center justify-center space-x-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Save Social</span>
              </button>
              <button
                onClick={() => setIsAdding(false)}
                className="flex-1 px-4 py-3 bg-white text-gray-700 border border-gray-300 rounded-xl 
                         hover:bg-gray-50 hover:border-gray-400 focus:ring-2 focus:ring-gray-500 focus:ring-offset-2
                         transition-all duration-200 font-medium shadow-sm"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {socialAccounts?.map((social) => (
          <div key={social.id} className="p-6 border border-gray-200 rounded-xl hover:border-gray-300 transition-colors bg-white shadow-sm">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3 flex-1">
                {/* Social Icon */}
                {social.image_url ? (
                  <div className="flex-shrink-0 w-10 h-10 bg-gray-100 rounded-xl border flex items-center justify-center shadow-sm">
                    <img 
                      src={social.image_url} 
                      alt={social.name} 
                      className="w-6 h-6 object-contain"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'block';
                      }}
                    />
                    <div className="w-6 h-6 bg-gray-200 rounded flex items-center justify-center text-xs font-medium hidden">
                      {social.name?.charAt(0) || '?'}
                    </div>
                  </div>
                ) : (
                  <div className="flex-shrink-0 w-10 h-10 bg-gray-100 rounded-xl border flex items-center justify-center shadow-sm">
                    <div className="w-6 h-6 bg-gray-200 rounded flex items-center justify-center text-xs font-medium">
                      {social.name?.charAt(0) || '?'}
                    </div>
                  </div>
                )}
                
                {/* Platform Name Input */}
                <input
                  type="text"
                  value={social.name || ''}
                  onChange={(e) => handleUpdate(social.id, 'name', e.target.value)}
                  className="flex-1 px-3 py-2 text-lg font-semibold border border-transparent hover:border-gray-300 rounded-lg 
                           focus:border-purple-500 focus:ring-1 focus:ring-purple-500
                           transition-all duration-200 bg-transparent"
                  placeholder="Platform Name"
                />
              </div>
              
              {/* Delete Button */}
              <button
                onClick={() => handleDelete(social.id)}
                className="ml-4 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200 flex-shrink-0"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
            
            {/* Profile URL Input */}
            <div className="mb-4">
              <label className="block text-xs font-medium text-gray-600 mb-2">
                Profile URL
              </label>
              <div className="relative group">
                <input
                  type="url"
                  value={social.url || ''}
                  onChange={(e) => handleUpdate(social.id, 'url', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg
                           focus:ring-1 focus:ring-purple-500 focus:border-purple-500
                           transition-all duration-200 placeholder-gray-400
                           hover:border-gray-400
                           pr-8"
                  placeholder="https://example.com/username"
                />
                <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
                  <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                          d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Icon URL Input */}
            <div className="mb-4">
              <label className="block text-xs font-medium text-gray-600 mb-2">
                Icon URL
              </label>
              <div className="relative group">
                <input
                  type="url"
                  value={social.image_url || ''}
                  onChange={(e) => handleUpdate(social.id, 'image_url', e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg
                           focus:ring-1 focus:ring-purple-500 focus:border-purple-500
                           transition-all duration-200 placeholder-gray-400
                           hover:border-gray-400
                           pr-8"
                  placeholder="https://example.com/icon.png"
                />
                <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
                  <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Public Checkbox */}
            <div className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors">
              <input
                type="checkbox"
                checked={social.is_public || false}
                onChange={(e) => handleUpdate(social.id, 'is_public', e.target.checked)}
                className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
              />
              <label className="text-sm font-medium text-gray-700">
                Public
              </label>
            </div>
          </div>
        ))}
        
        {(!socialAccounts || socialAccounts.length === 0) && !isAdding && (
          <div className="text-center py-8 border-2 border-dashed border-gray-300 rounded-xl bg-gray-50">
            <svg className="w-12 h-12 text-gray-400 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <p className="text-gray-500">No social accounts yet.</p>
            <p className="text-sm text-gray-400 mt-1">Click "Add Social" to get started</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SocialManager;