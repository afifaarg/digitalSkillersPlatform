import {
  // Education
  updateEducationPending,
  updateEducationFulfilled,
  updateEducationRejected,
  addEducationPending,
  addEducationFulfilled,
  addEducationRejected,
  deleteEducationPending,
  deleteEducationFulfilled,
  deleteEducationRejected,

  // Experience
  updateExperiencePending,
  updateExperienceFulfilled,
  updateExperienceRejected,
  addExperiencePending,
  addExperienceFulfilled,
  addExperienceRejected,
  deleteExperiencePending,
  deleteExperienceFulfilled,
  deleteExperienceRejected,

  // Certification
  updateCertificationPending,
  updateCertificationFulfilled,
  updateCertificationRejected,
  addCertificationPending,
  addCertificationFulfilled,
  addCertificationRejected,
  deleteCertificationPending,
  deleteCertificationFulfilled,
  deleteCertificationRejected,

  offresPostulablesPending,
  offresPostulablesFulfilled,
  offresPostulablesRejected,

  mesContractsFulfilled,
  mesContractsPending,
  mesContractsRejected,

   detailsContractPending,
  detailsContractFulfilled,
  detailsContractRejected,

  detailsOffrePostulablePending,
  detailsOffrePostulableFulfilled,
  detailsOffrePostulableRejected,
} from './profileFreelancerSlice';

// Import your services here (you'll need to create these)
import {
  
  addEducationService,
  deleteEducationService,
  updateExperienceService,
  addExperienceService,
  deleteExperienceService,
  updateCertificationService,
  addCertificationService,
  deleteCertificationService,
  updateEducationService,
  mesContractsService,
  detailsContractService,
  offresPostulablesService,
  detailsOffrePostulableService
} from '../../services/profileFreelanceService';


// Education Thunks
export const mesContractsAsync = (params, handleResponse = false) => {
  return async (dispatch) => {
    dispatch(mesContractsPending());
    try {
      const response = await mesContractsService(params);
      const data = await response.data;
      dispatch(mesContractsFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      console.log("error", error);
      dispatch(mesContractsRejected(error));
      if (handleResponse) {
        handleResponse(true);
      }
    }
  };
};
export const detailsContractAsync = (params, handleResponse = false) => {
  return async (dispatch) => {
    dispatch(detailsContractPending());
    try {
      const response = await detailsContractService(params);
      const data = await response.data;
      dispatch(detailsContractFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      console.log("error", error);
      dispatch(detailsContractRejected(error));
      if (handleResponse) {
        handleResponse(true);
      }
    }
  };
};
export const offresPostulablesAsync = (params, handleResponse = false) => {
  return async (dispatch) => {
    dispatch(offresPostulablesPending());
    try {
      const response = await offresPostulablesService(params);
      const data = await response.data;
      dispatch(offresPostulablesFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      console.log("error", error);
      dispatch(offresPostulablesRejected(error));
      if (handleResponse) {
        handleResponse(true);
      }
    }
  };
};
export const detailsOffrePostulableAsync = (params, handleResponse = false) => {
  return async (dispatch) => {
    dispatch(detailsOffrePostulablePending());
    try {
      const response = await detailsOffrePostulableService(params);
      const data = await response.data;
      dispatch(detailsOffrePostulableFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      console.log("error", error);
      dispatch(detailsOffrePostulableRejected(error));
      if (handleResponse) {
        handleResponse(true);
      }
    }
  };
};
export const updateEducationAsync = (params, handleResponse = false) => {
  return async (dispatch) => {
    dispatch(updateEducationPending());
    try {
      const response = await updateEducationService(params);
      const data = await response.data;
      dispatch(updateEducationFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      console.log("error", error);
      dispatch(updateEducationRejected(error));
      if (handleResponse) {
        handleResponse(true);
      }
    }
  };
};

export const addEducationAsync = (params, handleResponse = false) => {
  return async (dispatch) => {
    dispatch(addEducationPending());
    try {
      const response = await addEducationService(params);
      const data = await response.data;
      dispatch(addEducationFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      console.log("error", error);
      dispatch(addEducationRejected(error));
      if (handleResponse) {
        handleResponse(true);
      }
    }
  };
};

export const deleteEducationAsync = (params, handleResponse = false) => {
  return async (dispatch) => {
    dispatch(deleteEducationPending());
    try {
      const response = await deleteEducationService(params);
      const data = await response.data;
      dispatch(deleteEducationFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      console.log("error", error);
      dispatch(deleteEducationRejected(error));
      if (handleResponse) {
        handleResponse(true);
      }
    }
  };
};

// Experience Thunks
export const updateExperienceAsync = (params, handleResponse = false) => {
  return async (dispatch) => {
    dispatch(updateExperiencePending());
    try {
      const response = await updateExperienceService(params);
      const data = await response.data;
      dispatch(updateExperienceFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      console.log("error", error);
      dispatch(updateExperienceRejected(error));
      if (handleResponse) {
        handleResponse(true);
      }
    }
  };
};

export const addExperienceAsync = (params, handleResponse = false) => {
  return async (dispatch) => {
    dispatch(addExperiencePending());
    try {
      const response = await addExperienceService(params);
      const data = await response.data;
      dispatch(addExperienceFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      console.log("error", error);
      dispatch(addExperienceRejected(error));
      if (handleResponse) {
        handleResponse(true);
      }
    }
  };
};

export const deleteExperienceAsync = (params, handleResponse = false) => {
  return async (dispatch) => {
    dispatch(deleteExperiencePending());
    try {
      const response = await deleteExperienceService(params);
      const data = await response.data;
      dispatch(deleteExperienceFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      console.log("error", error);
      dispatch(deleteExperienceRejected(error));
      if (handleResponse) {
        handleResponse(true);
      }
    }
  };
};

// Certification Thunks
export const updateCertificationAsync = (params, handleResponse = false) => {
  return async (dispatch) => {
    dispatch(updateCertificationPending());
    try {
      const response = await updateCertificationService(params);
      const data = await response.data;
      dispatch(updateCertificationFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      console.log("error", error);
      dispatch(updateCertificationRejected(error));
      if (handleResponse) {
        handleResponse(true);
      }
    }
  };
};

export const addCertificationAsync = (params, handleResponse = false) => {
  return async (dispatch) => {
    dispatch(addCertificationPending());
    try {
      const response = await addCertificationService(params);
      const data = await response.data;
      dispatch(addCertificationFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      console.log("error", error);
      dispatch(addCertificationRejected(error));
      if (handleResponse) {
        handleResponse(true);
      }
    }
  };
};

export const deleteCertificationAsync = (params, handleResponse = false) => {
  return async (dispatch) => {
    dispatch(deleteCertificationPending());
    try {
      const response = await deleteCertificationService(params);
      const data = await response.data;
      dispatch(deleteCertificationFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      console.log("error", error);
      dispatch(deleteCertificationRejected(error));
      if (handleResponse) {
        handleResponse(true);
      }
    }
  };
};