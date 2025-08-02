import { signUpEmployeurService } from "../../services/gestionUsersServices";
import { signUpEmployeurFulfilled, signUpEmployeurPending, signUpEmployeurRejected } from "./gestionUsersSlice";

export const signUpEmployeurAsync = (params) => {
  return async (dispatch) => {
    dispatch(signUpEmployeurPending());
    try {
      const response = await signUpEmployeurService(params);
      const data = await response.data;
      dispatch(signUpEmployeurFulfilled(data));
    } catch (error) {
      console.log("error", error);
      dispatch(signUpEmployeurRejected(error));
    }
  };
};
