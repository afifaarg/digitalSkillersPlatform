import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import AppLayout from "./layout";
import routes from "./routes";
import Page404 from "./global/ErrorTemplates/Page404";
import PageAccueil from "./pages/PageAccueil";
import EmployerSignup from "./pages/EmployerSignup";
import FreelancerSignup from "./pages/FreelancerSignup";
import { ConfigProvider } from "antd";

function App() {
  const { i18n } = useTranslation();

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#0ab8f7",
        },
      }}
    >
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<PageAccueil />} />
            <Route path="EmployerSignUp" element={<EmployerSignup />} />
            <Route path="FreelancerSignUp" element={<FreelancerSignup />} />
            {/* {routes.map(({ path, element }, key) => (
            <Route key={key} path={path} element={element} />
          ))} */}
            {/* Add a catch-all route for 404 errors */}
            <Route path="*" element={<Page404 />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ConfigProvider>
  );
}

export default App;
