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

function getCookie(name) {
  let cookieValue = null;
  if (document.cookie && document.cookie !== "") {
    const cookies = document.cookie.split(";");
    for (let cookie of cookies) {
      const c = cookie.trim();
      if (c.startsWith(name + "=")) {
        cookieValue = decodeURIComponent(c.substring(name.length + 1));
        break;
      }
    }
  }
  return cookieValue;
}

const csrftoken = getCookie("csrftoken");
const axiosInstanceAuth = axios.create({
  baseURL: config.api.APIAUTH_ROOT_URL,
  timeout: 500000,
  headers: {
    accept: "*/*",
    "Cache-Control": "no-cache, no-store, must-revalidate",
    Pragma: "no-cache",
    "X-CSRFToken": csrftoken,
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

axiosInstanceAuth.interceptors.request.use(
  (config) => {
    const accessToken = localStorage.getItem("accessToken");

    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }

    if (config.method === "get") {
      config.params = {
        ...(config.params || {}),
        _t: Date.now(),
      };
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export { axiosInstance, axiosInstancePublic, axiosInstanceAuth };
