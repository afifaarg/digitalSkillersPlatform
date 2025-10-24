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
} from "@ant-design/icons";
import { useNavigate, useLocation } from "react-router-dom";

const { Sider } = Layout;

const AppSidebar = ({ collapsed }) => {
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
    },
    {
      key: "employer/offers",
      icon: <ProjectOutlined />,
      label: "Job Offers",
      children: [
        {
          key: "employer/offers",
          icon: <UnorderedListOutlined />,
          label: "All Offers",
        },
        {
          key: "employer/offers/create",
          icon: <FileAddOutlined />,
          label: "Create Offer",
        },
        
       
      ],
    },
    {
          key: "employer/MesContracts",
          icon: <FileTextOutlined />,
          label: "My contracts",
        },
    // {
    //   key: "/candidates",
    //   icon: <TeamOutlined />,
    //   label: "Candidates",
    // },
    // {
    //   key: "/clients",
    //   icon: <UserOutlined />,
    //   label: "Clients",
    // },
    {
      key: "employer/plans",
      icon: <SettingOutlined />,
      label: "My Plans",
    },
  ];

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
          <h1 className="text-xl font-bold text-primary">DigitalSkillers</h1>
        ) : (
          <h1 className="text-xl font-bold text-primary">DigitalSkillers</h1>
        )}
      </div>

      <Menu
        theme="light"
        mode="inline"
        selectedKeys={[location.pathname]}
        defaultOpenKeys={["/offers"]}
        items={items}
        onSelect={({ key }) => navigate(key)}
        className="border-r-0"
      />
    </Sider>
  );
};

export default AppSidebar;
