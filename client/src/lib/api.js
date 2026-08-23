import axios from 'axios';

const configuredBaseUrl = import.meta.env.VITE_API_BASE_URL?.replace(/\/+$/, '');
const baseURL = configuredBaseUrl
	? configuredBaseUrl.endsWith('/api') ? configuredBaseUrl : `${configuredBaseUrl}/api`
	: '/api';

export const api = axios.create({ baseURL, timeout: 15000 });
api.interceptors.request.use((config) => { const token = localStorage.getItem('aj_token'); if (token) config.headers.Authorization = `Bearer ${token}`; return config; });
api.interceptors.response.use((response) => response, (error) => { if (error.response?.status === 401 && !error.config.url.includes('/auth/login')) localStorage.removeItem('aj_token'); return Promise.reject(error); });
export const get = (url, params) => api.get(url, { params }).then((response) => response.data);
