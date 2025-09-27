// components/PrivateRoute.jsx
import { Navigate } from "react-router-dom";

const PrivateRoute = ({ element: children, role }) => {
  // check if authenticated as well
  const roleToken = localStorage.getItem("role");
  console.log("Role Token:", roleToken);
  console.log("Required Role:", role);
  if (!roleToken) {
    return <Navigate to="/login" replace />;
  }

  if (roleToken.toLowerCase() !== role.toLowerCase()) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default PrivateRoute;
