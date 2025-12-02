import {
  logoutService,
  signInService,
  signUpEmployeurService,
  signUpFreelancerService,
  profileFreelancerService,
  updateProfileFreelancerService,
  profileEmployeurService,
  updateProfileEmployeurService,
  // New services
  getListeSubscriptionPlansService,
  subscribeToPlanService,
  savePaiementHistoryService,
  createCvService,
  getListCvService,
  updateCvService,
  getListeFreelancers,
  getListeNotificationsService,
  markNotificationAsReadService,
  getListeReclamationsService,
  addReclamationService,
  updateReclamationService,
  deleteReclamationService,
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
  logoutRejected,
  profileFreelancerPending,
  profileFreelancerFulfilled,
  profileFreelancerRejected,
  updateProfileFreelancerPending,
  updateProfileFreelancerFulfilled,
  updateProfileFreelancerRejected,
  profileEmployeurPending,
  profileEmployeurFulfilled,
  profileEmployeurRejected,
  updateProfileEmployeurPending,
  updateProfileEmployeurFulfilled,
  updateProfileEmployeurRejected,

  // New actions
  getListeSubscriptionPlansPending,
  getListeSubscriptionPlansFulfilled,
  getListeSubscriptionPlansRejected,
  subscribeToPlanPending,
  subscribeToPlanFulfilled,
  subscribeToPlanRejected,
  savePaiementHistoryPending,
  savePaiementHistoryFulfilled,
  savePaiementHistoryRejected,
  createCvPending,
  createCvFulfilled,
  createCvRejected,
  getListCvPending,
  getListCvFulfilled,
  getListCvRejected,
  updateCvPending,
  updateCvFulfilled,
  updateCvRejected,
  listeFreelancersPending,
  listeFreelancersFulfilled,
  listeFreelancersRejected,
  getListeNotificationsFulfilled,
  getListeNotificationsPending,
  getListeNotificationsRejected,
  markNotificationAsReadFulfilled,
  markNotificationAsReadPending,
  markNotificationAsReadRejected,

  addReclamationPending,
  addReclamationFulfilled,
  addReclamationRejected,
  getListeReclamationsPending,
  getListeReclamationsFulfilled,
  getListeReclamationsRejected,
  updateReclamationPending,
  updateReclamationFulfilled,
  updateReclamationRejected,
  deleteReclamationPending,
  deleteReclamationFulfilled,
  deleteReclamationRejected,
} from "./gestionUsersSlice";


export const addReclamationAsync = (payload, handleResponse = false) => {
  return async (dispatch) => {
    dispatch(addReclamationPending());
    try {
      const response = await  addReclamationService(payload);
      const data = await response.data;
      dispatch(addReclamationFulfilled(data));
      if (handleResponse) handleResponse(false);
    } catch (error) {
      dispatch(addReclamationRejected(error));
      if (handleResponse) handleResponse(true);
    }
  };
};


export const getListeReclamationsAsync = (params, handleResponse = false) => {
  return async (dispatch) => {
    dispatch(getListeReclamationsPending());
    try {
      const response = await getListeReclamationsService(params);
      const data = await response.data;
      dispatch(getListeReclamationsFulfilled(data));
      if (handleResponse) handleResponse(false);
    } catch (error) {
      dispatch(getListeReclamationsRejected(error));
      if (handleResponse) handleResponse(true);
    }
  };
};


export const updateReclamationAsync = (id, payload, handleResponse = false) => {
  return async (dispatch) => {
    dispatch(updateReclamationPending());
    try {
      const response = await updateReclamationService(id, payload);
      const data = await response.data;
      dispatch(updateReclamationFulfilled(data));
      if (handleResponse) handleResponse(false);
    } catch (error) {
      dispatch(updateReclamationRejected(error));
      if (handleResponse) handleResponse(true);
    }
  };
};


export const deleteReclamationAsync = (id, handleResponse = false) => {
  return async (dispatch) => {
    dispatch(deleteReclamationPending());
    try {
      const response = await deleteReclamationService(id);
      const data = await response.data;
      dispatch(deleteReclamationFulfilled(data));
      if (handleResponse) handleResponse(false);
    } catch (error) {
      dispatch(deleteReclamationRejected(error));
      if (handleResponse) handleResponse(true);
    }
  };
};

export const getListeFreelancersAsync = (params, handleResponse = false) => {
  return async (dispatch) => {
    dispatch(listeFreelancersPending());
    try {
      const response = await getListeFreelancers(params);
      const data = await response.data;
      dispatch(listeFreelancersFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      console.log("error", error);
      dispatch(listeFreelancersRejected(error));
      if (handleResponse) {
        handleResponse(true);
      }
    }
  };
};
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

export const profileFreelancerAsync = (
  freelancerId,
  handleResponse = false
) => {
  return async (dispatch) => {
    dispatch(profileFreelancerPending());
    try {
      const response = await profileFreelancerService(freelancerId);
      const data = await response.data;
      dispatch(profileFreelancerFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      dispatch(profileFreelancerRejected(error));
      if (handleResponse) {
        handleResponse(true, error);
      }
    }
  };
};

export const updateProfileFreelancerAsync = (
  params,
  handleResponse = false
) => {
  return async (dispatch) => {
    dispatch(updateProfileFreelancerPending());
    try {
      const response = await updateProfileFreelancerService(params);
      const data = await response.data;
      dispatch(updateProfileFreelancerFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      dispatch(updateProfileFreelancerRejected(error));
      if (handleResponse) {
        handleResponse(true, error);
      }
    }
  };
};

export const profileEmployeurAsync = (EmployeurId, handleResponse = false) => {
  return async (dispatch) => {
    dispatch(profileEmployeurPending());
    try {
      const response = await profileEmployeurService(EmployeurId);
      const data = await response.data;
      dispatch(profileEmployeurFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      dispatch(profileEmployeurRejected(error));
      if (handleResponse) {
        handleResponse(true, error);
      }
    }
  };
};

export const updateProfileEmployeurAsync = (params, handleResponse = false) => {
  return async (dispatch) => {
    dispatch(updateProfileEmployeurPending());
    try {
      const response = await updateProfileEmployeurService(params);
      const data = await response.data;
      dispatch(updateProfileEmployeurFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      dispatch(updateProfileEmployeurRejected(error));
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

// New Thunks for Subscription Plans and CV Management

export const getListeSubscriptionPlansAsync = (handleResponse = false) => {
  return async (dispatch) => {
    dispatch(getListeSubscriptionPlansPending());
    try {
      const response = await getListeSubscriptionPlansService();
      const data = await response.data;
      dispatch(getListeSubscriptionPlansFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      console.log("error", error);
      dispatch(getListeSubscriptionPlansRejected(error));
      if (handleResponse) {
        handleResponse(true, error?.response?.data?.detail);
      }
    }
  };
};

export const subscribeToPlanAsync = (params, handleResponse = false) => {
  return async (dispatch) => {
    dispatch(subscribeToPlanPending());
    try {
      const response = await subscribeToPlanService(params);
      const data = await response.data;
      dispatch(subscribeToPlanFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      console.log("error", error);
      dispatch(subscribeToPlanRejected(error));
      if (handleResponse) {
        handleResponse(true, error?.response?.data?.detail);
      }
    }
  };
};

export const savePaiementHistoryAsync = (params, handleResponse = false) => {
  return async (dispatch) => {
    dispatch(savePaiementHistoryPending());
    try {
      const response = await savePaiementHistoryService(params);
      const data = await response.data;
      dispatch(savePaiementHistoryFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      console.log("error", error);
      dispatch(savePaiementHistoryRejected(error));
      if (handleResponse) {
        handleResponse(true, error?.response?.data?.detail);
      }
    }
  };
};

export const createCvAsync = (params, handleResponse = false) => {
  return async (dispatch) => {
    dispatch(createCvPending());
    try {
      const response = await createCvService(params);
      const data = await response.data;
      dispatch(createCvFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      console.log("error", error);
      dispatch(createCvRejected(error));
      if (handleResponse) {
        handleResponse(true, error?.response?.data?.detail);
      }
    }
  };
};

export const getListCvAsync = (idCv = "", handleResponse = false) => {
  return async (dispatch) => {
    dispatch(getListCvPending());
    try {
      const response = await getListCvService(idCv);
      const data = await response.data;
      dispatch(getListCvFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      dispatch(getListCvRejected(error));
      if (handleResponse) {
        handleResponse(true, error?.response?.data?.detail);
      }
    }
  };
};

export const updateCvAsync = (params, handleResponse = false) => {
  return async (dispatch) => {
    dispatch(updateCvPending());
    try {
      const response = await updateCvService(params);
      const data = await response.data;
      dispatch(updateCvFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      console.log("error", error);
      dispatch(updateCvRejected(error));
      if (handleResponse) {
        handleResponse(true, error?.response?.data?.detail);
      }
    }
  };
};

// Get Liste Notifications Thunk
export const getListeNotificationsAsync = (params, handleResponse = false) => {
  return async (dispatch) => {
    dispatch(getListeNotificationsPending());
    try {
      const response = await getListeNotificationsService(params);
      const data = await response.data;
      dispatch(getListeNotificationsFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      console.log("error", error);
      dispatch(getListeNotificationsRejected(error));
      if (handleResponse) {
        handleResponse(true);
      }
    }
  };
};

// Mark Notification As Read Thunk
export const markNotificationAsReadAsync = (id, handleResponse = false) => {
  return async (dispatch) => {
    dispatch(markNotificationAsReadPending());
    try {
      const response = await markNotificationAsReadService(id);
      const data = await response.data;
      dispatch(markNotificationAsReadFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      console.log("error", error);
      dispatch(markNotificationAsReadRejected(error));
      if (handleResponse) {
        handleResponse(true);
      }
    }
  };
};
