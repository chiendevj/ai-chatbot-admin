import axios from "axios";
import Cookies from "js-cookie";
import { getToken } from "../utils/storage";

const api = axios.create({
  withCredentials: true,
  baseURL: `${import.meta.env.VITE_API_URL}/api`,
  timeout: 5000,
  headers: {
    "Content-Type": "application/json",
    "x-client-id": "admin",
  },
});

// interceptor
api.interceptors.request.use((config) => {
  const token = Cookies.get("access_token");
  const clientId = localStorage.getItem("clientId");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  if (clientId) {
    config.headers["x-client-id"] = clientId;
  }
  return config;
});

// Add request interceptor for debugging
api.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Add response interceptor for debugging
api.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    if (error.code === "ERR_NETWORK") {
      alert("Please try again!");
    }
    return Promise.reject(error);
  },
);

export default api;
