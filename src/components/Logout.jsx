import { useDispatch, useSelector } from "react-redux";
import { logoutAsync } from "../store/features/gestionUtilisateurs/gestionUsersThunkAction";
import { Button } from "antd";
import { useNavigate } from "react-router-dom";

export default Logout = () => {
  const { isError, loading: logoutLoading } = useSelector(selectLogOut);
  const { isAuthenticated, getUserRole, refreshToken, accessToken, authData } =
    useToken();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleLogout = async () => {
    dispatch(logoutAsync(refreshToken, handleResponse));
  };
  const handleResponse = (isError, error) => {
    if (isError) {
      console.error("Logout error:", error);
      alert("Failed to logout. Please try again.");
    } else {
      localStorage.removeItem("user_id");
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("role");
      navigate("/login");
      window.location.reload();
    }
  };
  return (
    <Button
      type="text"
      className="w-full text-left"
      onClick={handleLogout}
      loading={logoutLoading}
      icon={logoutLoading ? <LoadingOutlined /> : <LogoutOutlined />}
    >
      {logoutLoading ? "Logging out..." : "Logout"}
    </Button>
  );
};
