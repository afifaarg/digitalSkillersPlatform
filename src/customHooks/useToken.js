import { useSelector } from "react-redux";
import { selectSignInAuth } from "../store/features/gestionUtilisateurs/gestionUsersSlice";

const useToken = () => {
  const authData = {
    access: localStorage.getItem("accessToken"),
    refresh: localStorage.getItem("refreshToken"),
  };
  const getAuthHeaders = () => {
    if (!authData?.access) {
      return {};
    }

    return {
      Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
      "Content-Type": "application/json",
    };
  };

  const getRefreshHeaders = () => {
    if (!authData?.refresh) {
      return {};
    }

    return {
      Authorization: `Bearer ${authData.refresh}`,
      "Content-Type": "application/json",
    };
  };

  const isAuthenticated = () => {
    return localStorage.getItem("accessToken");
  };

  const getUserRole = () => {
    try {
      if (authData?.access) {
        const payload = localStorage.getItem("role");

        return payload || null;
      }
    } catch (error) {
      console.error("Error decoding token:", error);
    }
    return null;
  };

  const getUserId = () => {
    try {
      if (authData?.access) {
        const payload = JSON.parse(
          atob(localStorage.getItem("accessToken").split(".")[1])
        );
        return payload.user_id || null;
      }
    } catch (error) {
      console.error("Error decoding token:", error);
    }
    return null;
  };

  const getIdUser = () => {
    return localStorage.getItem("Userid") || "";
  };
  const getSubscriptionData = () => {
    try {
      const token = localStorage.getItem("accessToken");
      if (!token) {
        console.warn("No access token found in localStorage");
        return null;
      }

      const payload = JSON.parse(atob(token.split(".")[1]));

      return {
        active_subscription: payload.active_subscription,
        subscription: payload.subscription,
      };
    } catch (error) {
      console.error("Error decoding token:", error);
      return null;
    }
  };
  return {
    accessToken: authData?.access || null,
    refreshToken: authData?.refresh || null,
    role: authData?.role || null,
    authData,
    getAuthHeaders,
    getRefreshHeaders,
    getIdUser,
    isAuthenticated,
    getUserRole,
    getSubscriptionData,
    getUserId,
  };
};

export default useToken;
