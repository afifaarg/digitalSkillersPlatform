// components/Layout/Sidebar.jsx
import { Layout, Menu, Avatar, Badge, Divider, Tooltip } from "antd";
import {
	DashboardOutlined,
	ProjectOutlined,
	UserOutlined,
	FileTextOutlined,
	LogoutOutlined,
	BellOutlined,
	SettingOutlined,
	TrophyOutlined,
	MessageOutlined,
	MenuFoldOutlined,
	MenuUnfoldOutlined,
	FileProtectOutlined,
} from "@ant-design/icons";
import { useNavigate, useLocation, NavLink } from "react-router-dom";
import React, { useState, useEffect } from "react";

const { Sider } = Layout;

const AppSidebar = () => {
	const [collapsed, setCollapsed] = useState(false);
	const [userName, setUserName] = useState("User");
	const [userEmail, setUserEmail] = useState("");
	const [userRole, setUserRole] = useState("Freelancer");
	const [avatarInitials, setAvatarInitials] = useState("U");

	const navigate = useNavigate();
	const location = useLocation();

	useEffect(() => {
		try {
			const accessToken = localStorage.getItem("accessToken");

			if (accessToken) {
				const decodedToken = JSON.parse(atob(accessToken.split(".")[1]));

				const name =
					decodedToken?.name ||
					decodedToken?.fullName ||
					decodedToken?.username ||
					decodedToken?.email?.split("@")[0] ||
					"User";
				const email = decodedToken?.email || "user@example.com";
				const role =
					decodedToken?.role || decodedToken?.userType || "Freelancer";

				setUserName(name);
				setUserEmail(email);
				setUserRole(role);

				// Generate initials from name
				const initials = name
					.split(" ")
					.map((word) => word[0])
					.join("")
					.toUpperCase()
					.slice(0, 2);
				setAvatarInitials(initials);
			}
		} catch (error) {
			console.error("Error parsing access token:", error);
			setUserName("User");
			setUserEmail("user@example.com");
			setUserRole("Freelancer");
			setAvatarInitials("U");
		}
	}, []);

	const menuItems = [
		{
			key: "dashboard",
			icon: <DashboardOutlined />,
			label: "Dashboard",
			path: "/freelancer/dashboard",
		},
		{
			key: "offers",
			icon: <ProjectOutlined />,
			label: "Job Offers",
			path: "/freelancer/OffresPostulables",
		},
		{
			key: "contracts",
			icon: <FileProtectOutlined />,
			label: "My Contracts",
			path: "/freelancer/MesContracts",
		},
		{
			key: "cvskills",
			icon: <TrophyOutlined />,
			label: "CV & Skills",
			path: "/freelancer/CVID",
		},
	];

	const handleLogout = () => {
		localStorage.removeItem("accessToken");
		localStorage.removeItem("refreshToken");
		navigate("/login");
	};

	return (
		<Sider
			collapsible
			collapsed={collapsed}
			onCollapse={setCollapsed}
			width={280}
			collapsedWidth={80}
			style={{
				background: "#004792",
				borderRadius: "24px",
				margin: "16px 0 16px 16px",
				height: "calc(100vh - 32px)",
				boxShadow: "0 20px 35px -10px rgba(0, 0, 0, 0.15)",
				position: "sticky",
				top: 16,
				overflow: "hidden",
			}}
			trigger={null}
		>
			<div
				className='sidebar-container'
				style={{
					padding: "24px 16px",
					height: "100%",
					display: "flex",
					flexDirection: "column",
				}}
			>
				{/* Logo Section */}
				<div
					style={{
						display: "flex",
						alignItems: "center",
						justifyContent: collapsed ? "center" : "flex-start",
						marginBottom: "32px",
						padding: "0 8px",
						gap: collapsed ? 0 : "12px",
					}}
				>
					<div
						style={{
							width: 40,
							height: 40,
							background: "rgba(0, 0, 0, 0.1)",
							borderRadius: "12px",
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							backdropFilter: "blur(10px)",
						}}
					>
						<ProjectOutlined style={{ fontSize: 20, color: "white" }} />
					</div>
					{!collapsed && (
						<div>
							<h2
								style={{
									color: "white",
									margin: 0,
									fontSize: 20,
									fontWeight: 600,
									letterSpacing: "-0.5px",
								}}
							>
								DigitalSkillers
							</h2>
							<p
								style={{
									color: "rgba(255, 255, 255, 0.75)",
									margin: 0,
									fontSize: 11,
								}}
							>
								Freelancer Portal
							</p>
						</div>
					)}
				</div>

				{/* User Profile Section */}
				{!collapsed && (
					<div
						style={{
							background: "rgba(0, 0, 0, 0.06)",
							borderRadius: "16px",
							padding: "16px",
							marginBottom: "24px",
							backdropFilter: "blur(10px)",
							border: "1px solid rgba(0, 0, 0, 0.08)",
						}}
					>
						<div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
							<Avatar
								size={48}
								style={{
									background: "white",
									border: "2px solid rgba(0, 71, 146, 0.3)",
									color: "rgba(0, 71, 146, 0.3)",
								}}
							>
								{avatarInitials}
							</Avatar>
							<div style={{ flex: 1 }}>
								<h3
									style={{
										color: "white",
										margin: 0,
										fontSize: 15,
										fontWeight: 600,
									}}
								>
									{userName}
								</h3>
								<p
									style={{
										color: "rgba(255, 255, 255, 0.7)",
										margin: "4px 0 0 0",
										fontSize: 11,
										wordBreak: "break-all",
									}}
								>
									{userEmail}
								</p>
								<Badge
									count={userRole}
									style={{
										backgroundColor: "rgba(255, 255, 255, 0.15)",
										color: "white",
										fontSize: 10,
										marginTop: 4,
										padding: "0 6px",
										borderRadius: "4px",
									}}
								/>
							</div>
							<Tooltip title='Settings'>
								<SettingOutlined
									style={{
										color: "rgba(255, 255, 255, 0.8)",
										cursor: "pointer",
										fontSize: 16,
										transition: "color 0.3s ease",
									}}
									onClick={() => navigate("/freelancer/dashboard")}
									onMouseEnter={(e) => (e.currentTarget.style.color = "white")}
									onMouseLeave={(e) =>
										(e.currentTarget.style.color = "rgba(255, 255, 255, 0.8)")
									}
								/>
							</Tooltip>
						</div>
					</div>
				)}

				{/* Collapsed User Avatar */}
				{collapsed && (
					<div
						style={{
							display: "flex",
							justifyContent: "center",
							marginBottom: "24px",
						}}
					>
						<Tooltip title={userName} placement='right'>
							<Avatar
								size={40}
								style={{
									background: "white",
									border: "2px solid rgba(0, 71, 146, 0.3)",
									color: "rgba(0, 71, 146, 0.3)",
									cursor: "pointer",
								}}
								onClick={() => navigate("/freelancer/profile")}
							>
								{avatarInitials}
							</Avatar>
						</Tooltip>
					</div>
				)}

				{/* Menu Items */}
				<Menu
					mode='inline'
					selectedKeys={[location.pathname.split("/")[2] || "dashboard"]}
					style={{
						background: "transparent",
						borderRight: 0,
						flex: 1,
						marginBottom: "auto",
					}}
					items={menuItems.map((item) => ({
						key: item.key,
						icon: React.cloneElement(item.icon, {
							style: { fontSize: 18, color: "rgba(255, 255, 255, 0.85)" },
						}),
						label: (
							<NavLink
								to={item.path}
								style={({ isActive }) => ({
									color: isActive ? "white" : "rgba(255, 255, 255, 0.75)",
									display: "block",
									fontWeight: isActive ? 600 : 400,
								})}
							>
								<div
									style={{
										display: "flex",
										alignItems: "center",
										justifyContent: "space-between",
									}}
								>
									<span style={{ fontSize: 14 }}>{item.label}</span>
									{item.badge && !collapsed && (
										<Badge
											count={item.badge}
											style={{
												backgroundColor: "#ff4d4f",
												boxShadow: "none",
												fontSize: 10,
											}}
										/>
									)}
								</div>
							</NavLink>
						),
						style: {
							marginBottom: 8,
							borderRadius: 12,
							height: 44,
							lineHeight: "44px",
						},
					}))}
				/>

				{/* Collapse Toggle Button */}
				<div
					onClick={() => setCollapsed(!collapsed)}
					style={{
						position: "absolute",
						bottom: 24,
						right: collapsed ? "50%" : 24,
						transform: collapsed ? "translateX(50%)" : "none",
						width: 32,
						height: 32,
						background: "rgba(0, 0, 0, 0.1)",
						borderRadius: "8px",
						display: "flex",
						alignItems: "center",
						justifyContent: "center",
						cursor: "pointer",
						transition: "all 0.3s ease",
						backdropFilter: "blur(10px)",
						border: "1px solid rgba(0, 0, 0, 0.1)",
						zIndex: 10,
					}}
					onMouseEnter={(e) => {
						e.currentTarget.style.background = "rgba(0, 0, 0, 0.15)";
					}}
					onMouseLeave={(e) => {
						e.currentTarget.style.background = "rgba(0, 0, 0, 0.1)";
					}}
				>
					{collapsed ? (
						<MenuUnfoldOutlined style={{ color: "white", fontSize: 14 }} />
					) : (
						<MenuFoldOutlined style={{ color: "white", fontSize: 14 }} />
					)}
				</div>

				{/* Logout Button */}
				<Divider
					style={{
						margin: "16px 0 12px 0",
						borderColor: "rgba(255, 255, 255, 0.1)",
					}}
				/>
				<div
					onClick={handleLogout}
					style={{
						display: "flex",
						alignItems: "center",
						gap: collapsed ? 0 : 12,
						justifyContent: collapsed ? "center" : "flex-start",
						padding: "10px 12px",
						borderRadius: 12,
						cursor: "pointer",
						transition: "all 0.3s ease",
						background: "rgba(0, 0, 0, 0.04)",
					}}
					onMouseEnter={(e) => {
						e.currentTarget.style.background = "rgba(255, 77, 79, 0.1)";
					}}
					onMouseLeave={(e) => {
						e.currentTarget.style.background = "rgba(0, 0, 0, 0.04)";
					}}
				>
					<LogoutOutlined
						style={{ color: "rgba(255, 255, 255, 0.8)", fontSize: 18 }}
					/>
					{!collapsed && (
						<span style={{ color: "rgba(255, 255, 255, 0.8)", fontSize: 14 }}>
							Logout
						</span>
					)}
				</div>
			</div>

			<style jsx global>{`
				.ant-menu-item-selected {
					background: rgba(255, 255, 255, 0.1) !important;
				}

				.ant-menu-item:hover {
					background: rgba(255, 255, 255, 0.06) !important;
				}

				.ant-menu-item a {
					transition: all 0.3s ease;
				}

				.ant-menu-item a:hover {
					transform: translateX(4px);
				}

				.ant-menu-item .ant-badge {
					margin-left: auto;
				}

				/* Custom scrollbar */
				.sidebar-container::-webkit-scrollbar {
					width: 4px;
				}

				.sidebar-container::-webkit-scrollbar-track {
					background: rgba(255, 255, 255, 0.05);
					border-radius: 4px;
				}

				.sidebar-container::-webkit-scrollbar-thumb {
					background: rgba(255, 255, 255, 0.2);
					border-radius: 4px;
				}

				.sidebar-container::-webkit-scrollbar-thumb:hover {
					background: rgba(255, 255, 255, 0.3);
				}
			`}</style>
		</Sider>
	);
};

export default AppSidebar;
