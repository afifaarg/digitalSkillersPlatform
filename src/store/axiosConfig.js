import { message, notification } from "antd";
import axios from "axios";
import config from "../config/config";

const lang = localStorage.getItem("i18nextLng");

const axiosInstance = axios.create({
  baseURL: config.api.API_ROOT_URL,
  timeout: 500000,
  headers: {
    accept: "*/*",
  },
});

const axiosInstancePublic = axios.create({
  baseURL: config.api.API_ROOT_URL,
  timeout: 500000,
  withCredentials: true,
});

axiosInstance.interceptors.request.use(
  (config) => {
    // Get token fresh from localStorage on every request
    const accessToken = localStorage.getItem("accessToken");
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export { axiosInstance, axiosInstancePublic };