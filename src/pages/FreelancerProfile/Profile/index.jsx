import { useEffect, useState } from "react";
import { Avatar, Button, Empty, Spin, Tabs, message } from "antd";
import {
	BookOutlined,
	ClockCircleOutlined,
	DollarOutlined,
	EditOutlined,
	EnvironmentOutlined,
	FolderOutlined,
	SafetyCertificateOutlined,
	UserOutlined,
} from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import {
	profileFreelancerAsync,
	updateProfileFreelancerAsync,
} from "../../../store/features/gestionUtilisateurs/gestionUsersThunkAction";
import { selectFreelancerProfile } from "../../../store/features/gestionUtilisateurs/gestionUsersSlice";
import useToken from "../../../customHooks/useToken";
import ProfileEditModal from "./Modals/ProfileEditModal";
import Experience from "./Experience";
import Education from "./Education";
import Certifications from "./Certifications";

const Panel = ({ title, action, children, className = "" }) => (
	<div
		className={`rounded-xl border border-slate-200 bg-white p-6 ${className}`}
	>
		<div className='mb-4 flex items-center justify-between'>
			<h3 className='m-0 text-base font-semibold text-slate-900'>{title}</h3>
			{action}
		</div>
		{children}
	</div>
);

const TagList = ({ items, emptyText }) =>
	items.length > 0 ? (
		<div className='flex flex-wrap gap-2'>
			{items.map((item) => (
				<span
					key={item}
					className='rounded-md border border-slate-200 bg-slate-50 px-3 py-1 text-sm capitalize text-slate-700'
				>
					{item}
				</span>
			))}
		</div>
	) : (
		<span className='text-sm text-slate-400'>{emptyText}</span>
	);

const InfoItem = ({ icon, children }) =>
	children ? (
		<span className='inline-flex items-center gap-1.5 text-sm text-slate-600'>
			<span className='text-slate-400'>{icon}</span>
			{children}
		</span>
	) : null;

const FreelancerProfile = () => {
	const dispatch = useDispatch();
	const { getIdUser, getUserId } = useToken();
	const {
		isError,
		loading,
		data: profile,
	} = useSelector(selectFreelancerProfile);
	const [editOpen, setEditOpen] = useState(false);

	useEffect(() => {
		if (getIdUser()) dispatch(profileFreelancerAsync(getIdUser()));
	}, []);

	const handleProfileUpdate = (values) => {
		const payload = {
			id: getIdUser(),
			user_profile: {
				id: getUserId(),
				first_name: values.user_profile.first_name,
				last_name: values.user_profile.last_name,
				email: values.user_profile.email,
				phone: values.user_profile.phone,
			},
			...values,
		};

		dispatch(
			updateProfileFreelancerAsync(payload, (isError) => {
				setEditOpen(false);
				isError
					? message.error("Something went wrong. Please try again.")
					: message.success("Profile updated successfully");
			}),
		);
	};

	if (loading) {
		return (
			<div className='flex h-[60vh] items-center justify-center'>
				<Spin size='large' />
			</div>
		);
	}

	if (isError || !profile) {
		return (
			<div className='rounded-xl border border-slate-200 bg-white py-16'>
				<Empty description='Could not load your profile' />
			</div>
		);
	}

	const username = profile.user_profile?.username;
	const editButton = (
		<Button
			type='text'
			icon={<EditOutlined />}
			onClick={() => setEditOpen(true)}
		/>
	);

	const overview = (
		<div className='grid gap-6 lg:grid-cols-2'>
			<Panel title='Skills' action={editButton}>
				<TagList items={profile.skills || []} emptyText='No skills added yet' />
			</Panel>

			<Panel title='Languages'>
				<TagList
					items={profile.languages || []}
					emptyText='No languages added yet'
				/>
			</Panel>

			<Panel title='Work preferences' className='lg:col-span-2'>
				<div className='grid gap-6 sm:grid-cols-2'>
					<div>
						<p className='mb-2 text-sm font-medium text-slate-500'>
							Preferred work type
						</p>
						<TagList
							items={profile.work_preference || []}
							emptyText='Not specified'
						/>
					</div>
					<div>
						<p className='mb-2 text-sm font-medium text-slate-500'>
							Preferred project length
						</p>
						<TagList
							items={profile.preferred_projects || []}
							emptyText='Not specified'
						/>
					</div>
				</div>
			</Panel>
		</div>
	);

	const tabs = [
		{
			key: "overview",
			label: "Overview",
			icon: <UserOutlined />,
			children: overview,
		},
		{
			key: "experience",
			label: "Experience",
			icon: <FolderOutlined />,
			children: <Experience />,
		},
		{
			key: "education",
			label: "Education",
			icon: <BookOutlined />,
			children: <Education />,
		},
		{
			key: "certifications",
			label: "Certifications",
			icon: <SafetyCertificateOutlined />,
			children: <Certifications />,
		},
	];

	return (
		<div className='space-y-6 p-1'>
			<div className='rounded-xl border border-slate-200 bg-white p-6 md:p-8'>
				<div className='flex flex-col gap-6 sm:flex-row sm:items-start'>
					<Avatar
						size={88}
						className='!bg-blue-600 !text-3xl !font-semibold shrink-0'
					>
						{username?.charAt(0).toUpperCase()}
					</Avatar>

					<div className='min-w-0 flex-1'>
						<div className='flex flex-wrap items-start justify-between gap-3'>
							<div>
								<h1 className='m-0 text-2xl font-semibold text-slate-900'>
									{username}
								</h1>
								<p className='m-0 mt-0.5 text-slate-600'>{profile.job_title}</p>
							</div>
							<Button icon={<EditOutlined />} onClick={() => setEditOpen(true)}>
								Edit profile
							</Button>
						</div>

						<div className='mt-3 flex flex-wrap gap-x-5 gap-y-1'>
							<InfoItem icon={<EnvironmentOutlined />}>
								{profile.location}
							</InfoItem>
							<InfoItem icon={<DollarOutlined />}>
								{profile.hourly_rate ? `$${profile.hourly_rate}/h` : null}
							</InfoItem>
							<InfoItem icon={<ClockCircleOutlined />}>
								{profile.experience_level}
							</InfoItem>
						</div>

						<p className='mb-0 mt-4 max-w-2xl text-sm leading-relaxed text-slate-600'>
							{profile.summary || "No description provided."}
						</p>
					</div>
				</div>
			</div>
			<Tabs
				defaultActiveKey='overview'
				items={tabs.map(({ key, label, icon, children }) => ({
					key,
					children,
					label: (
						<span className='flex items-center gap-2'>
							{icon}
							{label}
						</span>
					),
				}))}
			/>

			<ProfileEditModal
				visible={editOpen}
				onCancel={() => setEditOpen(false)}
				onSave={handleProfileUpdate}
				initialData={profile}
				loading={loading}
			/>
		</div>
	);
};

export default FreelancerProfile;
