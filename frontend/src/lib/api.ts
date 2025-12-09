import axios from 'axios';

const api = axios.create({
    baseURL: '/api/v1',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
    const stored = localStorage.getItem('auth-storage');
    if (stored) {
        try {
            const { state } = JSON.parse(stored);
            if (state.token) {
                config.headers.Authorization = `Bearer ${state.token}`;
            }
        } catch (error) {
            console.error('Failed to add auth token:', error);
        }
    }
    return config;
});

// Handle auth errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('auth-storage');
            window.location.href = '/';
        }
        return Promise.reject(error);
    }
);

export default api;
