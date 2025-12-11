// components/Layout/Header.jsx
import { useEffect } from "react";
import {
  Layout,
  Dropdown,
  Avatar,
  Badge,
  Space,
  Button,
  List,
  Spin,
  Typography,
} from "antd";
import {
  BellOutlined,
  MailOutlined,
  UserOutlined,
  LogoutOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  ExclamationCircleOutlined,
  CheckCircleOutlined,
} from "@ant-design/icons";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  getListeNotificationsAsync,
  logoutAsync,
  markNotificationAsReadAsync,
} from "../../store/features/gestionUtilisateurs/gestionUsersThunkAction";
import {
  selectGetListeNotifications,
  selectLogOut,
} from "../../store/features/gestionUtilisateurs/gestionUsersSlice";
import useToken from "../../customHooks/useToken";
import EmailValidationAlert from "../../components/EmailValidationAlert";

const { Header } = Layout;
const { Text } = Typography;

const AppHeader = ({ collapsed, toggleCollapse }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isAuthenticated, getUserRole, refreshToken, accessToken, authData } =
    useToken();
  const { isError, loading: logoutLoading } = useSelector(selectLogOut);
  // Selectors for notifications
  const {
    data: notifications,
    loading,
    error,
  } = useSelector(selectGetListeNotifications);
  const unreadCount = notifications?.filter((n) => !n.read).length || 0;

  useEffect(() => {
    dispatch(getListeNotificationsAsync());
  }, [dispatch]);

  const handleNotificationClick = (notification) => {
    if (!notification.read) {
      dispatch(markNotificationAsReadAsync(notification.id));
    }

    // Navigate based on notification type
    if (notification.type === "reclamation") {
      navigate("/freelancer/reclamations");
    }
    // Add more navigation logic for other notification types
  };

  const getUserDisplayName = () => {
    if (authData?.user?.username) {
      return authData.user.username;
    }
    if (authData?.user?.email) {
      return authData.user.email;
    }
    return "User";
  };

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

  const notificationItems = [
    {
      key: "notifications",
      label: (
        <div className="w-80">
          <div className="flex justify-between items-center mb-2 px-2">
            <Text strong>Notifications</Text>
            <Button
              type="link"
              size="small"
              onClick={() => navigate("/reclamations")}>
              View All
            </Button>
          </div>

          {loading ? (
            <div className="text-center py-4">
              <Spin size="small" />
            </div>
          ) : error ? (
            <div className="text-center py-4">
              <Text type="danger">Error loading notifications</Text>
            </div>
          ) : notifications?.length === 0 ? (
            <div className="text-center py-4">
              <Text type="secondary">No notifications</Text>
            </div>
          ) : (
            <List
              size="small"
              dataSource={notifications?.slice(0, 5)}
              renderItem={(notification) => (
                <List.Item
                  className={`cursor-pointer hover:bg-gray-50 px-2 ${
                    !notification.read ? "bg-blue-50" : ""
                  }`}
                  onClick={() => handleNotificationClick(notification)}>
                  <List.Item.Meta
                    avatar={
                      <Avatar
                        size="small"
                        icon={
                          notification.priority === "high" ? (
                            <ExclamationCircleOutlined className="text-red-500" />
                          ) : (
                            <CheckCircleOutlined className="text-green-500" />
                          )
                        }
                        className={
                          notification.priority === "high"
                            ? "bg-red-100"
                            : "bg-green-100"
                        }
                      />
                    }
                    title={
                      <Text style={{ fontSize: "12px" }}>
                        {notification.title}
                      </Text>
                    }
                    description={
                      <Text type="secondary" style={{ fontSize: "10px" }}>
                        {notification.createdAt}
                      </Text>
                    }
                  />
                </List.Item>
              )}
            />
          )}
        </div>
      ),
    },
  ];

  const userItems = [
    {
      key: "/freelancer/profile",
      label: "My Profile",
      icon: <UserOutlined />,
    },
    {
      type: "divider",
    },
    {
      key: "logout",
      label: (
        <Button
          type="text"
          className="w-full text-left"
          onClick={handleLogout}
          loading={logoutLoading}>
          {logoutLoading ? "Logging out..." : "Logout"}
        </Button>
      ),
      icon: <LogoutOutlined />,
    },
  ];

  return (
    <Header
      className="bg-white z-10 w-full flex items-center shadow-2xl justify-between px-4"
      style={{ backgroundColor: "white" }}>
      <div className="flex items-center">
        <Button
          type="text"
          icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          onClick={toggleCollapse}
          className="mr-4"
        />
        <h1 className="text-lg font-semibold hidden md:block">
          DigitalSkillers
        </h1>
      </div>

      <Space size="large">
        <EmailValidationAlert />
        <Dropdown
          menu={{ items: notificationItems }}
          placement="bottomRight"
          trigger={["click"]}
          overlayClassName="notification-dropdown">
          <Badge count={unreadCount} className="cursor-pointer">
            <BellOutlined className="text-gray-500 text-xl" />
          </Badge>
        </Dropdown>

        <NavLink to="/freelancer/reclamations">
          <MailOutlined className="text-gray-500 text-xl" />
        </NavLink>

        <Dropdown menu={{ items: userItems }} placement="bottomRight">
          <Space className="cursor-pointer">
            <Avatar
              size="default"
              icon={<UserOutlined />}
              className="bg-primary"
            />
            <span className="hidden md:inline font-medium">
              {getUserDisplayName()}
            </span>
          </Space>
        </Dropdown>
      </Space>
    </Header>
  );
};

export default AppHeader;
