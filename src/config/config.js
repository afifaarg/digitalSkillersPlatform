const dev = {
  api: {
    API_ROOT_URL: "http://127.0.0.1:8000/api/",
    APIAUTH_ROOT_URL: "http://127.0.0.1:8000/",
  },
};

const prod = {
  api: {
    API_ROOT_URL: "https://dspreprodapi.thedigitalskillers.com/api/",
    APIAUTH_ROOT_URL: "https://dspreprodapi.thedigitalskillers.com/",
  },
};

const envConfig = process.env.NODE_ENV === "production" ? prod : prod;
const config = {
  MAX_ATTACHMENT_SIZE: 5000,
  ...envConfig,
};

export const canEdit = false;

export default config;
