import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  // Education
  updateEducation: {
    data: null,
    isError: false,
    loading: false,
    success: false,
  },
  addEducation: {
    data: null,
    isError: false,
    loading: false,
    success: false,
  },
  deleteEducation: {
    data: null,
    isError: false,
    loading: false,
    success: false,
  },

  // Experience
  updateExperience: {
    data: null,
    isError: false,
    loading: false,
    success: false,
  },
  addExperience: {
    data: null,
    isError: false,
    loading: false,
    success: false,
  },
  deleteExperience: {
    data: null,
    isError: false,
    loading: false,
    success: false,
  },

  // Certifications
  updateCertification: {
    data: null,
    isError: false,
    loading: false,
    success: false,
  },
  addCertification: {
    data: null,
    isError: false,
    loading: false,
    success: false,
  },
  deleteCertification: {
    data: null,
    isError: false,
    loading: false,
    success: false,
  },
};

export const gestionProfileFreelancerSlice = createSlice({
  name: "gestionProfileFreelancer",
  initialState,
  reducers: {
    // Education - Update
    updateEducationPending: (state) => {
      state.updateEducation.loading = true;
      state.updateEducation.isError = false;
      state.updateEducation.success = false;
    },
    updateEducationFulfilled: (state, action) => {
      state.updateEducation.data = action.payload;
      state.updateEducation.loading = false;
      state.updateEducation.isError = false;
      state.updateEducation.success = true;
    },
    updateEducationRejected: (state, action) => {
      state.updateEducation.data = null;
      state.updateEducation.loading = false;
      state.updateEducation.isError = true;
      state.updateEducation.success = false;
    },

    // Education - Add
    addEducationPending: (state) => {
      state.addEducation.loading = true;
      state.addEducation.isError = false;
      state.addEducation.success = false;
    },
    addEducationFulfilled: (state, action) => {
      state.addEducation.data = action.payload;
      state.addEducation.loading = false;
      state.addEducation.isError = false;
      state.addEducation.success = true;
    },
    addEducationRejected: (state, action) => {
      state.addEducation.data = null;
      state.addEducation.loading = false;
      state.addEducation.isError = true;
      state.addEducation.success = false;
    },

    // Education - Delete
    deleteEducationPending: (state) => {
      state.deleteEducation.loading = true;
      state.deleteEducation.isError = false;
      state.deleteEducation.success = false;
    },
    deleteEducationFulfilled: (state, action) => {
      state.deleteEducation.data = action.payload;
      state.deleteEducation.loading = false;
      state.deleteEducation.isError = false;
      state.deleteEducation.success = true;
    },
    deleteEducationRejected: (state, action) => {
      state.deleteEducation.data = null;
      state.deleteEducation.loading = false;
      state.deleteEducation.isError = true;
      state.deleteEducation.success = false;
    },

    // Experience - Update
    updateExperiencePending: (state) => {
      state.updateExperience.loading = true;
      state.updateExperience.isError = false;
      state.updateExperience.success = false;
    },
    updateExperienceFulfilled: (state, action) => {
      state.updateExperience.data = action.payload;
      state.updateExperience.loading = false;
      state.updateExperience.isError = false;
      state.updateExperience.success = true;
    },
    updateExperienceRejected: (state, action) => {
      state.updateExperience.data = null;
      state.updateExperience.loading = false;
      state.updateExperience.isError = true;
      state.updateExperience.success = false;
    },

    // Experience - Add
    addExperiencePending: (state) => {
      state.addExperience.loading = true;
      state.addExperience.isError = false;
      state.addExperience.success = false;
    },
    addExperienceFulfilled: (state, action) => {
      state.addExperience.data = action.payload;
      state.addExperience.loading = false;
      state.addExperience.isError = false;
      state.addExperience.success = true;
    },
    addExperienceRejected: (state, action) => {
      state.addExperience.data = null;
      state.addExperience.loading = false;
      state.addExperience.isError = true;
      state.addExperience.success = false;
    },

    // Experience - Delete
    deleteExperiencePending: (state) => {
      state.deleteExperience.loading = true;
      state.deleteExperience.isError = false;
      state.deleteExperience.success = false;
    },
    deleteExperienceFulfilled: (state, action) => {
      state.deleteExperience.data = action.payload;
      state.deleteExperience.loading = false;
      state.deleteExperience.isError = false;
      state.deleteExperience.success = true;
    },
    deleteExperienceRejected: (state, action) => {
      state.deleteExperience.data = null;
      state.deleteExperience.loading = false;
      state.deleteExperience.isError = true;
      state.deleteExperience.success = false;
    },

    // Certification - Update
    updateCertificationPending: (state) => {
      state.updateCertification.loading = true;
      state.updateCertification.isError = false;
      state.updateCertification.success = false;
    },
    updateCertificationFulfilled: (state, action) => {
      state.updateCertification.data = action.payload;
      state.updateCertification.loading = false;
      state.updateCertification.isError = false;
      state.updateCertification.success = true;
    },
    updateCertificationRejected: (state, action) => {
      state.updateCertification.data = null;
      state.updateCertification.loading = false;
      state.updateCertification.isError = true;
      state.updateCertification.success = false;
    },

    // Certification - Add
    addCertificationPending: (state) => {
      state.addCertification.loading = true;
      state.addCertification.isError = false;
      state.addCertification.success = false;
    },
    addCertificationFulfilled: (state, action) => {
      state.addCertification.data = action.payload;
      state.addCertification.loading = false;
      state.addCertification.isError = false;
      state.addCertification.success = true;
    },
    addCertificationRejected: (state, action) => {
      state.addCertification.data = null;
      state.addCertification.loading = false;
      state.addCertification.isError = true;
      state.addCertification.success = false;
    },

    // Certification - Delete
    deleteCertificationPending: (state) => {
      state.deleteCertification.loading = true;
      state.deleteCertification.isError = false;
      state.deleteCertification.success = false;
    },
    deleteCertificationFulfilled: (state, action) => {
      state.deleteCertification.data = action.payload;
      state.deleteCertification.loading = false;
      state.deleteCertification.isError = false;
      state.deleteCertification.success = true;
    },
    deleteCertificationRejected: (state, action) => {
      state.deleteCertification.data = null;
      state.deleteCertification.loading = false;
      state.deleteCertification.isError = true;
      state.deleteCertification.success = false;
    },
  },
});

export const {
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
} = gestionProfileFreelancerSlice.actions;

// Selectors
export const selectUpdateEducation = (state) => state.gestionProfileFreelancer.updateEducation;
export const selectAddEducation = (state) => state.gestionProfileFreelancer.addEducation;
export const selectDeleteEducation = (state) => state.gestionProfileFreelancer.deleteEducation;

export const selectUpdateExperience = (state) => state.gestionProfileFreelancer.updateExperience;
export const selectAddExperience = (state) => state.gestionProfileFreelancer.addExperience;
export const selectDeleteExperience = (state) => state.gestionProfileFreelancer.deleteExperience;

export const selectUpdateCertification = (state) => state.gestionProfileFreelancer.updateCertification;
export const selectAddCertification = (state) => state.gestionProfileFreelancer.addCertification;
export const selectDeleteCertification = (state) => state.gestionProfileFreelancer.deleteCertification;

export default gestionProfileFreelancerSlice.reducer;