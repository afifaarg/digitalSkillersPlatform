import React, { useEffect, useState } from "react";
import {
	Card,
	Avatar,
	Steps,
	Button,
	Divider,
	Tag,
	List,
	Input,
	Descriptions,
	Tabs,
	Alert,
	Row,
	Col,
	Statistic,
	Badge,
	Progress,
	Spin,
	Flex,
	Typography,
	Space,
	Tooltip,
	Empty,
} from "antd";
import {
	ArrowLeftOutlined,
	MessageOutlined,
	DollarOutlined,
	FileTextOutlined,
	CheckCircleOutlined,
	ClockCircleOutlined,
	UserOutlined,
	CloseCircleFilled,
	CalendarOutlined,
	DollarCircleOutlined,
	FileDoneOutlined,
	PlayCircleOutlined,
	PauseCircleOutlined,
	CheckCircleFilled,
	CloseCircleOutlined,
	EyeOutlined,
	FolderAddFilled,
	MailOutlined,
	StarOutlined,
	SafetyOutlined,
	ThunderboltOutlined,
} from "@ant-design/icons";
import { useNavigate, useParams } from "react-router-dom";
import dayjs from "dayjs";
import { useDispatch, useSelector } from "react-redux";
import { detailsContractAsync } from "../../../store/features/gestionProfileFreelancer/profileFreelancerThunkAction";
import { selectDetailsContract } from "../../../store/features/gestionProfileFreelancer/profileFreelancerSlice";
import InvoiceModal from "./GestionDevis/CreateDevis/InvoiceModal";
import DetailsContractSide from "./DetailsContractSide";
import HistoriqueInvoices from "./GestionDevis/HistoriqueInvoices";
import NDASignatureVerification from "./NDASignatureVerification";

const { Text, Title, Paragraph } = Typography;
const { TextArea } = Input;

const DetailsContractFreelancer = () => {
	const [messageText, setMessageText] = useState("");
	const [showDevisModal, setShowDevisModal] = useState(false);
	const [activeTab, setActiveTab] = useState("details");

	const navigate = useNavigate();
	const dispatch = useDispatch();
	const { id } = useParams();

	const {
		loading,
		isError,
		data: contract,
	} = useSelector(selectDetailsContract);

	useEffect(() => {
		dispatch(detailsContractAsync(id));
	}, [dispatch, id]);

	const handleCreateInvoice = () => {
		console.log("Creating invoice...");
		setShowDevisModal(true);
	};

	const getStatusColor = (status) => {
		const colorMap = {
			active: "default",
			under_review: "orange",
			accepted: "blue",
			rejected: "red",
			in_progress: "processing",
			completed: "success",
			terminated: "error",
		};
		return colorMap[status] || "default";
	};

	const getStatusIcon = (status) => {
		const iconMap = {
			active: <FileTextOutlined />,
			under_review: <EyeOutlined />,
			accepted: <CheckCircleOutlined />,
			rejected: <CloseCircleOutlined />,
			in_progress: <PlayCircleOutlined />,
			completed: <CheckCircleFilled />,
			terminated: <CloseCircleFilled />,
		};
		return iconMap[status];
	};

	const calculateEstimatedTotal = () => {
		if (
			contract?.payment_type === "hourly" &&
			contract?.hourly_rate &&
			contract?.estimated_hours
		) {
			return (
				parseFloat(contract.hourly_rate) * parseInt(contract.estimated_hours)
			).toFixed(2);
		}
		return contract?.total_amount || "0.00";
	};

	const getProgressPercent = (status) => {
		const progressMap = {
			active: 10,
			under_review: 30,
			in_progress: 75,
			completed: 100,
			cancelled: 0,
			terminated: 0,
		};
		return progressMap[status] || 0;
	};

	if (isError || !contract) {
		return (
			<div className='p-6 max-w-7xl mx-auto'>
				<Alert
					message='Unable to Load Contract'
					description="We couldn't retrieve the contract details. Please try again later."
					type='error'
					showIcon
				/>
				<Button
					icon={<ArrowLeftOutlined />}
					onClick={() => navigate("/MesOffres")}
					className='mt-4'
					type='primary'
					ghost
				>
					Back to Contracts
				</Button>
			</div>
		);
	}

	const progressPercent = getProgressPercent(contract.status);

	return (
		<>
			<Spin spinning={loading} tip='Loading contract details...'>
				<div className='p-4'>
					{/* Navigation Header */}
					<Flex justify='space-between' align='center' className='mb-6'>
						<Button
							icon={<ArrowLeftOutlined />}
							onClick={() => navigate("/MesOffres")}
							type='text'
							size='large'
						>
							Back to Contracts
						</Button>

						<Space size='middle'>
							<Badge
								count={contract.status_display}
								color={
									getStatusColor(contract.status) === "processing"
										? "blue"
										: getStatusColor(contract.status)
								}
								style={{ fontWeight: 500 }}
							/>
							<Tooltip title='Contract Progress'>
								<Progress
									percent={progressPercent}
									size='small'
									style={{ width: 100 }}
									strokeColor={{
										"0%": "#108ee9",
										"100%": "#87d068",
									}}
								/>
							</Tooltip>
						</Space>
					</Flex>

					{/* Contract Header Card */}
					<Card
						className='mb-6 shadow-sm rounded-xl border-0'
						style={{
							background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
						}}
					>
						<Flex
							justify='space-between'
							align='center'
							wrap='wrap'
							gap='middle'
						>
							<Space size='large'>
								<Avatar
									size={64}
									icon={<UserOutlined />}
									style={{ backgroundColor: "rgba(255,255,255,0.2)" }}
								/>
								<div>
									<Title level={4} style={{ color: "white", margin: 0 }}>
										{contract.title}
									</Title>
									<Text style={{ color: "rgba(255,255,255,0.85)" }}>
										Contract with {contract.employer_username}
									</Text>
								</div>
							</Space>

							<Space direction='vertical' align='end' size='small'>
								<Tag
									color='gold'
									icon={getStatusIcon(contract.status)}
									style={{ padding: "4px 12px", borderRadius: "20px" }}
								>
									{contract.status_display}
								</Tag>
								<Text style={{ color: "rgba(255,255,255,0.75)" }}>
									<CalendarOutlined /> Started{" "}
									{dayjs(contract.created_at).format("MMM D, YYYY")}
								</Text>
							</Space>
						</Flex>
					</Card>

					{!contract.contract_nda_signed_by_employer ||
					!contract.contract_nda_signed_by_freelancer ? (
						<NDASignatureVerification contract={contract} />
					) : (
						<Flex gap='large' vertical={false} wrap='wrap'>
							<div style={{ flex: 2, minWidth: 280 }}>
								<Tabs
									activeKey={activeTab}
									onChange={setActiveTab}
									type='line'
									size='large'
									items={[
										{
											key: "details",
											label: (
												<Space>
													<FileTextOutlined />
													Contract Details
												</Space>
											),
											children: (
												<Card className='shadow-sm rounded-xl'>
													{/* Key Metrics Grid */}
													<Row gutter={[16, 16]} className='mb-8'>
														<Col xs={24} sm={8}>
															<div className='p-4 bg-blue-50 rounded-xl text-center'>
																<DollarCircleOutlined className='text-2xl text-blue-600 mb-2' />
																<div className='text-sm text-gray-600'>
																	Payment Type
																</div>
																<div className='font-semibold text-gray-900'>
																	{contract.payment_type_display}
																</div>
															</div>
														</Col>
														<Col xs={24} sm={8}>
															<div className='p-4 bg-green-50 rounded-xl text-center'>
																<ThunderboltOutlined className='text-2xl text-green-600 mb-2' />
																<div className='text-sm text-gray-600'>
																	Hourly Rate
																</div>
																<div className='font-semibold text-gray-900'>
																	${parseFloat(contract.hourly_rate).toFixed(2)}
																</div>
															</div>
														</Col>
														<Col xs={24} sm={8}>
															<div className='p-4 bg-purple-50 rounded-xl text-center'>
																<SafetyOutlined className='text-2xl text-purple-600 mb-2' />
																<div className='text-sm text-gray-600'>
																	Estimated Total
																</div>
																<div className='font-semibold text-gray-900'>
																	${calculateEstimatedTotal()}
																</div>
															</div>
														</Col>
													</Row>

													{/* Contract Details */}
													<Divider orientation='left' className='text-gray-600'>
														<Space>
															<FileTextOutlined />
															Contract Information
														</Space>
													</Divider>

													<Descriptions
														column={{ xs: 1, sm: 2, md: 2 }}
														bordered
														size='middle'
														className='mb-6'
													>
														<Descriptions.Item label='Project Title' span={2}>
															<Text strong>{contract.title}</Text>
														</Descriptions.Item>
														<Descriptions.Item label='Description' span={2}>
															<Paragraph className='mb-0'>
																{contract.description ||
																	"No description provided"}
															</Paragraph>
														</Descriptions.Item>
														<Descriptions.Item label='Freelancer'>
															<Space direction='vertical' size={0}>
																<Text strong>
																	{contract.freelancer_username}
																</Text>
																<Text type='secondary'>
																	{contract.freelancer_job_title}
																</Text>
															</Space>
														</Descriptions.Item>
														<Descriptions.Item label='Client'>
															<Text strong>{contract.employer_username}</Text>
														</Descriptions.Item>
														<Descriptions.Item label='Start Date'>
															{contract.start_date
																? dayjs(contract.start_date).format(
																		"MMM D, YYYY",
																	)
																: "Not started"}
														</Descriptions.Item>
														<Descriptions.Item label='Created On'>
															{dayjs(contract.created_at).format("MMM D, YYYY")}
														</Descriptions.Item>
														{contract.estimated_hours && (
															<Descriptions.Item label='Estimated Hours'>
																{contract.estimated_hours} hours
															</Descriptions.Item>
														)}
														{contract.total_amount && (
															<Descriptions.Item label='Total Amount'>
																<Text strong className='text-green-600'>
																	$
																	{parseFloat(contract.total_amount).toFixed(2)}
																</Text>
															</Descriptions.Item>
														)}
													</Descriptions>

													{/* Milestones */}
													{contract.milestones &&
														contract.milestones.length > 0 && (
															<>
																<Divider orientation='left'>
																	<Space>
																		<CheckCircleOutlined />
																		Project Milestones
																	</Space>
																</Divider>
																<List
																	dataSource={contract.milestones}
																	className='milestones-list'
																	renderItem={(milestone, index) => (
																		<List.Item className='hover:bg-gray-50 rounded-lg p-4 transition-all'>
																			<List.Item.Meta
																				avatar={
																					<div
																						className={`w-8 h-8 rounded-full flex items-center justify-center ${
																							milestone.completed
																								? "bg-green-100"
																								: "bg-blue-100"
																						}`}
																					>
																						{milestone.completed ? (
																							<CheckCircleOutlined className='text-green-600' />
																						) : (
																							<ClockCircleOutlined className='text-blue-600' />
																						)}
																					</div>
																				}
																				title={
																					<Flex
																						justify='space-between'
																						align='center'
																					>
																						<Text strong>
																							Milestone {index + 1}
																						</Text>
																						{milestone.amount && (
																							<Tag
																								color={
																									milestone.completed
																										? "green"
																										: "blue"
																								}
																							>
																								$
																								{parseFloat(
																									milestone.amount,
																								).toFixed(2)}
																							</Tag>
																						)}
																					</Flex>
																				}
																				description={
																					milestone.description ||
																					`Milestone ${index + 1} description`
																				}
																			/>
																		</List.Item>
																	)}
																/>
															</>
														)}
												</Card>
											),
										},
										{
											key: "invoices",
											label: (
												<Space>
													<FolderAddFilled />
													Invoices
												</Space>
											),
											children: (
												<Card className='shadow-sm rounded-xl'>
													<HistoriqueInvoices />
												</Card>
											),
										},
										{
											key: "communication",
											label: (
												<Space>
													<MessageOutlined />
													Messages
												</Space>
											),
											children: (
												<Card className='shadow-sm rounded-xl'>
													<Empty
														image={Empty.PRESENTED_IMAGE_SIMPLE}
														description={
															<div>
																<Text strong>Messaging Coming Soon</Text>
																<br />
																<Text type='secondary'>
																	Stay tuned for real-time communication
																	features
																</Text>
															</div>
														}
													>
														<Button type='primary' disabled>
															Coming Soon
														</Button>
													</Empty>
												</Card>
											),
										},
									]}
								/>
							</div>

							<div style={{ flex: 1, minWidth: 280 }}>
								<DetailsContractSide
									contract={contract}
									handleCreateInvoice={handleCreateInvoice}
								/>
							</div>
						</Flex>
					)}
				</div>
			</Spin>

			{showDevisModal && (
				<InvoiceModal
					showDevisModal={showDevisModal}
					setShowDevisModal={setShowDevisModal}
				/>
			)}

			<style jsx>{`
				.custom-steps .ant-steps-item-process .ant-steps-item-icon {
					background-color: #1890ff;
				}
				.milestones-list .ant-list-item {
					padding: 0;
				}
			`}</style>
		</>
	);
};

export default DetailsContractFreelancer;
