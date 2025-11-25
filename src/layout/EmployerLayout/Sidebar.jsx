// components/Layout/Sidebar.jsx
import { Layout, Menu, theme, Tooltip } from "antd";
import {
  DashboardOutlined,
  FileAddOutlined,
  UnorderedListOutlined,
  TeamOutlined,
  SettingOutlined,
  UserOutlined,
  ProjectOutlined,
  FileTextOutlined,
} from "@ant-design/icons";
import { useNavigate, useLocation } from "react-router-dom";

const { Sider } = Layout;

const AppSidebar = ({ collapsed }) => {
  const userHasActiveSub = () => {
    try {
      const accessToken = localStorage.getItem("accessToken");
      if (!accessToken) return false;
      
      const currentUser = JSON.parse(
        atob(accessToken.split(".")[1])
      );

      return !!(currentUser?.active_subscription && currentUser?.subscription);
    } catch (error) {
      console.error("Error checking user subscription:", error);
      return false;
    }
  };

  const hasActiveSub = userHasActiveSub();
  const navigate = useNavigate();
  const location = useLocation();
  const {
    token: { colorBgContainer },
  } = theme.useToken();

  const items = [
    {
      key: "employer/profile",
      icon: <DashboardOutlined />,
      label: "Profile",
      disabled: !hasActiveSub,
    },
    {
      key: "employer/offers",
      icon: <ProjectOutlined />,
      label: "Job Offers",
      disabled: !hasActiveSub,
    },
    {
      key: "employer/MesContracts",
      icon: <FileTextOutlined />,
      label: "My contracts",
      disabled: !hasActiveSub,
    },
    {
      key: "employer/candidates",
      icon: <TeamOutlined />,
      label: "Freelancers Database",
      disabled: !hasActiveSub,
    },
    {
      key: "employer/plans",
      icon: <SettingOutlined />,
      label: "My Plans",
      disabled: false, // Always enabled
    },
  ];

  const handleMenuSelect = ({ key }) => {
    const item = items.find(item => item.key === key);
    if (!item?.disabled) {
      navigate(key);
    }
  };

  const menuItems = items.map(item => ({
    ...item,
    label: item.disabled ? (
      <Tooltip 
        title="You don't have an active subscription. Please subscribe to one of our plans to access this feature." 
        placement="right"
      >
        <span className="ant-menu-item-disabled">{item.label}</span>
      </Tooltip>
    ) : (
      item.label
    ),
  }));

  return (
    <Sider
      trigger={null}
      collapsible
      collapsed={collapsed}
      width={250}
      style={{ background: colorBgContainer }}
      className="h-screen sticky top-0 left-0 shadow-sm"
    >
      <div className="flex items-center justify-center h-16 p-4">
        {collapsed ? (
          <h1 className="text-xl font-bold text-primary">DS</h1>
        ) : (
          <h1 className="text-xl font-bold text-primary">DigitalSkillers</h1>
        )}
      </div>

      <Menu
        theme="light"
        mode="inline"
        selectedKeys={[location.pathname]}
        defaultOpenKeys={["/offers"]}
        items={menuItems}
        onSelect={handleMenuSelect}
        className="border-r-0"
      />
    </Sider>
  );
};

export default AppSidebar;