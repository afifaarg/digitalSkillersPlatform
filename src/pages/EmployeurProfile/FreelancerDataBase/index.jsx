import React, { useEffect, useState } from "react";
import {
	Table,
	Tag,
	Button,
	Space,
	Card,
	Input,
	Modal,
	Descriptions,
	Divider,
} from "antd";
import {
	SearchOutlined,
	EyeOutlined,
	DollarOutlined,
	CalendarOutlined,
	SafetyCertificateOutlined,
	UserOutlined,
} from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { getListeFreelancersAsync } from "../../../store/features/gestionUtilisateurs/gestionUsersThunkAction";
import { selectGetListFreelancers } from "../../../store/features/gestionUtilisateurs/gestionUsersSlice";

const formatDate = (date) =>
	date ? new Date(date).toLocaleDateString() : "Present";

const FreelancerDataBase = () => {
	const [isModalVisible, setIsModalVisible] = useState(false);
	const [selectedFreelancer, setSelectedFreelancer] = useState(null);
	const [searchText, setSearchText] = useState("");
	const [visibleRows, setVisibleRows] = useState("Unlimited");

	const dispatch = useDispatch();
	const { data, loading } = useSelector(selectGetListFreelancers);

	useEffect(() => {
		dispatch(getListeFreelancersAsync());
	}, [dispatch]);

	// ✅ Decode access token manually (your way)
	useEffect(() => {
		try {
			const token = localStorage.getItem("accessToken");
			if (!token) return;

			const payload = JSON.parse(atob(token.split(".")[1]));

			// Adjust this path depending on your actual payload structure
			const subscriptionFeature =
				payload?.subscription?.features?.["Freelance Database"];

			if (subscriptionFeature) {
				setVisibleRows(subscriptionFeature);
			} else {
				setVisibleRows(1); // fallback for limited plan
			}
		} catch (err) {
			console.error("Error decoding token:", err);
			setVisibleRows(1);
		}
	}, []);

	const showModal = (freelancer) => {
		setSelectedFreelancer(freelancer);
		setIsModalVisible(true);
	};

	const handleCancel = () => {
		setIsModalVisible(false);
		setSelectedFreelancer(null);
	};

	// ✅ Transform API data to match table structure
	const transformFreelancerData = (apiData) =>
		apiData.map((freelancer) => ({
			key: freelancer.id,
			id: freelancer.id,
			name:
				freelancer.user_profile.first_name && freelancer.user_profile.last_name
					? `${freelancer.user_profile.first_name} ${freelancer.user_profile.last_name}`
					: freelancer.user_profile.username,
			email: freelancer.user_profile.email,
			phone: freelancer.user_profile.phone,
			specialty: freelancer.job_category,
			jobTitle: freelancer.job_title,
			hourlyRate: parseFloat(freelancer.hourly_rate),
			experienceLevel: freelancer.experience_level,
			location: freelancer.location,
			skills: freelancer.skills || [],
			summary: freelancer.summary,
			workPreference: freelancer.work_preference?.[0] || "Not specified",
			joinDate: new Date(freelancer.created_at).toLocaleDateString(),
			status: "Available",
			rating: 4.5,
			reviews: 12,
			educations: freelancer.educations || [],
			certifications: freelancer.certifications || [],
			workExperiences: freelancer.work_experiences || [],
			isVerified: true,
			languages: freelancer.languages || [],
			workPreferences: freelancer.work_preference || [],
			preferredProjects: freelancer.preferred_projects || [],
			timezone: freelancer.timezone,
		}));

	const tableData = transformFreelancerData(data || []);

	// ✅ Apply subscription restriction
	let displayedData = tableData;
	if (visibleRows !== "Unlimited" && typeof visibleRows === "number") {
		const visiblePart = tableData.slice(0, visibleRows);

		// Add blurred dummy rows
		const blurredPart = Array(3)
			.fill(0)
			.map((_, i) => ({
				key: `blurred-${i}`,
				name: "Locked Profile",
				jobTitle: "Upgrade your plan to view more freelancers",
				specialty: "—",
				experienceLevel: "—",
				hourlyRate: "—",
				location: "—",
				joinDate: "—",
				blurred: true,
			}));

		displayedData = [...visiblePart, ...blurredPart];
	}

	const columns = [
		{
			title: "Freelancer",
			dataIndex: "name",
			key: "name",
			render: (name, record) =>
				record.blurred ? (
					<div className='blur-sm opacity-60 select-none'>{name}</div>
				) : (
					<div>
						<div className='font-semibold text-gray-900'>{name}</div>
						<div className='text-xs text-gray-500'>{record.jobTitle}</div>
					</div>
				),
		},
		{
			title: "Specialty",
			dataIndex: "specialty",
			key: "specialty",
			render: (val, record) =>
				record.blurred ? (
					<div className='blur-sm opacity-60 select-none'>{val}</div>
				) : (
					val
				),
		},
		{
			title: "Experience",
			dataIndex: "experienceLevel",
			key: "experienceLevel",
			render: (level, record) =>
				record.blurred ? (
					<div className='blur-sm opacity-60 select-none'>{level}</div>
				) : (
					<Tag
						color={
							level === "expert"
								? "red"
								: level === "intermediate"
									? "orange"
									: "blue"
						}
						className='capitalize'
					>
						{level}
					</Tag>
				),
		},
		{
			title: "Hourly Rate",
			dataIndex: "hourlyRate",
			key: "hourlyRate",
			render: (rate, record) =>
				record.blurred ? (
					<div className='blur-sm opacity-60 select-none'>{rate}</div>
				) : (
					<div className='flex items-center gap-2 font-semibold text-green-600'>
						<DollarOutlined />${rate}/hr
					</div>
				),
		},
		{
			title: "Location",
			dataIndex: "location",
			key: "location",
			render: (location, record) =>
				record.blurred ? (
					<div className='blur-sm opacity-60 select-none'>{location}</div>
				) : (
					<div className='text-gray-600'>{location}</div>
				),
		},
		{
			title: "Join Date",
			dataIndex: "joinDate",
			key: "joinDate",
			render: (date, record) =>
				record.blurred ? (
					<div className='blur-sm opacity-60 select-none'>{date}</div>
				) : (
					<div className='flex items-center gap-2 text-gray-600'>
						<CalendarOutlined className='text-gray-400' />
						{date}
					</div>
				),
		},
		{
			title: "Actions",
			key: "actions",
			render: (_, record) =>
				record.blurred ? (
					<Button disabled size='small'>
						Locked
					</Button>
				) : (
					<Button
						type='primary'
						size='small'
						icon={<EyeOutlined />}
						onClick={() => showModal(record)}
						className='bg-blue-500 hover:bg-blue-600 border-blue-500'
					/>
				),
		},
	];

	const filteredData = displayedData.filter(
		(freelancer) =>
			freelancer.name?.toLowerCase().includes(searchText.toLowerCase()) ||
			freelancer.email?.toLowerCase().includes(searchText.toLowerCase()) ||
			freelancer.specialty?.toLowerCase().includes(searchText.toLowerCase()) ||
			freelancer.jobTitle?.toLowerCase().includes(searchText.toLowerCase()) ||
			freelancer.location?.toLowerCase().includes(searchText.toLowerCase()),
	);

	return (
		<div className='min-h-screen '>
			<div className='mx-auto'>
				<div className='flex justify-between mb-6'>
					<h1 className='text-3xl font-bold text-gray-900'>
						Freelancers Database
					</h1>
				</div>

				<Card loading={loading} className='rounded-2xl shadow-sm border-0'>
					<Input
						placeholder='Search freelancers...'
						prefix={<SearchOutlined />}
						value={searchText}
						onChange={(e) => setSearchText(e.target.value)}
						className='w-full lg:w-96 mb-6'
						allowClear
					/>

					<Table
						columns={columns}
						dataSource={filteredData}
						pagination={{
							total: filteredData.length,
							pageSize: 10,
						}}
					/>

					{/* Upgrade Banner */}
					{visibleRows !== "Unlimited" && (
						<div className='text-center mt-6 bg-gradient-to-r from-blue-50 to-purple-50 py-6 rounded-xl border border-blue-100'>
							<h3 className='text-lg font-semibold text-gray-800'>
								Upgrade your plan to unlock the full freelancers database 🔓
							</h3>
							<p className='text-gray-600 mb-4'>
								You’re currently viewing limited results ({visibleRows} out of{" "}
								{tableData.length})
							</p>
							<Button type='primary' icon={<DollarOutlined />}>
								Upgrade Plan
							</Button>
						</div>
					)}
				</Card>

				{/* Freelancer Details Modal */}
				<Modal
					title={
						<Space>
							<UserOutlined />
							Freelancer Details
						</Space>
					}
					open={isModalVisible}
					onCancel={handleCancel}
					footer={<Button onClick={handleCancel}>Close</Button>}
					width={800}
					destroyOnClose
				>
					{selectedFreelancer && (
						<>
							<Descriptions bordered size='small' column={2}>
								<Descriptions.Item label='Name'>
									{selectedFreelancer.name}
								</Descriptions.Item>
								<Descriptions.Item label='Job Title'>
									{selectedFreelancer.jobTitle}
								</Descriptions.Item>
								<Descriptions.Item label='Email'>
									{selectedFreelancer.email}
								</Descriptions.Item>
								<Descriptions.Item label='Phone'>
									{selectedFreelancer.phone}
								</Descriptions.Item>
								<Descriptions.Item label='Specialty'>
									{selectedFreelancer.specialty}
								</Descriptions.Item>
								<Descriptions.Item label='Experience'>
									<Tag className='capitalize'>
										{selectedFreelancer.experienceLevel}
									</Tag>
								</Descriptions.Item>
								<Descriptions.Item label='Hourly Rate'>
									<span className='font-semibold text-green-600'>
										${selectedFreelancer.hourlyRate}/hr
									</span>
								</Descriptions.Item>
								<Descriptions.Item label='Location'>
									{selectedFreelancer.location}
								</Descriptions.Item>
								<Descriptions.Item label='Timezone'>
									<span className='uppercase'>
										{selectedFreelancer.timezone}
									</span>
								</Descriptions.Item>
								<Descriptions.Item label='Joined'>
									{selectedFreelancer.joinDate}
								</Descriptions.Item>
								<Descriptions.Item label='Work Preference'>
									{selectedFreelancer.workPreferences.length
										? selectedFreelancer.workPreferences.map((p) => (
												<Tag key={p} className='capitalize'>
													{p}
												</Tag>
											))
										: "Not specified"}
								</Descriptions.Item>
								<Descriptions.Item label='Preferred Projects'>
									{selectedFreelancer.preferredProjects.length
										? selectedFreelancer.preferredProjects.map((p) => (
												<Tag key={p} className='capitalize'>
													{p}
												</Tag>
											))
										: "Not specified"}
								</Descriptions.Item>
								<Descriptions.Item label='Languages' span={2}>
									{selectedFreelancer.languages.map((l) => (
										<Tag key={l} color='geekblue' className='capitalize'>
											{l}
										</Tag>
									))}
								</Descriptions.Item>
								<Descriptions.Item label='Summary' span={2}>
									{selectedFreelancer.summary || "No summary provided"}
								</Descriptions.Item>
							</Descriptions>

							<Divider orientation='left'>Skills</Divider>
							{selectedFreelancer.skills.length ? (
								selectedFreelancer.skills.map((skill) => (
									<Tag key={skill} color='blue' className='mb-1'>
										{skill}
									</Tag>
								))
							) : (
								<span className='text-gray-400'>No skills listed</span>
							)}

							<Divider orientation='left'>Work Experience</Divider>
							{selectedFreelancer.workExperiences.length ? (
								selectedFreelancer.workExperiences.map((exp) => (
									<div key={exp.id} className='mb-3'>
										<div className='font-semibold'>
											{exp.position} · {exp.company}
										</div>
										<div className='text-xs text-gray-500'>
											{formatDate(exp.start_date)} – {formatDate(exp.end_date)}
										</div>
										{exp.description && (
											<p className='mt-1'>{exp.description}</p>
										)}
									</div>
								))
							) : (
								<span className='text-gray-400'>No work experience listed</span>
							)}

							<Divider orientation='left'>Education</Divider>
							{selectedFreelancer.educations.length ? (
								selectedFreelancer.educations.map((edu) => (
									<div key={edu.id} className='mb-3'>
										<div className='font-semibold'>
											{edu.degree} in {edu.field_of_study}
										</div>
										<div className='text-xs text-gray-500'>
											{edu.institution} · {formatDate(edu.start_date)} –{" "}
											{formatDate(edu.end_date)}
										</div>
										{edu.description && (
											<p className='mt-1'>{edu.description}</p>
										)}
									</div>
								))
							) : (
								<span className='text-gray-400'>No education listed</span>
							)}

							<Divider orientation='left'>Certifications</Divider>
							{selectedFreelancer.certifications.length ? (
								selectedFreelancer.certifications.map((cert) => (
									<div key={cert.id} className='mb-3'>
										<div className='font-semibold'>
											<SafetyCertificateOutlined className='mr-1 text-green-600' />
											{cert.name}
										</div>
										<div className='text-xs text-gray-500'>
											{cert.issuing_organization} · Issued{" "}
											{formatDate(cert.issue_date)}
										</div>
										{cert.credential_url && (
											<a
												href={cert.credential_url}
												target='_blank'
												rel='noreferrer'
											>
												View credential
											</a>
										)}
									</div>
								))
							) : (
								<span className='text-gray-400'>No certifications listed</span>
							)}
						</>
					)}
				</Modal>
			</div>
		</div>
	);
};

export default FreelancerDataBase;
