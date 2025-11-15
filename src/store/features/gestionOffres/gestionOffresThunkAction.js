// // Assuming you have corresponding services for each action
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
  rateFreelancerService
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
} from "./gestionOffresSlice";


export const rateFreelancerAsync = ( params, handleResponse = false) => {
  return async (dispatch) => {
    dispatch(freelancerRatingPending());
    try {
      const response = await rateFreelancerService( params);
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

// update contract status async thunk
export const updateContractStatusAsync = (contractId, params, handleResponse = false) => {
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

// Update Invoice Freelancer Async Thunk
export const updateInvoiceFreelancerAsync = (invoiceId, params, handleResponse = false) => {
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
        handleResponse(true);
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

// Get Offers List Async Thunk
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

// Get Matching Freelancers Async Thunk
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

// update Matching Freelancers Async Thunk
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

// Update Offer Async Thunk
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
