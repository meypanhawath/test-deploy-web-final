import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

// ✅ Sidebar Component
const Sidebar = ({ darkMode, toggleDarkMode }) => (
  <div className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 p-6 flex flex-col">
    <div className="flex flex-col items-center text-center mb-8">
      <img
        src="https://png.pngtree.com/png-vector/20231019/ourmid/pngtree-user-profile-avatar-png-image_10211467.png"
        alt="Profile"
        className="w-20 h-20 rounded-full shadow-md mb-3 border border-gray-200 dark:border-gray-600"
      />
      <h2 className="text-xl font-bold text-gray-900 dark:text-white">Theoun</h2>
      <span className="text-base text-gray-600 dark:text-gray-400">Seyha</span>
    </div>

    <nav className="space-y-1 mb-8">
      <Link
        to="/user/dashboard"
        className="block w-full text-left px-4 py-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 text-sm font-medium transition-colors"
      >
        Dashboard
      </Link>
      <Link
        to="/user/domain"
        className="block w-full text-left px-4 py-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 text-sm font-medium transition-colors"
      >
        Domain
      </Link>
      <Link
        to="/user/profile"
        className="block w-full text-left px-4 py-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 text-sm font-medium transition-colors"
      >
        Account Setting
      </Link>
      <Link
        to="/user/draft"
        className="block w-full text-left px-4 py-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 text-sm font-medium transition-colors"
      >
        Draft
      </Link>
      <Link
        to="/user/asset"
        className="block w-full text-left px-4 py-2 rounded-lg bg-gray-900 dark:bg-gray-700 text-white dark:text-gray-100 text-sm font-medium transition-colors"
      >
        Asset
      </Link>
    </nav>

    {/* Dark Mode Toggle */}
    <div className="mb-4">
      <button
        onClick={toggleDarkMode}
        className="flex items-center justify-between w-full px-4 py-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
      >
        <span className="text-sm font-medium">
          {darkMode ? 'Light Mode' : 'Dark Mode'}
        </span>
        {darkMode ? (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
          </svg>
        ) : (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
          </svg>
        )}
      </button>
    </div>

    <div className="mt-auto pt-4 border-t border-gray-200 dark:border-gray-700">
      <button
        onClick={() => {
          localStorage.removeItem("token");
          window.location.href = "/auth/login";
        }}
        className="flex items-center w-full px-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg text-gray-700 dark:text-gray-300 font-medium text-sm transition-colors"
      >
        Logout
        <svg
          className="w-4 h-4 ml-2"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
          />
        </svg>
      </button>
    </div>
  </div>
);

// ✅ Upload Section Component
const UploadSection = ({ onFileUpload, uploading, uploadError, darkMode }) => (
  <div className="mb-8">
    <label
      htmlFor="file-upload"
      className="inline-flex items-center gap-2 px-6 py-3 bg-purple-600 dark:bg-purple-700 text-white rounded-lg hover:bg-purple-700 dark:hover:bg-purple-600 cursor-pointer transition-colors font-medium"
    >
      <span>📤</span>
      <span>{uploading ? "Uploading..." : "Upload Files"}</span>
      <input
        id="file-upload"
        type="file"
        multiple
        accept="image/*"
        onChange={onFileUpload}
        disabled={uploading}
        className="hidden"
      />
    </label>
    {uploadError && (
      <div className="mt-2 text-red-500 dark:text-red-400 text-sm">{uploadError}</div>
    )}
    {uploading && (
      <div className="mt-2 text-purple-600 dark:text-purple-400 text-sm">Uploading files...</div>
    )}
  </div>
);

// ✅ Asset Library Component
const AssetLibrary = ({ darkMode }) => (
  <div className="w-56">
    <h3 className="font-semibold text-lg mb-4 text-gray-900 dark:text-white">Asset Library</h3>
    <div className="mb-2 flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 px-3 py-2 rounded-lg cursor-pointer transition-colors">
      <span>🗂️</span>
      <span>Files</span>
    </div>
    <div className="mb-2 flex items-center gap-2 text-gray-400 dark:text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-700 px-3 py-2 rounded-lg cursor-pointer transition-colors">
      <span>🗑️</span>
      <span>Trash</span>
      <span className="ml-auto bg-gray-200 dark:bg-gray-700 rounded px-2 text-xs text-gray-700 dark:text-gray-300">1</span>
    </div>
  </div>
);

// ✅ File Table Component
const FileTable = ({ files, loading, error, darkMode }) => {
  if (loading) {
    return (
      <div className="flex justify-center items-center h-40">
        <div className="w-10 h-10 border-4 border-purple-500 dark:border-purple-400 border-t-transparent rounded-full animate-spin"></div>
        <span className="ml-4 text-gray-500 dark:text-gray-400">Loading files...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-red-500 dark:text-red-400 text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
        {error}
      </div>
    );
  }

  if (files.length === 0) {
    return (
      <div className="text-center text-gray-500 dark:text-gray-400 p-8 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
        No files found. Upload some files to get started.
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
      <table className="w-full text-left">
        <thead className="bg-gray-50 dark:bg-gray-700">
          <tr className="text-gray-500 dark:text-gray-400 text-xs uppercase">
            <th className="font-medium px-6 py-3">Name</th>
            <th className="font-medium px-6 py-3">File Type</th>
            <th className="font-medium px-6 py-3">Preview</th>
            <th className="font-medium px-6 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
          {files.map((file, index) => (
            <FileTableRow key={index} file={file} darkMode={darkMode} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

// ✅ File Table Row Component
const FileTableRow = ({ file, darkMode }) => (
  <tr className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
    <td className="px-6 py-4 text-gray-900 dark:text-white font-medium">{file.filename}</td>
    <td className="px-6 py-4 text-gray-600 dark:text-gray-300">
      {file.filename.split(".").pop().toUpperCase()}
    </td>
    <td className="px-6 py-4">
      <img
        src={file.url}
        alt={file.filename}
        className="w-14 h-14 object-cover rounded border border-gray-200 dark:border-gray-600"
      />
    </td>
    <td className="px-6 py-4 text-right">
      <a
        href={file.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 hover:underline text-sm font-medium"
      >
        View
      </a>
    </td>
  </tr>
);

// ✅ Main Component
const Asset = () => {
  const navigate = useNavigate();
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  // Check for dark mode preference on component mount
  useEffect(() => {
    const isDark = localStorage.getItem('darkMode') === 'true';
    setDarkMode(isDark);
    if (isDark) {
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    localStorage.setItem('darkMode', newDarkMode.toString());
    
    if (newDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  useEffect(() => {
    fetchFiles();
  }, []);

  // ✅ FETCH FILES from API
  const fetchFiles = async () => {
    setLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(
        "https://portbuild-api.srengchipor.dev/files",
        {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        }
      );

      const text = await response.text();
      console.log("📦 Raw response:", text);

      let data;
      try {
        data = JSON.parse(text);
      } catch {
        setError("Invalid JSON response from server");
        setLoading(false);
        return;
      }

      if (!response.ok) {
        setError(data?.message || "Failed to fetch files");
        setLoading(false);
        return;
      }

      const fileList = data.files || [];
      setFiles(Array.isArray(fileList) ? fileList : []);
    } catch (err) {
      console.error("❌ Fetch error:", err);
      setError(err.message || "Something went wrong while fetching files");
    } finally {
      setLoading(false);
    }
  };

  // ✅ UPLOAD FILES to API
  const handleFileUpload = async (event) => {
    const selectedFiles = event.target.files;
    if (!selectedFiles || selectedFiles.length === 0) return;

    setUploading(true);
    setUploadError("");

    try {
      const token = localStorage.getItem("token");
      const formData = new FormData();

      for (let i = 0; i < selectedFiles.length; i++) {
        formData.append("files", selectedFiles[i]);
      }

      const response = await fetch(
        "https://portbuild-api.srengchipor.dev/files/upload",
        {
          method: "POST",
          headers: token ? { Authorization: `Bearer ${token}` } : {},
          body: formData,
        }
      );

      const text = await response.text();
      console.log("📤 Raw upload response:", text);

      let data;
      try {
        data = JSON.parse(text);
      } catch {
        setUploadError("Invalid JSON response from upload endpoint");
        setUploading(false);
        return;
      }

      if (!response.ok) {
        setUploadError(data?.message || "Failed to upload files");
        return;
      }

      console.log("✅ Upload successful:", data);
      await fetchFiles();
      event.target.value = "";
    } catch (err) {
      console.error("❌ Upload error:", err);
      setUploadError(err.message || "Something went wrong while uploading");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-50 to-slate-100 dark:from-gray-900 dark:to-gray-800 p-8">
      <div className="max-w-7xl w-full bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden flex border border-gray-200 dark:border-gray-700">
        <Sidebar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

        {/* Main Content */}
        <div className="flex-1 p-8 bg-gray-50 dark:bg-gray-900">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">Asset</h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm">Upload your asset here</p>
          </div>

          <UploadSection
            onFileUpload={handleFileUpload}
            uploading={uploading}
            uploadError={uploadError}
            darkMode={darkMode}
          />

          <div className="flex gap-6">
            <AssetLibrary darkMode={darkMode} />
            
            <div className="flex-1">
              <FileTable files={files} loading={loading} error={error} darkMode={darkMode} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Asset;