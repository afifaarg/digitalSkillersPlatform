// routes.js
import EmployerSignup from "./pages/SignUp/EmployerSignup";
import FreelancerSignup from "./pages/SignUp/FreelancerSignup";
import LoginPage from "./pages/LoginPage";
import PageAccueil from "./pages/PageAccueil";
import PrivateRoute from "./components/PrivateRoute";
import PricingPage from "./pages/EmployeurProfile/PricingPage";
import Dashboard from "./pages/EmployeurProfile/Dashboard";
import OffersPage from "./pages/EmployeurProfile/gestionOffres/ListeOffres/OffersPage";
import CreateOfferForm from "./pages/EmployeurProfile/gestionOffres/CreateOffre/CreateOfferForm";
import DetailsOffre from "./pages/EmployeurProfile/gestionOffres/DetailsOffre/DetailsOffre";
import FreelancerProfile from "./pages/FreelancerProfile/Profile";

export const publicRoutes = [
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
];

export const freelancerRoutes = [
  {
    name: "profile",
    path: "profile",
    element: <PrivateRoute element={<FreelancerProfile />} role="freelancer" />,
  },
];

export const employerDashboardRoutes = [
  {
    path: "/employer",
    element: <PrivateRoute element={<PricingPage />} role="employer" />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: "dashboard",
        element: <Dashboard />,
      },
      {
        path: "offers",
        children: [
          {
            index: true,
            element: <OffersPage />,
          },
          {
            path: "create",
            element: <CreateOfferForm />,
          },
          {
            path: ":id",
            element: <DetailsOffre />,
          },
        ],
      },
      {
        path: "candidates",
        element: <h1>candidates ...</h1>,
      },
      {
        path: "settings",
        element: <h1>settings</h1>,
      },
    ],
  },
];

// Combine all routes for the Router provider
export const routes = [
  ...publicRoutes,
  ...freelancerRoutes,
  ...employerDashboardRoutes,
];

export default routes;
