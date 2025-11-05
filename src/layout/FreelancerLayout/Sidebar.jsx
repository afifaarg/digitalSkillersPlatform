// components/Layout/Sidebar.jsx
import { Layout, Menu, theme } from "antd";
import {
  DashboardOutlined,
  FileAddOutlined,
  UnorderedListOutlined,
  TeamOutlined,
  SettingOutlined,
  UserOutlined,
  ProjectOutlined,
  FileTextOutlined,
  LogoutOutlined,
} from "@ant-design/icons";
import { useNavigate, useLocation, NavLink } from "react-router-dom";
import { useState } from "react";

const { Sider } = Layout;

const AppSidebar = () => {
  const [collapsed, setCollapsed] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const {
    token: { colorBgContainer },
  } = theme.useToken();

  const items = [
    {
      key: "freelancer/dashboard",
      icon: <DashboardOutlined />,
      label: "Dashboard",
    },
    {
      key: "freelancer/MesOffers",
      icon: <ProjectOutlined />,
      label: "Job Offers",
      children: [
        {
          key: "freelancer/MesOffers",
          icon: <UnorderedListOutlined />,
          label: "All Offers",
        },
      ],
    },
  ];

  return (
    <Sider
      collapsible
      collapsed={collapsed}
      onCollapse={setCollapsed}
      width={200}
      style={{
        background: "#fff",
        boxShadow: "2px 0 6px rgba(0,21,41,.35)",
      }}
    >
      <div className="p-4 flex items-center justify-center">
        <h1 className={`text-xl font-bold ${collapsed ? "hidden" : "block"}`}>
          Freelancer
        </h1>
      </div>

      <Menu
        mode="inline"
        defaultSelectedKeys={["dashboard"]}
        style={{ borderRight: 0 }}
      >
        <Menu.Item key="profile" icon={<UserOutlined />}>
          <NavLink to="/freelancer/profile">Tableau de Bord</NavLink>
        </Menu.Item>
        <Menu.Item key="offers" icon={<FileTextOutlined />}>
          <NavLink to="/freelancer/OffresPostulables">Liste des Offres</NavLink>
        </Menu.Item>
        <Menu.Item key="contracts" icon={<FileTextOutlined />}>
          <NavLink to="/freelancer/MesContracts">Mes Contracts</NavLink>
        </Menu.Item>
        <Menu.Item key="cvskilellrs" icon={<FileTextOutlined />}>
          <NavLink to="/freelancer/CVID">CVIDS</NavLink>
        </Menu.Item>
        <Menu.Divider />
        <Menu.Item key="logout" icon={<LogoutOutlined />} danger>
          Logout
        </Menu.Item>
      </Menu>
    </Sider>
  );
};

export default AppSidebar;
