import { message, notification } from "antd";
import axios from "axios";
import config from "../config/config";

const lang = localStorage.getItem("i18nextLng");
let userToken = localStorage.getItem("accessToken");
let refreshToken = localStorage.getItem("refreshToken");

const axiosInstance = axios.create({
  baseURL: config.api.API_ROOT_URL,
  timeout: 500000,
  // withCredentials: true,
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

    const accessToken = refreshToken || "";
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
