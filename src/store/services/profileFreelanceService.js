import {
  FREELANCER_CERTIFICATION_URL,
  FREELANCER_EDUCATION_URL,
  FREELANCER_EXPERIENCE_URL,
  freelancerContractUrl,
  offresPostualblesUrl,
} from "../appUrls/gestionUsersUrls";
import { axiosInstance } from "../axiosConfig";

// Education Services
export const updateEducationService = (params) => {
  return axiosInstance.put(`${FREELANCER_EDUCATION_URL}${params.id}/`, params);
};
export const addEducationService = (params) => {
  return axiosInstance.post(FREELANCER_EDUCATION_URL, params);
};

export const deleteEducationService = (params) => {
  return axiosInstance.delete(`${FREELANCER_EDUCATION_URL}${params.id}/`);
};

// Experience Services
export const updateExperienceService = (params) => {
  return axiosInstance.put(`${FREELANCER_EXPERIENCE_URL}${params.id}/`, params);
};

export const addExperienceService = (params) => {
  return axiosInstance.post(FREELANCER_EXPERIENCE_URL, params);
};

export const deleteExperienceService = (params) => {
  return axiosInstance.delete(`${FREELANCER_EXPERIENCE_URL}${params.id}/`);
};

// Certification Services
export const updateCertificationService = (params) => {
  return axiosInstance.put(
    `${FREELANCER_CERTIFICATION_URL}${params.id}/`,
    params
  );
};

export const addCertificationService = (params) => {
  return axiosInstance.post(FREELANCER_CERTIFICATION_URL, params);
};

export const deleteCertificationService = (params) => {
  return axiosInstance.delete(`${FREELANCER_CERTIFICATION_URL}${params.id}/`);
};
export const mesContractsService = (freelancerId) => {
  const role = localStorage.getItem("role") || "";
  return axiosInstance.get(
    `${freelancerContractUrl}?${
      role.toLowerCase() == "freelancer" ? "freelancer_profile" : "employer_id"
    }=${freelancerId}`
  );
};

export const detailsContractService = (contractId) => {
  return axiosInstance.get(`${freelancerContractUrl}${contractId}`);
};

export const offresPostulablesService = () => {
  return axiosInstance.get(`${offresPostualblesUrl}`);
};
export const detailsOffrePostulableService = (offreId) => {
  return axiosInstance.get(`${offresPostualblesUrl}${offreId}`);
};

