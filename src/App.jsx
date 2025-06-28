import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import AppLayout from "./layout";
import routes from "./routes";
import Page404 from "./global/ErrorTemplates/Page404";
import { ConfigProvider } from "antd";
import MainLayout from "./layout/EmployerLayout/MainLayout";
import PrivateRoute from "./components/PrivateRoute";

function App() {
  const { i18n } = useTranslation();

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
          {/* Public routes with AppLayout */}
          <Route element={<AppLayout />}>
            <Route path="/" element={<PageAccueil />} />
            <Route path="EmployerSignUp" element={<EmployerSignup />} />
            <Route path="FreelancerSignUp" element={<FreelancerSignup />} />
            <Route path="login" element={<LoginPage />} />
            
            {/* Add other public routes here */}
          </Route>

          {/* Employer dashboard routes with MainLayout */}
          <Route element={
            <PrivateRoute role="employer">
              <MainLayout />
            </PrivateRoute>
          }>
            <Route path="employer/dashboard" element={<DashboardPage />} />
            <Route path="employer/offers" element={<OffersPage />} />
            <Route path="employer/offers/create" element={<CreateOfferPage />} />
            <Route path="employer/offers/:id" element={<OfferDetailsPage />} />
            
            
            {/* Add other employer routes here */}
          </Route>

          <Route element={<PrivateRoute role="freelancer" />}>
            <Route path="profile" element={<FreelancerProfile />} />
          </Route>

          <Route path="404" element={<Page404 />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>
      </BrowserRouter>
    </ConfigProvider>
  );
}

export default App;