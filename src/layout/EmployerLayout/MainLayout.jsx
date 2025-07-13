// components/Layout/MainLayout.jsx
import { useState } from "react";
import { Layout } from "antd";
import AppHeader from "./Header";
import AppSidebar from "./Sidebar";
import { Outlet } from "react-router-dom";

const { Content } = Layout;

const MainLayout = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Layout className="min-h-screen">
      <AppSidebar collapsed={collapsed} />
      <Layout>
        <AppHeader
          collapsed={collapsed}
          toggleCollapse={() => setCollapsed(!collapsed)}
        />
        <Content className="p-6 bg-gray-50">
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

export default MainLayout;
