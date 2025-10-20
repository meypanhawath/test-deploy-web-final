import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Sidebar = () => {
  const [user, setUser] = useState({
    first_name: '',
    last_name: '',
    profile: ''
  });
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch user profile data
  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem('token'); // Assuming you store JWT token
        const response = await fetch('https://portbuild-api.srengchipor.dev/users/profile', {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });

        if (!response.ok) {
          throw new Error('Failed to fetch user profile');
        }

        const userData = await response.json();
        setUser({
          first_name: userData.first_name || '',
          last_name: userData.last_name || '',
          profile: userData.profile || ''
        });
      } catch (err) {
        setError('Failed to load user profile');
        console.error('Error fetching user profile:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchUserProfile();
  }, []);

  // Handle image upload
  const handleImageUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError('Image size should be less than 5MB');
      return;
    }

    try {
      setUploading(true);
      setError('');

      const formData = new FormData();
      formData.append('file', file);

      const token = localStorage.getItem('token');
      const uploadResponse = await fetch('https://portbuild-api.srengchipor.dev/files/upload', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        body: formData,
      });

      if (!uploadResponse.ok) {
        throw new Error('Upload failed');
      }

      const uploadData = await uploadResponse.json();
      
      // Update user profile with new image
      const updateResponse = await fetch('https://portbuild-api.srengchipor.dev/users/profile', {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          profile: uploadData.fileUrl || uploadData.url // Adjust based on API response
        }),
      });

      if (!updateResponse.ok) {
        throw new Error('Failed to update profile');
      }

      // Update local state
      setUser(prev => ({
        ...prev,
        profile: uploadData.fileUrl || uploadData.url
      }));

    } catch (err) {
      setError('Failed to upload image');
      console.error('Error uploading image:', err);
    } finally {
      setUploading(false);
    }
  };

  const menuItems = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Domain", path: "/dashboard/domain" },
    { name: "Account Setting", path: "/dashboard/account" },
    { name: "Draft", path: "/dashboard/draft" },
    { name: "Asset", path: "/dashboard/asset" }
  ];

  const getDefaultProfileImage = () => {
    return "https://png.pngtree.com/png-vector/20231019/ourmid/pngtree-user-profile-avatar-png-image_10211467.png";
  };

  if (loading) {
    return (
      <aside className="w-full lg:w-72 bg-white border border-gray-200 rounded-lg p-6 flex flex-col items-center">
        <div className="animate-pulse w-full">
          <div className="flex flex-col items-center text-center mb-8">
            <div className="w-28 h-28 sm:w-32 sm:h-32 bg-gray-300 rounded-full mb-3"></div>
            <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
            <div className="h-4 bg-gray-300 rounded w-1/2"></div>
          </div>
          <div className="space-y-2">
            {[1, 2, 3, 4, 5].map((item) => (
              <div key={item} className="h-10 bg-gray-300 rounded-lg"></div>
            ))}
          </div>
        </div>
      </aside>
    );
  }

  return (
    <aside className="w-full lg:w-72 bg-white border border-gray-200 rounded-lg p-4 sm:p-6 flex flex-col items-center">
      {error && (
        <div className="w-full mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
          {error}
        </div>
      )}
      
      <div className="flex flex-col items-center text-center mb-6 sm:mb-8 w-full">
        <div className="relative">
          <img
            src={user.profile || getDefaultProfileImage()}
            alt="Profile"
            className="w-20 h-20 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-full shadow-md mb-3 object-cover border-2 border-gray-200"
            onError={(e) => {
              e.target.src = getDefaultProfileImage();
            }}
          />
          {uploading && (
            <div className="absolute inset-0 bg-black bg-opacity-50 rounded-full flex items-center justify-center">
              <div className="text-white text-xs">Uploading...</div>
            </div>
          )}
        </div>
        
        <label className="cursor-pointer text-sm text-blue-600 hover:underline mb-2 sm:mb-0">
          Change Picture
          <input 
            type="file" 
            accept="image/*" 
            onChange={handleImageUpload} 
            className="hidden" 
            disabled={uploading}
          />
        </label>
        
        <h2 className="text-lg sm:text-xl font-bold text-gray-900 mt-3 sm:mt-4 truncate max-w-full px-2">
          {user.first_name} {user.last_name}
        </h2>
      </div>

      <nav className="w-full space-y-1 sm:space-y-2">
        {menuItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={`
              block w-full text-left px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg transition-all duration-200 font-medium text-sm
              ${window.location.pathname === item.path 
                ? 'bg-gray-900 text-white' 
                : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white'
              }
            `}
          >
            {item.name}
          </Link>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;