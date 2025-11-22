// components/MesOffres.js
import React, { useEffect, useState } from "react";
import {
  Table,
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
  Spin,
  Alert,
  Tooltip,
} from "antd";
import {
  EyeOutlined,
  SearchOutlined,
  FilterOutlined,
  UserOutlined,
  CalendarOutlined,
  DollarOutlined,
  PlayCircleOutlined,
  CheckCircleOutlined,
  PauseCircleOutlined,
  StopOutlined,
  CloseCircleOutlined,
  FileTextOutlined,
  ClockCircleOutlined,
} from "@ant-design/icons";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { selectMesContracts } from "../../../store/features/gestionProfileFreelancer/profileFreelancerSlice";
import { mesContractsAsync } from "../../../store/features/gestionProfileFreelancer/profileFreelancerThunkAction";
import useToken from "../../../customHooks/useToken";

const { Search } = Input;

const MesContracts = () => {
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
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
  }, [dispatch]);

  // Status configuration with colors and icons
  const statusConfig = {
    draft: { color: "default", text: "Draft", icon: <FileTextOutlined /> },
    active: { color: "blue", text: "Active", icon: <PlayCircleOutlined /> },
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
    declined: { color: "red", text: "Declined", icon: <CloseCircleOutlined /> },
    paused: { color: "orange", text: "Paused", icon: <PauseCircleOutlined /> },
    terminated: { color: "red", text: "Terminated", icon: <StopOutlined /> },
    cancelled: {
      color: "red",
      text: "Cancelled",
      icon: <CloseCircleOutlined />,
    },
  };

  const renderStatus = (status) => {
    const config = statusConfig[status] || statusConfig.draft;
    return (
      <Tag color={config.color} className="flex items-center gap-1">
        {config.icon}
        {config.text}
      </Tag>
    );
  };

  // Filter contracts based on search and status
  const filteredContracts =
    contractsData?.filter((contract) => {
      const matchesSearch =
        contract.offer_title
          ?.toLowerCase()
          .includes(searchText.toLowerCase()) ||
        contract.employer_username
          ?.toLowerCase()
          .includes(searchText.toLowerCase()) ||
        contract.freelancer_username
          ?.toLowerCase()
          .includes(searchText.toLowerCase());

      const matchesStatus =
        statusFilter === "all" || contract.status === statusFilter;

      return matchesSearch && matchesStatus;
    }) || [];

  // Status filter menu
  const statusMenu = (
    <Menu
      selectedKeys={[statusFilter]}
      onClick={({ key }) => setStatusFilter(key)}
      items={[
        { key: "all", label: "All Statuses" },
        { key: "active", label: "Active" },
        { key: "pending", label: "Pending" },
        { key: "completed", label: "Completed" },
        { key: "negotiation", label: "Negotiation" },
        { key: "cancelled", label: "Cancelled" },
        { key: "draft", label: "Draft" },
      ]}
    />
  );

  // Format payment display
  const getPaymentDisplay = (contract) => {
    if (contract.payment_type === "hourly") {
      return `$${contract.hourly_rate}/hour`;
    }
    return `$${contract.total_amount}`;
  };

  // Format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  // Simplified columns with only relevant information
  const columns = [
    {
      title: "Project",
      dataIndex: "offer_title",
      key: "project",
      width: 200,
      render: (text, record) => (
        <div>
          <div className="font-semibold text-gray-900">{text}</div>
          <div className="text-sm text-gray-500">
            With:{" "}
            {userRole.toLowerCase() === "freelancer"
              ? record.employer_username
              : record.freelancer_username}
          </div>
        </div>
      ),
    },
    {
      title: "Payment",
      key: "payment",
      width: 120,
      render: (_, record) => (
        <div className="font-medium text-green-600">
          {getPaymentDisplay(record)}
        </div>
      ),
    },
    {
      title: "Start Date",
      dataIndex: "start_date",
      key: "start_date",
      width: 100,
      render: (date) => formatDate(date),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      width: 120,
      render: (status) => renderStatus(status),
    },
    {
      title: "Actions",
      key: "actions",
      width: 100,
      render: (_, record) => (
        <NavLink
          to={
            userRole.toLowerCase() === "freelancer"
              ? `/freelancer/MesContracts/${record.id}`
              : `/employer/MesContracts/${record.id}`
          }
          className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm"
        >
          View
        </NavLink>
      ),
    },
  ];

  // Statistics cards
  const stats = [
    {
      title: "Total Contracts",
      value: filteredContracts.length,
      color: "#3f51b5",
    },
    {
      title: "Active",
      value: filteredContracts.filter((c) => c.status === "active").length,
      color: "#1890ff",
    },
    {
      title: "Completed",
      value: filteredContracts.filter((c) => c.status === "completed").length,
      color: "#52c41a",
    },
    {
      title: "Pending",
      value: filteredContracts.filter((c) =>
        ["pending", "negotiation"].includes(c.status)
      ).length,
      color: "#fa8c16",
    },
  ];

  if (loading) {
    return (
      <div className="p-6 bg-white rounded-lg shadow flex justify-center items-center min-h-96">
        <Spin size="large" tip="Loading contracts...">
          <div className="content" />
        </Spin>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-6 bg-white rounded-lg shadow">
        <Alert
          message="Error Loading Contracts"
          description="Failed to load contracts. Please try again."
          type="error"
          showIcon
        />
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">My Contracts</h2>
        <p className="text-gray-600">
          Manage your work contracts and ongoing projects
        </p>
      </div>

      {/* Statistics Overview */}
      <Row gutter={16} className="mb-6">
        {stats.map((stat, index) => (
          <Col xs={12} sm={12} md={6} key={index}>
            <Card className="border-0 shadow-sm rounded-xl">
              <Statistic
                title={stat.title}
                value={stat.value}
                valueStyle={{ color: stat.color }}
              />
            </Card>
          </Col>
        ))}
      </Row>

      {/* Search and Filters */}
      <Card className="mb-6 border-0 shadow-sm rounded-xl">
        <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
          <Search
            placeholder="Search projects or clients..."
            allowClear
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={{ width: 300 }}
            className="rounded-lg"
            prefix={<SearchOutlined className="text-gray-400" />}
          />

          <Dropdown overlay={statusMenu} trigger={["click"]}>
            <Button icon={<FilterOutlined />} className="flex items-center">
              Status: {statusFilter === "all" ? "All" : statusFilter}
            </Button>
          </Dropdown>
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
          }}
          scroll={{ x: 800 }}
          size="middle"
          locale={{
            emptyText: (
              <div className="py-8 text-gray-500">No contracts found</div>
            ),
          }}
        />
      </Card>
    </div>
  );
};

export default MesContracts;
