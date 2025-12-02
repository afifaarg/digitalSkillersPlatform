// components/Layout/MainLayout.jsx
import { useState } from "react";
import { Card, Layout } from "antd";
import AppHeader from "./Header";
import AppSidebar from "./Sidebar";
import { Outlet } from "react-router-dom";
import Navbar from "../../components/NavBar";

const { Content } = Layout;

const FreelancerLayout = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Layout className="min-h-screen">
      <AppSidebar />
      <Layout>
        <AppHeader />
        <Card bordered style={{ margin: "14px" }}>
          <Content className="">
            <Outlet />
          </Content>
        </Card>
      </Layout>
    </Layout>
  );
};

export default FreelancerLayout;
