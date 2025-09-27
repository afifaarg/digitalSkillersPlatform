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
  updateProfileEmployeurRejected
} = gestionUtilisateursSlice.actions;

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

export default gestionUtilisateursSlice.reducer;
