import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import AppLayout from "./layout";
import routes from "./routes";
import Page404 from "./global/ErrorTemplates/Page404";
import { ConfigProvider } from "antd";
import MainLayout from "./layout/EmployerLayout/MainLayout";
import PrivateRoute from "./components/PrivateRoute";
import PageAccueil from "./pages/PageAccueil";
import EmployerSignup from "./pages/SignUp/EmployerSignup";
import FreelancerSignup from "./pages/SignUp/FreelancerSignup";
import LoginPage from "./pages/LoginPage";
import Dashboard from "./pages/EmployeurProfile/Dashboard";
import CreateOfferForm from "./pages/EmployeurProfile/gestionOffres/CreateOffre/CreateOfferForm";
import PricingPage from "./pages/EmployeurProfile/PricingPage";
import OfferList from "./pages/EmployeurProfile/gestionOffres/ListeOffres/OfferList";
import ContractWorkSpace from "./pages/EmployeurProfile/gestionOffres/ContractWorkSpace";
import DetailsOffre from "./pages/EmployeurProfile/gestionOffres/DetailsOffre/DetailsOffre";
import DetailsOffreFreelancer from "./pages/FreelancerProfile/GestionOffres/DetailsContractFreelancer";
import FreelancerDashboard from "./pages/FreelancerProfile/FreelancerDashboard";
import FreelancerLayout from "./layout/FreelancerLayout/FreelancerLayout";
import FreelancerProfile from "./pages/FreelancerProfile/Profile";
import EmployerProfile from "./pages/EmployeurProfile/ProfilePage";
import MesContracts from "./pages/FreelancerProfile/GestionOffres/MesContracts";
import DetailsContractFreelancer from "./pages/FreelancerProfile/GestionOffres/DetailsContractFreelancer";
import OffresPostulables from "./pages/FreelancerProfile/OffresPostulables/OffresPostulables";
import { offersUrl } from "./store/appUrls/gestionUsersUrls";
import { useEffect, useState } from "react";
import { axiosInstance } from "./store/axiosConfig";
import CVIDS from "./pages/FreelancerProfile/CVIDS";
import FreelancerDataBase from "./pages/EmployeurProfile/FreelancerDataBase";
import CvIdMaker from "./pages/FreelancerProfile/CVIDS/CvIdMaker";
import Reclamations from "./pages/FreelancerProfile/Reclamations";
import CVBuilder from "./pages/CVBuilder";

const App = () => {
  const [isTokenValid, setIsTokenValid] = useState(true);

  // Function to check if token is expired
  const isTokenExpired = (token) => {
    if (!token) return true;

    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      const exp = payload.exp * 1000; // Convert to milliseconds
      return Date.now() >= exp;
    } catch (error) {
      console.error("Error decoding token:", error);
      return true;
    }
  };

  // Function to refresh access token
  const refreshAccessToken = async () => {
    console.log("🔁 refreshAccessToken() CALLED");

    try {
      const refreshToken = localStorage.getItem("refreshToken");
      console.log("📦 Found refresh token:", refreshToken);

      if (!refreshToken) throw new Error("❌ No refresh token found");

      const response = await axiosInstance.post(`${offersUrl}refresh/`, {
        refresh: refreshToken,
      });

      const newAccessToken = response.data.access;
      localStorage.setItem("accessToken", newAccessToken);

      console.log("✅ Token refreshed successfully");
      setIsTokenValid(true);
      return newAccessToken;
    } catch (error) {
      console.error("🚨 Failed to refresh token:", error);
      localStorage.clear();
      setIsTokenValid(false);
      window.location.href = "/login";
      throw error;
    }
  };

  // Function to check and refresh token if needed
  const checkAndRefreshToken = async () => {
    const accessToken = localStorage.getItem("accessToken");
    const refreshToken = localStorage.getItem("refreshToken");

    // If no tokens at all, redirect to login
    if (!accessToken && !refreshToken) {
      setIsTokenValid(false);
      return;
    }

    // If access token is expired or about to expire (within 5 minutes)
    if (isTokenExpired(accessToken)) {
      console.log("⚠️ Access token expired or about to expire");

      if (refreshToken && !isTokenExpired(refreshToken)) {
        // Refresh token is still valid, try to refresh
        await refreshAccessToken();
      } else {
        // Both tokens are invalid, logout
        console.log("🚨 Refresh token also expired, logging out");
        localStorage.clear();
        setIsTokenValid(false);
        window.location.href = "/login";
      }
    } else {
      setIsTokenValid(true);
    }
  };

  // Check token on app load and set up periodic checks
  useEffect(() => {
    console.log("log: App component mounted, checking token validity");

    const initializeAuth = async () => {
      await checkAndRefreshToken();
    };

    initializeAuth();

    // Set up interval to check token every 4 minutes
    const interval = setInterval(() => {
      checkAndRefreshToken();
    }, 1 * 3600 * 1000);
    return () => clearInterval(interval);
  }, []);

  // Add axios interceptor to handle 401 responses
  useEffect(() => {
    const interceptor = axiosInstance.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config;

        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true;

          try {
            await refreshAccessToken();
            // Retry the original request with new token
            const newAccessToken = localStorage.getItem("accessToken");
            originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
            return axiosInstance(originalRequest);
          } catch (refreshError) {
            // Refresh failed, redirect to login
            localStorage.clear();
            window.location.href = "/login";
            return Promise.reject(refreshError);
          }
        }

        return Promise.reject(error);
      }
    );

    return () => {
      axiosInstance.interceptors.response.eject(interceptor);
    };
  }, []);

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#004792",
        },
      }}
    >
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route
              path="/"
              element={
                localStorage.getItem("role")?.toLowerCase() === "employer" ? (
                  <Navigate to="/employer/profile" replace />
                ) : (
                  <PageAccueil />
                )
              }
            />
            <Route path="EmployerSignUp" element={<EmployerSignup />} />
            <Route path="FreelancerSignUp" element={<FreelancerSignup />} />
            <Route path="SkillId" element={<CVBuilder />} />
            <Route path="pricing" element={<PricingPage />} />
            <Route path="login" element={<LoginPage />} />
          </Route>
          <Route element={<FreelancerLayout />}>
            <Route
              path="/freelancer/OffresPostulables"
              element={
                <PrivateRoute
                  role="freelancer"
                  element={<OffresPostulables />}
                />
              }
            />
            <Route
              path="/freelancer/profile"
              element={
                <PrivateRoute
                  role="freelancer"
                  element={<FreelancerProfile />}
                />
              }
            />
            <Route
              path="/freelancer/CVID"
              element={<PrivateRoute role="freelancer" element={<CVIDS />} />}
            />
            <Route
              path="/freelancer/reclamations"
              element={
                <PrivateRoute role="freelancer" element={<Reclamations />} />
              }
            />
            <Route
              path="/freelancer/dashboard"
              element={
                <PrivateRoute
                  role="freelancer"
                  element={<FreelancerProfile />}
                />
              }
            />

            <Route
              path="/freelancer/MesContracts"
              element={
                <PrivateRoute role="freelancer" element={<MesContracts />} />
              }
            />

            <Route
              path="/freelancer/MesContracts/:id"
              element={
                <PrivateRoute
                  role="freelancer"
                  element={<DetailsContractFreelancer />}
                />
              }
            />
            <Route
              path="/freelancer/OffresPostulables/:id"
              element={
                <PrivateRoute
                  role="freelancer"
                  element={<DetailsOffreFreelancer />}
                />
              }
            />
            <Route
              path="/freelancer/CvMaker"
              element={
                <PrivateRoute role="freelancer" element={<CvIdMaker />} />
              }
            />
          </Route>
          <Route element={<MainLayout />}>
            <Route
              path="employer/profile"
              element={
                <PrivateRoute role="employer" element={<EmployerProfile />} />
              }
            />
            <Route
              path="employer/plans"
              element={<PrivateRoute role="employer" element={<Dashboard />} />}
            />
            <Route
              path="employer/offers"
              element={<PrivateRoute role="employer" element={<OfferList />} />}
            />
            <Route
              path="employer/offers/create"
              element={
                <PrivateRoute role="employer" element={<CreateOfferForm />} />
              }
            />
            <Route
              path="employer/offers/:id"
              element={
                <PrivateRoute role="employer" element={<DetailsOffre />} />
              }
            />
            <Route
              path="/employer/reclamations"
              element={
                <PrivateRoute role="employer" element={<Reclamations />} />
              }
            />
            <Route
              path="contractWorkSpaceEmployeur"
              element={
                <PrivateRoute role="employer" element={<ContractWorkSpace />} />
              }
            />
            <Route
              path="/employer/MesContracts"
              element={
                <PrivateRoute role="employer" element={<MesContracts />} />
              }
            />
            <Route
              path="/employer/MesContracts/:id"
              element={
                <PrivateRoute
                  role="employer"
                  element={<DetailsContractFreelancer />}
                />
              }
            />
            <Route
              path="/employer/candidates"
              element={
                <PrivateRoute
                  role="employer"
                  element={<FreelancerDataBase />}
                />
              }
            />
          </Route>
          <Route path="404" element={<Page404 />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>
      </BrowserRouter>
    </ConfigProvider>
  );
};

export default App;
