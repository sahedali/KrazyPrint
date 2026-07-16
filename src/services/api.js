import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
});

// Request interceptor
api.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message = error.response?.data?.message || error.message || 'Something went wrong';
    return Promise.reject(new Error(message));
  }
);

// ── File Upload ─────────────────────────────────────────────
export const uploadFile = (formData, onProgress) =>
  axios.post('/api/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress: (e) => {
      if (onProgress) onProgress(Math.round((e.loaded * 100) / e.total));
    },
  }).then((r) => r.data);

// ── Print Jobs ──────────────────────────────────────────────
export const createPrintJob   = (data)   => api.post('/print-job', data);
export const getPrintJob      = (id)     => api.get(`/print-job/${id}`);
export const getAllJobs        = ()       => api.get('/jobs');
export const updateJobStatus  = (id, s)  => api.patch(`/jobs/${id}/status`, { status: s });
export const calculatePrice   = (data)   => api.post('/calculate-price', data);

export default api;
