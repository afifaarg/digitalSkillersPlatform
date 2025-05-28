import EmployerSignup from "./pages/SignUp/EmployerSignup";
import FreelancerSignup from "./pages/SignUp/FreelancerSignup";
import LoginPage from "./pages/LoginPage";
import PageAccueil from "./pages/PageAccueil";

import PrivateRoute from "./components/PrivateRoute";

import PricingPage from "./pages/EmployeurProfile/PricingPage";

export const routes = [
  {
    name: "Accueil",
    path: "/",
    element: <PageAccueil />,
  },
  {
    name: "SignUpEmployeur",
    path: "EmployerSignUp",
    element: <EmployerSignup />,
  },
  {
    name: "SignUpFreelancer",
    path: "FreelancerSignUp",
    element: <FreelancerSignup />,
  },
  {
    name: "Login",
    path: "login",
    element: <LoginPage />,
  },
  {
    name: "PricingPage",
    path: "pricing",
    element: <PrivateRoute element={<PricingPage />} role="employer" />,
  },
];

export default routes;
