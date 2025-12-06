import { message, notification } from "antd";
import axios from "axios";
import config from "../config/config";

const lang = localStorage.getItem("i18nextLng");

const axiosInstance = axios.create({
  baseURL: config.api.API_ROOT_URL,
  timeout: 500000,
  headers: {
    accept: "*/*",
    "Cache-Control": "no-cache, no-store, must-revalidate",
    Pragma: "no-cache",
    Expires: "0",
  },
});

const axiosInstancePublic = axios.create({
  baseURL: config.api.API_ROOT_URL,
  timeout: 500000,
  withCredentials: true,
  headers: {
    "Cache-Control": "no-cache, no-store, must-revalidate",
    Pragma: "no-cache",
    Expires: "0",
  },
});

// Always retrieve a fresh Authorization token + prevent cached GETs
axiosInstance.interceptors.request.use(
  (config) => {
    const accessToken = localStorage.getItem("accessToken");
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }

    // FORCE all GET requests to bypass cache
    if (config.method === "get") {
      config.params = {
        ...(config.params || {}),
        _t: Date.now(), // Add timestamp
      };
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export { axiosInstance, axiosInstancePublic };
