// your-service-file.js
import {
  offerApplicationsUrl,
  offersUrl,
  ratingUrl,
} from "../appUrls/gestionUsersUrls";
import { axiosInstance } from "../axiosConfig";

export const applyToOfferService = (params) => {
  return axiosInstance.post(offerApplicationsUrl, params);
};
export const getListOfferApplicationsService = (params) => {
  return axiosInstance.get(offerApplicationsUrl, params);
};
export const createOfferService = (params) => {
  return axiosInstance.post(offersUrl, params);
};
export const rateFreelancerService = (params) => {
  return axiosInstance.post(ratingUrl, params);
};
export const updateContractStatusService = (contractId, params) => {
  return axiosInstance.post(
    `/work-contracts/${contractId}/update-status/`,
    params
  );
};
export const acceptJobApplicationService = (applicationId) => {
  return axiosInstance.post(
    `/offer-applicants/${applicationId}/accept_application/`
  );
};
export const refuseJobApplicationService = (applicationId, params) => {
  return axiosInstance.post(
    `/offer-applicants/${applicationId}/accept_application/`,{params}
    
  );
};
export const updateInvoiceFreelancerService = (invoiceId, params) => {
  return axiosInstance.put(`/invoices/${invoiceId}/`, params);
};

export const deleteOfferService = (params) => {
  return axiosInstance.delete(`${offersUrl}${params}/`);
};

export const getOffersListService = (params) => {
  return axiosInstance.get(offersUrl, { params });
};
export const getOffersDetailsService = (params) => {
  return axiosInstance.get(`${offersUrl}${params}/`);
};

export const getMatchingFreelancersService = (params) => {
  return axiosInstance.post(`/match-freelancers/`, { ...params });
};
export const updateMatchingFreelancersService = (params) => {
  return axiosInstance.post(`/matched-profiles/${params.id}/update-status/`, {
    ...params,
  });
};
export const submitInvoiceService = (params) => {
  return axiosInstance.post(`/invoices/`, {
    ...params,
  });
};
export const getInvoiceService = (contractId) => {
  return axiosInstance.get(`/invoices/?work_contract=${contractId}`);
};
export const updateInvoiceStatusService = (params) => {
  return axiosInstance.post(`/invoice-decisions/`, {
    ...params,
  });
};

export const updateOfferService = (params) => {
  return axiosInstance.put(`${offersUrl}${params.id}/`, params);
};
