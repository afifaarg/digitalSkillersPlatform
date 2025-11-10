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
import { signInUrl } from "./store/appUrls/gestionUsersUrls";
import { useEffect } from "react";
import { axiosInstance } from "./store/axiosConfig";

const App = () => {
  const refreshAccessToken = async () => {
    console.log("trying");
    try {
      const refreshToken = localStorage.getItem("refreshToken");
      if (!refreshToken) throw new Error("No refresh token found");

      const response = await axiosInstance.post(`${signInUrl}refresh/`, {
        refresh: refreshToken,
      });

      const newAccessToken = response.data.access;
      localStorage.setItem("accessToken", newAccessToken);
      return newAccessToken;
    } catch (error) {
      console.error("Failed to refresh token:", error);
      // localStorage.clear();
      // window.location.href = "/login";
    }
  };

  useEffect(() => {
    const refreshToken = localStorage.getItem("refreshToken");
    console.log("Refreshj token ", refreshToken);
    if (refreshToken) {
      refreshAccessToken();
      const interval = setInterval(refreshAccessToken, 5 * 60 * 1000);
      return () => clearInterval(interval);
    }
  }, []);

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#004792",
        },
      }}>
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
              path="/freelancer/dashboard"
              element={
                <PrivateRoute
                  role="freelancer"
                  element={<FreelancerDashboard />}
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
          </Route>
          <Route path="404" element={<Page404 />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>
      </BrowserRouter>
    </ConfigProvider>
  );
};

export default App;
