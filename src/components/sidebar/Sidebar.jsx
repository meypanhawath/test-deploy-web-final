import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { fetchWithAuth } from "../../utils/fetchWithAuth";

// Import proper icons
import { 
  FiLayout, 
  FiSettings, 
  FiFileText, 
  FiImage,
  FiHelpCircle,
  FiLogOut,
  FiUser,
  FiEdit,
  FiUpload,
  FiX
} from "react-icons/fi";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [profilePicture, setProfilePicture] = useState(null);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { path: "/user/dashboard", label: "Dashboard", icon: <FiLayout className="w-5 h-5" /> },
    { path: "/user/profile", label: "Account Setting", icon: <FiSettings className="w-5 h-5" /> },
    { path: "/drafts", label: "Draft", icon: <FiFileText className="w-5 h-5" /> },
    { path: "/assets", label: "Asset", icon: <FiImage className="w-5 h-5" /> },
  ];

  // 🔹 Fetch user profile
  const fetchUserProfile = async () => {
    try {
      const res = await fetchWithAuth(
        `https://portbuild-api.srengchipor.dev/users/profile`
      );
      
      if (!res.ok) {
        if (res.status === 401) return;
        throw new Error("Failed to fetch user profile");
      }

      const data = await res.json();
      setUser(data.data);
      
      // If user has a profile picture URL, use it directly
      if (data.data.profile) {
        setProfilePicture(data.data.profile);
      }
    } catch (err) {
      console.error("Error fetching user profile:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserProfile();
  }, []);

  const isActive = (path) => location.pathname === path;

  // 🔹 Handle profile picture upload
  const handleProfilePictureUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    console.log('=== SIDEBAR UPLOAD STARTED ===');
    console.log('File:', file.name, file.type, file.size);
    console.log('User:', user);
    console.log('User ID:', user?.id);

    // Validate file type and size
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file (JPEG, PNG, etc.)');
      return;
    }

    if (file.size > 5 * 1024 * 1024) { // 5MB limit
      alert('Image size should be less than 5MB');
      return;
    }

    // Check if user data is available
    if (!user || !user.id) {
      console.error('❌ User data not available:', user);
      alert('User information not loaded. Please refresh the page.');
      return;
    }

    setUploading(true);

    try {
      // Create FormData for file upload
      const formData = new FormData();
      formData.append('file', file);
      
      // Upload file to /files/upload
      const uploadRes = await fetchWithAuth(
        `https://portbuild-api.srengchipor.dev/files/upload`,
        {
          method: 'POST',
          body: formData,
        }
      );

      if (!uploadRes.ok) {
        const errorData = await uploadRes.json();
        throw new Error(errorData.message || 'Failed to upload file');
      }

      const uploadResult = await uploadRes.json();
      console.log('=== UPLOAD RESPONSE ===');
      console.log('Full response:', uploadResult);
      console.log('Files array:', uploadResult.files);
      console.log('First file:', uploadResult.files?.[0]);
      console.log('URL:', uploadResult.files?.[0]?.url);
      
      // Get the file URL instead of file ID
      const fileUrl = uploadResult.files?.[0]?.url;
      
      if (!fileUrl) {
        console.error('❌ No file URL found in upload result:', uploadResult);
        throw new Error('No file URL returned from upload');
      }

      // Now update user profile with the new file URL
      const updateRes = await fetchWithAuth(
        `https://portbuild-api.srengchipor.dev/users/${user.id}`,
        {
          method: "PUT",
          body: JSON.stringify({
            profile: fileUrl, // Use 'profile' field
            // Include other fields to avoid overwriting
            first_name: user.first_name,
            last_name: user.last_name,
            username: user.username,
            email: user.email
          }),
        }
      );

      if (!updateRes.ok) {
        throw new Error('Failed to update user profile with new picture');
      }

      const updateResult = await updateRes.json();
      
      // Update local state
      setUser(updateResult.data);
      
      // Set the new profile picture URL directly
      setProfilePicture(fileUrl);
      
      alert('Profile picture updated successfully!');
    } catch (error) {
      console.log('=== UPLOAD ERROR ===');
      console.error('Full error:', error);
      console.error('Error uploading profile picture:', error);
      alert(`Error uploading profile picture: ${error.message}`);
    } finally {
      setUploading(false);
      // Reset file input
      event.target.value = '';
    }
  };

  // 🔹 Show logout confirmation modal
  const handleLogoutClick = () => {
    setShowLogoutModal(true);
  };

  // 🔹 Cancel logout
  const handleCancelLogout = () => {
    setShowLogoutModal(false);
  };

  // 🔹 Confirm and execute logout
  const handleConfirmLogout = () => {
    // Clear all authentication data
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");
    
    // Close modal and sidebar
    setShowLogoutModal(false);
    setIsOpen(false);
    
    // Navigate to login page
    navigate("/auth/login");
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-3 bg-blue-600 text-white rounded-lg shadow-lg hover:bg-blue-700 transition-colors"
      >
        {isOpen ? "✕" : "☰"}
      </button>

      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Logout Confirmation Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg max-w-md w-full p-6 animate-in fade-in duration-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Confirm Logout
              </h3>
              <button
                onClick={handleCancelLogout}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>
            
            <div className="mb-6">
              <p className="text-gray-600 dark:text-gray-400">
                Are you sure you want to log out? You'll need to sign in again to access your account.
              </p>
            </div>
            
            <div className="flex gap-3 justify-end">
              <button
                onClick={handleCancelLogout}
                className="px-4 py-2 text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmLogout}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors flex items-center gap-2"
              >
                <FiLogOut className="w-4 h-4" />
                Log Out
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:static top-0 left-0 h-full w-80 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700
        transform transition-transform duration-300 ease-in-out z-40
        ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
      `}>
        <div className="h-full flex flex-col">
          {/* User Profile Section - Big Profile Picture */}
          <div className="p-8 border-b border-gray-200 dark:border-gray-700">
            <div className="flex flex-col items-center text-center">
              {/* Profile Picture with Upload */}
              <div className="relative group mb-4">
                {loading ? (
                  <div className="w-32 h-32 bg-gray-300 dark:bg-gray-600 rounded-full animate-pulse"></div>
                ) : (
                  <>
                    <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-3xl font-bold relative overflow-hidden border-4 border-white dark:border-gray-800 shadow-lg">
                      {profilePicture ? (
                        <img 
                          src={profilePicture} 
                          alt="Profile" 
                          className="w-full h-full object-cover rounded-full"
                          onError={(e) => {
                            // If image fails to load, show initial
                            e.target.style.display = 'none';
                          }}
                        />
                      ) : (
                        <FiUser className="w-12 h-12" />
                      )}
                      
                      {!profilePicture && user?.first_name && (
                        <span className="absolute">
                          {user.first_name.charAt(0)}{user.last_name?.charAt(0)}
                        </span>
                      )}
                      {!profilePicture && !user?.first_name && user?.username && (
                        <span className="absolute">
                          {user.username.charAt(0).toUpperCase()}
                        </span>
                      )}
                    </div>
                    
                    {/* Upload Overlay */}
                    <label 
                      htmlFor="profile-upload"
                      className="absolute inset-0 bg-black bg-opacity-60 rounded-full flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                    >
                      <FiUpload className="w-6 h-6 text-white mb-1" />
                      <span className="text-white text-xs font-medium">Change Photo</span>
                      <input
                        id="profile-upload"
                        type="file"
                        accept="image/*"
                        onChange={handleProfilePictureUpload}
                        className="hidden"
                        disabled={uploading}
                      />
                    </label>
                    
                    {uploading && (
                      <div className="absolute inset-0 bg-black bg-opacity-70 rounded-full flex items-center justify-center">
                        <div className="text-white text-center">
                          <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
                          <span className="text-xs">Uploading...</span>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>

              {/* User Name */}
              {loading ? (
                <div className="space-y-2 w-full">
                  <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded animate-pulse mx-auto w-32"></div>
                  <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded animate-pulse mx-auto w-24"></div>
                </div>
              ) : (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {user?.first_name && user?.last_name 
                      ? `${user.first_name} ${user.last_name}`
                      : user?.username || "User"
                    }
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {user?.email || "user@example.com"}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Navigation Menu */}
          <nav className="flex-1 p-6">
            <ul className="space-y-2">
              {menuItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`
                      flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200
                      ${
                        isActive(item.path)
                          ? "bg-blue-50 dark:bg-blue-900/20 text-primary dark:text-blue-400 font-semibold border-r-2 border-primary"
                          : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50 hover:text-gray-900 dark:hover:text-white"
                      }
                    `}
                  >
                    {item.icon}
                    <span className="font-medium">{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Bottom Actions */}
          <div className="p-6 border-t border-gray-200 dark:border-gray-700">
            <button
              onClick={handleLogoutClick}
              className="w-full flex items-center gap-3 px-4 py-3 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
            >
              <FiLogOut className="w-5 h-5" />
              <span className="font-medium">Log Out</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;