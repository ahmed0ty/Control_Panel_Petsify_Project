import axios from 'axios';

const api = axios.create({
    baseURL: 'https://petsify-project.onrender.com/api/v1',
});

// Optional: Add interceptor for auth token if needed later
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('adminToken');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const login = (data) => api.post('/auth/login', data);
export const getAllUsers = () => api.get('/user');
export const getUserDetails = (id) => api.get(`/user/${id}/details`);
export const updateUserStatus = (id, data) => api.put(`/user/${id}`, data);

export default api;
