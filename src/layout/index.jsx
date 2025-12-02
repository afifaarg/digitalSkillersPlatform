import { useState } from "react";

import { Breadcrumb, Layout } from "antd";
import { Content, Header } from "antd/es/layout/layout";
import { Outlet } from "react-router-dom";

import Footer from "../components/Footer";
import AppHeader from "./FreelancerLayout/Header";
import Navbar from "../components/NavBar";

export default function AppLayout() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Navbar />

      <Layout>
        <Content>
          <div>
            <Outlet />
          </div>
        </Content>
        <Footer />
      </Layout>
    </Layout>
  );
}
