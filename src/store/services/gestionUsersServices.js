import {
  signupEmployeurUrl,
  signUpFreelancerUrl,
  signInUrl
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