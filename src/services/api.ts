import axios from 'axios';
import { toast } from 'sonner';

// अपने बैकएंड का URL यहाँ डालें
const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// हर रिक्वेस्ट के साथ टोकन भेजने के लिए इंटरसेप्टर
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('berry_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// सर्वर से मिले रिस्पांस को हैंडल करने के लिए इंटरसेप्टर
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || error.message || 'An unknown error occurred';
    
    // अगर टोकन एक्सपायर हो गया है या अमान्य है
    if (error.response?.status === 401) {
      toast.error('Session expired. Please login again.');
      localStorage.removeItem('berry_token');
      localStorage.removeItem('berry_user');
      // लॉगिन पेज पर रीडायरेक्ट करें
      if (window.location.pathname !== '/login') {
          window.location.href = '/login';
      }
    } else {
        // अन्य सभी एरर के लिए एक टोस्ट दिखाएं
        toast.error(message);
    }
    
    return Promise.reject(error);
  }
);

export default api;