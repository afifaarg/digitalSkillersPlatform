import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import AppLayout from "./layout";
import routes from "./routes";
import Page404 from "./global/ErrorTemplates/Page404";
import PageAccueil from "./pages/PageAccueil";
import EmployerSignup from "./pages/SignUp/EmployerSignup";
import FreelancerSignup from "./pages/SignUp/FreelancerSignup";
import { ConfigProvider } from "antd";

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
          <Route element={<AppLayout />}>
            {routes.map(({ path, element }, key) => (
              <Route key={key} path={path} element={element} />
            ))}

            <Route path="*" element={<Page404 />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ConfigProvider>
  );
}

export default App;
