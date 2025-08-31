// components/Dashboard.js
import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  Card,
  Progress,
  List,
  Avatar,
  Tag,
  Row,
  Col,
  Statistic,
  Layout,
  Menu,
} from "antd";
import {
  DollarOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  UserOutlined,
  RiseOutlined,
  FileTextOutlined,
  MessageOutlined,
  DashboardOutlined,
  LogoutOutlined,
} from "@ant-design/icons";
import { freelancerStats, freelancerOffers, userData } from "../mockData";

const { Sider, Content } = Layout;

const FreelancerDashboard = () => {
  const [collapsed, setCollapsed] = useState(false);

  const activeOffers = freelancerOffers.filter(
    (offer) => offer.status === "active"
  ).length;
  const pendingOffers = freelancerOffers.filter(
    (offer) => offer.status === "pending"
  ).length;
  const completedOffers = freelancerOffers.filter(
    (offer) => offer.status === "completed"
  ).length;

  const recentActivity = [
    {
      id: 1,
      type: "message",
      title: "New message from TechCorp Inc.",
      description: "Regarding the Website Redesign project",
      time: "2 hours ago",
      icon: <MessageOutlined className="text-blue-500" />,
    },
    {
      id: 2,
      type: "offer",
      title: "New offer received",
      description: "Mobile App UI Design from StartUp Ventures",
      time: "1 day ago",
      icon: <FileTextOutlined className="text-green-500" />,
    },
    {
      id: 3,
      type: "payment",
      title: "Payment received",
      description: "$1,250 for E-commerce Dashboard project",
      time: "2 days ago",
      icon: <DollarOutlined className="text-purple-500" />,
    },
    {
      id: 4,
      type: "completed",
      title: "Project completed",
      description: "Logo Design for Jessica Wong",
      time: "5 days ago",
      icon: <CheckCircleOutlined className="text-teal-500" />,
    },
  ];

  // Skills data for profile card
  const skills = userData.skills || [
    "UI/UX Design",
    "Frontend Development",
    "React",
    "Figma",
  ];

  return (
    <Layout style={{ minHeight: "100vh" }}>
      {/* Simple Sidebar */}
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
          <Menu.Item key="dashboard" icon={<DashboardOutlined />}>
            <NavLink to="/dashboard">Dashboard</NavLink>
          </Menu.Item>
          <Menu.Item key="profile" icon={<UserOutlined />}>
            <NavLink to="/profile">Profile</NavLink>
          </Menu.Item>
          <Menu.Item key="offers" icon={<FileTextOutlined />}>
            <NavLink to="/MesOffres">Mes Offres</NavLink>
          </Menu.Item>
          <Menu.Divider />
          <Menu.Item key="logout" icon={<LogoutOutlined />} danger>
            Logout
          </Menu.Item>
        </Menu>
      </Sider>

      <Layout>
        <Content style={{ padding: "24px", background: "#f0f2f5" }}>
          <div className="bg-white p-6 rounded-lg">
            <h2 className="text-2xl font-bold mb-6">Dashboard Overview</h2>

            {/* Stats Cards */}
            <Row gutter={16} className="mb-6">
              <Col xs={24} sm={12} lg={6} className="mb-4">
                <Card size="small">
                  <Statistic
                    title="Total Earnings"
                    value={freelancerStats.totalEarned}
                    prefix="$"
                    valueStyle={{ color: "#3f8600" }}
                  />
                  <div className="mt-2 text-sm text-gray-500">
                    <RiseOutlined /> 12% increase from last month
                  </div>
                </Card>
              </Col>
              <Col xs={24} sm={12} lg={6} className="mb-4">
                <Card size="small">
                  <Statistic
                    title="Active Projects"
                    value={activeOffers}
                    prefix={<ClockCircleOutlined />}
                    valueStyle={{ color: "#1890ff" }}
                  />
                  <div className="mt-2 text-sm text-gray-500">
                    {pendingOffers} pending offers
                  </div>
                </Card>
              </Col>
              <Col xs={24} sm={12} lg={6} className="mb-4">
                <Card size="small">
                  <Statistic
                    title="Completed Jobs"
                    value={completedOffers}
                    prefix={<CheckCircleOutlined />}
                    valueStyle={{ color: "#52c41a" }}
                  />
                  <div className="mt-2 text-sm text-gray-500">
                    {freelancerStats.avgRating}/5 average rating
                  </div>
                </Card>
              </Col>
              <Col xs={24} sm={12} lg={6} className="mb-4">
                <Card size="small">
                  <Statistic
                    title="Total Jobs"
                    value={freelancerStats.totalJobs}
                    prefix={<FileTextOutlined />}
                    valueStyle={{ color: "#722ed1" }}
                  />
                  <div className="mt-2 text-sm text-gray-500">
                    Since {userData.joinDate}
                  </div>
                </Card>
              </Col>
            </Row>

            <Row gutter={16} className="mb-6">
              {/* Profile Card */}
              <Col xs={24} lg={8} className="mb-4">
                <Card
                  title="Your Profile"
                  className="h-full"
                  extra={<NavLink to="/profile">View</NavLink>}
                  size="small"
                >
                  <div className="flex items-center mb-4">
                    <Avatar size={64} src={userData.avatar} />
                    <div className="ml-4">
                      <h3 className="text-lg font-semibold mb-0">
                        {userData.name}
                      </h3>
                      <p className="text-gray-600 mb-0">@{userData.username}</p>
                      <p className="text-gray-600 mb-0">{userData.role}</p>
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="font-medium mb-2">Skills:</p>
                    <div className="flex flex-wrap gap-2">
                      {skills.map((skill, index) => (
                        <Tag key={index} color="blue">
                          {skill}
                        </Tag>
                      ))}
                    </div>
                  </div>

                  <div className="mb-2">
                    <p className="font-medium mb-1">Hourly Rate:</p>
                    <p className="text-gray-600">${userData.hourlyRate}/hour</p>
                  </div>

                  <div className="mb-2">
                    <p className="font-medium mb-1">Location:</p>
                    <p className="text-gray-600">{userData.location}</p>
                  </div>

                  <div className="mt-4">
                    <Progress percent={85} size="small" status="active" />
                    <p className="text-xs text-gray-500 mt-1">
                      Profile completeness
                    </p>
                  </div>
                </Card>
              </Col>

              {/* Active Projects */}
              <Col xs={24} lg={16} className="mb-4">
                <Card
                  title="Active Projects"
                  className="h-full"
                  extra={<NavLink to="/MesOffres">View All</NavLink>}
                  size="small"
                >
                  {freelancerOffers.filter((offer) => offer.status === "active")
                    .length > 0 ? (
                    <List
                      itemLayout="horizontal"
                      dataSource={freelancerOffers.filter(
                        (offer) => offer.status === "active"
                      )}
                      renderItem={(item) => (
                        <List.Item>
                          <List.Item.Meta
                            avatar={<Avatar src={item.employerAvatar} />}
                            title={<a href="#offer">{item.title}</a>}
                            description={
                              <div>
                                <p className="mb-1">Client: {item.employer}</p>
                                <div className="flex items-center">
                                  <Progress
                                    percent={item.progress}
                                    size="small"
                                    className="w-32 mr-2"
                                  />
                                  <span className="text-xs text-gray-500">
                                    {item.timeline}
                                  </span>
                                </div>
                              </div>
                            }
                          />
                          <div className="text-right">
                            <p className="font-semibold">${item.budget}</p>
                            <Tag color="blue">Active</Tag>
                          </div>
                        </List.Item>
                      )}
                    />
                  ) : (
                    <div className="text-center py-8">
                      <FileTextOutlined className="text-4xl text-gray-400 mb-3" />
                      <p className="text-gray-500">No active projects</p>
                      <p className="text-gray-400 text-sm">
                        Your active projects will appear here
                      </p>
                    </div>
                  )}
                </Card>
              </Col>
            </Row>

            <Row gutter={16}>
              {/* Recent Activity */}
              <Col xs={24} lg={12} className="mb-4">
                <Card
                  title="Recent Activity"
                  className="h-full"
                  extra={<a href="#activity">View All</a>}
                  size="small"
                >
                  <List
                    itemLayout="horizontal"
                    dataSource={recentActivity}
                    renderItem={(item) => (
                      <List.Item>
                        <List.Item.Meta
                          avatar={<Avatar icon={item.icon} />}
                          title={item.title}
                          description={
                            <div>
                              <p className="mb-0">{item.description}</p>
                              <p className="text-xs text-gray-500">
                                {item.time}
                              </p>
                            </div>
                          }
                        />
                      </List.Item>
                    )}
                  />
                </Card>
              </Col>

              {/* Earnings Overview */}
              <Col xs={24} lg={12} className="mb-4">
                <Card title="Earnings Overview" className="h-full" size="small">
                  <div className="mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-600">Completed Projects</span>
                      <span className="font-semibold">{completedOffers}</span>
                    </div>
                    <Progress
                      percent={
                        (completedOffers / freelancerStats.totalJobs) * 100
                      }
                      showInfo={false}
                    />
                  </div>

                  <div className="mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-600">Active Projects</span>
                      <span className="font-semibold">{activeOffers}</span>
                    </div>
                    <Progress
                      percent={(activeOffers / freelancerStats.totalJobs) * 100}
                      showInfo={false}
                      status="active"
                    />
                  </div>

                  <div className="mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-600">Pending Offers</span>
                      <span className="font-semibold">{pendingOffers}</span>
                    </div>
                    <Progress
                      percent={
                        (pendingOffers / freelancerStats.totalJobs) * 100
                      }
                      showInfo={false}
                      status="normal"
                    />
                  </div>

                  <div className="mt-6 p-4 bg-blue-50 rounded">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-semibold">Next payment</p>
                        <p className="text-gray-600">
                          Website Redesign project
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-lg">$1,237.50</p>
                        <p className="text-xs text-gray-500">Due in 5 days</p>
                      </div>
                    </div>
                  </div>
                </Card>
              </Col>
            </Row>

            {/* Quick Actions */}
            <Card title="Quick Actions" className="mt-4" size="small">
              <Row gutter={16}>
                <Col xs={12} sm={6} className="text-center mb-4">
                  <div className="p-4 bg-blue-50 rounded-lg cursor-pointer hover:bg-blue-100 transition">
                    <FileTextOutlined className="text-2xl text-blue-500 mb-2" />
                    <p>Create Invoice</p>
                  </div>
                </Col>
                <Col xs={12} sm={6} className="text-center mb-4">
                  <div className="p-4 bg-green-50 rounded-lg cursor-pointer hover:bg-green-100 transition">
                    <MessageOutlined className="text-2xl text-green-500 mb-2" />
                    <p>Messages</p>
                  </div>
                </Col>
                <Col xs={12} sm={6} className="text-center mb-4">
                  <div className="p-4 bg-purple-50 rounded-lg cursor-pointer hover:bg-purple-100 transition">
                    <UserOutlined className="text-2xl text-purple-500 mb-2" />
                    <p>Update Profile</p>
                  </div>
                </Col>
                <Col xs={12} sm={6} className="text-center mb-4">
                  <div className="p-4 bg-orange-50 rounded-lg cursor-pointer hover:bg-orange-100 transition">
                    <DollarOutlined className="text-2xl text-orange-500 mb-2" />
                    <p>View Earnings</p>
                  </div>
                </Col>
              </Row>
            </Card>
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};

export default FreelancerDashboard;
