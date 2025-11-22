import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  createOffer: {
    data: null,
    isError: false,
    loading: false,
    success: false,
  },
  deleteOffer: {
    data: null,
    isError: false,
    loading: false,
    success: false,
  },
  getOffersList: {
    data: null,
    isError: false,
    loading: false,
    success: false,
  },
  getMatchingFreelancers: {
    data: null,
    isError: false,
    loading: false,
    success: false,
  },
  updateMatchingFreelancers: {
    data: null,
    isError: false,
    loading: false,
    success: false,
  },
  updateOffer: {
    data: null,
    isError: false,
    loading: false,
    success: false,
  },
  detailsOffer: {
    data: null,
    isError: false,
    loading: false,
    success: false,
  },
  submitInvoice: {
    data: null,
    isError: false,
    loading: false,
    success: false,
  },
  updateInvoiceStatus: {
    data: null,
    isError: false,
    loading: false,
    success: false,
  },
  getListInvoices: {
    data: null,
    loading: false,
    isError: false,
    success: false,
  },
  updateInvoiceFreelancer: {
    data: null,
    isError: false,
    loading: false,
    success: false,
  },
  updateContractStatus: {
    data: null,
    isError: false,
    loading: false,
    success: false,
  },
  freelancerRating: {
    data: null,
    isError: false,
    loading: false,
    success: false,
  },
  applyToOffer: {
    data: null,
    isError: false,
    loading: false,
  },
  listOfferApplications: {
    data: null,
    isError: false,
    loading: false,
  },
  acceptJobApplication:{
    data:null,
    isError:false,
    loading:false
  },
  refuseJobApplication:{
    data:null,
    isError:false,
    loading:false
  },
};

export const gestionOffersSlice = createSlice({
  name: "gestionOffers",
  initialState,
  reducers: {
    // accept job application
    acceptJobApplicationPending: (state) => {
      state.acceptJobApplication.loading = true;
      state.acceptJobApplication.isError = false;
    },
    acceptJobApplicationFulfilled: (state, action) => {
      state.acceptJobApplication.data = action.payload;
      state.acceptJobApplication.loading = false;
      state.acceptJobApplication.isError = false;
    },
    acceptJobApplicationRejected: (state, action) => {
      state.acceptJobApplication.data = null;
      state.acceptJobApplication.loading = false;
      state.acceptJobApplication.isError = true;
    },

    // refuseJobApplication
    refuseJobApplicationPending: (state) => {
      state.refuseJobApplication.loading = true;
      state.refuseJobApplication.isError = false;
    },
    refuseJobApplicationFulfilled: (state, action) => {
      state.refuseJobApplication.data = action.payload;
      state.refuseJobApplication.loading = false;
      state.refuseJobApplication.isError = false;
    },
    refuseJobApplicationRejected: (state, action) => {
      state.refuseJobApplication.data = null;
      state.refuseJobApplication.loading = false;
      state.refuseJobApplication.isError = true;
    },
    // Create Offer
    createOfferPending: (state) => {
      state.createOffer.loading = true;
      state.createOffer.isError = false;
      state.createOffer.success = false;
    },
    createOfferFulfilled: (state, action) => {
      state.createOffer.data = action.payload;
      state.createOffer.loading = false;
      state.createOffer.isError = false;
      state.createOffer.success = true;
    },
    createOfferRejected: (state, action) => {
      state.createOffer.data = null;
      state.createOffer.loading = false;
      state.createOffer.isError = true;
      state.createOffer.success = false;
    },

    // Delete Offer
    deleteOfferPending: (state) => {
      state.deleteOffer.loading = true;
      state.deleteOffer.isError = false;
      state.deleteOffer.success = false;
    },
    deleteOfferFulfilled: (state, action) => {
      state.deleteOffer.data = action.payload;
      state.deleteOffer.loading = false;
      state.deleteOffer.isError = false;
      state.deleteOffer.success = true;
    },
    deleteOfferRejected: (state, action) => {
      state.deleteOffer.data = null;
      state.deleteOffer.loading = false;
      state.deleteOffer.isError = true;
      state.deleteOffer.success = false;
    },

    // Get Offers List
    getOffersListPending: (state) => {
      state.getOffersList.loading = true;
      state.getOffersList.isError = false;
      state.getOffersList.success = false;
    },
    getOffersListFulfilled: (state, action) => {
      state.getOffersList.data = action.payload;
      state.getOffersList.loading = false;
      state.getOffersList.isError = false;
      state.getOffersList.success = true;
    },
    getOffersListRejected: (state, action) => {
      state.getOffersList.data = null;
      state.getOffersList.loading = false;
      state.getOffersList.isError = true;
      state.getOffersList.success = false;
    },

    // Get Matching Freelancers
    getMatchingFreelancersPending: (state) => {
      state.getMatchingFreelancers.loading = true;
      state.getMatchingFreelancers.isError = false;
      state.getMatchingFreelancers.success = false;
    },
    getMatchingFreelancersFulfilled: (state, action) => {
      state.getMatchingFreelancers.data = action.payload;
      state.getMatchingFreelancers.loading = false;
      state.getMatchingFreelancers.isError = false;
      state.getMatchingFreelancers.success = true;
    },
    getMatchingFreelancersRejected: (state, action) => {
      state.getMatchingFreelancers.data = null;
      state.getMatchingFreelancers.loading = false;
      state.getMatchingFreelancers.isError = true;
      state.getMatchingFreelancers.success = false;
    },

    // Get Matching Freelancers
    updateMatchingFreelancersPending: (state) => {
      state.updateMatchingFreelancers.loading = true;
      state.updateMatchingFreelancers.isError = false;
      state.updateMatchingFreelancers.success = false;
    },
    updateMatchingFreelancersFulfilled: (state, action) => {
      state.updateMatchingFreelancers.data = action.payload;
      state.updateMatchingFreelancers.loading = false;
      state.updateMatchingFreelancers.isError = false;
      state.updateMatchingFreelancers.success = true;
    },
    updateMatchingFreelancersRejected: (state, action) => {
      state.updateMatchingFreelancers.data = null;
      state.updateMatchingFreelancers.loading = false;
      state.updateMatchingFreelancers.isError = true;
      state.updateMatchingFreelancers.success = false;
    },

    // Update Offer
    updateOfferPending: (state) => {
      state.updateOffer.loading = true;
      state.updateOffer.isError = false;
      state.updateOffer.success = false;
    },
    updateOfferFulfilled: (state, action) => {
      state.updateOffer.data = action.payload;
      state.updateOffer.loading = false;
      state.updateOffer.isError = false;
      state.updateOffer.success = true;
    },
    updateOfferRejected: (state, action) => {
      state.updateOffer.data = null;
      state.updateOffer.loading = false;
      state.updateOffer.isError = true;
      state.updateOffer.success = false;
    },

    // Get Offer Details
    getOffersDetailsPending: (state) => {
      state.detailsOffer.loading = true;
      state.detailsOffer.isError = false;
      state.detailsOffer.success = false;
    },
    getOffersDetailsFulfilled: (state, action) => {
      state.detailsOffer.data = action.payload;
      state.detailsOffer.loading = false;
      state.detailsOffer.isError = false;
      state.detailsOffer.success = true;
    },
    getOffersDetailsRejected: (state, action) => {
      state.detailsOffer.data = null;
      state.detailsOffer.loading = false;
      state.detailsOffer.isError = true;
      state.detailsOffer.success = false;
    },
    // submit Invoice
    submitInvoicePending: (state) => {
      state.submitInvoice.loading = true;
      state.submitInvoice.isError = false;
      state.submitInvoice.success = false;
    },
    submitInvoiceFulfilled: (state, action) => {
      state.submitInvoice.data = action.payload;
      state.submitInvoice.loading = false;
      state.submitInvoice.isError = false;
      state.submitInvoice.success = true;
    },
    submitInvoiceRejected: (state, action) => {
      state.submitInvoice.data = null;
      state.submitInvoice.loading = false;
      state.submitInvoice.isError = true;
      state.submitInvoice.success = false;
    },

    //update invoice status
    updateInvoiceStatusPending: (state) => {
      state.updateInvoiceStatus.loading = true;
      state.updateInvoiceStatus.isError = false;
      state.updateInvoiceStatus.success = false;
    },
    updateInvoiceStatusFulfilled: (state, action) => {
      state.updateInvoiceStatus.data = action.payload;
      state.updateInvoiceStatus.loading = false;
      state.updateInvoiceStatus.isError = false;
      state.updateInvoiceStatus.success = true;
    },
    updateInvoiceStatusRejected: (state, action) => {
      state.updateInvoiceStatus.data = null;
      state.updateInvoiceStatus.loading = false;
      state.updateInvoiceStatus.isError = true;
      state.updateInvoiceStatus.success = false;
    },

    // Get List Invoices
    getListInvoicesPending: (state) => {
      state.getListInvoices.loading = true;
      state.getListInvoices.isError = false;
      state.getListInvoices.success = false;
    },
    getListInvoicesFulfilled: (state, action) => {
      state.getListInvoices.data = action.payload;
      state.getListInvoices.loading = false;
      state.getListInvoices.isError = false;
      state.getListInvoices.success = true;
    },
    getListInvoicesRejected: (state, action) => {
      state.getListInvoices.data = null;
      state.getListInvoices.loading = false;
      state.getListInvoices.isError = true;
      state.getListInvoices.success = false;
    },
    // update vInvoices
    updateInvoiceFreelancerPending: (state) => {
      state.updateInvoiceFreelancer.loading = true;
      state.updateInvoiceFreelancer.isError = false;
      state.updateInvoiceFreelancer.success = false;
    },
    updateInvoiceFreelancerFulfilled: (state, action) => {
      state.updateInvoiceFreelancer.data = action.payload;
      state.updateInvoiceFreelancer.loading = false;
      state.updateInvoiceFreelancer.isError = false;
      state.updateInvoiceFreelancer.success = true;
    },
    updateInvoiceFreelancerRejected: (state, action) => {
      state.updateInvoiceFreelancer.data = null;
      state.updateInvoiceFreelancer.loading = false;
      state.updateInvoiceFreelancer.isError = true;
      state.updateInvoiceFreelancer.success = false;
    },

    // update contract status
    updateContractStatusPending: (state) => {
      state.updateContractStatus.loading = true;
      state.updateContractStatus.isError = false;
      state.updateContractStatus.success = false;
    },
    updateContractStatusFulfilled: (state, action) => {
      state.updateContractStatus.data = action.payload;
      state.updateContractStatus.loading = false;
      state.updateContractStatus.isError = false;
      state.updateContractStatus.success = true;
    },
    updateContractStatusRejected: (state, action) => {
      state.updateContractStatus.data = null;
      state.updateContractStatus.loading = false;
      state.updateContractStatus.isError = true;
      state.updateContractStatus.success = false;
    },

    //Rating freelancer
    freelancerRatingPending: (state) => {
      state.freelancerRating.loading = true;
      state.freelancerRating.isError = false;
      state.freelancerRating.success = false;
    },
    freelancerRatingFulfilled: (state, action) => {
      state.freelancerRating.data = action.payload;
      state.freelancerRating.loading = false;
      state.freelancerRating.isError = false;
      state.freelancerRating.success = true;
    },
    freelancerRatingRejected: (state, action) => {
      state.freelancerRating.data = null;
      state.freelancerRating.loading = false;
      state.freelancerRating.isError = true;
      state.freelancerRating.success = false;
    },

    //Rating freelancer
    applyToOfferPending: (state) => {
      state.applyToOffer.loading = true;
      state.applyToOffer.isError = false;
      state.applyToOffer.success = false;
    },
    applyToOfferFulfilled: (state, action) => {
      state.applyToOffer.data = action.payload;
      state.applyToOffer.loading = false;
      state.applyToOffer.isError = false;
      state.applyToOffer.success = true;
    },
    applyToOfferRejected: (state, action) => {
      state.applyToOffer.data = null;
      state.applyToOffer.loading = false;
      state.applyToOffer.isError = true;
      state.applyToOffer.success = false;
    },

    //Rating freelancer
    listOfferApplicationsPending: (state) => {
      state.listOfferApplications.loading = true;
      state.listOfferApplications.isError = false;
      state.listOfferApplications.success = false;
    },
    listOfferApplicationsFulfilled: (state, action) => {
      state.listOfferApplications.data = action.payload;
      state.listOfferApplications.loading = false;
      state.listOfferApplications.isError = false;
      state.listOfferApplications.success = true;
    },
    listOfferApplicationsRejected: (state, action) => {
      state.listOfferApplications.data = null;
      state.listOfferApplications.loading = false;
      state.listOfferApplications.isError = true;
      state.listOfferApplications.success = false;
    },
  },
});

export const {
  // Create Offer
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

  //update matching
  updateMatchingFreelancersPending,
  updateMatchingFreelancersFulfilled,
  updateMatchingFreelancersRejected,

  // Update Offer
  updateOfferPending,
  updateOfferFulfilled,
  updateOfferRejected,

  getOffersDetailsPending,
  getOffersDetailsFulfilled,
  getOffersDetailsRejected,

  submitInvoicePending,
  submitInvoiceFulfilled,
  submitInvoiceRejected,

  updateInvoiceStatusPending,
  updateInvoiceStatusFulfilled,
  updateInvoiceStatusRejected,

  // Get List Invoices
  getListInvoicesPending,
  getListInvoicesFulfilled,
  getListInvoicesRejected,

  // update vInvoices
  updateInvoiceFreelancerPending,
  updateInvoiceFreelancerFulfilled,
  updateInvoiceFreelancerRejected,

  // update contract status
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
} = gestionOffersSlice.actions;

// Selectors
export const selectAcceptJobApplication = (state) => state.gestionOffers.acceptJobApplication;
export const selectRefuseJobApplication = (state) => state.gestionOffers.refuseJobApplication;
export const selectCreateOffer = (state) => state.gestionOffers.createOffer;
export const selectDetailsOffer = (state) => state.gestionOffers.detailsOffer;
export const selectApplyToOffer = (state) => state.gestionOffers.applyToOffer;
export const selectListApplicantOffer = (state) =>
  state.gestionOffers.listOfferApplications;
export const selectDeleteOffer = (state) => state.gestionOffers.deleteOffer;
export const selectGetOffersList = (state) => state.gestionOffers.getOffersList;
export const selectUpdateContractStatus = (state) =>
  state.gestionOffers.updateContractStatus;
export const selectGetMatchingFreelancers = (state) =>
  state.gestionOffers.getMatchingFreelancers;
export const selectUpdateMatchingFreelancers = (state) =>
  state.gestionOffers.updateMatchingFreelancers;
export const selectUpdateOffer = (state) => state.gestionOffers.updateOffer;

export const selectSubmitInvoice = (state) => state.gestionOffers.submitInvoice;
export const selectUpdateInvoiceStatus = (state) =>
  state.gestionOffers.updateInvoiceStatus;
export const selectGetListInvoices = (state) =>
  state.gestionOffers.getListInvoices;
export const selectUpdateInvoiceFreelancer = (state) =>
  state.gestionOffers.updateInvoiceFreelancer;
export const selectRateFreelancer = (state) =>
  state.gestionOffers.freelancerRating;
export default gestionOffersSlice.reducer;
