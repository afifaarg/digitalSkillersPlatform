import { signupEmployeurUrl } from "../appUrls/gestionUsersUrls";
import { axiosInstance } from "../axiosConfig";

export const signUpEmployeurService = (parametres) => {
  return axiosInstance.post(signupEmployeurUrl, {
    ...parametres,
  });
};
