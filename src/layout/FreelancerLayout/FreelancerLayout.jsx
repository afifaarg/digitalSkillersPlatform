// components/Layout/MainLayout.jsx
import { useState } from "react";
import { Layout } from "antd";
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
        <Navbar />
        <Content className="p-4 bg-gray-50">
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

export default FreelancerLayout;
