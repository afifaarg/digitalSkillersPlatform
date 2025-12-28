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
} from "@ant-design/icons";
import { useNavigate, useParams } from "react-router-dom";
import dayjs from "dayjs";
import { useDispatch, useSelector } from "react-redux";

const { TextArea } = Input;
const { Step } = Steps;
const { Text } = Typography;
import Typography from "antd/es/typography/Typography";
import { detailsContractAsync } from "../../../store/features/gestionProfileFreelancer/profileFreelancerThunkAction";
import { selectDetailsContract } from "../../../store/features/gestionProfileFreelancer/profileFreelancerSlice";
import InvoiceModal from "./GestionDevis/CreateDevis/InvoiceModal";
import DetailsContractSide from "./DetailsContractSide";
import HistoriqueInvoices from "./GestionDevis/HistoriqueInvoices";
import NDASignatureVerification from "./NDASignatureVerification";

const DetailsContractFreelancer = () => {
  const [messageText, setMessageText] = useState("");
  const [showDevisModal, setShowDevisModal] = useState(false);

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

  const handleSendMessage = () => {
    if (messageText.trim()) {
      console.log("Sending message:", messageText);
      setMessageText("");
    }
  };
  const handleCreateInvoice = () => {
    console.log("Creating invoice...");
    setShowDevisModal(true);
  };
  const getStepStatus = (contractStatus) => {
    const statusMap = {
      active: 0,
      inprogress: 1,
      accepted: 2,
      rejected: -1,
      in_progress: 3,
      completed: 4,
      terminated: -1,
    };
    return statusMap[contractStatus] || 0;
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

  const getStepItems = (currentStatus) => {
    const steps = [
      {
        title: "Active",
        description: "Contract created",
        icon: <FileTextOutlined />,
      },
      {
        title: "Under Review",
        description: "Client reviewing",
        icon: <EyeOutlined />,
      },
      {
        title: "Accepted",
        description: "Contract accepted",
        icon: <CheckCircleOutlined />,
      },
      {
        title: "In Progress",
        description: "Work started",
        icon: <PlayCircleOutlined />,
      },
      {
        title: "Completed",
        description: "Work delivered",
        icon: <CheckCircleFilled />,
      },
    ];

    // Handle rejected/terminated states
    if (currentStatus === "cancelled" || currentStatus === "terminated") {
      return steps.map((step) => ({
        ...step,
        status: "wait",
      }));
    }

    return steps;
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

  const messages = [
    {
      id: 1,
      sender: "employer",
      name: contract?.employer_username || "Client",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
      content:
        "We're impressed with your profile. Let's discuss the project details.",
      time: "2 hours ago",
    },
    {
      id: 2,
      sender: "me",
      name: "You",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
      content:
        "I'm available to start working on this project. Looking forward to our collaboration!",
      time: "1 hour ago",
    },
  ];

  if (isError || !contract) {
    return (
      <div className="p-6">
        <Alert
          message="Error"
          description="Failed to load contract details."
          type="error"
          showIcon
        />
        <Button
          icon={<ArrowLeftOutlined />}
          onClick={() => navigate("/MesOffres")}
          className="mt-4"
        >
          Back to Offers
        </Button>
      </div>
    );
  }

  const stepItems = getStepItems(contract.status);
  const currentStep = getStepStatus(contract.status_display);
  const progressPercent = getProgressPercent(contract.status);
  if (
    !contract.contract_nda_signed_by_employer ||
    !contract.contract_nda_signed_by_freelancer
  ) {
    return <NDASignatureVerification contract={contract} />;
  }

  return (
    <>
      <Spin spinning={loading}>
        <div className="p-6 max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <Button
              icon={<ArrowLeftOutlined />}
              onClick={() => navigate("/MesOffres")}
              className="flex items-center"
            >
              Back to Contracts
            </Button>

            <div className="flex items-center gap-4">
              <Badge
                count={contract.status_display}
                style={{
                  backgroundColor:
                    getStatusColor(contract.status) === "processing"
                      ? "#1890ff"
                      : undefined,
                }}
              />
              <Progress
                percent={progressPercent}
                size="small"
                style={{ width: 120 }}
                showInfo={false}
              />
            </div>
          </div>

          {/* Progress Steps */}
          <Card className="mb-6 shadow-sm">
            <Steps
              current={currentStep}
              items={stepItems}
              responsive
              size="small"
            />

            {/* Status Alert */}
            {(contract.status === "rejected" ||
              contract.status === "terminated") && (
              <Alert
                message={
                  contract.status === "rejected"
                    ? "Contract Rejected"
                    : "Contract Terminated"
                }
                description={
                  contract.status === "rejected"
                    ? "The client has rejected this contract offer."
                    : "This contract has been terminated."
                }
                type="error"
                showIcon
                icon={getStatusIcon(contract.status)}
                className="mt-4"
              />
            )}
          </Card>

          <div className="flex flex-col lg:flex-row gap-6 py-8">
            {/* Main Content */}
            <div className="flex-1">
              <Tabs
                defaultActiveKey="details"
                type="card"
                items={[
                  {
                    key: "details",
                    label: (
                      <span>
                        <FileTextOutlined className="mr-2" />
                        Contract Details
                      </span>
                    ),
                    children: (
                      <Card className="shadow-sm">
                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
                          <Avatar size={64} icon={<UserOutlined />} />
                          <div className="flex-1">
                            <h3 className="text-xl font-semibold text-gray-900">
                              {contract.title}
                            </h3>
                            <p className="text-gray-600">
                              Contract with {contract.employer_username}
                            </p>
                          </div>
                          <Tag
                            color={getStatusColor(contract.status)}
                            icon={getStatusIcon(contract.status)}
                            className="text-sm px-3 py-1"
                          >
                            {contract.status_display}
                          </Tag>
                        </div>

                        {/* Key Metrics */}
                        <Row gutter={[16, 16]} className="mb-6">
                          <Col xs={24} sm={8}>
                            <Card
                              size="small"
                              className="text-center border-0 bg-blue-50"
                            >
                              <Statistic
                                title="Payment Type"
                                value={contract.payment_type_display}
                                prefix={<DollarCircleOutlined />}
                                valueStyle={{ fontSize: "14px" }}
                              />
                            </Card>
                          </Col>
                          <Col xs={24} sm={8}>
                            <Card
                              size="small"
                              className="text-center border-0 bg-green-50"
                            >
                              <Statistic
                                title="Hourly Rate"
                                value={contract.hourly_rate}
                                precision={2}
                                prefix="$"
                                valueStyle={{ fontSize: "14px" }}
                              />
                            </Card>
                          </Col>
                          <Col xs={24} sm={8}>
                            <Card
                              size="small"
                              className="text-center border-0 bg-purple-50"
                            >
                              <Statistic
                                title="Estimated Total"
                                value={calculateEstimatedTotal()}
                                precision={2}
                                prefix="$"
                                valueStyle={{ fontSize: "14px" }}
                              />
                            </Card>
                          </Col>
                        </Row>

                        {/* Contract Details */}
                        <Descriptions
                          column={{ xs: 1, sm: 2 }}
                          bordered
                          size="small"
                          className="custom-descriptions"
                        >
                          <Descriptions.Item label="Contract Title" span={2}>
                            <Text strong>{contract.title}</Text>
                          </Descriptions.Item>
                          <Descriptions.Item label="Description" span={2}>
                            {contract.description || "No description provided"}
                          </Descriptions.Item>
                          <Descriptions.Item label="Freelancer">
                            <div>
                              <Text strong>{contract.freelancer_username}</Text>
                              <br />
                              <Text type="secondary">
                                {contract.freelancer_job_title}
                              </Text>
                            </div>
                          </Descriptions.Item>
                          <Descriptions.Item label="Client">
                            <Text strong>{contract.employer_username}</Text>
                          </Descriptions.Item>
                          <Descriptions.Item label="Start Date">
                            {contract.start_date
                              ? dayjs(contract.start_date).format("MMM D, YYYY")
                              : "Not started"}
                          </Descriptions.Item>
                          <Descriptions.Item label="Created">
                            {dayjs(contract.created_at).format("MMM D, YYYY")}
                          </Descriptions.Item>
                          {contract.estimated_hours && (
                            <Descriptions.Item label="Estimated Hours">
                              {contract.estimated_hours} hours
                            </Descriptions.Item>
                          )}
                          {contract.total_amount && (
                            <Descriptions.Item label="Total Amount">
                              <Text strong>${contract.total_amount}</Text>
                            </Descriptions.Item>
                          )}
                        </Descriptions>

                        {/* Milestones */}
                        {contract.milestones &&
                          contract.milestones.length > 0 && (
                            <>
                              <Divider orientation="left">Milestones</Divider>
                              <List
                                dataSource={contract.milestones}
                                renderItem={(milestone, index) => (
                                  <List.Item
                                    className="hover:bg-gray-50 rounded-lg p-3"
                                    actions={[
                                      <Tag
                                        color={
                                          milestone.completed ? "green" : "blue"
                                        }
                                        icon={
                                          milestone.completed ? (
                                            <CheckCircleOutlined />
                                          ) : (
                                            <ClockCircleOutlined />
                                          )
                                        }
                                      >
                                        {milestone.completed
                                          ? "Completed"
                                          : "Pending"}
                                      </Tag>,
                                      milestone.amount && (
                                        <Text strong>${milestone.amount}</Text>
                                      ),
                                    ]}
                                  >
                                    <List.Item.Meta
                                      avatar={
                                        <Avatar
                                          size="small"
                                          style={{
                                            backgroundColor: milestone.completed
                                              ? "#52c41a"
                                              : "#1890ff",
                                          }}
                                          icon={
                                            milestone.completed ? (
                                              <CheckCircleOutlined />
                                            ) : (
                                              <ClockCircleOutlined />
                                            )
                                          }
                                        />
                                      }
                                      title={`Milestone ${index + 1}`}
                                      description={
                                        milestone.description ||
                                        `Milestone ${index + 1}`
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
                      <span>
                        <FolderAddFilled className="mr-2" />
                        Invoices
                      </span>
                    ),
                    children: <HistoriqueInvoices />,
                  },
                  {
                    key: "communication",
                    label: (
                      <span>
                        <MessageOutlined className="mr-2" />
                        Communication
                      </span>
                    ),
                    children: (
                      <Card className="shadow-sm">
                        <div className="h-96 overflow-y-auto mb-4 border rounded-lg p-4 bg-gray-50">
                          <List
                            dataSource={messages}
                            renderItem={(item) => (
                              <List.Item className="border-0 p-3">
                                <List.Item.Meta
                                  avatar={
                                    <Badge
                                      dot={item.sender === "employer"}
                                      color="#52c41a"
                                    >
                                      <Avatar src={item.avatar} />
                                    </Badge>
                                  }
                                  title={
                                    <div className="flex justify-between items-center">
                                      <span
                                        className={
                                          item.sender === "me"
                                            ? "text-blue-600"
                                            : "text-gray-900"
                                        }
                                      >
                                        {item.name}
                                      </span>
                                      <span className="text-xs text-gray-500">
                                        {item.time}
                                      </span>
                                    </div>
                                  }
                                  description={
                                    <div
                                      className={
                                        item.sender === "me"
                                          ? "bg-blue-50 p-3 rounded-lg"
                                          : "bg-white p-3 rounded-lg border"
                                      }
                                    >
                                      {item.content}
                                    </div>
                                  }
                                />
                              </List.Item>
                            )}
                          />
                        </div>

                        <div className="flex gap-2">
                          <TextArea
                            rows={3}
                            value={messageText}
                            onChange={(e) => setMessageText(e.target.value)}
                            placeholder="Type your message here..."
                            className="flex-1"
                          />
                          <Button
                            type="primary"
                            onClick={handleSendMessage}
                            icon={<MessageOutlined />}
                            className="self-end"
                            disabled={!messageText.trim()}
                          >
                            Send
                          </Button>
                        </div>
                      </Card>
                    ),
                  },
                ]}
              />
            </div>

            <DetailsContractSide
              contract={contract}
              handleCreateInvoice={handleCreateInvoice}
            />
          </div>
        </div>
      </Spin>
      {showDevisModal && (
        <InvoiceModal
          showDevisModal={showDevisModal}
          setShowDevisModal={setShowDevisModal}
        />
      )}
    </>
  );
};

export default DetailsContractFreelancer;
