import React, { useState, useEffect } from "react";
import Sidebar from "../../components/sidebar/Sidebar";
import { fetchWithAuth } from "../../utils/fetchWithAuth";

const UserProfile = () => {
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [userFiles, setUserFiles] = useState([]);

  // 🔹 Fetch user profile
  const fetchProfile = async () => {
    try {
      console.log("🔄 Fetching user profile...");
      const res = await fetchWithAuth(
        `https://portbuild-api.srengchipor.dev/users/profile`
      );
      
      console.log("📊 Profile response status:", res.status);
      
      if (!res.ok) throw new Error("Failed to fetch profile");

      const data = await res.json();
      console.log("✅ Profile data received:", data);
      
      setUser(data.data);
      setFormData({
        first_name: data.data.first_name || "",
        last_name: data.data.last_name || "",
        username: data.data.username || "",
        email: data.data.email || "",
        about_me: data.data.about_me || "",
        profile: data.data.profile || "",
      });
    } catch (err) {
      console.error("❌ Profile fetch error:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Fetch user's uploaded files
  const fetchUserFiles = async () => {
    try {
      const res = await fetchWithAuth(
        `https://portbuild-api.srengchipor.dev/files/my-files`
      );
      if (!res.ok) throw new Error("Failed to fetch files");
      
      const data = await res.json();
      setUserFiles(data.files || data.data || []);
    } catch (err) {
      console.error("Error fetching files:", err);
    }
  };

  useEffect(() => {
    fetchProfile();
    fetchUserFiles();
  }, []);

  // 🔹 Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const enableEditMode = () => setEditMode(true);

  // 🔹 Upload profile picture
  const handleImageUpload = async (file) => {
    if (!file) return;
    
    const validImageTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml'];
    if (!validImageTypes.includes(file.type)) {
      alert('Please select a valid image file (JPEG, PNG, GIF, WebP, SVG)');
      return;
    }

    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      alert('File size must be less than 5MB');
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      
      console.log('📤 Uploading image file:', file.name, file.type, file.size);

      const res = await fetchWithAuth(
        `https://portbuild-api.srengchipor.dev/files/upload`,
        {
          method: 'POST',
          body: formData,
        }
      );

      console.log('📨 Upload response status:', res.status);
      
      if (!res.ok) {
        let errorDetail = '';
        try {
          const errorData = await res.json();
          errorDetail = errorData.message || JSON.stringify(errorData);
        } catch {
          errorDetail = await res.text();
        }
        console.error('❌ Upload error response:', errorDetail);
        throw new Error(`Upload failed: ${res.status} - ${errorDetail}`);
      }

      const result = await res.json();
      console.log('✅ Upload success:', result);
      
      const fileUrl = result.files?.[0]?.url;
      
      if (fileUrl) {
        console.log('🖼️ Updating profile with image URL:', fileUrl);
        
        const updateRes = await fetchWithAuth(
          `https://portbuild-api.srengchipor.dev/users/${user.id}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ profile: fileUrl }),
          }
        );

        console.log("🔄 Profile image update response:", updateRes.status);

        if (!updateRes.ok) {
          const errorData = await updateRes.json();
          throw new Error(errorData.message || 'Failed to update profile with new image');
        }

        const updateResult = await updateRes.json();
        console.log("✅ Profile image update success:", updateResult);
        
        setUser(updateResult.data);
        setFormData(prev => ({ ...prev, profile: fileUrl }));
        
        await fetchUserFiles();
        alert("Profile picture updated successfully!");
      } else {
        console.error('❌ No file URL found in response:', result);
        throw new Error('No file URL returned from upload');
      }
    } catch (err) {
      console.error('❌ Upload error:', err);
      alert(`Error uploading profile picture: ${err.message}`);
    } finally {
      setUploading(false);
    }
  };

  // 🔹 Handle file input change
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml'];
      const maxSize = 5 * 1024 * 1024;
      
      if (!validTypes.includes(file.type)) {
        alert('Please select a valid image file (JPEG, PNG, GIF, WebP, SVG)');
        return;
      }
      
      if (file.size > maxSize) {
        alert('File size must be less than 5MB');
        return;
      }
      
      handleImageUpload(file);
    }
  };

  // 🔹 Select existing image from uploaded files
  const handleSelectExistingImage = (fileUrl) => {
    if (!user) return;
    
    setUploading(true);
    const updateProfileWithImage = async () => {
      try {
        console.log("🔄 Setting profile image to:", fileUrl);
        
        const res = await fetchWithAuth(
          `https://portbuild-api.srengchipor.dev/users/${user.id}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ profile: fileUrl }),
          }
        );

        console.log("📊 Profile image update response status:", res.status);

        if (!res.ok) {
          const errorData = await res.json();
          throw new Error(errorData.message || 'Failed to update profile picture');
        }

        const result = await res.json();
        console.log("✅ Profile image update success:", result);
        
        setUser(result.data);
        setFormData(prev => ({ ...prev, profile: fileUrl }));
        alert("Profile picture updated successfully!");
      } catch (err) {
        console.error("❌ Profile image update error:", err);
        alert(`Error updating profile picture: ${err.message}`);
      } finally {
        setUploading(false);
      }
    };
    
    updateProfileWithImage();
  };

  // 🔹 Save profile info - FIXED: Remove email from update data
  const handleSave = async () => {
    if (!user) {
      alert("No user data available");
      return;
    }
    
    setSaving(true);
    console.log("🔄 Starting profile update...");
    console.log("📝 Original form data:", formData);
    console.log("👤 User ID:", user.id);

    try {
      // Prepare update data - ONLY include fields that are allowed to be updated
      // DO NOT include email as it causes conflicts
      const updateData = {
        first_name: formData.first_name,
        last_name: formData.last_name,
        username: formData.username,
        about_me: formData.about_me,
        // profile: formData.profile, // Only include if you want to update profile picture via text
      };

      console.log("📤 Sending PUT request with data:", updateData);

      const res = await fetchWithAuth(
        `https://portbuild-api.srengchipor.dev/users/${user.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updateData),
        }
      );

      console.log("📊 PUT response status:", res.status);

      let errorMessage = "Failed to update profile";
      
      if (!res.ok) {
        // Try to get detailed error message
        try {
          const errorData = await res.json();
          console.error("❌ API error response:", errorData);
          errorMessage = errorData.message || errorData.error || JSON.stringify(errorData);
        } catch (parseError) {
          console.error("❌ Error parsing error response:", parseError);
          errorMessage = `HTTP ${res.status}: ${res.statusText}`;
        }
        throw new Error(errorMessage);
      }

      const result = await res.json();
      console.log("✅ Update success response:", result);
      
      // Handle different possible response structures
      const updatedUser = result.data || result.user || result;
      console.log("✅ Updated user data:", updatedUser);
      
      setUser(updatedUser);
      setEditMode(false);
      alert("Profile updated successfully!");
      
    } catch (err) {
      console.error("❌ Update error details:", err);
      alert(`Error saving profile: ${err.message}`);
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setEditMode(false);
    setFormData({ 
      first_name: user.first_name || "",
      last_name: user.last_name || "",
      username: user.username || "",
      email: user.email || "",
      about_me: user.about_me || "",
      profile: user.profile || "",
    });
  };

  // Get user's uploaded images
  const userImages = userFiles.filter(file => 
    file.type?.startsWith('image/') || 
    file.url?.match(/\.(jpeg|jpg|png|gif|webp|svg)$/i) ||
    file.filename?.match(/\.(jpeg|jpg|png|gif|webp|svg)$/i)
  );

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 text-gray-900 dark:text-white">
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-lg">Loading your profile...</p>
        </div>
      </div>
    );

  if (error)
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500 dark:text-red-400 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-gray-900 dark:to-gray-800">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg text-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3 className="text-xl font-bold mt-4 mb-2 text-gray-800 dark:text-white">Error Loading Profile</h3>
          <p className="text-gray-600 dark:text-gray-300">{error}</p>
          <button 
            onClick={fetchProfile}
            className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 pt-25">
      <div className="flex">
        <Sidebar />
        
        <main className="flex-1 lg:ml-0 min-h-screen">
          <div className="p-4 sm:p-6 lg:p-8">
            <div className="max-w-5xl mx-auto">
              {/* Profile Header */}
              <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl shadow-xl p-6 sm:p-8 text-white mb-8">
                <div className="flex flex-col sm:flex-row items-center gap-6">
                  <div className="relative group">
                    <div className="relative w-24 h-24 rounded-full overflow-hidden border-4 border-white/30 group-hover:border-white/50 transition-all">
                      {formData.profile ? (
                        <img 
                          src={formData.profile} 
                          alt="Profile" 
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-white/20 flex items-center justify-center text-2xl font-bold">
                          {user?.first_name?.[0]}{user?.last_name?.[0]}
                        </div>
                      )}
                      
                      {/* Upload Overlay */}
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                        <label htmlFor="profile-upload" className="cursor-pointer">
                          {uploading ? (
                            <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                          )}
                        </label>
                        <input
                          id="profile-upload"
                          type="file"
                          accept="image/*"
                          onChange={handleFileChange}
                          className="hidden"
                        />
                      </div>
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-white flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                  <div className="text-center sm:text-left">
                    <h1 className="text-2xl sm:text-3xl font-bold">
                      {user?.first_name} {user?.last_name}
                    </h1>
                    <p className="text-indigo-100 mt-1">@{user?.username}</p>
                    <p className="mt-3 text-indigo-100 max-w-md">
                      {user?.about_me || "No bio added yet. Double-click any field to edit your profile."}
                    </p>
                  </div>
                  <div className="ml-auto hidden sm:block">
                    <button
                      onClick={editMode ? handleSave : enableEditMode}
                      disabled={saving}
                      className={`px-6 py-3 rounded-xl font-medium transition-all ${
                        editMode 
                          ? saving 
                            ? "bg-white/20 text-white" 
                            : "bg-white text-indigo-600 hover:bg-indigo-50"
                          : "bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm"
                      }`}
                    >
                      {editMode ? (saving ? "Saving..." : "Save Changes") : "Edit Profile"}
                    </button>
                  </div>
                </div>
                
                <div className="mt-6 sm:hidden flex justify-center">
                  <button
                    onClick={editMode ? handleSave : enableEditMode}
                    disabled={saving}
                    className={`px-6 py-3 rounded-xl font-medium transition-all w-full max-w-xs ${
                      editMode 
                        ? saving 
                          ? "bg-white/20 text-white" 
                          : "bg-white text-indigo-600 hover:bg-indigo-50"
                        : "bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm"
                    }`}
                  >
                    {editMode ? (saving ? "Saving..." : "Save Changes") : "Edit Profile"}
                  </button>
                </div>
              </div>

              {/* Profile Details */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700">
                      <h2 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-500" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                        </svg>
                        Personal Information
                      </h2>
                    </div>
                    <div className="p-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {["first_name", "last_name"].map((field) => (
                          <div key={field} className="space-y-2">
                            <label className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                              {field.replace("_", " ")}
                            </label>
                            <input
                              type="text"
                              name={field}
                              value={formData[field]}
                              onChange={handleChange}
                              onDoubleClick={enableEditMode}
                              readOnly={!editMode}
                              className={`w-full p-3 rounded-xl border-2 transition-all ${
                                editMode
                                  ? "border-indigo-300 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                                  : "border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600"
                              }`}
                            />
                          </div>
                        ))}
                        
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                            Username
                          </label>
                          <div className="relative">
                            <span className="absolute left-3 top-3 text-gray-400">@</span>
                            <input
                              type="text"
                              name="username"
                              value={formData.username}
                              onChange={handleChange}
                              onDoubleClick={enableEditMode}
                              readOnly={!editMode}
                              className={`w-full p-3 pl-8 rounded-xl border-2 transition-all ${
                                editMode
                                  ? "border-indigo-300 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                                  : "border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600"
                              }`}
                            />
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <label className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                            Email
                          </label>
                          <div className="relative">
                            <span className="absolute left-3 top-3 text-gray-400">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                              </svg>
                            </span>
                            <input
                              type="email"
                              name="email"
                              value={formData.email}
                              readOnly
                              className="w-full p-3 pl-10 rounded-xl border-2 border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white"
                            />
                          </div>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            Email cannot be changed
                          </p>
                        </div>
                      </div>
                      
                      <div className="mt-6 space-y-2">
                        <label className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide flex items-center gap-2">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                          </svg>
                          Bio
                        </label>
                        <textarea
                          name="about_me"
                          value={formData.about_me}
                          onChange={handleChange}
                          onDoubleClick={enableEditMode}
                          readOnly={!editMode}
                          rows={4}
                          placeholder="Tell us a little about yourself..."
                          className={`w-full p-3 rounded-xl border-2 transition-all ${
                            editMode
                              ? "border-indigo-300 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                              : "border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600"
                          }`}
                        />
                      </div>
                      
                      {editMode && (
                        <div className="mt-6 flex justify-end gap-3">
                          <button
                            onClick={handleCancel}
                            className="px-5 py-2.5 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white rounded-xl hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors font-medium"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={handleSave}
                            disabled={saving}
                            className={`px-5 py-2.5 rounded-xl text-white font-medium transition-colors ${
                              saving 
                                ? "bg-indigo-400 dark:bg-indigo-500" 
                                : "bg-indigo-600 dark:bg-indigo-700 hover:bg-indigo-700 dark:hover:bg-indigo-600"
                            }`}
                          >
                            {saving ? "Saving..." : "Save Changes"}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                
                {/* Stats & Actions Sidebar */}
                <div className="space-y-6">
                  {/* Profile Picture Card */}
                  <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
                    <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      Profile Picture
                    </h3>
                    
                    <div className="space-y-4">
                      {/* Upload New */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Upload New Picture
                        </label>
                        <label htmlFor="file-upload" className="cursor-pointer">
                          <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-4 text-center hover:border-indigo-400 transition-colors">
                            {uploading ? (
                              <div className="flex items-center justify-center gap-2">
                                <div className="w-5 h-5 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                                <span className="text-gray-600 dark:text-gray-400">Uploading...</span>
                              </div>
                            ) : (
                              <>
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mx-auto text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                                </svg>
                                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                                  Click to upload or drag and drop
                                </p>
                                <p className="text-xs text-gray-500 dark:text-gray-500">
                                  PNG, JPG, GIF up to 5MB
                                </p>
                              </>
                            )}
                          </div>
                        </label>
                        <input
                          id="file-upload"
                          type="file"
                          accept="image/*"
                          onChange={handleFileChange}
                          className="hidden"
                        />
                      </div>

                      {/* Existing Images */}
                      {userImages.length > 0 && (
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Your Uploaded Images
                          </label>
                          <div className="grid grid-cols-3 gap-2 max-h-40 overflow-y-auto">
                            {userImages.map((file, index) => (
                              <div 
                                key={index}
                                className={`aspect-square rounded-lg overflow-hidden cursor-pointer border-2 ${
                                  formData.profile === file.url 
                                    ? 'border-indigo-500' 
                                    : 'border-gray-200 dark:border-gray-600 hover:border-indigo-300'
                                }`}
                                onClick={() => handleSelectExistingImage(file.url)}
                              >
                                <img 
                                  src={file.url} 
                                  alt={`Upload ${index + 1}`}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {/* Account Status Card */}
                  <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
                    <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Account Status
                    </h3>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600 dark:text-gray-300">Verified</span>
                        <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">Yes</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600 dark:text-gray-300">Member since</span>
                        <span className="text-gray-800 dark:text-white font-medium">2023</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600 dark:text-gray-300">Profile complete</span>
                        <span className="text-gray-800 dark:text-white font-medium">85%</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Quick Actions Card */}
                  <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
                    <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4">Quick Actions</h3>
                    <div className="space-y-3">
                      <button className="w-full flex items-center gap-3 p-3 text-left rounded-xl bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-500" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                        </svg>
                        <span className="text-gray-700 dark:text-gray-200">Reset Password</span>
                      </button>
                      <button className="w-full flex items-center gap-3 p-3 text-left rounded-xl bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-500" viewBox="0 0 20 20" fill="currentColor">
                          <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                          <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                        </svg>
                        <span className="text-gray-700 dark:text-gray-200">Notification Settings</span>
                      </button>
                      <button className="w-full flex items-center gap-3 p-3 text-left rounded-xl bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-500" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                        </svg>
                        <span className="text-gray-700 dark:text-gray-200">Get Help</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default UserProfile;