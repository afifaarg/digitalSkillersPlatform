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
  mesContracts: {
    data: null,
    isError: false,
    loading: false,
    success: false,
  },
  OffresPostulables: {
    data: null,
    isError: false,
    loading: false,
    success: false,
  },
  detailsContract: {
    data: null,
    isError: false,
    loading: false,
    success: false,
  },
  detailsOffrePostulable: {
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
    // Mescontracts
    mesContractsPending: (state) => {
      state.mesContracts.loading = true;
      state.mesContracts.isError = false;
      state.mesContracts.success = false;
    },
    mesContractsFulfilled: (state, action) => {
      state.mesContracts.data = action.payload;
      state.mesContracts.loading = false;
      state.mesContracts.isError = false;
      state.mesContracts.success = true;
    },
    mesContractsRejected: (state, action) => {
      state.mesContracts.data = null;
      state.mesContracts.loading = false;
      state.mesContracts.isError = true;
      state.mesContracts.success = false;
    },
    detailsContractPending: (state) => {
      state.detailsContract.loading = true;
      state.detailsContract.isError = false;
      state.detailsContract.success = false;
    },
    detailsContractFulfilled: (state, action) => {
      state.detailsContract.data = action.payload;
      state.detailsContract.loading = false;
      state.detailsContract.isError = false;
      state.detailsContract.success = true;
    },
    detailsContractRejected: (state, action) => {
      state.detailsContract.data = null;
      state.detailsContract.loading = false;
      state.detailsContract.isError = true;
      state.detailsContract.success = false;
    },
    // OffresPostulables
    offresPostulablesPending: (state) => {
      state.OffresPostulables.loading = true;
      state.OffresPostulables.isError = false;
      state.OffresPostulables.success = false;
    },
    offresPostulablesFulfilled: (state, action) => {
      state.OffresPostulables.data = action.payload;
      state.OffresPostulables.loading = false;
      state.OffresPostulables.isError = false;
      state.OffresPostulables.success = true;
    },
    offresPostulablesRejected: (state, action) => {
      state.OffresPostulables.data = null;
      state.OffresPostulables.loading = false;
      state.OffresPostulables.isError = true;
      state.OffresPostulables.success = false;
    },
    detailsOffrePostulablePending: (state) => {
      state.detailsOffrePostulable.loading = true;
      state.detailsOffrePostulable.isError = false;
      state.detailsOffrePostulable.success = false;
    },
    detailsOffrePostulableFulfilled: (state, action) => {
      state.detailsOffrePostulable.data = action.payload;
      state.detailsOffrePostulable.loading = false;
      state.detailsOffrePostulable.isError = false;
      state.detailsOffrePostulable.success = true;
    },
    detailsOffrePostulableRejected: (state, action) => {
      state.detailsOffrePostulable.data = null;
      state.detailsOffrePostulable.loading = false;
      state.detailsOffrePostulable.isError = true;
      state.detailsOffrePostulable.success = false;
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

export const selectMesContracts = (state) => state.gestionProfileFreelancer.mesContracts;
export const selectOffresPostulables = (state) => state.gestionProfileFreelancer.OffresPostulables;
export const selectDetailsContract = (state) => state.gestionProfileFreelancer.detailsContract;
export const selectDetailsOffre = (state) => state.gestionProfileFreelancer.detailsOffrePostulable;

export default gestionProfileFreelancerSlice.reducer;