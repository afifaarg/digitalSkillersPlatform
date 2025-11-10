// components/MesOffres.js
import React, { useEffect, useState } from "react";
import {
  Table,
  Avatar,
  Progress,
  Button,
  Tag,
  Space,
  Card,
  Row,
  Col,
  Statistic,
  Input,
  Badge,
  Dropdown,
  Menu,
  Modal,
  Descriptions,
  Timeline,
  Divider,
  Tooltip,
  Rate,
} from "antd";
import {
  EyeOutlined,
  SearchOutlined,
  FilterOutlined,
  MoreOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  DollarOutlined,
  CloseCircleOutlined,
  UserOutlined,
  CalendarOutlined,
  FileTextOutlined,
  MessageOutlined,
  ExportOutlined,
  PlayCircleOutlined,
  PauseCircleOutlined,
  StopOutlined,
} from "@ant-design/icons";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { selectMesContracts } from "../../../store/features/gestionProfileFreelancer/profileFreelancerSlice";
import { mesContractsAsync } from "../../../store/features/gestionProfileFreelancer/profileFreelancerThunkAction";
import useToken from "../../../customHooks/useToken";

const { Search } = Input;

const MesContracts = () => {
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedContract, setSelectedContract] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { getUserRole } = useToken();
  const userRole = getUserRole();
  const {
    loading,
    isError,
    data: contractsData,
  } = useSelector(selectMesContracts);

  const { getIdUser } = useToken();

  useEffect(() => {
    if (getIdUser()) {
      dispatch(mesContractsAsync(getIdUser()));
    }
  }, []);

  const renderStatus = (status) => {
    const statusConfig = {
      draft: {
        color: "default",
        text: "Draft",
        icon: <FileTextOutlined />,
      },
      active: {
        color: "blue",
        text: "Active",
        icon: <PlayCircleOutlined />,
      },
      pending: {
        color: "orange",
        text: "Pending",
        icon: <ClockCircleOutlined />,
      },
      completed: {
        color: "green",
        text: "Completed",
        icon: <CheckCircleOutlined />,
      },
      negotiation: {
        color: "purple",
        text: "Negotiation",
        icon: <DollarOutlined />,
      },
      declined: {
        color: "red",
        text: "Declined",
        icon: <CloseCircleOutlined />,
      },
      paused: {
        color: "orange",
        text: "Paused",
        icon: <PauseCircleOutlined />,
      },
      terminated: {
        color: "red",
        text: "Terminated",
        icon: <StopOutlined />,
      },
    };

    const config = statusConfig[status] || statusConfig.draft;

    return (
      <Badge
        color={config.color}
        text={config.text}
        className="flex items-center gap-1"
      >
        {config.icon}
      </Badge>
    );
  };

  const handleViewDetails = (contract) => {
    setSelectedContract(contract);
    setIsModalVisible(true);
  };

  const handleCloseModal = () => {
    setIsModalVisible(false);
    setSelectedContract(null);
  };

  const handleMessageClient = (contract) => {
    // Implement message functionality
    console.log("Message client:", contract.employer_username);
  };

  const handleExportDetails = (contract) => {
    // Implement export functionality
    console.log("Export contract:", contract.id);
  };

  const filteredContracts =
    contractsData?.filter((contract) => {
      const matchesSearch =
        contract.title?.toLowerCase().includes(searchText.toLowerCase()) ||
        contract.offer_title
          ?.toLowerCase()
          .includes(searchText.toLowerCase()) ||
        contract.employer_username
          ?.toLowerCase()
          .includes(searchText.toLowerCase());

      const matchesStatus =
        statusFilter === "all" || contract.status === statusFilter;

      return matchesSearch && matchesStatus;
    }) || [];

  const statusMenu = (
    <Menu
      selectedKeys={[statusFilter]}
      onClick={({ key }) => setStatusFilter(key)}
      items={[
        { key: "all", label: "All Statuses" },
        { key: "draft", label: "Draft" },
        { key: "active", label: "Active" },
        { key: "pending", label: "Pending" },
        { key: "completed", label: "Completed" },
        { key: "negotiation", label: "Negotiation" },
        { key: "declined", label: "Declined" },
      ]}
    />
  );

  const getPaymentDisplay = (contract) => {
    if (contract.payment_type === "hourly") {
      return `$${contract.hourly_rate}/hour`;
    } else {
      return `$${contract.total_amount} (Fixed)`;
    }
  };

  const getProgressPercentage = (contract) => {
    // Calculate progress based on your business logic
    // For now, using a simple calculation
    if (contract.status === "completed") return 100;
    if (contract.status === "draft") return 0;
    if (contract.status === "active") return 50;
    return 25;
  };

  const columns = [
    {
      title: "Contract",
      dataIndex: "title",
      key: "title",
      render: (text, record) => (
        <div className="flex items-center">
          <div>
            <div className="font-semibold text-gray-900">
              {record.offer_title}
            </div>
            <div className="text-sm text-gray-500">Contract: {text}</div>
            <div className="text-xs text-gray-400">
              With: {record.employer_username}
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Payment",
      dataIndex: "payment_type",
      key: "payment",
      render: (_, record) => (
        <div className="font-medium text-green-600">
          {getPaymentDisplay(record)}
          {record.estimated_hours && (
            <div className="text-xs text-gray-500">
              {record.estimated_hours} hours estimated
            </div>
          )}
        </div>
      ),
      responsive: ["md"],
    },
    {
      title: "Timeline",
      dataIndex: "start_date",
      key: "timeline",
      render: (startDate, record) => (
        <div className="text-sm">
          <div className="flex items-center text-gray-600">
            <CalendarOutlined className="mr-1" />
            Start: {new Date(startDate).toLocaleDateString()}
          </div>
          {record.end_date && (
            <div className="flex items-center text-gray-600">
              End: {new Date(record.end_date).toLocaleDateString()}
            </div>
          )}
        </div>
      ),
      responsive: ["lg"],
    },
    {
      title: "Status",
      dataIndex: "status_display",
      key: "status",
      render: (display, record) => renderStatus(record.status),
      responsive: ["md"],
    },
    {
      title: "Progress",
      key: "progress",
      render: (_, record) => {
        const progress = getProgressPercentage(record);
        return (
          <div className="flex items-center">
            <Progress
              percent={progress}
              size="small"
              className="w-20 mr-2"
              showInfo={false}
              strokeColor={{
                "0%": "#108ee9",
                "100%": "#87d068",
              }}
            />
            <span className="text-xs text-gray-500">{progress}%</span>
          </div>
        );
      },
      responsive: ["lg"],
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space>
          <NavLink
            type="primary"
            size="small"
            to={
              userRole.toLowerCase() == "freelancer"
                ? `/freelancer/MesContracts/${record.id}`
                : `/employer/MesContracts/${record.id}`
            }
            className="bg-blue-600 hover:bg-blue-700 border-blue-600"
          >
            View
          </NavLink>
        </Space>
      ),
    },
  ];

  const stats = [
    {
      title: "Total Contracts",
      value: filteredContracts.length,
      suffix: "",
      prefix: null,
    },
    {
      title: "Active Contracts",
      value: filteredContracts.filter((c) => c.status === "active").length,
      suffix: "",
      prefix: null,
    },
    {
      title: "Pending Review",
      value: filteredContracts.filter((c) => c.status === "pending").length,
      suffix: "",
      prefix: null,
    },
    {
      title: "Completed",
      value: filteredContracts.filter((c) => c.status === "completed").length,
      suffix: "",
      prefix: null,
    },
  ];

  const renderContractDetails = () => {
    if (!selectedContract) return null;

    return (
      <div className="max-h-[70vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg mb-6">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                {selectedContract.offer_title}
              </h2>
              <div className="flex flex-wrap gap-2 mb-3">
                <Tag color="blue">{selectedContract.status_display}</Tag>
                <Tag
                  color={
                    selectedContract.payment_type === "hourly"
                      ? "green"
                      : "purple"
                  }
                >
                  {selectedContract.payment_type_display}
                </Tag>
                {selectedContract.hourly_rate && (
                  <Tag color="green">${selectedContract.hourly_rate}/hour</Tag>
                )}
              </div>
              <p className="text-gray-600">{selectedContract.description}</p>
            </div>
          </div>
        </div>

        <Row gutter={[16, 16]}>
          {/* Left Column - Contract Details */}
          <Col xs={24} lg={12}>
            <Card title="Contract Details" className="mb-4">
              <Descriptions column={1} bordered size="small">
                <Descriptions.Item label="Contract Title">
                  {selectedContract.title}
                </Descriptions.Item>
                <Descriptions.Item label="Employer">
                  <div className="flex items-center">
                    <UserOutlined className="mr-2" />
                    {selectedContract.employer_username}
                  </div>
                </Descriptions.Item>
                <Descriptions.Item label="Freelancer">
                  <div className="flex items-center">
                    <UserOutlined className="mr-2" />
                    {selectedContract.freelancer_username} -{" "}
                    {selectedContract.freelancer_job_title}
                  </div>
                </Descriptions.Item>
                <Descriptions.Item label="Start Date">
                  <div className="flex items-center">
                    <CalendarOutlined className="mr-2" />
                    {new Date(selectedContract.start_date).toLocaleDateString()}
                  </div>
                </Descriptions.Item>
                {selectedContract.end_date && (
                  <Descriptions.Item label="End Date">
                    <div className="flex items-center">
                      <CalendarOutlined className="mr-2" />
                      {new Date(selectedContract.end_date).toLocaleDateString()}
                    </div>
                  </Descriptions.Item>
                )}
                <Descriptions.Item label="Payment Type">
                  {selectedContract.payment_type_display}
                </Descriptions.Item>
                {selectedContract.total_amount && (
                  <Descriptions.Item label="Total Amount">
                    <span className="font-semibold text-green-600">
                      ${selectedContract.total_amount}
                    </span>
                  </Descriptions.Item>
                )}
                {selectedContract.hourly_rate && (
                  <Descriptions.Item label="Hourly Rate">
                    <span className="font-semibold text-green-600">
                      ${selectedContract.hourly_rate}/hour
                    </span>
                  </Descriptions.Item>
                )}
                {selectedContract.estimated_hours && (
                  <Descriptions.Item label="Estimated Hours">
                    {selectedContract.estimated_hours} hours
                  </Descriptions.Item>
                )}
              </Descriptions>
            </Card>
          </Col>

          {/* Right Column - Timeline & Actions */}
          <Col xs={24} lg={12}>
            {/* Contract Timeline */}
            <Card title="Contract Timeline" className="mb-4">
              <Timeline>
                <Timeline.Item color="green" dot={<CheckCircleOutlined />}>
                  <div>
                    <strong>Contract Created</strong>
                    <div className="text-sm text-gray-500">
                      {new Date(
                        selectedContract.created_at
                      ).toLocaleDateString()}
                    </div>
                  </div>
                </Timeline.Item>
                <Timeline.Item color="blue" dot={<PlayCircleOutlined />}>
                  <div>
                    <strong>Work Started</strong>
                    <div className="text-sm text-gray-500">
                      {new Date(
                        selectedContract.start_date
                      ).toLocaleDateString()}
                    </div>
                  </div>
                </Timeline.Item>
                {selectedContract.end_date && (
                  <Timeline.Item color="red" dot={<CheckCircleOutlined />}>
                    <div>
                      <strong>Contract Ended</strong>
                      <div className="text-sm text-gray-500">
                        {new Date(
                          selectedContract.end_date
                        ).toLocaleDateString()}
                      </div>
                    </div>
                  </Timeline.Item>
                )}
              </Timeline>
            </Card>

            {/* Milestones */}
            {selectedContract.milestones &&
              selectedContract.milestones.length > 0 && (
                <Card title="Milestones" className="mb-4">
                  <div className="space-y-3">
                    {selectedContract.milestones.map((milestone, index) => (
                      <div key={index} className="p-3 border rounded-lg">
                        <div className="font-semibold">
                          {milestone.description}
                        </div>
                        <div className="text-sm text-gray-600">
                          Amount: ${milestone.amount}
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              )}

            {/* Quick Actions */}
            <Card title="Quick Actions">
              <Space direction="vertical" className="w-full">
                <Button
                  icon={<MessageOutlined />}
                  block
                  onClick={() => handleMessageClient(selectedContract)}
                >
                  Message Client
                </Button>
                <Button
                  icon={<ExportOutlined />}
                  block
                  onClick={() => handleExportDetails(selectedContract)}
                >
                  Export Contract
                </Button>
              </Space>
            </Card>
          </Col>
        </Row>

        {/* Match Percentage */}
        {selectedContract.matched_profile && (
          <Card title="Profile Match" className="mt-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold">Profile Compatibility</div>
                <div className="text-sm text-gray-600">
                  Based on skills and requirements
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-blue-600">
                  {selectedContract.matched_profile}
                </div>
                <div className="text-sm text-gray-500">Match Score</div>
              </div>
            </div>
          </Card>
        )}
      </div>
    );
  };

  return (
    <>
      <div className="p-6 bg-gray-50 min-h-screen">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800">My Contracts</h2>
          <p className="text-gray-600">
            Manage your work contracts and ongoing projects
          </p>
        </div>

        {/* Stats Overview */}
        <Row gutter={16} className="mb-6">
          {stats.map((stat, index) => (
            <Col xs={12} sm={12} md={6} key={index}>
              <Card className="border-0 shadow-sm rounded-xl h-full">
                <Statistic
                  title={stat.title}
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  valueStyle={{ color: "#3f51b5" }}
                />
              </Card>
            </Col>
          ))}
        </Row>

        {/* Filters and Search */}
        <Card className="mb-6 border-0 shadow-sm rounded-xl">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
            <Search
              placeholder="Search contracts, projects, or clients..."
              allowClear
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              style={{ width: 300 }}
              className="rounded-lg"
              prefix={<SearchOutlined className="text-gray-400" />}
            />

            <Space wrap>
              <Dropdown overlay={statusMenu} trigger={["click"]}>
                <Button icon={<FilterOutlined />} className="flex items-center">
                  Status: {statusFilter === "all" ? "All" : statusFilter}
                </Button>
              </Dropdown>

              {selectedRowKeys.length > 0 && (
                <span className="text-sm text-gray-600">
                  {selectedRowKeys.length} selected
                </span>
              )}
            </Space>
          </div>
        </Card>

        {/* Contracts Table */}
        <Card
          className="border-0 shadow-sm rounded-xl overflow-hidden"
          bodyStyle={{ padding: 0 }}
        >
          <Table
            columns={columns}
            dataSource={filteredContracts.map((contract) => ({
              ...contract,
              key: contract.id,
            }))}
            loading={loading}
            pagination={{
              pageSize: 10,
              showSizeChanger: true,
              showTotal: (total, range) =>
                `${range[0]}-${range[1]} of ${total} contracts`,
              className: "px-4 py-2",
            }}
            scroll={{ x: 1000 }}
            size="middle"
          />
        </Card>

        {/* Contract Details Modal */}
        <Modal
          title="Contract Details"
          open={isModalVisible}
          onCancel={handleCloseModal}
          footer={null}
          width={1000}
          centered
        >
          {renderContractDetails()}
        </Modal>
      </div>
    </>
  );
};

export default MesContracts;
