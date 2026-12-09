import { useEffect, useMemo, useState } from "react";
import {
	Button,
	Descriptions,
	Empty,
	Form,
	Input,
	Modal,
	Pagination,
	Select,
	Skeleton,
	Tag,
	Upload,
} from "antd";
import {
	CalendarOutlined,
	DollarOutlined,
	EyeOutlined,
	InboxOutlined,
	SearchOutlined,
	SendOutlined,
	ThunderboltOutlined,
	UserOutlined,
} from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { selectOffresPostulables } from "../../../store/features/gestionProfileFreelancer/profileFreelancerSlice";
import { offresPostulablesAsync } from "../../../store/features/gestionProfileFreelancer/profileFreelancerThunkAction";
import { applyToOfferAsync } from "../../../store/features/gestionOffres/gestionOffresThunkAction";
import useToken from "../../../customHooks/useToken";
import ResultModal from "../../../components/ResultModal";

const STATUS = {
	draft: { label: "Draft", dot: "bg-slate-300" },
	published: { label: "Published", dot: "bg-emerald-500" },
	inprogress: { label: "In Progress", dot: "bg-blue-500" },
	completed: { label: "Completed", dot: "bg-slate-400" },
	rejected: { label: "Rejected", dot: "bg-red-500" },
	closed: { label: "Closed", dot: "bg-amber-500" },
};

const STATUS_OPTIONS = [
	{ value: "all", label: "All statuses" },
	...Object.entries(STATUS).map(([value, { label }]) => ({ value, label })),
];

const SORT_OPTIONS = [
	{ value: "newest", label: "Newest first" },
	{ value: "oldest", label: "Oldest first" },
	{ value: "budget_desc", label: "Highest budget" },
	{ value: "budget_asc", label: "Lowest budget" },
];

const SORTERS = {
	newest: (a, b) => new Date(b.created_at) - new Date(a.created_at),
	oldest: (a, b) => new Date(a.created_at) - new Date(b.created_at),
	budget_desc: (a, b) => b.budget_max - a.budget_max,
	budget_asc: (a, b) => a.budget_min - b.budget_min,
};

const humanize = (value) => value?.replace(/[-_]/g, " ") ?? "";

const formatBudget = (offer) =>
	`$${offer.budget_min} – $${offer.budget_max}${offer.hourly_rate ? " / hr" : ""}`;

const formatDate = (date) =>
	date
		? new Date(date).toLocaleDateString("en-US", {
				year: "numeric",
				month: "short",
				day: "numeric",
			})
		: "—";

const StatusBadge = ({ status }) => {
	const { label, dot } = STATUS[status];
	return (
		<span className='inline-flex items-center gap-1.5 text-xs font-medium text-slate-600'>
			<span className={`h-2 w-2 rounded-full ${dot}`} />
			{label}
		</span>
	);
};

const PlainTag = ({ children }) => (
	<Tag className='!m-0 !rounded-md !border-slate-200 !bg-slate-50 !px-2.5 !py-0.5 !text-xs capitalize !text-slate-600'>
		{children}
	</Tag>
);

const TagGroup = ({ items = [] }) =>
	items.length ? (
		<div className='flex flex-wrap gap-1.5'>
			{items.map((item) => (
				<PlainTag key={item}>{item}</PlainTag>
			))}
		</div>
	) : (
		<span className='text-slate-400'>—</span>
	);

const IconText = ({ icon, children }) => (
	<span className='inline-flex items-center gap-1.5 text-sm text-slate-600'>
		<span className='text-slate-400'>{icon}</span>
		{children}
	</span>
);

const Block = ({ title, children }) => (
	<section className='rounded-lg border border-slate-200 p-5'>
		<h4 className='mb-3 mt-0 text-sm font-semibold text-slate-900'>{title}</h4>
		{children}
	</section>
);

const SideRow = ({ icon, label, value }) => (
	<div className='flex items-center gap-3'>
		<span className='flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600'>
			{icon}
		</span>
		<div>
			<p className='m-0 text-xs text-slate-500'>{label}</p>
			<p className='m-0 text-sm font-medium text-slate-900'>{value}</p>
		</div>
	</div>
);

const OffresPostulables = () => {
	const dispatch = useDispatch();
	const { getIdUser } = useToken();
	const [applyForm] = Form.useForm();
	const { loading, data } = useSelector(selectOffresPostulables);
	const offers = data?.offers || [];

	const [filters, setFilters] = useState({
		search: "",
		status: "all",
		sort: "newest",
	});
	const [pagination, setPagination] = useState({ page: 1, pageSize: 8 });
	const [viewing, setViewing] = useState(null);
	const [applying, setApplying] = useState(null);
	const [submitting, setSubmitting] = useState(false);
	const [result, setResult] = useState({ open: false, type: "", message: "" });

	useEffect(() => {
		if (getIdUser()) dispatch(offresPostulablesAsync(getIdUser()));
	}, []);

	const updateFilter = (patch) => {
		setFilters((f) => ({ ...f, ...patch }));
		setPagination((p) => ({ ...p, page: 1 }));
	};

	const filtered = useMemo(() => {
		const q = filters.search.trim().toLowerCase();
		return offers
			.filter((o) => {
				const matchesSearch =
					!q ||
					o.title?.toLowerCase().includes(q) ||
					o.job_category?.toLowerCase().includes(q);
				const matchesStatus =
					filters.status === "all" || o.status === filters.status;
				return matchesSearch && matchesStatus;
			})
			.sort(SORTERS[filters.sort]);
	}, [offers, filters]);

	const { page, pageSize } = pagination;
	const pageItems = filtered.slice((page - 1) * pageSize, page * pageSize);

	const stats = [
		{ label: "Total offers", value: filtered.length },
		{
			label: "Active",
			value: filtered.filter((o) => o.status === "active").length,
		},
		{
			label: "Entry level",
			value: filtered.filter((o) => o.experience_level === "entry-level")
				.length,
		},
		{
			label: "Remote",
			value: filtered.filter((o) => o.work_preference?.includes("remote"))
				.length,
		},
	];

	const handleApplySubmit = (values) => {
		const formData = new FormData();
		formData.append("cv_file", values.cv_file[0].originFileObj);
		formData.append("cover_letter", values.cover_letter);
		formData.append("offer", applying.id);

		setSubmitting(true);
		dispatch(
			applyToOfferAsync(formData, (isError, error) => {
				setSubmitting(false);
				setApplying(null);
				setResult({
					open: true,
					type: isError ? "error" : "success",
					message: isError
						? error || "Something went wrong. Please check your information."
						: "Your application has been sent.",
				});
			}),
		);
	};

	const closeResult = () => {
		setResult((r) => ({ ...r, open: false }));
		dispatch(offresPostulablesAsync(getIdUser()));
	};

	return (
		<div className='mx-auto  space-y-6 p-4'>
			<div>
				<h1 className='m-0 text-2xl font-semibold text-slate-900'>
					Available offers
				</h1>
				<p className='m-0 mt-1 text-sm text-slate-500'>
					Find and apply to projects that match your skills.
				</p>
			</div>

			<div className='grid grid-cols-2 gap-4 md:grid-cols-4'>
				{stats.map(({ label, value }) => (
					<div
						key={label}
						className='rounded-xl border border-slate-200 bg-white px-5 py-4'
					>
						<p className='m-0 text-xs font-medium uppercase tracking-wide text-slate-500'>
							{label}
						</p>
						<p className='m-0 mt-1 text-2xl font-semibold text-slate-900'>
							{value}
						</p>
					</div>
				))}
			</div>

			<div className='flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 md:flex-row md:items-center'>
				<Input
					allowClear
					size='large'
					className='md:max-w-sm'
					placeholder='Search by title or category'
					prefix={<SearchOutlined className='text-slate-400' />}
					value={filters.search}
					onChange={(e) => updateFilter({ search: e.target.value })}
				/>
				<div className='flex flex-wrap gap-3 md:ml-auto'>
					<Select
						size='large'
						className='w-44'
						options={STATUS_OPTIONS}
						value={filters.status}
						onChange={(status) => updateFilter({ status })}
					/>
					<Select
						size='large'
						className='w-44'
						options={SORT_OPTIONS}
						value={filters.sort}
						onChange={(sort) => updateFilter({ sort })}
					/>
				</div>
			</div>

			{loading ? (
				<div className='grid gap-4 md:grid-cols-2'>
					{Array.from({ length: 4 }).map((_, i) => (
						<div
							key={i}
							className='rounded-xl border border-slate-200 bg-white p-5'
						>
							<Skeleton active paragraph={{ rows: 3 }} />
						</div>
					))}
				</div>
			) : filtered.length === 0 ? (
				<div className='rounded-xl border border-slate-200 bg-white py-16'>
					<Empty description='No offers match your filters' />
				</div>
			) : (
				<>
					<div className='grid gap-4 md:grid-cols-2'>
						{pageItems.map((offer) => (
							<article
								key={offer.id}
								className='flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 transition-shadow hover:shadow-md'
							>
								<div className='flex items-start justify-between gap-3'>
									<div className='min-w-0'>
										<h3 className='m-0 truncate text-base font-semibold text-slate-900'>
											{offer.title}
										</h3>
										<p className='m-0 mt-0.5 text-sm text-slate-500'>
											{offer.job_category}
										</p>
									</div>
									<StatusBadge status={offer.status} />
								</div>

								<div className='mt-4 flex flex-wrap gap-x-5 gap-y-2'>
									<IconText icon={<DollarOutlined />}>
										{formatBudget(offer)}
									</IconText>
									<IconText icon={<ThunderboltOutlined />}>
										<span className='capitalize'>
											{humanize(offer.experience_level)}
										</span>
									</IconText>
									<IconText icon={<CalendarOutlined />}>
										{formatDate(offer.created_at)}
									</IconText>
								</div>

								{offer.required_skills?.length > 0 && (
									<div className='mt-4 flex flex-wrap gap-1.5'>
										{offer.required_skills.slice(0, 4).map((skill) => (
											<PlainTag key={skill}>{skill}</PlainTag>
										))}
										{offer.required_skills.length > 4 && (
											<PlainTag>+{offer.required_skills.length - 4}</PlainTag>
										)}
									</div>
								)}

								<div className='mt-auto flex gap-2 pt-5'>
									<Button
										icon={<EyeOutlined />}
										onClick={() => setViewing(offer)}
									>
										Details
									</Button>
									<Button
										type='primary'
										icon={<SendOutlined />}
										onClick={() => setApplying(offer)}
									>
										Apply
									</Button>
								</div>
							</article>
						))}
					</div>

					<div className='flex flex-col items-center justify-between gap-3 sm:flex-row'>
						<span className='text-sm text-slate-500'>
							Showing {(page - 1) * pageSize + 1}–
							{Math.min(page * pageSize, filtered.length)} of {filtered.length}{" "}
							offers
						</span>
						<Pagination
							current={page}
							pageSize={pageSize}
							total={filtered.length}
							pageSizeOptions={[8, 16, 24]}
							showSizeChanger
							onChange={(page, pageSize) => {
								setPagination({ page, pageSize });
								window.scrollTo({ top: 0, behavior: "smooth" });
							}}
						/>
					</div>
				</>
			)}

			<Modal
				open={!!viewing}
				onCancel={() => setViewing(null)}
				footer={null}
				width={880}
				centered
				destroyOnClose
			>
				{viewing && (
					<div className='pt-2'>
						<div className='mb-6 flex flex-wrap items-start justify-between gap-4 pr-6'>
							<div>
								<h2 className='m-0 text-xl font-semibold text-slate-900'>
									{viewing.title}
								</h2>
								<div className='mt-2 flex flex-wrap items-center gap-3'>
									<span className='text-sm text-slate-500'>
										{viewing.job_category}
									</span>
									<StatusBadge status={viewing.status} />
								</div>
							</div>
							<Button
								type='primary'
								size='large'
								icon={<SendOutlined />}
								onClick={() => {
									setApplying(viewing);
									setViewing(null);
								}}
							>
								Apply now
							</Button>
						</div>

						<div className='grid gap-4 lg:grid-cols-3'>
							<div className='space-y-4 lg:col-span-2'>
								<Block title='Description'>
									<p className='m-0 whitespace-pre-line text-sm leading-relaxed text-slate-600'>
										{viewing.description}
									</p>
								</Block>

								<Block title='Required skills'>
									<TagGroup items={viewing.required_skills} />
								</Block>

								<Block title='Project details'>
									<Descriptions
										column={1}
										size='small'
										colon={false}
										labelStyle={{ width: 160, color: "#64748b" }}
									>
										<Descriptions.Item label='Project type'>
											<span className='capitalize'>
												{humanize(viewing.project_type) || "—"}
											</span>
										</Descriptions.Item>
										<Descriptions.Item label='Experience'>
											<span className='capitalize'>
												{humanize(viewing.experience_level) || "—"}
											</span>
										</Descriptions.Item>
										<Descriptions.Item label='Work preference'>
											<TagGroup items={viewing.work_preference} />
										</Descriptions.Item>
										<Descriptions.Item label='Languages'>
											<TagGroup items={viewing.required_languages} />
										</Descriptions.Item>
									</Descriptions>
								</Block>
							</div>

							<Block title='Summary'>
								<div className='space-y-4'>
									<SideRow
										icon={<DollarOutlined />}
										label={
											viewing.hourly_rate ? "Hourly budget" : "Fixed budget"
										}
										value={formatBudget(viewing)}
									/>
									<SideRow
										icon={<CalendarOutlined />}
										label='Posted'
										value={formatDate(viewing.created_at)}
									/>
									<SideRow
										icon={<UserOutlined />}
										label='Client'
										value={`Client #${viewing.employer}`}
									/>
								</div>
							</Block>
						</div>
					</div>
				)}
			</Modal>

			<Modal
				title={applying ? `Apply to “${applying.title}”` : ""}
				open={!!applying}
				onCancel={() => setApplying(null)}
				footer={null}
				width={560}
				centered
				destroyOnClose
				afterClose={() => applyForm.resetFields()}
			>
				<Form
					form={applyForm}
					layout='vertical'
					onFinish={handleApplySubmit}
					className='mt-4'
					requiredMark={false}
				>
					<Form.Item
						label='CV / Resume'
						name='cv_file'
						valuePropName='fileList'
						getValueFromEvent={(e) => e?.fileList}
						rules={[{ required: true, message: "Please upload your CV" }]}
					>
						<Upload.Dragger
							maxCount={1}
							beforeUpload={() => false}
							accept='.pdf,.doc,.docx'
						>
							<p className='ant-upload-drag-icon'>
								<InboxOutlined />
							</p>
							<p className='ant-upload-text'>Click or drag your CV here</p>
							<p className='ant-upload-hint'>PDF, DOC or DOCX</p>
						</Upload.Dragger>
					</Form.Item>

					<Form.Item
						label='Cover letter'
						name='cover_letter'
						rules={[
							{ required: true, message: "Please write a cover letter" },
							{ min: 50, message: "At least 50 characters" },
							{ max: 2000, message: "Maximum 2000 characters" },
						]}
					>
						<Input.TextArea
							rows={6}
							showCount
							maxLength={2000}
							placeholder='Explain why you are a good fit and how you would approach this project…'
						/>
					</Form.Item>

					<div className='flex justify-end gap-2'>
						<Button onClick={() => setApplying(null)}>Cancel</Button>
						<Button
							type='primary'
							htmlType='submit'
							icon={<SendOutlined />}
							loading={submitting}
						>
							Submit application
						</Button>
					</div>
				</Form>
			</Modal>

			{result.open && (
				<ResultModal
					modalVisible={result.open}
					modalMessage={result.message}
					closeModal={closeResult}
					setModalVisible={(open) => setResult((r) => ({ ...r, open }))}
					modalType={result.type}
				/>
			)}
		</div>
	);
};

export default OffresPostulables;
