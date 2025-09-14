import {
  signInService,
  signUpEmployeurService,
  signUpFreelancerService,
} from "../../services/gestionUsersServices";
import {
  signUpEmployeurFulfilled,
  signUpEmployeurPending,
  signUpEmployeurRejected,
  signUpFreelancerPending,
  signUpFreelancerFulfilled,
  signUpFreelancerRejected,
  signInAuthPending,
  signInAuthFulfilled,
  signInAuthRejected,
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

export const signInAuthAsync = (params, handleResponse = false) => {
  return async (dispatch) => {
    dispatch(signInAuthPending());
    try {
      const response = await signInService(params);
      const data = await response.data;
      dispatch(signInAuthFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      console.log("error", error);
      dispatch(signInAuthRejected(error));
      if (handleResponse) {
        handleResponse(true);
      }
    }
  };
};

export const signUpFreelancerAsync = (params, handleResponse = false) => {
  return async (dispatch) => {
    dispatch(signUpFreelancerPending());
    try {
      const response = await signUpFreelancerService(params);
      const data = await response.data;
      dispatch(signUpFreelancerFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      console.log("error", error);
      dispatch(signUpFreelancerRejected(error));
      if (handleResponse) {
        handleResponse(true);
      }
    }
  };
};
