import { fetchWithAuth } from '../utils/fetchWithAuth';

const BASE_URL = import.meta.env.VITE_BASE_URL;

console.log('🌐 API Base URL:', BASE_URL);

export const portfolioAPI = {
  // Get full portfolio data
  getPortfolio: () => 
    fetchWithAuth(`${BASE_URL}/porfolios/me`),

  // Education endpoints
  createEducation: (data) =>
    fetchWithAuth(`${BASE_URL}/educations`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updateEducation: (id, data) =>
    fetchWithAuth(`${BASE_URL}/educations/me/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  deleteEducation: (id) =>
    fetchWithAuth(`${BASE_URL}/educations/me/${id}`, {
      method: 'DELETE',
    }),

  // Jobs endpoints
  createJob: (data) =>
    fetchWithAuth(`${BASE_URL}/jobs`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updateJob: (id, data) =>
    fetchWithAuth(`${BASE_URL}/jobs/me/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  deleteJob: (id) =>
    fetchWithAuth(`${BASE_URL}/jobs/me/${id}`, {
      method: 'DELETE',
    }),

  // Skills endpoints
  createSkill: (data) =>
    fetchWithAuth(`${BASE_URL}/skills`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updateSkill: (id, data) =>
    fetchWithAuth(`${BASE_URL}/skills/me/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  deleteSkill: (id) =>
    fetchWithAuth(`${BASE_URL}/skills/me/${id}`, {
      method: 'DELETE',
    }),

  // Projects endpoints
  createProject: (data) =>
    fetchWithAuth(`${BASE_URL}/projects`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updateProject: (id, data) =>
    fetchWithAuth(`${BASE_URL}/projects/me/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  deleteProject: (id) =>
    fetchWithAuth(`${BASE_URL}/projects/me/${id}`, {
      method: 'DELETE',
    }),

  // Social accounts endpoints
  createSocialAccount: (data) =>
    fetchWithAuth(`${BASE_URL}/social-account`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updateSocialAccount: (id, data) =>
    fetchWithAuth(`${BASE_URL}/social-account/me/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  deleteSocialAccount: (id) =>
    fetchWithAuth(`${BASE_URL}/social-account/me/${id}`, {
      method: 'DELETE',
    }),

  // User profile endpoints
  updateUser: (id, data) =>
    fetchWithAuth(`${BASE_URL}/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  getUserProfile: () =>
    fetchWithAuth(`${BASE_URL}/users/profile`),

  // File upload
  uploadFile: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    
    return fetchWithAuth(`${BASE_URL}/files/upload`, {
      method: 'POST',
      body: formData,
      // Note: Remove Content-Type header for FormData
    });
  },
  deleteFile: (id) =>
    fetchWithAuth(`${BASE_URL}/files/${id}`, {
      method: 'DELETE',
    }),
};