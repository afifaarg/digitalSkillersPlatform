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
  },
});

export const {
  signUpEmployeurPending,
  signUpEmployeurFulfilled,
  signUpEmployeurRejected,

  signUpFreelancerPending,
  signUpFreelancerFulfilled,
  signUpFreelancerRejected,
} = gestionUtilisateursSlice.actions;

export const selectsignUpEmployeur = (state) =>
  state.gestionUtilisateurs.signUpEmployeur;

export const selectSignUpFreelancer = (state) =>
  state.gestionUtilisateurs.signUpFreelancer;

export default gestionUtilisateursSlice.reducer;
