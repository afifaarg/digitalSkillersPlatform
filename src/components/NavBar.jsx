// components/Navbar.js
import React, { useState, useEffect } from "react";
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
  LoadingOutlined,
} from "@ant-design/icons";
import { NavLink, useNavigate } from "react-router-dom";
import { Button, Dropdown, Space, Menu, message } from "antd";
import useToken from "../customHooks/useToken";
import { logoutService } from "../store/services/gestionUsersServices";
import { useDispatch, useSelector } from "react-redux";
import { logoutAsync } from "../store/features/gestionUtilisateurs/gestionUsersThunkAction";
import { selectLogOut } from "../store/features/gestionUtilisateurs/gestionUsersSlice";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeItem, setActiveItem] = useState("home");
  const navigate = useNavigate();
  const { isAuthenticated, getUserRole, refreshToken, accessToken, authData } =
    useToken();
  const { isError, loading: logoutLoading } = useSelector(selectLogOut);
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

  const getUserMenu = () => {
    const userRole = getUserRole();
    const menuItems = [];

    // Common menu items
    menuItems.push(
      <Menu.Item key="profile" icon={<UserOutlined />}>
        <NavLink to="/profile">Profile</NavLink>
      </Menu.Item>
    );

    // Role-specific dashboard
    if (userRole === "FREELANCER") {
      menuItems.push(
        <Menu.Item key="dashboard" icon={<DashboardOutlined />}>
          <NavLink to="/dashboard">Dashboard</NavLink>
        </Menu.Item>
      );
    } else if (userRole === "EMPLOYER") {
      menuItems.push(
        <Menu.Item key="dashboard" icon={<DashboardOutlined />}>
          <NavLink to="/employer/dashboard">Dashboard</NavLink>
        </Menu.Item>
      );
    }

    // Divider and logout
    menuItems.push(<Menu.Divider key="divider" />);
    menuItems.push(
      <Menu.Item
        key="logout"
        icon={logoutLoading ? <LoadingOutlined /> : <LogoutOutlined />}
        disabled={logoutLoading}>
        <Button
          type="text"
          className="w-full text-left"
          onClick={handleLogout}
          loading={logoutLoading}>
          {logoutLoading ? "Logging out..." : "Logout"}
        </Button>
      </Menu.Item>
    );

    return <Menu>{menuItems}</Menu>;
  };

  // Get user display name or email from auth data
  const getUserDisplayName = () => {
    if (authData?.user?.username) {
      return authData.user.username;
    }
    if (authData?.user?.email) {
      return authData.user.email;
    }
    return "User";
  };

  const dispatch = useDispatch();
  const handleLogout = () => {
    dispatch(logoutAsync(refreshToken, handleResponse));
  };
  const handleResponse = (isError, error) => {
    if (isError) {
      console.error("Logout error:", error);
      alert("Failed to logout. Please try again.");
    } else {
      localStorage.removeItem("user_id");
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("role");
      navigate("/login");
      window.location.reload();
    }
  };
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <NavLink to="/">
              {/* <span className="text-primary font-bold text-2xl">
                DigitalSkillers
              </span> */}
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
                      }`}>
                      {item.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center space-x-4">
          {!isAuthenticated() && (
            <>
            <button
                onClick={() => navigate('/FreelancerSignUp', { state: { gender: 'female' } })}
                className="bg-[#FF8DA1] cursor-pointer px-4 py-2 text-white rounded-full text-sm lg:text-base no-underline transition-opacity duration-300 hover:opacity-70 font-bold"
                
              >
                Her Skills
              </button>
            </>
          )}
          
          <button 
            className="bg-yellow-600 cursor-pointer text-white font-bold rounded-full px-4 py-2 text-sm"
            onClick={() => window.location.href = 'https://thedigitalskillers.com/cvMaker.html'}
          >
            Skill ID
          </button>
          </div>
            

          {/* Auth Buttons - Desktop */}
          {isAuthenticated() ? (
            <Dropdown overlay={getUserMenu()} trigger={["click"]}>
              <Button style={{ padding: "0 16px", height: "40px" }}>
                <Space>
                  <UserOutlined />
                  <span className="hidden sm:inline">
                    {getUserDisplayName()}
                  </span>
                  <DownOutlined />
                </Space>
              </Button>
            </Dropdown>
          ) : (
            <div className="hidden md:flex items-center space-x-4">
              <Dropdown overlay={signUpMenu} trigger={["click"]}>
                <Button
                  type="text"
                  className="flex items-center text-gray-600 hover:text-primary">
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
              aria-expanded={mobileMenuOpen}>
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
            <a
              key={item.key}
              href={item.href}
              onClick={() => handleItemClick(item.key)}
              className={`block pl-3 pr-4 py-2 text-base font-medium rounded-md transition-colors duration-200 ${
                activeItem === item.key
                  ? "bg-blue-50 text-black border-l-4 border-primary"
                  : "text-gray-600 hover:bg-gray-50 hover:text-primary"
              }`}>
              {item.label}
            </a>
          ))}

          {/* Mobile Auth Buttons */}
          <div className="pt-4 border-t border-gray-200">
            <div className="flex flex-col px-2 space-y-2">
              {isAuthenticated() ? (
                <>
                  <NavLink to="/profile">
                    <Button type="text" className="w-full text-left">
                      <UserOutlined className="mr-2" />
                      Profile
                    </Button>
                  </NavLink>
                  {getUserRole() === "FREELANCER" ? (
                    <NavLink to="/dashboard">
                      <Button type="text" className="w-full text-left">
                        <DashboardOutlined className="mr-2" />
                        Dashboard
                      </Button>
                    </NavLink>
                  ) : (
                    <NavLink to="/employer/dashboard">
                      <Button type="text" className="w-full text-left">
                        <DashboardOutlined className="mr-2" />
                        Dashboard
                      </Button>
                    </NavLink>
                  )}
                  <Button
                    type="text"
                    className="w-full text-left"
                    onClick={handleLogout}
                    loading={logoutLoading}>
                    {logoutLoading ? "Logging out..." : "Logout"}
                  </Button>
                </>
              ) : (
                <>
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
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
