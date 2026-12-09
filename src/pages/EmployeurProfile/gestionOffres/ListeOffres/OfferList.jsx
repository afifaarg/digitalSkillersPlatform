import React, { useState, useEffect } from "react";
import {
	Table,
	Button,
	Space,
	Tag,
	Popconfirm,
	Spin,
	Empty,
	Alert,
	Tooltip,
	Divider,
} from "antd";
import {
	DeleteOutlined,
	EyeOutlined,
	EyeInvisibleOutlined,
	ReloadOutlined,
	PlusOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { selectGetOffersList } from "../../../../store/features/gestionOffres/gestionOffresSlice";
import {
	getOffersListAsync,
	deleteOfferAsync,
} from "../../../../store/features/gestionOffres/gestionOffresThunkAction";
import ResultModal from "../../../../components/ResultModal";

const OfferList = () => {
	const dispatch = useDispatch();
	const navigate = useNavigate();

	const {
		loading,
		data: offersList,
		isError,
		error,
	} = useSelector(selectGetOffersList);

	const [deletingId, setDeletingId] = useState(null);
	const [modalVisible, setModalVisible] = useState(false);
	const [modalType, setModalType] = useState("");
	const [modalMessage, setModalMessage] = useState("");

	useEffect(() => {
		dispatch(getOffersListAsync());
	}, [dispatch]);

	const showModal = (type, message) => {
		setModalType(type);
		setModalMessage(message);
		setModalVisible(true);
	};

	const handleResponse = (isError, error) => {
		setDeletingId(null);

		if (isError) {
			showModal("error", error || "Something went wrong.");
		} else {
			showModal("success", "Offer deleted successfully.");
		}
	};

	const handleDelete = (id) => {
		setDeletingId(id);
		dispatch(deleteOfferAsync(id, handleResponse));
	};

	const closeModal = () => {
		setModalVisible(false);
		dispatch(getOffersListAsync());
	};

	const formatDate = (date) => {
		if (!date) return "-";

		return new Date(date).toLocaleDateString("en-US", {
			year: "numeric",
			month: "short",
			day: "numeric",
		});
	};

	const formatBudget = (record) => {
		const min = record.budget_min;
		const max = record.budget_max;

		if (min == null || max == null) return "-";

		return record.hourly_rate ? `$${min} - $${max}/hr` : `$${min} - $${max}`;
	};

	const columns = [
		{
			title: "JOB TITLE",
			dataIndex: "title",
			key: "title",
			width: 220,
			render: (title, record) => (
				<div>
					<div className='font-semibold text-gray-800'>{title}</div>
					<div className='text-xs text-gray-500 mt-1'>
						{record.job_category}
					</div>
				</div>
			),
		},
		{
			title: "WORK TYPE",
			key: "work_type",
			width: 150,
			render: (_, record) => (
				<div className='space-y-1'>
					<Tag color='blue'>
						{record.project_type} - {record.work_preference?.join(", ") || "-"}
					</Tag>
				</div>
			),
		},
		{
			title: "BUDGET",
			key: "budget",
			width: 150,
			render: (_, record) => (
				<span className='font-medium text-gray-700'>
					{formatBudget(record)}
				</span>
			),
		},
		{
			title: "STATUS",
			key: "status",
			width: 130,
			render: (_, record) => (
				<div className='space-y-2'>
					<Tag
						color={
							record.status === "published"
								? "success"
								: record.status === "draft"
									? "warning"
									: "processing"
						}
					>
						{record.status?.charAt(0).toUpperCase() + record.status?.slice(1)}
					</Tag>
				</div>
			),
		},
		{
			title: "CREATED",
			dataIndex: "created_at",
			key: "created_at",
			width: 120,
			render: formatDate,
		},
		{
			title: "ACTIONS",
			key: "actions",
			width: 140,
			render: (_, record) => (
				<Space size='small'>
					<Tooltip title='View offer'>
						<Button
							type='text'
							icon={<EyeOutlined />}
							onClick={() => navigate(`/employer/offers/${record.id}`)}
						/>
					</Tooltip>

					{record.status === "draft" && (
						<Popconfirm
							title='Delete this offer?'
							description='This action cannot be undone.'
							onConfirm={() => handleDelete(record.id)}
							okText='Delete'
							cancelText='Cancel'
							okType='danger'
						>
							<Button
								type='text'
								danger
								icon={<DeleteOutlined />}
								loading={deletingId === record.id}
							/>
						</Popconfirm>
					)}
				</Space>
			),
		},
	];

	if (loading) {
		return (
			<div className='flex justify-center items-center py-20'>
				<Spin size='large' />
			</div>
		);
	}

	if (isError) {
		return (
			<Alert
				message='Unable to load offers'
				description={error || "Please try again."}
				type='error'
				showIcon
				action={
					<Button
						size='small'
						icon={<ReloadOutlined />}
						onClick={() => dispatch(getOffersListAsync())}
					>
						Retry
					</Button>
				}
			/>
		);
	}

	const offers = offersList?.offers || [];

	return (
		<div className='space-y-5'>
			<div className='flex flex-wrap justify-between items-center gap-4'>
				<div>
					<h2 className='text-xl font-semibold text-gray-900'>Job Offers</h2>
					<p className='text-sm text-gray-500 mt-1'>
						Manage and track your job postings.
					</p>
				</div>

				<Tooltip
					title={
						offersList?.canPostOffer
							? "Create a new offer"
							: "You have reached your posting limit"
					}
				>
					<Button
						type='primary'
						icon={<PlusOutlined />}
						disabled={!offersList?.canPostOffer}
						onClick={() => navigate("/employer/offers/create")}
					>
						Create Offer
					</Button>
				</Tooltip>
			</div>

			<Table
				columns={columns}
				dataSource={offers}
				rowKey='id'
				locale={{
					emptyText: (
						<Empty
							image={Empty.PRESENTED_IMAGE_SIMPLE}
							description='No job offers yet'
						/>
					),
				}}
				pagination={{
					defaultPageSize: 5,
					pageSizeOptions: [5, 10, 20, 50],
					showSizeChanger: true,
					showQuickJumper: true,
					showTotal: (total, range) =>
						`${range[0]}-${range[1]} of ${total} offers`,
					position: ["bottomRight"],
				}}
				scroll={{ x: 800 }}
			/>

			{modalVisible && (
				<ResultModal
					modalVisible={modalVisible}
					modalMessage={modalMessage}
					closeModal={closeModal}
					setModalVisible={setModalVisible}
					modalType={modalType}
				/>
			)}
		</div>
	);
};

export default OfferList;
