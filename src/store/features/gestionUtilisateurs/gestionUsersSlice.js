import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  signUpEmployeur: {
    data: null,
    isError: false,
    loading: false,
  },
  signUpFreelancer: {
    data: null,
    isError: false,
    loading: false,
  },
  profileFreelancer: {
    data: null,
    isError: false,
    loading: false,
    success: false,
  },
  updateProfileFreelancer: {
    data: null,
    isError: false,
    loading: false,
    success: false,
  },
  profileEmployeur: {
    data: null,
    isError: false,
    loading: false,
    success: false,
  },
  updateProfileEmployeur: {
    data: null,
    isError: false,
    loading: false,
    success: false,
  },
  signInAuth: {
    data: null,
    isError: false,
    loading: false,
    success: false,
  },
  logout: {
    isError: false,
    loading: false,
    success: false,
  },
  // New states for subscription plans
  listeSubscriptionPlans: {
    data: null,
    isError: false,
    loading: false,
    success: false,
  },
  subscribeToPlan: {
    data: null,
    isError: false,
    loading: false,
    success: false,
  },
  paiementHistory: {
    data: null,
    isError: false,
    loading: false,
    success: false,
  },
  // New states for CV management
  createCv: {
    data: null,
    isError: false,
    loading: false,
    success: false,
  },
  listeCv: {
    data: null,
    isError: false,
    loading: false,
    success: false,
  },
  updateCv: {
    data: null,
    isError: false,
    loading: false,
    success: false,
  },
  listeFreelancers: {
    data: null,
    isError: false,
    loading: false,
    success: false,
  },
  getListeNotifications: {
    data: null,
    isError: false,
    loading: false,
  },
  markNotificationAsRead: {
    data: null,
    isError: false,
    loading: false,
  },

   // Reclamations
  getListeReclamations: {
    data: null,
    isError: false,
    loading: false,
  },
  addReclamation: {
    data: null,
    isError: false,
    loading: false,
  },
  updateReclamation: {
    data: null,
    isError: false,
    loading: false,
  },
  deleteReclamation: {
    data: null,
    isError: false,
    loading: false,
  },
};

export const gestionUtilisateursSlice = createSlice({
  name: "gestionUtilisateurs",
  initialState,
  reducers: {
    signUpEmployeurPending: (state) => {
      state.signUpEmployeur.loading = true;
      state.signUpEmployeur.isError = false;
    },
    signUpEmployeurFulfilled: (state, action) => {
      state.signUpEmployeur.data = action.payload;
      state.signUpEmployeur.loading = false;
      state.signUpEmployeur.isError = false;
    },
    signUpEmployeurRejected: (state, action) => {
      state.signUpEmployeur.loading = false;
      state.signUpEmployeur.isError = true;
    },

    // Freelancer SignUp part
    signUpFreelancerPending: (state) => {
      state.signUpFreelancer.loading = true;
      state.signUpFreelancer.isError = false;
    },
    signUpFreelancerFulfilled: (state, action) => {
      state.signUpFreelancer.data = action.payload;
      state.signUpFreelancer.loading = false;
      state.signUpFreelancer.isError = false;
    },
    signUpFreelancerRejected: (state, action) => {
      state.signUpFreelancer.loading = false;
      state.signUpFreelancer.isError = true;
    },

    // SignIn Part
    signInAuthPending: (state) => {
      state.signInAuth.loading = true;
      state.signInAuth.isError = false;
      state.signInAuth.success = false;
    },
    signInAuthFulfilled: (state, action) => {
      state.signInAuth.data = action.payload;
      state.signInAuth.loading = false;
      state.signInAuth.isError = false;
      state.signInAuth.success = true;
    },
    signInAuthRejected: (state, action) => {
      state.signInAuth.loading = false;
      state.signInAuth.isError = true;
      state.signInAuth.success = false;
    },

    //logout slices
    logoutPending: (state) => {
      state.logout.loading = true;
      state.logout.isError = false;
      state.logout.success = false;
    },
    logoutFulfilled: (state, action) => {
      state.signInAuth.data = "";
      state.logout.loading = false;
      state.logout.isError = false;
      state.logout.success = true;
    },
    logoutRejected: (state, action) => {
      state.logout.loading = false;
      state.logout.isError = true;
      state.logout.success = false;
    },

    // Freelancer profile
    profileFreelancerPending: (state) => {
      state.profileFreelancer.loading = true;
      state.profileFreelancer.isError = false;
      state.profileFreelancer.success = false;
    },
    profileFreelancerFulfilled: (state, action) => {
      state.profileFreelancer.data = action.payload;
      state.profileFreelancer.loading = false;
      state.profileFreelancer.isError = false;
      state.profileFreelancer.success = true;
    },
    profileFreelancerRejected: (state, action) => {
      state.profileFreelancer.data = "";
      state.profileFreelancer.loading = false;
      state.profileFreelancer.isError = true;
      state.profileFreelancer.success = false;
    },
    // Freelancer profile
    updateProfileFreelancerPending: (state) => {
      state.updateProfileFreelancer.loading = true;
      state.updateProfileFreelancer.isError = false;
      state.updateProfileFreelancer.success = false;
    },
    updateProfileFreelancerFulfilled: (state, action) => {
      state.updateProfileFreelancer.data = action.payload;
      state.updateProfileFreelancer.loading = false;
      state.updateProfileFreelancer.isError = false;
      state.updateProfileFreelancer.success = true;
    },
    updateProfileFreelancerRejected: (state, action) => {
      state.updateProfileFreelancer.data = "";
      state.updateProfileFreelancer.loading = false;
      state.updateProfileFreelancer.isError = true;
      state.updateProfileFreelancer.success = false;
    },

    // Employeur profile
    profileEmployeurPending: (state) => {
      state.profileEmployeur.loading = true;
      state.profileEmployeur.isError = false;
      state.profileEmployeur.success = false;
    },
    profileEmployeurFulfilled: (state, action) => {
      state.profileEmployeur.data = action.payload;
      state.profileEmployeur.loading = false;
      state.profileEmployeur.isError = false;
      state.profileEmployeur.success = true;
    },
    profileEmployeurRejected: (state, action) => {
      state.profileEmployeur.data = "";
      state.profileEmployeur.loading = false;
      state.profileEmployeur.isError = true;
      state.profileEmployeur.success = false;
    },
    // Employeur profile
    updateProfileEmployeurPending: (state) => {
      state.updateProfileEmployeur.loading = true;
      state.updateProfileEmployeur.isError = false;
      state.updateProfileEmployeur.success = false;
    },
    updateProfileEmployeurFulfilled: (state, action) => {
      state.updateProfileEmployeur.data = action.payload;
      state.updateProfileEmployeur.loading = false;
      state.updateProfileEmployeur.isError = false;
      state.updateProfileEmployeur.success = true;
    },
    updateProfileEmployeurRejected: (state, action) => {
      state.updateProfileEmployeur.data = "";
      state.updateProfileEmployeur.loading = false;
      state.updateProfileEmployeur.isError = true;
      state.updateProfileEmployeur.success = false;
    },

    // Subscription Plans
    getListeSubscriptionPlansPending: (state) => {
      state.listeSubscriptionPlans.loading = true;
      state.listeSubscriptionPlans.isError = false;
      state.listeSubscriptionPlans.success = false;
    },
    getListeSubscriptionPlansFulfilled: (state, action) => {
      state.listeSubscriptionPlans.data = action.payload;
      state.listeSubscriptionPlans.loading = false;
      state.listeSubscriptionPlans.isError = false;
      state.listeSubscriptionPlans.success = true;
    },
    getListeSubscriptionPlansRejected: (state, action) => {
      state.listeSubscriptionPlans.data = null;
      state.listeSubscriptionPlans.loading = false;
      state.listeSubscriptionPlans.isError = true;
      state.listeSubscriptionPlans.success = false;
    },

    // Subscribe to Plan
    subscribeToPlanPending: (state) => {
      state.subscribeToPlan.loading = true;
      state.subscribeToPlan.isError = false;
      state.subscribeToPlan.success = false;
    },
    subscribeToPlanFulfilled: (state, action) => {
      state.subscribeToPlan.data = action.payload;
      state.subscribeToPlan.loading = false;
      state.subscribeToPlan.isError = false;
      state.subscribeToPlan.success = true;
    },
    subscribeToPlanRejected: (state, action) => {
      state.subscribeToPlan.data = null;
      state.subscribeToPlan.loading = false;
      state.subscribeToPlan.isError = true;
      state.subscribeToPlan.success = false;
    },

    // Save Payment History
    savePaiementHistoryPending: (state) => {
      state.paiementHistory.loading = true;
      state.paiementHistory.isError = false;
      state.paiementHistory.success = false;
    },
    savePaiementHistoryFulfilled: (state, action) => {
      state.paiementHistory.data = action.payload;
      state.paiementHistory.loading = false;
      state.paiementHistory.isError = false;
      state.paiementHistory.success = true;
    },
    savePaiementHistoryRejected: (state, action) => {
      state.paiementHistory.data = null;
      state.paiementHistory.loading = false;
      state.paiementHistory.isError = true;
      state.paiementHistory.success = false;
    },

    // Create CV
    createCvPending: (state) => {
      state.createCv.loading = true;
      state.createCv.isError = false;
      state.createCv.success = false;
    },
    createCvFulfilled: (state, action) => {
      state.createCv.data = action.payload;
      state.createCv.loading = false;
      state.createCv.isError = false;
      state.createCv.success = true;
    },
    createCvRejected: (state, action) => {
      state.createCv.data = null;
      state.createCv.loading = false;
      state.createCv.isError = true;
      state.createCv.success = false;
    },

    // Get List CV
    getListCvPending: (state) => {
      state.listeCv.loading = true;
      state.listeCv.isError = false;
      state.listeCv.success = false;
    },
    getListCvFulfilled: (state, action) => {
      state.listeCv.data = action.payload;
      state.listeCv.loading = false;
      state.listeCv.isError = false;
      state.listeCv.success = true;
    },
    getListCvRejected: (state, action) => {
      state.listeCv.data = null;
      state.listeCv.loading = false;
      state.listeCv.isError = true;
      state.listeCv.success = false;
    },

    // Update CV
    updateCvPending: (state) => {
      state.updateCv.loading = true;
      state.updateCv.isError = false;
      state.updateCv.success = false;
    },
    updateCvFulfilled: (state, action) => {
      state.updateCv.data = action.payload;
      state.updateCv.loading = false;
      state.updateCv.isError = false;
      state.updateCv.success = true;
    },
    updateCvRejected: (state, action) => {
      state.updateCv.data = null;
      state.updateCv.loading = false;
      state.updateCv.isError = true;
      state.updateCv.success = false;
    },
    // FREELANCERS
    listeFreelancersPending: (state) => {
      state.listeFreelancers.loading = true;
      state.listeFreelancers.isError = false;
      state.listeFreelancers.success = false;
    },
    listeFreelancersFulfilled: (state, action) => {
      state.listeFreelancers.data = action.payload;
      state.listeFreelancers.loading = false;
      state.listeFreelancers.isError = false;
      state.listeFreelancers.success = true;
    },
    listeFreelancersRejected: (state, action) => {
      state.listeFreelancers.data = null;
      state.listeFreelancers.loading = false;
      state.listeFreelancers.isError = true;
      state.listeFreelancers.success = false;
    },

    // Get Liste Notifications
    getListeNotificationsPending: (state) => {
      state.getListeNotifications.loading = true;
      state.getListeNotifications.isError = false;
    },
    getListeNotificationsFulfilled: (state, action) => {
      state.getListeNotifications.data = action.payload;
      state.getListeNotifications.loading = false;
      state.getListeNotifications.isError = false;
    },
    getListeNotificationsRejected: (state, action) => {
      state.getListeNotifications.loading = false;
      state.getListeNotifications.isError = true;
    },

    // Mark Notification As Read
    markNotificationAsReadPending: (state) => {
      state.markNotificationAsRead.loading = true;
      state.markNotificationAsRead.isError = false;
    },
    markNotificationAsReadFulfilled: (state, action) => {
      state.markNotificationAsRead.data = action.payload;
      state.markNotificationAsRead.loading = false;
      state.markNotificationAsRead.isError = false;
    },
    markNotificationAsReadRejected: (state, action) => {
      state.markNotificationAsRead.loading = false;
      state.markNotificationAsRead.isError = true;
    },

    addReclamationPending: (state) => {
      state.addReclamation.loading = true;
      state.addReclamation.isError = false;
    },
    addReclamationFulfilled: (state, action) => {
      state.addReclamation.data = action.payload;
      state.addReclamation.loading = false;
      state.addReclamation.isError = false;
    },
    addReclamationRejected: (state, action) => {
      state.addReclamation.loading = false;
      state.addReclamation.isError = true;
    },
    getListeReclamationsPending: (state) => {
      state.getListeReclamations.loading = true;
      state.getListeReclamations.isError = false;
    },
    getListeReclamationsFulfilled: (state, action) => {
      state.getListeReclamations.data = action.payload;
      state.getListeReclamations.loading = false;
      state.getListeReclamations.isError = false;
    },
    getListeReclamationsRejected: (state, action) => {
      state.getListeReclamations.loading = false;
      state.getListeReclamations.isError = true;
    },

    // Update Reclamation
    updateReclamationPending: (state) => {
      state.updateReclamation.loading = true;
      state.updateReclamation.isError = false;
    },
    updateReclamationFulfilled: (state, action) => {
      state.updateReclamation.data = action.payload;
      state.updateReclamation.loading = false;
      state.updateReclamation.isError = false;
    },
    updateReclamationRejected: (state, action) => {
      state.updateReclamation.loading = false;
      state.updateReclamation.isError = true;
    },

    // Delete Reclamation
    deleteReclamationPending: (state) => {
      state.deleteReclamation.loading = true;
      state.deleteReclamation.isError = false;
    },
    deleteReclamationFulfilled: (state, action) => {
      state.deleteReclamation.data = action.payload;
      state.deleteReclamation.loading = false;
      state.deleteReclamation.isError = false;
    },
    deleteReclamationRejected: (state, action) => {
      state.deleteReclamation.loading = false;
      state.deleteReclamation.isError = true;
    },
  },
});

export const {
  signUpEmployeurPending,
  signUpEmployeurFulfilled,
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

  // New actions for subscription plans and CV management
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

  getListeNotificationsPending,
  getListeNotificationsFulfilled,
  getListeNotificationsRejected,

  markNotificationAsReadPending,
  markNotificationAsReadFulfilled,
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
} = gestionUtilisateursSlice.actions;

export const selectGetListFreelancers = (state) =>
  state.gestionUtilisateurs.listeFreelancers;

 export const selectGetListeReclamations = (state) =>
  state.gestionUtilisateurs.getListeReclamations;
export const selectUpdateReclamation = (state) =>
  state.gestionUtilisateurs.updateReclamation;
export const selectDeleteReclamation = (state) =>
  state.gestionUtilisateurs.deleteReclamation;

export const selectsignUpEmployeur = (state) =>
  state.gestionUtilisateurs.signUpEmployeur;

export const selectSignUpFreelancer = (state) =>
  state.gestionUtilisateurs.signUpFreelancer;

export const selectFreelancerProfile = (state) =>
  state.gestionUtilisateurs.profileFreelancer;

export const selectEmployeurProfile = (state) =>
  state.gestionUtilisateurs.profileEmployeur;

export const selectUpdateFreelancerProfile = (state) =>
  state.gestionUtilisateurs.updateProfileFreelancer;

export const selectUpdateEmployeurProfile = (state) =>
  state.gestionUtilisateurs.updateProfileEmployeur;

export const selectSignInAuth = (state) => state.gestionUtilisateurs.signInAuth;

export const selectLogOut = (state) => state.gestionUtilisateurs.logout;

// New selectors for subscription plans and CV management
export const selectListeSubscriptionPlans = (state) =>
  state.gestionUtilisateurs.listeSubscriptionPlans;

export const selectSubscribeToPlan = (state) =>
  state.gestionUtilisateurs.subscribeToPlan;

export const selectPaiementHistory = (state) =>
  state.gestionUtilisateurs.paiementHistory;

export const selectCreateCv = (state) => state.gestionUtilisateurs.createCv;

export const selectListeCv = (state) => state.gestionUtilisateurs.listeCv;

export const selectUpdateCv = (state) => state.gestionUtilisateurs.updateCv;

export const selectGetListeNotifications = (state) =>
  state.gestionUtilisateurs.getListeNotifications;
export const selectMarkNotificationAsRead = (state) =>
  state.gestionUtilisateurs.markNotificationAsRead;

export default gestionUtilisateursSlice.reducer;
