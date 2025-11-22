// components/Layout/Header.jsx
import { Layout, Dropdown, Avatar, Badge, Space, Button } from "antd";
import {
  BellOutlined,
  MailOutlined,
  UserOutlined,
  LogoutOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logoutAsync } from "../../store/features/gestionUtilisateurs/gestionUsersThunkAction";
import useToken from "../../customHooks/useToken";

const { Header } = Layout;

const AppHeader = ({ collapsed, toggleCollapse }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isAuthenticated, getUserRole, refreshToken, accessToken, authData } =
    useToken();
  const handleLogout = () => {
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
    }
  };
  const items = [
    {
      key: "employer/profile",
      label: "My Profile",
      icon: <UserOutlined />,
      onClick: () => navigate("employer/profile"),
    },
    {
      key: "employer/profile",
      label: "Settings",
      icon: <UserOutlined />,
      onClick: () => navigate("employer/profile"),
    },
    {
      type: "divider",
    },
    {
      key: "logout",
      label: "Logout",
      icon: <LogoutOutlined />,
      onClick: () => handleLogout(),
    },
  ];

  return (
    <Header
      className="bg-white  z-10 w-full flex items-center shadow-2xl justify-between px-4"
      style={{ backgroundColor: "white" }}
    >
      <div className="flex items-center">
        <Button
          type="text"
          icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          onClick={toggleCollapse}
          className="mr-4"
        />
        <h1 className="text-lg font-semibold hidden md:block">
          JobConnect Platform
        </h1>
      </div>

      <Space size="large">
        <Badge count={5} className="cursor-pointer">
          <BellOutlined className="text-gray-500 text-xl" />
        </Badge>

        <Badge count={2} className="cursor-pointer">
          <MailOutlined className="text-gray-500 text-xl" />
        </Badge>

        <Dropdown menu={{ items }} placement="bottomRight">
          <Space className="cursor-pointer">
            <Avatar
              size="default"
              icon={<UserOutlined />}
              className="bg-primary"
            />
            <span className="hidden md:inline font-medium">Admin</span>
          </Space>
        </Dropdown>
      </Space>
    </Header>
  );
};

export default AppHeader;
