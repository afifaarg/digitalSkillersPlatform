import React, { useState, useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
	Button,
	Modal,
	Form,
	Input,
	Select,
	Spin,
	Tag,
	Row,
	Col,
	Radio,
	Avatar,
	message,
	Progress,
	Empty,
	Tooltip,
	ConfigProvider,
} from "antd";
import {
	EditOutlined,
	UserOutlined,
	MailOutlined,
	PhoneOutlined,
	EnvironmentOutlined,
	BankOutlined,
	SafetyCertificateOutlined,
	CheckCircleFilled,
	ClockCircleOutlined,
	IdcardOutlined,
	RocketOutlined,
	TeamOutlined,
	FileTextOutlined,
	EyeOutlined,
	ThunderboltOutlined,
	CrownOutlined,
	AppstoreOutlined,
	ContactsOutlined,
	CalendarOutlined,
	GlobalOutlined,
} from "@ant-design/icons";
import dayjs from "dayjs";

import {
	selectEmployeurProfile,
	selectUpdateEmployeurProfile,
} from "../../../store/features/gestionUtilisateurs/gestionUsersSlice";
import {
	profileEmployeurAsync,
	updateProfileEmployeurAsync,
} from "../../../store/features/gestionUtilisateurs/gestionUsersThunkAction";
import useToken from "../../../customHooks/useToken";

const INDUSTRY_OPTIONS = [
	"Technology",
	"Finance",
	"Healthcare",
	"Education",
	"Retail",
	"Construction",
	"Manufacturing",
	"Hospitality",
	"Other",
].map((label) => ({ label, value: label.toLowerCase() }));

const COMPANY_SIZE_OPTIONS = ["1-10", "11-50", "51-200", "201-500", "501+"].map(
	(size) => ({ label: `${size} employees`, value: size }),
);

const ACCOUNT_TYPES = {
	company: { label: "Company", icon: <BankOutlined /> },
	startup: { label: "Startup", icon: <RocketOutlined /> },
	individual: { label: "Individual", icon: <UserOutlined /> },
};

const STATISTICS = [
	{
		key: "jobsPosted",
		label: "Jobs posted",
		value: 12,
		icon: <FileTextOutlined />,
	},
	{
		key: "activeJobs",
		label: "Active jobs",
		value: 3,
		icon: <ThunderboltOutlined />,
	},
	{
		key: "totalApplications",
		label: "Applications",
		value: 47,
		icon: <ContactsOutlined />,
	},
	{
		key: "freelancersHired",
		label: "Freelancers hired",
		value: 8,
		icon: <TeamOutlined />,
	},
	{
		key: "profileViews",
		label: "Profile views",
		value: 256,
		icon: <EyeOutlined />,
	},
	{
		key: "responseRate",
		label: "Response rate",
		value: "78%",
		icon: <CheckCircleFilled />,
	},
];

const isFilled = (value) =>
	typeof value === "string" ? value.trim() !== "" : Boolean(value);

const formatPlan = (plan) =>
	plan ? plan.replace(/([a-z])([A-Z])/g, "$1 $2") : "No plan";

const getInitials = (name) =>
	(name || "E")
		.split(" ")
		.filter(Boolean)
		.slice(0, 2)
		.map((part) => part[0].toUpperCase())
		.join("");

const SectionCard = ({ title, icon, extra, children }) => (
	<section className='rounded-2xl border border-slate-200 bg-white p-5 md:p-6'>
		<div className='mb-5 flex items-center justify-between'>
			<h2 className='flex items-center gap-2 text-base font-semibold text-slate-900'>
				<span className='text-blue-500'>{icon}</span>
				{title}
			</h2>
			{extra}
		</div>
		{children}
	</section>
);

const InfoItem = ({ icon, label, value }) => (
	<div className='flex items-start gap-3'>
		<div className='flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500'>
			{icon}
		</div>
		<div className='min-w-0'>
			<p className='text-xs text-slate-500'>{label}</p>
			{isFilled(value) ? (
				<p className='truncate text-sm font-medium text-slate-900'>{value}</p>
			) : (
				<p className='text-sm text-slate-400'>Not provided</p>
			)}
		</div>
	</div>
);

const StatTile = ({ label, value, icon }) => (
	<div className='rounded-2xl border border-slate-200 bg-white p-4'>
		<div className='mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-500'>
			{icon}
		</div>
		<p className='text-2xl font-semibold leading-none text-slate-900'>
			{value}
		</p>
		<p className='mt-1.5 text-xs text-slate-500'>{label}</p>
	</div>
);

const FormSectionTitle = ({ icon, children }) => (
	<div className='mb-3 mt-2 flex items-center gap-2 text-sm font-semibold text-slate-700'>
		<span className='text-blue-500'>{icon}</span>
		{children}
	</div>
);

const EmployerProfile = () => {
	const dispatch = useDispatch();
	const { getIdUser } = useToken();
	const { data: profileData, loading } = useSelector(selectEmployeurProfile);
	const { loading: updateLoading } = useSelector(selectUpdateEmployeurProfile);

	const [isEditModalVisible, setIsEditModalVisible] = useState(false);
	const [form] = Form.useForm();

	const userId = getIdUser();

	useEffect(() => {
		if (userId) {
			dispatch(profileEmployeurAsync(userId));
		}
	}, [dispatch, userId]);

	useEffect(() => {
		if (profileData && isEditModalVisible) {
			form.setFieldsValue({
				contactPerson: profileData.contact_person || "",
				phone: profileData.phone || profileData.user_profile?.phone || "",
				address: profileData.address || "",
				accountType: profileData.account_type || "company",
				commerceRegisterNumber: profileData.registre_commerce || "",
				companyName: profileData.company_name || "",
				industry: profileData.industry || undefined,
				companySize: profileData.company_size || undefined,
				email: profileData.user_profile?.email || "",
				firstName: profileData.user_profile?.first_name || "",
				lastName: profileData.user_profile?.last_name || "",
			});
		}
	}, [profileData, isEditModalVisible, form]);

	const completeness = useMemo(() => {
		if (!profileData) return 0;
		const fields = [
			profileData.user_profile?.email,
			profileData.phone || profileData.user_profile?.phone,
			profileData.address,
			profileData.industry,
			profileData.account_type,
			profileData.company_name,
		];
		return Math.round((fields.filter(isFilled).length / fields.length) * 100);
	}, [profileData]);

	const subscription = useMemo(() => {
		const sub = profileData?.active_subscription;
		if (!sub) return null;
		const start = dayjs(sub.start_date);
		const end = dayjs(sub.end_date);
		const totalDays = Math.max(end.diff(start, "day"), 1);
		const daysLeft = Math.max(end.diff(dayjs(), "day"), 0);
		return {
			name: formatPlan(sub.plan),
			isActive: sub.is_active,
			startLabel: start.format("MMM D, YYYY"),
			endLabel: end.format("MMM D, YYYY"),
			daysLeft,
			percentUsed: Math.min(
				Math.round(((totalDays - daysLeft) / totalDays) * 100),
				100,
			),
		};
	}, [profileData]);

	const openEditModal = () => setIsEditModalVisible(true);

	const closeEditModal = () => {
		setIsEditModalVisible(false);
		form.resetFields();
	};

	const handleResponse = (isError) => {
		if (isError) {
			message.error("Could not update your profile. Please try again.");
		} else {
			message.success("Profile updated");
			setIsEditModalVisible(false);
		}
	};

	const handleSave = (values) => {
		const payload = {
			id: profileData.id,
			contact_person: values.contactPerson,
			phone: values.phone,
			address: values.address,
			account_type: values.accountType,
			registre_commerce: values.commerceRegisterNumber,
			company_name: values.companyName ?? profileData.company_name,
			industry: values.industry,
			company_size: values.companySize,
			user_profile: {
				id: profileData.user_profile?.id,
				first_name: values.firstName ?? profileData.user_profile?.first_name,
				last_name: values.lastName ?? profileData.user_profile?.last_name,
				email: values.email,
			},
		};

		dispatch(updateProfileEmployeurAsync(payload, handleResponse));
	};

	if (loading && !profileData) {
		return (
			<div className='flex min-h-[60vh] items-center justify-center'>
				<Spin size='large' />
			</div>
		);
	}

	if (!profileData) {
		return (
			<div className='flex min-h-[60vh] items-center justify-center'>
				<Empty description='We could not load your profile'>
					<Button type='primary' onClick={() => window.location.reload()}>
						Reload page
					</Button>
				</Empty>
			</div>
		);
	}

	const accountType = ACCOUNT_TYPES[profileData.account_type];
	const displayName =
		profileData.company_name || profileData.contact_person || "Employer";
	const industryLabel = INDUSTRY_OPTIONS.find(
		(option) => option.value === profileData.industry,
	)?.label;

	return (
		<ConfigProvider
			theme={{
				token: {
					colorPrimary: "#3b82f6",
					borderRadius: 10,
					fontFamily: "inherit",
				},
			}}
		>
			<div className='w-full space-y-5'>
				<section className='rounded-2xl border border-slate-200 bg-white p-5 md:p-6'>
					<div className='flex flex-col gap-5 md:flex-row md:items-center md:justify-between'>
						<div className='flex items-center gap-4'>
							<Avatar
								size={72}
								shape='square'
								className='!rounded-2xl !bg-blue-500 !text-2xl !font-semibold'
							>
								{getInitials(displayName)}
							</Avatar>
							<div className='min-w-0'>
								<h1 className='truncate text-2xl font-semibold text-slate-900'>
									{displayName}
								</h1>
								<div className='mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500'>
									<span className='flex items-center gap-1.5'>
										<MailOutlined />
										{profileData.user_profile?.email}
									</span>
									{profileData.phone && (
										<span className='flex items-center gap-1.5'>
											<PhoneOutlined />
											{profileData.phone}
										</span>
									)}
								</div>
								<div className='mt-3 flex flex-wrap gap-2'>
									{accountType && (
										<Tag bordered={false} color='blue' icon={accountType.icon}>
											{accountType.label}
										</Tag>
									)}
									{profileData.is_verified ? (
										<Tag
											bordered={false}
											color='success'
											icon={<SafetyCertificateOutlined />}
										>
											Verified
										</Tag>
									) : (
										<Tag
											bordered={false}
											color='warning'
											icon={<ClockCircleOutlined />}
										>
											Pending verification
										</Tag>
									)}
									{subscription?.isActive && (
										<Tag
											bordered={false}
											color='purple'
											icon={<CrownOutlined />}
										>
											{subscription.name}
										</Tag>
									)}
								</div>
							</div>
						</div>

						<Button
							type='primary'
							size='large'
							icon={<EditOutlined />}
							onClick={openEditModal}
						>
							Edit profile
						</Button>
					</div>
				</section>

				<div className='grid grid-cols-1 gap-5 lg:grid-cols-3'>
					<div className='space-y-5 lg:col-span-2'>
						<SectionCard title='Company details' icon={<BankOutlined />}>
							<div className='grid grid-cols-1 gap-5 sm:grid-cols-2'>
								<InfoItem
									icon={<BankOutlined />}
									label='Company name'
									value={profileData.company_name}
								/>
								<InfoItem
									icon={<IdcardOutlined />}
									label='Commerce register number'
									value={profileData.registre_commerce}
								/>
								<InfoItem
									icon={<AppstoreOutlined />}
									label='Industry'
									value={industryLabel || profileData.industry}
								/>
								<InfoItem
									icon={<TeamOutlined />}
									label='Company size'
									value={
										profileData.company_size
											? `${profileData.company_size} employees`
											: ""
									}
								/>
								<InfoItem
									icon={<GlobalOutlined />}
									label='Country'
									value={profileData.country}
								/>
								<InfoItem
									icon={<EnvironmentOutlined />}
									label='Address'
									value={profileData.address}
								/>
							</div>
						</SectionCard>

						<SectionCard title='Contact' icon={<ContactsOutlined />}>
							<div className='grid grid-cols-1 gap-5 sm:grid-cols-2'>
								<InfoItem
									icon={<UserOutlined />}
									label='Contact person'
									value={profileData.contact_person}
								/>
								<InfoItem
									icon={<MailOutlined />}
									label='Email'
									value={profileData.user_profile?.email}
								/>
								<InfoItem
									icon={<PhoneOutlined />}
									label='Phone'
									value={profileData.phone || profileData.user_profile?.phone}
								/>
								<InfoItem
									icon={<CalendarOutlined />}
									label='Member since'
									value={dayjs(profileData.created_at).format("MMMM D, YYYY")}
								/>
							</div>
						</SectionCard>
					</div>

					<div className='space-y-5'>
						<SectionCard title='Subscription' icon={<CrownOutlined />}>
							{subscription ? (
								<div>
									<div className='flex items-center justify-between'>
										<p className='text-xl font-semibold text-slate-900'>
											{subscription.name}
										</p>
										<Tag
											bordered={false}
											color={subscription.isActive ? "success" : "default"}
										>
											{subscription.isActive ? "Active" : "Inactive"}
										</Tag>
									</div>
									<Progress
										percent={subscription.percentUsed}
										showInfo={false}
										size='small'
										className='!mb-1 !mt-4'
									/>
									<p className='text-sm text-slate-500'>
										{subscription.daysLeft} days left
									</p>
									<div className='mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4'>
										<div>
											<p className='text-xs text-slate-500'>Started</p>
											<p className='text-sm font-medium text-slate-900'>
												{subscription.startLabel}
											</p>
										</div>
										<div>
											<p className='text-xs text-slate-500'>Renews on</p>
											<p className='text-sm font-medium text-slate-900'>
												{subscription.endLabel}
											</p>
										</div>
									</div>
								</div>
							) : (
								<Empty
									image={Empty.PRESENTED_IMAGE_SIMPLE}
									description='No active subscription'
								/>
							)}
						</SectionCard>

						<SectionCard
							title='Profile strength'
							icon={<SafetyCertificateOutlined />}
						>
							<div className='flex items-center gap-5'>
								<Progress
									type='circle'
									percent={completeness}
									size={84}
									strokeWidth={9}
								/>
								<p className='text-sm text-slate-500'>
									{completeness === 100
										? "Your profile is complete."
										: "Complete your profile to build trust with freelancers."}
								</p>
							</div>
							{completeness < 100 && (
								<Button className='mt-5' block onClick={openEditModal}>
									Complete profile
								</Button>
							)}
						</SectionCard>
					</div>
				</div>

				<Modal
					title={
						<span className='text-lg font-semibold text-slate-900'>
							Edit employer profile
						</span>
					}
					open={isEditModalVisible}
					onCancel={closeEditModal}
					footer={null}
					width={720}
					destroyOnClose
					styles={{
						body: { maxHeight: "70vh", overflowY: "auto", paddingTop: 8 },
					}}
				>
					<Form
						form={form}
						layout='vertical'
						onFinish={handleSave}
						requiredMark={false}
					>
						<Form.Item
							name='accountType'
							label='Account type'
							rules={[{ required: true, message: "Select an account type" }]}
						>
							<Radio.Group buttonStyle='solid' className='flex w-full'>
								{Object.entries(ACCOUNT_TYPES).map(
									([value, { label, icon }]) => (
										<Radio.Button
											key={value}
											value={value}
											className='flex-1 text-center'
										>
											<span className='mr-1.5'>{icon}</span>
											{label}
										</Radio.Button>
									),
								)}
							</Radio.Group>
						</Form.Item>

						<Form.Item
							noStyle
							shouldUpdate={(prev, next) =>
								prev.accountType !== next.accountType
							}
						>
							{({ getFieldValue }) => {
								const isIndividual =
									getFieldValue("accountType") === "individual";

								return (
									<>
										<FormSectionTitle icon={<BankOutlined />}>
											{isIndividual
												? "Personal information"
												: "Company information"}
										</FormSectionTitle>

										{isIndividual ? (
											<Row gutter={16}>
												<Col xs={24} sm={12}>
													<Form.Item
														name='firstName'
														label='First name'
														rules={[
															{
																required: true,
																message: "Enter your first name",
															},
														]}
													>
														<Input
															prefix={
																<UserOutlined className='text-slate-400' />
															}
														/>
													</Form.Item>
												</Col>
												<Col xs={24} sm={12}>
													<Form.Item
														name='lastName'
														label='Last name'
														rules={[
															{
																required: true,
																message: "Enter your last name",
															},
														]}
													>
														<Input
															prefix={
																<UserOutlined className='text-slate-400' />
															}
														/>
													</Form.Item>
												</Col>
											</Row>
										) : (
											<>
												<Row gutter={16}>
													<Col xs={24} sm={12}>
														<Form.Item
															name='companyName'
															label='Company name'
															rules={[
																{
																	required: true,
																	message: "Enter your company name",
																},
															]}
														>
															<Input
																prefix={
																	<BankOutlined className='text-slate-400' />
																}
															/>
														</Form.Item>
													</Col>
													<Col xs={24} sm={12}>
														<Form.Item
															name='commerceRegisterNumber'
															label={
																<span>
																	Commerce register number
																	<Tooltip title='Your business registration number'>
																		<SafetyCertificateOutlined className='ml-1.5 text-slate-400' />
																	</Tooltip>
																</span>
															}
														>
															<Input
																prefix={
																	<IdcardOutlined className='text-slate-400' />
																}
															/>
														</Form.Item>
													</Col>
												</Row>
												<Row gutter={16}>
													<Col xs={24} sm={12}>
														<Form.Item
															name='contactPerson'
															label='Contact person'
														>
															<Input
																prefix={
																	<UserOutlined className='text-slate-400' />
																}
															/>
														</Form.Item>
													</Col>
													<Col xs={24} sm={12}>
														<Form.Item name='companySize' label='Company size'>
															<Select
																placeholder='Select company size'
																options={COMPANY_SIZE_OPTIONS}
															/>
														</Form.Item>
													</Col>
												</Row>
											</>
										)}
									</>
								);
							}}
						</Form.Item>

						<Form.Item
							name='industry'
							label='Industry'
							rules={[{ required: true, message: "Select an industry" }]}
						>
							<Select
								placeholder='Select an industry'
								options={INDUSTRY_OPTIONS}
							/>
						</Form.Item>

						<FormSectionTitle icon={<MailOutlined />}>
							Contact information
						</FormSectionTitle>

						<Row gutter={16}>
							<Col xs={24} sm={12}>
								<Form.Item
									name='email'
									label='Email'
									rules={[
										{ required: true, message: "Enter your email" },
										{ type: "email", message: "Enter a valid email" },
									]}
								>
									<Input prefix={<MailOutlined className='text-slate-400' />} />
								</Form.Item>
							</Col>
							<Col xs={24} sm={12}>
								<Form.Item name='phone' label='Phone'>
									<Input
										prefix={<PhoneOutlined className='text-slate-400' />}
									/>
								</Form.Item>
							</Col>
						</Row>

						<Form.Item name='address' label='Address'>
							<Input
								prefix={<EnvironmentOutlined className='text-slate-400' />}
							/>
						</Form.Item>

						<div className='mt-2 flex justify-end gap-3 border-t border-slate-100 pt-4'>
							<Button onClick={closeEditModal} disabled={updateLoading}>
								Cancel
							</Button>
							<Button type='primary' htmlType='submit' loading={updateLoading}>
								Save changes
							</Button>
						</div>
					</Form>
				</Modal>
			</div>
		</ConfigProvider>
	);
};

export default EmployerProfile;
