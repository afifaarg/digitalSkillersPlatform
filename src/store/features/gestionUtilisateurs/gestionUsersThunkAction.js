import {
  logoutService,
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
  logoutPending,
  logoutFulfilled,
  logoutRejected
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
        handleResponse(true, error?.response?.data?.detail);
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
        handleResponse(true, error);
      }
    }
  };
};

export const logoutAsync = (refreshToken, handleResponse = false) => {
  return async (dispatch) => {
    dispatch(logoutPending());
    try {
      const response = await logoutService(refreshToken);
      const data = await response.data;
      dispatch(logoutFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      dispatch(logoutRejected(error));
      if (handleResponse) {
        handleResponse(true, error);
      }
    }
  };
};
