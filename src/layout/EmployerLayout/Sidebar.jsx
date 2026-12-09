// components/Layout/Sidebar.jsx
import { Layout, Tooltip, Avatar, Dropdown, Modal } from "antd";
import {
	DashboardOutlined,
	ProjectOutlined,
	TeamOutlined,
	FileTextOutlined,
	CrownOutlined,
	StarOutlined,
	RocketOutlined,
	UserOutlined,
	LogoutOutlined,
	SettingOutlined,
	BellOutlined,
	HeartOutlined,
} from "@ant-design/icons";
import { useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

const { Sider } = Layout;

const AppSidebar = ({ collapsed }) => {
	const [hasActiveSub, setHasActiveSub] = useState(false);
	const [userName, setUserName] = useState("");
	const [userEmail, setUserEmail] = useState("");
	const navigate = useNavigate();
	const location = useLocation();

	useEffect(() => {
		checkSubscriptionStatus();
	}, []);

	const checkSubscriptionStatus = () => {
		try {
			const accessToken = localStorage.getItem("accessToken");
			if (!accessToken) {
				setHasActiveSub(false);
				return false;
			}

			const currentUser = JSON.parse(atob(accessToken.split(".")[1]));
			const hasSubscription = !!(
				currentUser?.active_subscription && currentUser?.subscription
			);
			setHasActiveSub(hasSubscription);
			setUserName(
				currentUser?.name || currentUser?.email?.split("@")[0] || "User",
			);
			setUserEmail(currentUser?.email || "user@example.com");
			return hasSubscription;
		} catch (error) {
			console.error("Error checking user subscription:", error);
			setHasActiveSub(false);
			return false;
		}
	};

	const handleLogout = () => {
		Modal.confirm({
			title: "Logout",
			content: "Are you sure you want to logout?",
			okText: "Yes",
			cancelText: "No",
			onOk: () => {
				localStorage.removeItem("accessToken");
				localStorage.removeItem("refreshToken");
				navigate("/login");
			},
			className: "rounded-2xl",
		});
	};

	const menuItems = [
		{
			key: "employer/profile",
			icon: <DashboardOutlined />,
			label: "Dashboard",
			disable: !hasActiveSub,
			description: "Overview & analytics",
		},
		{
			key: "employer/offers",
			icon: <ProjectOutlined />,
			label: "Job Offers",
			disable: !hasActiveSub,
			description: "Manage your listings",
		},
		{
			key: "employer/MesContracts",
			icon: <FileTextOutlined />,
			label: "My Contracts",
			disable: !hasActiveSub,
			description: "Active agreements",
		},
		{
			key: "employer/candidates",
			icon: <TeamOutlined />,
			label: "Freelancers",
			disable: !hasActiveSub,
			description: "Find top talent",
		},
		{
			key: "employer/plans",
			icon: <CrownOutlined />,
			label: "Subscription",
			description: "Manage your plan",
			highlight: !hasActiveSub,
		},
	];

	const handleNavigation = (key, onClick) => {
		if (onClick) {
			onClick();
			return;
		}

		if (key === "employer/plans") {
			navigate(key);
		} else if (!hasActiveSub) {
			navigate("employer/plans");
		} else {
			navigate(key);
		}
	};

	const isMenuItemActive = (key) => {
		if (key === "profile-settings")
			return location.pathname.includes("profile-settings");
		if (key === "notifications")
			return location.pathname.includes("notifications");
		if (key === "help") return location.pathname.includes("support");
		return location.pathname === `/${key}` || location.pathname.includes(key);
	};

	return (
		<Sider
			trigger={null}
			collapsible
			collapsed={collapsed}
			width={280}
			className='h-screen sticky top-0 left-0 !bg-white rounded-r-3xl shadow-xl transition-all duration-300'
			style={{
				borderRight: "1px solid #f0f0f0",
				marginRight: "8px",
			}}
		>
			<div className='flex flex-col h-full'>
				{/* Logo Section with Margin */}
				<div className='mt-8 mb-8 px-6'>
					{!collapsed ? (
						<div className='flex items-center gap-3'>
							<div className='w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg'>
								<span className='text-white font-bold text-xl'>DS</span>
							</div>
							<div>
								<h1 className='text-xl font-bold text-gray-800'>
									DigitalSkillers
								</h1>
								<p className='text-xs text-gray-400 mt-0.5'>
									Employer Platform
								</p>
							</div>
						</div>
					) : (
						<div className='flex justify-center'>
							<div className='w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg'>
								<span className='text-white font-bold text-xl'>DS</span>
							</div>
						</div>
					)}
				</div>

				{/* User Profile Card with Margin */}
				{!collapsed && (
					<div className='mx-6 mb-8'>
						<div className='bg-gray-50/80 rounded-2xl p-4 border border-gray-100 shadow-sm hover:shadow-md transition-shadow'>
							<div className='flex items-center gap-3'>
								<Avatar
									size={48}
									icon={<UserOutlined />}
									className='bg-gradient-to-br from-blue-500 to-blue-600 shadow-md'
								/>
								<div className='flex-1 min-w-0'>
									<p className='font-semibold text-gray-800 text-sm truncate'>
										{userName}
									</p>
									<p className='text-xs text-gray-400 truncate mt-0.5'>
										{userEmail}
									</p>
									<div className='flex items-center gap-2 mt-1.5'>
										{hasActiveSub ? (
											<>
												<div className='w-1.5 h-1.5 bg-green-500 rounded-full'></div>
												<span className='text-xs text-green-700 font-medium'>
													Premium Active
												</span>
											</>
										) : (
											<>
												<div className='w-1.5 h-1.5 bg-orange-500 rounded-full'></div>
												<span className='text-xs text-orange-700 font-medium'>
													Free Plan
												</span>
											</>
										)}
									</div>
								</div>
							</div>
						</div>
					</div>
				)}

				{/* Main Navigation Menu with Margins */}
				<div className='flex-1 px-4 space-y-1.5 overflow-y-auto custom-scrollbar'>
					{menuItems.map((item) => {
						const isActive = isMenuItemActive(item.key);
						const isDisabled = item.disable;

						return (
							<Tooltip
								key={item.key}
								title={isDisabled && collapsed ? "Subscribe to access" : ""}
								placement='right'
							>
								<div
									onClick={() => !isDisabled && handleNavigation(item.key)}
									className={`
                    group flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer
                    transition-all duration-200 mx-1
                    ${collapsed ? "justify-center" : ""}
                    ${
											isActive
												? "bg-blue-50 text-blue-600"
												: "text-gray-600 hover:bg-gray-50"
										}
                    ${isDisabled && !collapsed ? "opacity-40 cursor-not-allowed" : ""}
                  `}
								>
									<div
										className={`text-xl ${isActive ? "text-blue-600" : "text-gray-400 group-hover:text-blue-500"}`}
									>
										{item.icon}
									</div>

									{!collapsed && (
										<div className='flex-1'>
											<div className='flex items-center justify-between'>
												<span
													className={`font-medium ${isActive ? "text-blue-600" : "text-gray-700"}`}
												>
													{item.label}
												</span>
											</div>
											<p className='text-xs text-gray-400 mt-0.5'>
												{item.description}
											</p>
										</div>
									)}
								</div>
							</Tooltip>
						);
					})}
				</div>

				{/* Divider before Logout */}
				{!collapsed && (
					<div className='mx-6 my-4'>
						<div className='border-t border-gray-100'></div>
					</div>
				)}

				{/* Logout Button with Margin */}
				<div className={`px-4 ${collapsed ? "mb-6" : "mb-8"}`}>
					<Tooltip title={collapsed ? "Logout" : ""} placement='right'>
						<div
							onClick={handleLogout}
							className={`
                group flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer
                transition-all duration-200 mx-1
                ${collapsed ? "justify-center" : ""}
                text-red-600 hover:bg-red-50
              `}
						>
							<LogoutOutlined className='text-xl text-red-500 group-hover:text-red-600' />

							{!collapsed && (
								<div className='flex-1'>
									<span className='font-medium text-red-600'>Logout</span>
									<p className='text-xs text-red-400 mt-0.5'>
										Sign out of your account
									</p>
								</div>
							)}
						</div>
					</Tooltip>
				</div>
			</div>

			<style jsx>{`
				.custom-scrollbar::-webkit-scrollbar {
					width: 4px;
				}

				.custom-scrollbar::-webkit-scrollbar-track {
					background: #f1f1f1;
					border-radius: 10px;
				}

				.custom-scrollbar::-webkit-scrollbar-thumb {
					background: #cbd5e1;
					border-radius: 10px;
				}

				.custom-scrollbar::-webkit-scrollbar-thumb:hover {
					background: #94a3b8;
				}
			`}</style>
		</Sider>
	);
};

export default AppSidebar;
