// components/Navbar.js
import React, { useState } from "react";
import {
  HomeOutlined,
  InfoCircleOutlined,
  ReadOutlined,
  BookOutlined,
  TeamOutlined,
  MenuOutlined,
  DownOutlined,
  UserOutlined,
  DashboardOutlined,
  LogoutOutlined,
} from "@ant-design/icons";
import { NavLink } from "react-router-dom";
import { Button, Dropdown, Space, Menu } from "antd";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeItem, setActiveItem] = useState("home");

  const navItems = [
    { key: "home", label: "Home", href: "/", icon: <HomeOutlined /> },
    {
      key: "about",
      label: "About",
      href: "#about",
      icon: <InfoCircleOutlined />,
    },
    { key: "blog", label: "Blog", href: "#blog", icon: <ReadOutlined /> },
    {
      key: "training",
      label: "Training",
      href: "#training",
      icon: <BookOutlined />,
    },
    {
      key: "testimonials",
      label: "Testimonials",
      href: "#testimonials",
      icon: <TeamOutlined />,
    },
  ];

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleItemClick = (key) => {
    setActiveItem(key);
    setMobileMenuOpen(false);
  };

  const authenticatedUser = localStorage.getItem("user");

  const signUpMenu = (
    <Menu>
      <Menu.Item key="0">
        <NavLink to="FreelancerSignUp">I am a Service Provider</NavLink>
      </Menu.Item>
      <Menu.Item key="1">
        <NavLink to="EmployerSignUp">I am a Service Seeker</NavLink>
      </Menu.Item>
    </Menu>
  );
  console.log(
    "Authenticated User:",
    authenticatedUser && authenticatedUser.role
  );
  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login"; // Redirect to login page after logout
  };
  const menu = (
    <Menu>
      <Menu.Item key="profile" icon={<UserOutlined />}>
        <NavLink to="/profile">Profile</NavLink>
      </Menu.Item>
      <Menu.Item key="dashboard" icon={<DashboardOutlined />}>
        <NavLink to="/dashboard">Dashboard</NavLink>
      </Menu.Item>
      <Menu.Divider />
      <Menu.Item key="logout" icon={<LogoutOutlined />}>
        <Button type="text" onClick={handleLogout}>
          Logout
        </Button>
      </Menu.Item>
    </Menu>
  );
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <NavLink to="/">
              <span className="text-primary font-bold text-2xl">
                DigitalSkillers
              </span>
            </NavLink>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex md:items-center md:space-x-8">
            <ul className="flex space-x-8">
              {navItems.map((item) => (
                <li key={item.key}>
                  <a href={item.href} onClick={() => handleItemClick(item.key)}>
                    <span
                      className={`block pl-3 pr-4 py-2 text-base text-secondary font-medium  transition-colors duration-200 ${
                        activeItem === item.key
                          ? " text-gray-600 border-b-2 border-primary"
                          : "text-gray-600 hover:bg-gray-50 hover:text-primary"
                      }`}
                    >
                      {item.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Auth Buttons - Desktop */}
          {authenticatedUser ? (
            <Dropdown overlay={menu} trigger={["click"]}>
              <Button style={{ padding: "0 16px", height: "40px" }}>
                <Space>
                  <UserOutlined />
                </Space>
              </Button>
            </Dropdown>
          ) : (
            <div className="hidden md:flex items-center space-x-4">
              <Dropdown overlay={signUpMenu} trigger={["click"]}>
                <Button
                  type="text"
                  className="flex items-center text-gray-600 hover:text-primary"
                >
                  Sign Up <DownOutlined className="ml-1" />
                </Button>
              </Dropdown>
              <NavLink to="/login">
                <Button type="primary">Login</Button>
              </NavLink>
            </div>
          )}
          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMobileMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-expanded={mobileMenuOpen}
            >
              <span className="sr-only">Open main menu</span>
              <MenuOutlined className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden ${mobileMenuOpen ? "block" : "hidden"}`}>
        <div className="pt-2 pb-4 px-2 space-y-1 bg-white shadow-lg">
          {navItems.map((item) => (
            <NavLink
              key={item.key}
              to={item.href}
              onClick={() => handleItemClick(item.key)}
              className={({ isActive }) =>
                `block pl-3 pr-4 py-2 text-base font-medium rounded-md transition-colors duration-200 ${
                  isActive
                    ? "bg-blue-50 text-black border-l-4 border-primary"
                    : "text-gray-600 hover:bg-gray-50 hover:text-primary"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <div className="pt-4 border-t border-gray-200">
            <div className="flex flex-col px-2 space-y-2">
              <Dropdown overlay={signUpMenu} trigger={["click"]}>
                <Button type="text" className="w-full text-center">
                  Sign Up <DownOutlined className="ml-1" />
                </Button>
              </Dropdown>
              <NavLink to="/login">
                <Button type="primary" className="w-full">
                  Login
                </Button>
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
