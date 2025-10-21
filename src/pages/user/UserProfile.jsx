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

  // 🔹 Fetch user profile (only for form data)
  const fetchProfile = async () => {
    try {
      const res = await fetchWithAuth(
        `https://portbuild-api.srengchipor.dev/users/profile`
      );
      if (!res.ok) throw new Error("Failed to fetch profile");

      const data = await res.json();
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
      setError(err.message);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  // 🔹 Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const enableEditMode = () => setEditMode(true);

  // 🔹 Save profile info
  const handleSave = async () => {
    if (!user) return;
    setSaving(true);

    try {
      const res = await fetchWithAuth(
        `https://portbuild-api.srengchipor.dev/users/${user.id}`,
        {
          method: "PUT",
          body: JSON.stringify(formData),
        }
      );

      const result = await res.json();
      if (!res.ok) throw new Error(result.message || "Failed to update profile");

      setUser(result.data || formData);
      setEditMode(false);
      alert("Profile updated successfully!");
    } catch (err) {
      console.error(err);
      alert("Error saving profile");
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setEditMode(false);
    setFormData({ ...user });
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
        Loading...
      </div>
    );

  if (error)
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500 dark:text-red-400 bg-white dark:bg-gray-900">
        {error}
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-25">
      <div className="flex">
        {/* Sidebar - Now handles its own API calls */}
        <Sidebar />
        
        {/* Main Content */}
        <main className="flex-1 lg:ml-0 min-h-screen">
          <div className="p-4 sm:p-6 lg:p-8">
            <div className="max-w-4xl mx-auto">
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 sm:p-8">
                <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-gray-800 dark:text-white">
                  User Profile
                </h2>

                {/* Rest of your profile form remains the same */}
                <section className="mt-6">
                  <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-4">
                    Profile Info
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {["first_name", "last_name"].map((field) => (
                      <div key={field}>
                        <label className="text-gray-600 dark:text-gray-400 capitalize">
                          {field.replace("_", " ")}
                        </label>
                        <input
                          type="text"
                          name={field}
                          value={formData[field]}
                          onChange={handleChange}
                          onDoubleClick={enableEditMode}
                          readOnly={!editMode}
                          className={`w-full p-2 mt-1 rounded-lg border transition-colors ${
                            editMode
                              ? "border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                              : "border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white cursor-pointer"
                          }`}
                        />
                      </div>
                    ))}
                  </div>

                  <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-4 mt-8">
                    Account Customization
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-gray-600 dark:text-gray-400">Display Name</label>
                      <input
                        type="text"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        onDoubleClick={enableEditMode}
                        readOnly={!editMode}
                        className={`w-full p-2 mt-1 rounded-lg border transition-colors ${
                          editMode
                            ? "border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                            : "border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white cursor-pointer"
                        }`}
                      />
                    </div>
                    <div>
                      <label className="text-gray-600 dark:text-gray-400">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        readOnly
                        className="w-full p-2 mt-1 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="text-gray-600 dark:text-gray-400">Bio</label>
                      <textarea
                        name="about_me"
                        value={formData.about_me}
                        onChange={handleChange}
                        onDoubleClick={enableEditMode}
                        readOnly={!editMode}
                        rows={3}
                        className={`w-full p-2 mt-1 rounded-lg border transition-colors ${
                          editMode
                            ? "border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                            : "border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white cursor-pointer"
                        }`}
                      />
                    </div>
                  </div>

                  {editMode && (
                    <div className="mt-6 flex justify-end gap-3">
                      <button
                        onClick={handleCancel}
                        className="px-4 py-2 bg-gray-400 dark:bg-gray-600 text-white rounded-lg hover:bg-gray-500 dark:hover:bg-gray-500 transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handleSave}
                        disabled={saving}
                        className={`px-4 py-2 rounded-lg text-white transition-colors ${
                          saving 
                            ? "bg-blue-400 dark:bg-blue-500" 
                            : "bg-blue-600 dark:bg-blue-700 hover:bg-blue-700 dark:hover:bg-blue-600"
                        }`}
                      >
                        {saving ? "Saving..." : "Save"}
                      </button>
                    </div>
                  )}
                </section>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default UserProfile;