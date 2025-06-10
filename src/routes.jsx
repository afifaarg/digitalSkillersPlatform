import EmployerSignup from "./pages/SignUp/EmployerSignup";
import FreelancerSignup from "./pages/SignUp/FreelancerSignup";
import LoginPage from "./pages/LoginPage";
import PageAccueil from "./pages/PageAccueil";

import PrivateRoute from "./components/PrivateRoute";

import PricingPage from "./pages/EmployeurProfile/PricingPage";
import FreelancerProfile from "./pages/FreelancerProfile";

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
  {
    name: "profile",
    path: "profile",
    element: <PrivateRoute element={<FreelancerProfile />} role="freelancer" />,
  },
];

export default routes;
