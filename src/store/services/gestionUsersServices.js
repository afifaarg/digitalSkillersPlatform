import {
	signupEmployeurUrl,
	signUpFreelancerUrl,
	signInUrl,
	logoutUrl,
	profileFreelancerUrl,
	updateProfileFreelancerUrl,
	profileEmployeurUrl,
	// New URLs
	listeSubscriptionPlansUrl,
	subscribeToPlanUrl,
	savePaiementHistoryUrl,
	createCvUrl,
	getListCvUrl,
	updateCvUrl,
	getListeNotificationsUrl,
	reclamationsUrl,
	confirmPaiementUrl,
} from "../appUrls/gestionUsersUrls";
import { axiosInstance } from "../axiosConfig";

export const getListeReclamationsService = (params) => {
	return axiosInstance.get(reclamationsUrl, { params });
};

export const addReclamationService = (data) => {
	return axiosInstance.post(reclamationsUrl, data);
};

export const updateReclamationService = (params) => {
	return axiosInstance.put(`${reclamationsUrl}${params.id}/`, params);
};

export const deleteReclamationService = (id) => {
	return axiosInstance.delete(`${reclamationsUrl}${id}/`);
};
export const signUpEmployeurService = (parametres) => {
	return axiosInstance.post(signupEmployeurUrl, {
		...parametres,
	});
};

export const signUpFreelancerService = (parametres) => {
	return axiosInstance.post(signUpFreelancerUrl, {
		...parametres,
	});
};

export const profileFreelancerService = (freelancerId) => {
	return axiosInstance.get(`${profileFreelancerUrl}${freelancerId}`);
};

export const getListeFreelancers = (freelancerId) => {
	return axiosInstance.get(`${profileFreelancerUrl}`);
};

export const updateProfileFreelancerService = (params) => {
	return axiosInstance.put(
		`${updateProfileFreelancerUrl}${params.id}/`,
		params,
	);
};

export const profileEmployeurService = (EmployeurId) => {
	return axiosInstance.get(`${profileEmployeurUrl}${EmployeurId}`);
};

export const updateProfileEmployeurService = (params) => {
	return axiosInstance.put(`${profileEmployeurUrl}${params.id}/`, params);
};

export const signInService = (parametres) => {
	return axiosInstance.post(signInUrl, {
		...parametres,
	});
};

export const logoutService = (refreshToken) => {
	return axiosInstance.post(logoutUrl, {
		refresh_token: refreshToken,
	});
};

// New Services for Subscription Plans and CV Management

export const getListeSubscriptionPlansService = () => {
	return axiosInstance.get(listeSubscriptionPlansUrl);
};

export const subscribeToPlanService = (parametres) => {
	return axiosInstance.post(subscribeToPlanUrl, {
		...parametres,
	});
};

export const confirmPaiementService = (parametres) => {
	return axiosInstance.post(confirmPaiementUrl, {
		...parametres,
	});
};
export const savePaiementHistoryService = (parametres) => {
	return axiosInstance.get(savePaiementHistoryUrl, {
		...parametres,
	});
};

export const createCvService = (parametres) => {
	return axiosInstance.post(createCvUrl, {
		...parametres,
	});
};

export const getListCvService = (idCv = "") => {
	return axiosInstance.get(`${getListCvUrl}/${idCv ? idCv : ""}`);
};

export const updateCvService = (params) => {
	return axiosInstance.put(`${updateCvUrl}${params.id}/`, params);
};

export const getListeNotificationsService = (parametres) => {
	return axiosInstance.get(getListeNotificationsUrl, {
		params: parametres,
	});
};

export const markNotificationAsReadService = (id) => {
	return axiosInstance.put(`${getListeNotificationsUrl}/${id}/`, {
		read: true,
	});
};
