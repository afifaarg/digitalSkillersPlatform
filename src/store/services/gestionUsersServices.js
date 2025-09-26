import {
  signupEmployeurUrl,
  signUpFreelancerUrl,
  signInUrl,
  logoutUrl,
  profileFreelancerUrl,
  updateProfileFreelancerUrl,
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

export const profileFreelancerService = (freelancerId) => {
  return axiosInstance.get(`${profileFreelancerUrl}${freelancerId}`);
};

export const updateProfileFreelancerService = (params) => {
  return  axiosInstance.put(
      `${updateProfileFreelancerUrl}${params.id}/`,
      params
    );

};

export const signInService = (parametres) => {
  return axiosInstance.post(signInUrl, {
    ...parametres,
  });
};

export const logoutService = (refreshToken) => {
  return axiosInstance.post(logoutUrl, {
    refresh_token: refreshToken,
  });
};
