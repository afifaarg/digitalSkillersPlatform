// components/Layout/Header.jsx
import { useEffect } from "react";
import {
	Layout,
	Dropdown,
	Avatar,
	Badge,
	Space,
	Button,
	List,
	Spin,
	Typography,
	Divider,
} from "antd";
import {
	BellOutlined,
	MailOutlined,
	UserOutlined,
	LogoutOutlined,
	MenuFoldOutlined,
	MenuUnfoldOutlined,
	ExclamationCircleOutlined,
	CheckCircleOutlined,
	SettingOutlined,
	DashboardOutlined,
} from "@ant-design/icons";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
	getListeNotificationsAsync,
	logoutAsync,
	markNotificationAsReadAsync,
} from "../../store/features/gestionUtilisateurs/gestionUsersThunkAction";
import {
	selectGetListeNotifications,
	selectLogOut,
} from "../../store/features/gestionUtilisateurs/gestionUsersSlice";
import useToken from "../../customHooks/useToken";
import EmailValidationAlert from "../../components/EmailValidationAlert";

const { Header } = Layout;
const { Text } = Typography;

const AppHeader = ({ collapsed, toggleCollapse }) => {
	const navigate = useNavigate();
	const dispatch = useDispatch();
	const { isAuthenticated, getUserRole, refreshToken, accessToken, authData } =
		useToken();
	const { isError, loading: logoutLoading } = useSelector(selectLogOut);
	// Selectors for notifications
	const {
		data: notifications,
		loading,
		error,
	} = useSelector(selectGetListeNotifications);
	const unreadCount = notifications?.filter((n) => !n.read).length || 0;

	useEffect(() => {
		dispatch(getListeNotificationsAsync());
	}, [dispatch]);

	const handleNotificationClick = (notification) => {
		if (!notification.read) {
			dispatch(markNotificationAsReadAsync(notification.id));
		}

		// Navigate based on notification type
		if (notification.type === "reclamation") {
			navigate("/freelancer/reclamations");
		}
		// Add more navigation logic for other notification types
	};

	const getUserDisplayName = () => {
		if (authData?.user?.username) {
			return authData.user.username;
		}
		if (authData?.user?.email) {
			return authData.user.email.split("@")[0];
		}
		return "User";
	};

	const getInitials = () => {
		const name = getUserDisplayName();
		return name.charAt(0).toUpperCase();
	};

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
		}
	};

	const formatTimeAgo = (dateString) => {
		const date = new Date(dateString);
		const now = new Date();
		const diffMs = now - date;
		const diffMins = Math.floor(diffMs / 60000);
		const diffHours = Math.floor(diffMins / 60);
		const diffDays = Math.floor(diffHours / 24);

		if (diffMins < 1) return "Just now";
		if (diffMins < 60) return `${diffMins} min ago`;
		if (diffHours < 24)
			return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`;
		if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? "s" : ""} ago`;
		return date.toLocaleDateString();
	};

	const notificationItems = [
		{
			key: "notifications",
			label: (
				<div
					className='w-80'
					style={{ borderRadius: "12px", overflow: "hidden" }}
				>
					<div className='flex justify-between items-center mb-3 px-3 pt-2 pb-1'>
						<Text strong style={{ fontSize: "14px", color: "#004792" }}>
							Notifications
						</Text>
						<Button
							type='link'
							size='small'
							onClick={() => navigate("/reclamations")}
							style={{ color: "#004792" }}
						>
							View All
						</Button>
					</div>
					<Divider style={{ margin: "0 0 8px 0" }} />

					{loading ? (
						<div className='text-center py-4'>
							<Spin size='small' />
						</div>
					) : error ? (
						<div className='text-center py-4'>
							<Text type='danger'>Error loading notifications</Text>
						</div>
					) : notifications?.length === 0 ? (
						<div className='text-center py-4'>
							<Text type='secondary'>No notifications</Text>
						</div>
					) : (
						<List
							size='small'
							dataSource={notifications?.slice(0, 5)}
							renderItem={(notification) => (
								<List.Item
									className={`cursor-pointer transition-all duration-200 px-3 hover:bg-gray-50 ${
										!notification.read ? "bg-blue-50" : ""
									}`}
									onClick={() => handleNotificationClick(notification)}
									style={{
										borderLeft: !notification.read
											? `3px solid #004792`
											: "none",
									}}
								>
									<List.Item.Meta
										avatar={
											<Avatar
												size={32}
												icon={
													notification.priority === "high" ? (
														<ExclamationCircleOutlined className='text-red-500' />
													) : (
														<CheckCircleOutlined className='text-green-500' />
													)
												}
												style={{
													backgroundColor:
														notification.priority === "high"
															? "#fee2e2"
															: "#dcfce7",
												}}
											/>
										}
										title={
											<div className='flex justify-between items-start'>
												<Text strong style={{ fontSize: "13px" }}>
													{notification.title}
												</Text>
												<Text type='secondary' style={{ fontSize: "10px" }}>
													{formatTimeAgo(notification.createdAt)}
												</Text>
											</div>
										}
										description={
											<Text type='secondary' style={{ fontSize: "11px" }}>
												{notification.message || "You have a new notification"}
											</Text>
										}
									/>
								</List.Item>
							)}
						/>
					)}
				</div>
			),
		},
	];

	const userItems = [
		{
			key: "/freelancer/dashboard",
			label: "Dashboard",
			icon: <DashboardOutlined />,
			onClick: () => navigate("/freelancer/dashboard"),
		},
		{
			key: "/freelancer/profile",
			label: "My Profile",
			icon: <UserOutlined />,
			onClick: () => navigate("/freelancer/profile"),
		},

		{
			type: "divider",
		},
		{
			key: "logout",
			label: (
				<Button
					type='text'
					className='w-full text-left'
					onClick={handleLogout}
					loading={logoutLoading}
					style={{ color: "#ff4d4f" }}
				>
					{logoutLoading ? "Logging out..." : "Logout"}
				</Button>
			),
			icon: <LogoutOutlined style={{ color: "#ff4d4f" }} />,
		},
	];

	return (
		<Header
			style={{
				background: "#f5f5f5",
				borderRadius: "20px",
				margin: "10px",
				padding: "0 24px",
				height: "70px",
				lineHeight: "70px",
				position: "sticky",
				top: 16,
				zIndex: 100,
				boxShadow: "0 4px 20px rgba(0, 0, 0, 0.05)",
				border: "1px solid rgba(0, 71, 146, 0.1)",
				backdropFilter: "blur(10px)",
				transition: "all 0.3s ease",
			}}
			className='flex items-center justify-between'
		>
			{/* Left Section - Menu Toggle & Brand */}
			<div className='flex items-center gap-4'>
				<div className='hidden md:block'>
					<div className='flex items-center gap-2'>
						<div
							style={{
								width: "32px",
								height: "32px",
								background: "#004792",
								borderRadius: "10px",
								display: "flex",
								alignItems: "center",
								justifyContent: "center",
							}}
						>
							<span style={{ fontSize: "16px", color: "white" }}>DS</span>
						</div>
						<div>
							<h2
								style={{
									margin: 0,
									fontSize: "16px",
									fontWeight: 600,
									color: "#004792",
									lineHeight: "1.2",
								}}
							>
								DigitalSkillers
							</h2>
							<p
								style={{
									margin: 0,
									fontSize: "10px",
									color: "#8c8c8c",
									lineHeight: "1.2",
								}}
							>
								Freelancer Portal
							</p>
						</div>
					</div>
				</div>
			</div>

			{/* Right Section - Actions */}
			<div className='flex items-center gap-3'>
				{/* Email Validation Alert */}
				<EmailValidationAlert />

				{/* Mail Icon */}
				<NavLink to='/freelancer/reclamations'>
					<div
						style={{
							width: "40px",
							height: "40px",
							borderRadius: "12px",
							background: "white",
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							cursor: "pointer",
							transition: "all 0.2s ease",
							boxShadow: "0 2px 6px rgba(0, 71, 146, 0.08)",
						}}
						className='hover:shadow-md hover:bg-gray-50'
					>
						<MailOutlined
							style={{
								fontSize: "18px",
								color: "#004792",
							}}
						/>
					</div>
				</NavLink>

				<Dropdown
					menu={{ items: notificationItems }}
					placement='bottomRight'
					trigger={["click"]}
					overlayClassName='notification-dropdown'
					dropdownRender={(menu) => (
						<div
							style={{
								borderRadius: "16px",
								overflow: "hidden",
								boxShadow: "0 8px 24px rgba(0, 0, 0, 0.12)",
								marginTop: "8px",
							}}
						>
							{menu}
						</div>
					)}
				>
					<div
						style={{
							position: "relative",
							cursor: "pointer",
						}}
					>
						<div
							style={{
								width: "40px",
								height: "40px",
								borderRadius: "12px",
								background: "white",
								display: "flex",
								alignItems: "center",
								justifyContent: "center",
								transition: "all 0.2s ease",
								boxShadow: "0 2px 6px rgba(0, 71, 146, 0.08)",
							}}
							className='hover:shadow-md hover:bg-gray-50'
						>
							<BellOutlined
								style={{
									fontSize: "18px",
									color: "#004792",
								}}
							/>
						</div>
						{unreadCount > 0 && (
							<Badge
								count={unreadCount}
								style={{
									position: "absolute",
									top: "-5px",
									right: "-5px",
									boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
								}}
							/>
						)}
					</div>
				</Dropdown>

				{/* User Dropdown */}
				<Dropdown
					menu={{ items: userItems }}
					placement='bottomRight'
					trigger={["click"]}
					dropdownRender={(menu) => (
						<div className='rounded-2xl overflow-hidden shadow-lg mt-2 min-w-[220px] bg-white'>
							{menu}
						</div>
					)}
				>
					<div className='flex items-center gap-2 cursor-pointer bg-gray-50 rounded-full pl-2 pr-3 py-1 shadow-sm hover:shadow-md hover:bg-gray-100 transition-all duration-200'>
						<div className='w-9 h-9 bg-[#004792] rounded-full flex items-center justify-center text-white font-bold shadow-sm'>
							{getInitials()}
						</div>
						<div className='hidden lg:block'>
							<div className='text-sm font-semibold text-[#004792]'>
								{getUserDisplayName()}
							</div>
							<div className='text-xs text-gray-400 -mt-1'>Freelancer</div>
						</div>
					</div>
				</Dropdown>
			</div>
		</Header>
	);
};

export default AppHeader;
