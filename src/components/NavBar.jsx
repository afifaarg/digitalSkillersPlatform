import React, { useState, useEffect } from "react";
import {
  UserOutlined,
  DashboardOutlined,
  LogoutOutlined,
  LoadingOutlined,
  MenuOutlined,
  DownOutlined,
} from "@ant-design/icons";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { Dropdown, Menu } from "antd";
import useToken from "../customHooks/useToken";
import { useDispatch, useSelector } from "react-redux";
import { logoutAsync } from "../store/features/gestionUtilisateurs/gestionUsersThunkAction";
import { selectLogOut } from "../store/features/gestionUtilisateurs/gestionUsersSlice";

// Navigation items configuration
const NAV_ITEMS = [
  { key: "home", label: "Home", href: "/" },
  { key: "features", label: "Features", href: "#features" },
  { key: "why-us", label: "Why Us", href: "#whyUs" },
  { key: "how-it-works", label: "How It Works", href: "#howItWorks" },
  { key: "mission", label: "Mission", href: "#mission" },
];
// Color variables based on your main color #00B9FC
const COLORS = {
  primary: "#00B9FC", // Your main blue
  primaryHover: "#00A5E0", // Slightly darker for hover
  primaryLight: "#E6F8FF", // Very light blue for backgrounds
  gray: {
    50: "#F9FAFB",
    100: "#F3F4F6",
    200: "#E5E7EB",
    300: "#D1D5DB",
    400: "#9CA3AF",
    500: "#6B7280",
    600: "#4B5563",
    700: "#374151",
    800: "#1F2937",
    900: "#111827",
  },
};

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, getUserRole, refreshToken, authData } = useToken();
  const { loading: logoutLoading } = useSelector(selectLogOut);
  const dispatch = useDispatch();

  const isHomePage = location.pathname === "/";

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Determine if navbar should be transparent
  const shouldBeTransparent = isHomePage && !isScrolled;

  // Sign up dropdown menu
  const signUpMenu = (
    <Menu className="bg-white shadow-xl rounded-xl py-2 min-w-[200px] border border-gray-200">
      <Menu.Item key="freelancer" className="hover:bg-gray-50 px-4 py-3">
        <NavLink
          to="/FreelancerSignUp"
          className="text-gray-800 font-medium text-sm hover:text-primary transition-colors"
        >
          I am a Service Provider
        </NavLink>
      </Menu.Item>
      <Menu.Item key="employer" className="hover:bg-gray-50 px-4 py-3">
        <NavLink
          to="/EmployerSignUp"
          className="text-gray-800 font-medium text-sm hover:text-primary transition-colors"
        >
          I am a Service Seeker
        </NavLink>
      </Menu.Item>
    </Menu>
  );

  // Get user dropdown menu
  const getUserMenu = () => {
    const userRole = getUserRole();
    const menuItems = [];

    if (userRole === "FREELANCER") {
      menuItems.push(
        <Menu.Item key="dashboard" className="hover:bg-gray-50 px-4 py-3">
          <NavLink
            to="/freelancer/dashboard"
            className="text-gray-800 text-sm hover:text-primary transition-colors"
          >
            <DashboardOutlined className="mr-2 text-base" />
            Dashboard
          </NavLink>
        </Menu.Item>
      );
    } else if (userRole === "EMPLOYER") {
      menuItems.push(
        <Menu.Item key="dashboard" className="hover:bg-gray-50 px-4 py-3">
          <NavLink
            to="/employer/dashboard"
            className="text-gray-800 text-sm hover:text-primary transition-colors"
          >
            <DashboardOutlined className="mr-2 text-base" />
            Dashboard
          </NavLink>
        </Menu.Item>
      );
    }

    menuItems.push(
      <Menu.Divider key="divider" className="my-2 border-gray-200" />
    );
    menuItems.push(
      <Menu.Item key="logout" className="hover:bg-gray-50 px-4 py-3">
        <button
          onClick={handleLogout}
          disabled={logoutLoading}
          className="w-full text-left text-gray-800 font-medium text-sm hover:text-primary transition-colors"
        >
          {logoutLoading ? (
            <>
              <LoadingOutlined className="mr-2 animate-spin text-primary" />
              Logging out...
            </>
          ) : (
            <>
              <LogoutOutlined className="mr-2 text-base" />
              Logout
            </>
          )}
        </button>
      </Menu.Item>
    );

    return (
      <Menu className="bg-white shadow-xl rounded-xl py-2 min-w-[200px] border border-gray-200">
        {menuItems}
      </Menu>
    );
  };

  // Get user display name
  const getUserDisplayName = () => {
    if (authData?.user?.username) {
      return authData.user.username;
    }
    if (authData?.user?.email) {
      return authData.user.email.split("@")[0];
    }
    return "User";
  };

  // Handle logout
  const handleLogout = () => {
    dispatch(
      logoutAsync(refreshToken, (isError, error) => {
        if (isError) {
          console.error("Logout error:", error);
          alert("Failed to logout. Please try again.");
        } else {
          localStorage.removeItem("user_id");
          localStorage.removeItem("accessToken");
          localStorage.removeItem("refreshToken");
          localStorage.removeItem("role");
          navigate("/login");
        }
      })
    );
  };

  // Toggle mobile menu
  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  // Navbar styling classes
  const navbarBgClass = shouldBeTransparent
    ? "bg-transparent"
    : "bg-white shadow-sm backdrop-blur-sm bg-opacity-95";

  const textColorClass = shouldBeTransparent ? "text-white" : "text-gray-800";

  const logoColorClass = shouldBeTransparent ? "text-white" : "text-gray-900";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 text-white ${navbarBgClass}`}
      >
        <div className="container mx-auto px-4 lg:px-6 py-3 lg:py-2  max-w-7xl">
          <div className="flex items-center justify-between">
            <NavLink
              to="/"
              className={`text-xl lg:text-2xl font-bold ${logoColorClass} hover:opacity-80 transition-opacity duration-300`}
            >
              <img
                src="./logo.png"
                alt="Digital Skillers Logo"
                className="h-12"
              />
            </NavLink>

            <nav className="hidden lg:flex items-center absolute left-1/2 transform -translate-x-1/2 space-x-8">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  className={`font-medium transition-all duration-300 relative px-1 ${
                    shouldBeTransparent
                      ? "text-white hover:text-primary"
                      : "text-gray-600 hover:text-primary"
                  }
                    after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all after:duration-300
                    hover:after:w-full`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="flex items-center space-x-4 lg:space-x-6 bg-darkblue rounded-full px-4 lg:px-8 py-2 auth-buttons">
              {isAuthenticated() ? (
                <Dropdown
                  overlay={getUserMenu()}
                  trigger={["click"]}
                  placement="bottomRight"
                >
                  <div
                    className={`flex items-center space-x-2 cursor-pointer px-4 py-2 rounded-full transition-all duration-300 ${
                      shouldBeTransparent
                        ? "bg-white bg-opacity-10 hover:bg-opacity-20 text-white border border-white border-opacity-20"
                        : "bg-primary hover:bg-primary-hover text-white"
                    }`}
                  >
                    <UserOutlined className="text-sm" />
                    <span className="font-medium text-sm">
                      {getUserDisplayName()}
                    </span>
                    <DownOutlined className="text-xs" />
                  </div>
                </Dropdown>
              ) : (
                <div className="flex items-center space-x-3">
                  <NavLink
                    to="/login"
                    className="text-white text-sm px-2 lg:px-4 lg:text-base no-underline transition-opacity border-r-2 border-cyan duration-300 hover:opacity-70"
                  >
                    Log in
                  </NavLink>
                  <Dropdown
                    overlay={signUpMenu}
                    trigger={["click"]}
                    placement="bottomRight"
                  >
                    <button className="text-white text-sm px-2 lg:px-4 lg:text-base no-underline transition-opacity cursor-pointer border-cyan duration-300 hover:opacity-70">
                      Sign up
                    </button>
                  </Dropdown>
                </div>
              )}
            </div>

            <button
              className={`lg:hidden text-2xl ${textColorClass} hover:opacity-70 transition-opacity duration-300`}
              onClick={toggleMobileMenu}
              aria-label="Toggle mobile menu"
            >
              <MenuOutlined />
            </button>
          </div>

          {/* Mobile Menu */}
          <div
            className={`lg:hidden absolute left-0 right-0 top-full transition-all duration-300 ${
              mobileMenuOpen
                ? "opacity-100 translate-y-0 visible"
                : "opacity-0 -translate-y-2 invisible"
            } ${
              shouldBeTransparent
                ? "bg-gray-900 bg-opacity-95 backdrop-blur-md"
                : "bg-white shadow-xl"
            }`}
          >
            <div className="px-6 py-6 space-y-3">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  className={`block py-3 font-medium transition-all duration-300 ${
                    shouldBeTransparent
                      ? "text-gray-100 hover:text-primary border-l-4 border-transparent hover:border-primary pl-4"
                      : "text-gray-700 hover:text-primary border-l-4 border-transparent hover:border-primary pl-4"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}

              {/* Mobile Auth Section */}
              <div className="pt-4 space-y-3 border-t border-gray-200 border-opacity-20">
                {isAuthenticated() ? (
                  <>
                    {getUserRole() === "FREELANCER" ? (
                      <NavLink
                        to="/freelancer/dashboard"
                        className={`block py-3 font-medium transition-all duration-300 ${
                          shouldBeTransparent
                            ? "text-gray-100 hover:text-primary"
                            : "text-gray-700 hover:text-primary"
                        }`}
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        Dashboard
                      </NavLink>
                    ) : (
                      <NavLink
                        to="/employer/dashboard"
                        className={`block py-3 font-medium transition-all duration-300 ${
                          shouldBeTransparent
                            ? "text-gray-100 hover:text-primary"
                            : "text-gray-700 hover:text-primary"
                        }`}
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        Dashboard
                      </NavLink>
                    )}
                    <button
                      onClick={handleLogout}
                      disabled={logoutLoading}
                      className={`w-full text-left py-3 font-medium transition-all duration-300 ${
                        shouldBeTransparent
                          ? "text-gray-100 hover:text-primary"
                          : "text-gray-700 hover:text-primary"
                      }`}
                    >
                      {logoutLoading ? "Logging out..." : "Logout"}
                    </button>
                  </>
                ) : (
                  <div className="space-y-3">
                    <NavLink
                      to="/login"
                      className="text-white text-sm px-2 lg:px-4 lg:text-base no-underline transition-opacity border-r-2 border-cyan duration-300 hover:opacity-70"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Log in
                    </NavLink>
                    <Dropdown overlay={signUpMenu} trigger={["click"]}>
                      <button className="text-white text-sm px-2 lg:px-4 lg:text-base no-underline transition-opacity cursor-pointer  border-cyan duration-300 hover:opacity-70">
                        Sign Up
                      </button>
                    </Dropdown>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Navbar;
