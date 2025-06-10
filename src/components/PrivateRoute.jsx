// components/PrivateRoute.jsx
import { Navigate } from "react-router-dom";

const PrivateRoute = ({ element: Component, role }) => {
  // check if authenticated as well
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user || user.role !== role) {
    return <Navigate to="/login" replace />;
  }
  return Component;
};

export default PrivateRoute;
