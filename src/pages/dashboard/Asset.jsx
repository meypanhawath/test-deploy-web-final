import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Asset = () => {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");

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

      // Append all selected files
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

      // ✅ Refresh file list after successful upload
      await fetchFiles();

      // ✅ Clear file input
      event.target.value = "";
    } catch (err) {
      console.error("❌ Upload error:", err);
      setUploadError(err.message || "Something went wrong while uploading");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fd] p-8">
      <div className="max-w-7xl mx-auto bg-white rounded-3xl shadow-sm overflow-hidden flex">
        {/* Sidebar */}
        <div className="w-72 bg-white border-r border-gray-200 p-8 flex flex-col">
          <div className="flex flex-col items-center text-center mb-12">
            <img
              src="https://png.pngtree.com/png-vector/20231019/ourmid/pngtree-user-profile-avatar-png-image_10211467.png"
              alt="Profile"
              className="w-28 h-28 rounded-full shadow-md mb-4"
            />
            <h2 className="text-2xl font-bold text-gray-900">Theoun</h2>
            <span className="text-lg text-gray-700">Seyha</span>
          </div>

          <nav className="space-y-2 mb-8">
            <Link
              to="/dashboard"
              className="block w-full text-left px-4 py-2.5 rounded-lg text-gray-700 hover:bg-gray-100 text-sm font-medium"
            >
              Dashboard
            </Link>
            <Link
              to="/dashboard/domain"
              className="block w-full text-left px-4 py-2.5 rounded-lg text-gray-700 hover:bg-gray-100 text-sm font-medium"
            >
              Domain
            </Link>
            <Link
              to="/user/profile"
              className="block w-full text-left px-4 py-2.5 rounded-lg text-gray-700 hover:bg-gray-100 text-sm font-medium"
            >
              Account Setting
            </Link>
            <Link
              to="/dashboard/draft"
              className="block w-full text-left px-4 py-2.5 rounded-lg text-gray-700 hover:bg-gray-100 text-sm font-medium"
            >
              Draft
            </Link>
            <Link
              to="/dashboard/asset"
              className="block w-full text-left px-4 py-2.5 rounded-lg bg-gray-900 text-white text-sm font-medium"
            >
              Asset
            </Link>
          </nav>

          <div className="mt-auto pt-12">
            <button className="flex items-center w-full px-4 py-2.5 hover:bg-gray-100 rounded-lg text-gray-700 font-medium text-sm">
              Logout <span className="ml-2">↩</span>
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-12">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-1">Asset</h1>
            <p className="text-gray-500 text-sm">Upload your asset here</p>
          </div>

          {/* Upload Section */}
          <div className="mb-8">
            <label
              htmlFor="file-upload"
              className="inline-flex items-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 cursor-pointer transition-colors font-medium"
            >
              <span>📤</span>
              <span>{uploading ? "Uploading..." : "Upload Files"}</span>
              <input
                id="file-upload"
                type="file"
                multiple
                accept="image/*"
                onChange={handleFileUpload}
                disabled={uploading}
                className="hidden"
              />
            </label>
            {uploadError && (
              <div className="mt-2 text-red-500 text-sm">{uploadError}</div>
            )}
            {uploading && (
              <div className="mt-2 text-purple-600 text-sm">
                Uploading files...
              </div>
            )}
          </div>

          <div className="flex gap-8">
            {/* Asset Library Sidebar */}
            <div className="w-56">
              <h3 className="font-semibold text-lg mb-4">Asset Library</h3>
              <div className="mb-2 flex items-center gap-2 text-gray-700">
                <span>🗂️</span>
                <span>Files</span>
              </div>
              <div className="mb-2 flex items-center gap-2 text-gray-400">
                <span>🗑️</span>
                <span>Trash</span>
                <span className="ml-auto bg-gray-200 rounded px-2 text-xs">
                  1
                </span>
              </div>
            </div>

            {/* File Table */}
            <div className="flex-1">
              {loading ? (
                <div className="flex justify-center items-center h-40">
                  <div className="w-10 h-10 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
                  <span className="ml-4 text-gray-500">Loading files...</span>
                </div>
              ) : error ? (
                <div className="text-red-500 text-center">{error}</div>
              ) : files.length === 0 ? (
                <div className="text-center text-gray-500">No files found.</div>
              ) : (
                <table className="w-full text-left border-separate border-spacing-y-2">
                  <thead>
                    <tr className="text-gray-500 text-xs uppercase">
                      <th className="font-medium px-2 py-2">Name</th>
                      <th className="font-medium px-2 py-2">File Type</th>
                      <th className="font-medium px-2 py-2">Preview</th>
                      <th className="font-medium px-2 py-2"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {files.map((file, index) => (
                      <tr
                        key={index}
                        className="bg-white rounded-lg shadow border"
                      >
                        <td className="px-2 py-2">{file.filename}</td>
                        <td className="px-2 py-2">
                          {file.filename.split(".").pop().toUpperCase()}
                        </td>
                        <td className="px-2 py-2">
                          <img
                            src={file.url}
                            alt={file.filename}
                            className="w-14 h-14 object-cover rounded"
                          />
                        </td>
                        <td className="px-2 py-2 text-right">
                          <a
                            href={file.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-purple-600 hover:underline text-sm"
                          >
                            View
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Asset;