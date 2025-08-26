import { signUpEmployeurService } from "../../services/gestionUsersServices";
import {
  signUpEmployeurFulfilled,
  signUpEmployeurPending,
  signUpEmployeurRejected,
} from "./gestionUsersSlice";

export const signUpEmployeurAsync = (params, handleResponse = false) => {
  return async (dispatch) => {
    dispatch(signUpEmployeurPending());
    try {
      const response = await signUpEmployeurService(params);
      const data = await response.data;
      dispatch(signUpEmployeurFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      console.log("error", error);
      dispatch(signUpEmployeurRejected(error));
      if (handleResponse) {
        handleResponse(true);
      }
    }
  };
};
