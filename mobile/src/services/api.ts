import axios from "axios";
import { useAuthStore } from "../store/authStore";

// Use your computer's IP address instead of localhost for mobile devices
const api = axios.create({ baseURL: "http://192.168.75.117:5000/api" });

// Add JWT token to headers
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const fetchTrendingVideos = async () => {
  const response = await api.get("/videos/trending");
  return response.data;
};

export { api };
