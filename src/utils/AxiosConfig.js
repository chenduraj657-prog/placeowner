// axiosInstance.js
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_URL } from './Api';

const axiosInstance = axios.create({
  baseURL: API_URL.api,
});

// Add Token Automatically
axiosInstance.interceptors.request.use(async config => {
  try {
    const token = await AsyncStorage.getItem('userToken');

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  } catch (error) {
    console.log('Token read error:', error);
    return config;
  }
});

// Handle token expiry
axiosInstance.interceptors.response.use(
  response => response,
  async error => {
    const status = error.response?.status;

    if (status === 401) {
      console.log('Token expired — clearing storage');
      await AsyncStorage.clear();
    }

    return Promise.reject(error);
  },
);

export default axiosInstance;
