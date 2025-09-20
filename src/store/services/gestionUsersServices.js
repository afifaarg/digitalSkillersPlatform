import {
  signupEmployeurUrl,
  signUpFreelancerUrl,
  signInUrl,
  logoutUrl
} from "../appUrls/gestionUsersUrls";
import { axiosInstance } from "../axiosConfig";

export const signUpEmployeurService = (parametres) => {
  return axiosInstance.post(signupEmployeurUrl, {
    ...parametres,
  });
};
export const signUpFreelancerService = (parametres) => {
  return axiosInstance.post(signUpFreelancerUrl, {
    ...parametres,
  });
};

export const signInService = (parametres) => {
  return axiosInstance.post(signInUrl, {
    ...parametres,
  });
}

export const logoutService = (refreshToken) => {
  return axiosInstance.post(logoutUrl, {
    refresh_token: refreshToken 
  })}

