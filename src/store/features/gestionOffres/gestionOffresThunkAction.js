import {
  createOfferService,
  deleteOfferService,
  getOffersListService,
  getMatchingFreelancersService,
  updateMatchingFreelancersService,
  updateOfferService,
  getOffersDetailsService,
  submitInvoiceService,
  getInvoiceService,
  updateInvoiceStatusService,
  updateInvoiceFreelancerService,
  updateContractStatusService,
  rateFreelancerService,
  applyToOfferService,
  getListOfferApplicationsService,
  acceptJobApplicationService,
  refuseJobApplicationService
} from "../../services/gestionOffresServices";

import {
  createOfferPending,
  createOfferFulfilled,
  createOfferRejected,

  // Delete Offer
  deleteOfferPending,
  deleteOfferFulfilled,
  deleteOfferRejected,

  // Get Offers List
  getOffersListPending,
  getOffersListFulfilled,
  getOffersListRejected,

  // Get Matching Freelancers
  getMatchingFreelancersPending,
  getMatchingFreelancersFulfilled,
  getMatchingFreelancersRejected,

  // Update Offer
  updateOfferPending,
  updateOfferFulfilled,
  updateOfferRejected,
  getOffersDetailsPending,
  getOffersDetailsFulfilled,
  getOffersDetailsRejected,
  updateMatchingFreelancersPending,
  updateMatchingFreelancersFulfilled,
  updateMatchingFreelancersRejected,
  submitInvoicePending,
  submitInvoiceFulfilled,
  submitInvoiceRejected,
  updateInvoiceStatusPending,
  updateInvoiceStatusFulfilled,
  updateInvoiceStatusRejected,
  getListInvoicesPending,
  getListInvoicesFulfilled,
  getListInvoicesRejected,
  updateInvoiceFreelancerPending,
  updateInvoiceFreelancerFulfilled,
  updateInvoiceFreelancerRejected,
  updateContractStatusPending,
  updateContractStatusFulfilled,
  updateContractStatusRejected,
  freelancerRatingPending,
  freelancerRatingFulfilled,
  freelancerRatingRejected,
  applyToOfferPending,
  applyToOfferFulfilled,
  applyToOfferRejected,
  listOfferApplicationsPending,
  listOfferApplicationsFulfilled,
  listOfferApplicationsRejected,

  acceptJobApplicationPending,
  acceptJobApplicationFulfilled,
  acceptJobApplicationRejected,

  refuseJobApplicationPending,
  refuseJobApplicationFulfilled,
  refuseJobApplicationRejected
} from "./gestionOffresSlice";

export const acceptJobApplicationAsync = (applicationId, handleResponse = false) => {
  return async (dispatch) => {
    dispatch(acceptJobApplicationPending());
    try {
      const response = await acceptJobApplicationService(applicationId);
      const data = await response.data;
      dispatch(acceptJobApplicationFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      dispatch(acceptJobApplicationRejected(error));
      if (handleResponse) {
        handleResponse(true);
      }
    }
  };
};
export const refuseJobApplicationAsync = (params, handleResponse = false) => {
  return async (dispatch) => {
    dispatch(refuseJobApplicationPending());
    try {
      const response = await refuseJobApplicationService(params);
      const data = await response.data;
      dispatch(refuseJobApplicationFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      dispatch(refuseJobApplicationRejected(error));
      if (handleResponse) {
        handleResponse(true);
      }
    }
  };
};
export const applyToOfferAsync = (params, handleResponse = false) => {
  return async (dispatch) => {
    dispatch(applyToOfferPending());
    try {
      const response = await applyToOfferService(params);
      const data = await response.data;
      dispatch(applyToOfferFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      dispatch(applyToOfferRejected(error));
      if (handleResponse) {
        handleResponse(true);
      }
    }
  };
};

export const getListOfferApplicationsAsync = (
  params,
  handleResponse = false
) => {
  return async (dispatch) => {
    dispatch(listOfferApplicationsPending());
    try {
      const response = await getListOfferApplicationsService(params);
      const data = await response.data;
      dispatch(listOfferApplicationsFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      dispatch(listOfferApplicationsRejected(error));
      if (handleResponse) {
        handleResponse(true);
      }
    }
  };
};

export const rateFreelancerAsync = (params, handleResponse = false) => {
  return async (dispatch) => {
    dispatch(freelancerRatingPending());
    try {
      const response = await rateFreelancerService(params);
      const data = await response.data;
      dispatch(freelancerRatingFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      dispatch(freelancerRatingRejected(error));
      if (handleResponse) {
        handleResponse(true);
      }
    }
  };
};

export const updateContractStatusAsync = (
  contractId,
  params,
  handleResponse = false
) => {
  return async (dispatch) => {
    dispatch(updateContractStatusPending());
    try {
      const response = await updateContractStatusService(contractId, params);
      const data = await response.data;
      dispatch(updateContractStatusFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      dispatch(updateContractStatusRejected(error));
      if (handleResponse) {
        handleResponse(true);
      }
    }
  };
};

export const updateInvoiceFreelancerAsync = (
  invoiceId,
  params,
  handleResponse = false
) => {
  return async (dispatch) => {
    dispatch(updateInvoiceFreelancerPending());
    try {
      const response = await updateInvoiceFreelancerService(invoiceId, params);
      const data = await response.data;
      dispatch(updateInvoiceFreelancerFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      console.log("error", error);
      dispatch(updateInvoiceFreelancerRejected(error));
      if (handleResponse) {
        handleResponse(true);
      }
    }
  };
};

export const getListInvoiceAsync = (contractId, handleResponse = false) => {
  return async (dispatch) => {
    dispatch(getListInvoicesPending());
    try {
      const response = await getInvoiceService(contractId);
      const data = await response.data;
      dispatch(getListInvoicesFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      console.log("error", error);
      dispatch(getListInvoicesRejected(error));
      if (handleResponse) {
        handleResponse(true);
      }
    }
  };
};

export const submitInvoiceAsync = (params, handleResponse = false) => {
  return async (dispatch) => {
    dispatch(submitInvoicePending());
    try {
      const response = await submitInvoiceService(params);
      const data = await response.data;
      dispatch(submitInvoiceFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      console.log("error", error);
      dispatch(submitInvoiceRejected(error));
      if (handleResponse) {
        handleResponse(true);
      }
    }
  };
};

export const updateInvoiceStatusAsync = (params, handleResponse = false) => {
  return async (dispatch) => {
    dispatch(updateInvoiceStatusPending());
    try {
      const response = await updateInvoiceStatusService(params);
      const data = await response.data;
      dispatch(updateInvoiceStatusFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      console.log("error", error);
      dispatch(updateInvoiceStatusRejected(error));
      if (handleResponse) {
        handleResponse(true);
      }
    }
  };
};

export const createOfferAsync = (params, handleResponse = false) => {
  return async (dispatch) => {
    dispatch(createOfferPending());
    try {
      const response = await createOfferService(params);
      const data = await response.data;
      dispatch(createOfferFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      console.log("error", error);
      dispatch(createOfferRejected(error));
      if (handleResponse) {
        const dataError = error?.response?.data?.detail
        handleResponse(true, dataError);
      }
    }
  };
};

export const deleteOfferAsync = (params, handleResponse = false) => {
  return async (dispatch) => {
    dispatch(deleteOfferPending());
    try {
      const response = await deleteOfferService(params);
      const data = await response.data;
      dispatch(deleteOfferFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      console.log("error", error);
      dispatch(deleteOfferRejected(error));
      if (handleResponse) {
        handleResponse(true);
      }
    }
  };
};

export const getOffersListAsync = (params, handleResponse = false) => {
  return async (dispatch) => {
    dispatch(getOffersListPending());
    try {
      const response = await getOffersListService(params);
      const data = await response.data;
      dispatch(getOffersListFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      console.log("error", error);
      dispatch(getOffersListRejected(error));
      if (handleResponse) {
        handleResponse(true);
      }
    }
  };
};

export const getOffersDetailsAsync = (params, handleResponse = false) => {
  return async (dispatch) => {
    dispatch(getOffersDetailsPending());
    try {
      const response = await getOffersDetailsService(params);
      const data = await response.data;
      dispatch(getOffersDetailsFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      console.log("error", error);
      dispatch(getOffersDetailsRejected(error));
      if (handleResponse) {
        handleResponse(true);
      }
    }
  };
};

export const getMatchingFreelancersAsync = (params, handleResponse = false) => {
  return async (dispatch) => {
    dispatch(getMatchingFreelancersPending());
    try {
      const response = await getMatchingFreelancersService(params);
      const data = await response.data;
      dispatch(getMatchingFreelancersFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      console.log("error", error);
      dispatch(getMatchingFreelancersRejected(error));
      if (handleResponse) {
        handleResponse(true);
      }
    }
  };
};

export const updateMatchingFreelancersAsync = (
  params,
  handleResponse = false
) => {
  return async (dispatch) => {
    dispatch(updateMatchingFreelancersPending());
    try {
      const response = await updateMatchingFreelancersService(params);
      const data = await response.data;
      dispatch(updateMatchingFreelancersFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      console.log("error", error);
      dispatch(updateMatchingFreelancersRejected(error));
      if (handleResponse) {
        handleResponse(true);
      }
    }
  };
};

export const updateOfferAsync = (params, handleResponse = false) => {
  return async (dispatch) => {
    dispatch(updateOfferPending());
    try {
      const response = await updateOfferService(params);
      const data = await response.data;
      dispatch(updateOfferFulfilled(data));
      if (handleResponse) {
        handleResponse(false);
      }
    } catch (error) {
      console.log("error", error);
      dispatch(updateOfferRejected(error));
      if (handleResponse) {
        handleResponse(true);
      }
    }
  };
};
