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
  signInAuth: {
    data: null,
    isError: false,
    loading: false,
    success:false
  },
  logout: {
    isError: false,
    loading: false,
    success:false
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
  logoutRejected
} = gestionUtilisateursSlice.actions;

export const selectsignUpEmployeur = (state) =>
  state.gestionUtilisateurs.signUpEmployeur;

export const selectSignUpFreelancer = (state) =>
  state.gestionUtilisateurs.signUpFreelancer;

export const selectSignInAuth = (state) =>
  state.gestionUtilisateurs.signInAuth;

export const selectLogOut = (state) =>
  state.gestionUtilisateurs.logout;

export default gestionUtilisateursSlice.reducer;
