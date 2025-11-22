// components/Layout/MainLayout.jsx
import { useState } from "react";
import { Card, Layout } from "antd";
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
        <Card bordered style={{ margin: "14px" }}>
          <Content className="p-6">
            <Outlet />
          </Content>
        </Card>
      </Layout>
    </Layout>
  );
};

export default MainLayout;
