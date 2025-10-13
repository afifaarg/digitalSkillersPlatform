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
} from "antd";
import {
  EyeOutlined,
  SearchOutlined,
  FilterOutlined,
  SortAscendingOutlined,
  MoreOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  DollarOutlined,
  CloseCircleOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { freelancerOffers } from "../mockData";
import { useDispatch, useSelector } from "react-redux";
import { selectMesContracts } from "../../../store/features/gestionProfileFreelancer/profileFreelancerSlice";
import { mesContractsAsync } from "../../../store/features/gestionProfileFreelancer/profileFreelancerThunkAction";
import useToken from "../../../customHooks/useToken";

const { Search } = Input;

const MesOffres = () => {
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const {
    loading,
    isError,
    data: offersData,
  } = useSelector(selectMesContracts);
  const renderStatus = (status) => {
    const statusConfig = {
      active: { color: "blue", text: "Active", icon: <ClockCircleOutlined /> },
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
    };

    const config = statusConfig[status] || statusConfig.pending;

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

  const handleViewDetails = (offer) => {
    navigate(`/MesOffres/${offer.id}`);
  };
  const { getIdUser, getUserId } = useToken();
  useEffect(() => {
    if (getIdUser()) {
      dispatch(mesContractsAsync(getIdUser()));
    }
  }, []);
  const filteredOffers = freelancerOffers.filter((offer) => {
    const matchesSearch =
      offer.title.toLowerCase().includes(searchText.toLowerCase()) ||
      offer.employer.toLowerCase().includes(searchText.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || offer.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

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
        { key: "declined", label: "Declined" },
      ]}
    />
  );

  const columns = [
    {
      title: "Project",
      dataIndex: "title",
      key: "title",
      render: (text, record) => (
        <div className="flex items-center">
          <Avatar src={record.employerAvatar} size="large" className="mr-3" />
          <div>
            <div className="font-semibold text-gray-900">{text}</div>
            <div className="text-sm text-gray-500">{record.employer}</div>
          </div>
        </div>
      ),
    },
    {
      title: "Budget",
      dataIndex: "budget",
      key: "budget",
      render: (budget) => (
        <div className="font-medium text-blue-600">
          ${budget.toLocaleString()}
        </div>
      ),
      sorter: (a, b) => a.budget - b.budget,
      responsive: ["lg"],
    },
    {
      title: "Timeline",
      dataIndex: "timeline",
      key: "timeline",
      responsive: ["lg"],
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => renderStatus(status),
      responsive: ["md"],
    },
    {
      title: "Progress",
      dataIndex: "progress",
      key: "progress",
      render: (progress, record) =>
        record.status === "active" || record.status === "completed" ? (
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
        ) : (
          <span className="text-gray-400">-</span>
        ),
      responsive: ["lg"],
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space>
          <Button
            type="primary"
            size="small"
            icon={<EyeOutlined />}
            onClick={() => handleViewDetails(record)}
            className="bg-blue-600 hover:bg-blue-700 border-blue-600"
          >
            View Details
          </Button>
          <Dropdown
            overlay={
              <Menu
                items={[
                  {
                    key: "1",
                    label: "Export Details",
                  },
                  {
                    key: "2",
                    label: "Message Client",
                  },
                ]}
              />
            }
            trigger={["click"]}
          >
            <Button size="small" icon={<MoreOutlined />} />
          </Dropdown>
        </Space>
      ),
    },
  ];

  const stats = [
    {
      title: "Total Offers",
      value: freelancerOffers.length,
      suffix: "",
      prefix: null,
    },
    {
      title: "Active Projects",
      value: freelancerOffers.filter((o) => o.status === "active").length,
      suffix: "",
      prefix: null,
    },
    {
      title: "Pending Offers",
      value: freelancerOffers.filter((o) => o.status === "pending").length,
      suffix: "",
      prefix: null,
    },
    {
      title: "Total Earnings",
      value: freelancerOffers
        .filter((o) => o.status === "completed")
        .reduce((sum, o) => sum + o.budget, 0),
      suffix: "",
      prefix: "$",
    },
  ];

  return (
    <>
      <div className="p-6 bg-gray-50 min-h-screen">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800">My Offers</h2>
          <p className="text-gray-600">
            Manage your project offers and ongoing work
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
              placeholder="Search projects or clients..."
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

        {/* Projects Table */}
        <Card
          className="border-0 shadow-sm rounded-xl overflow-hidden"
          bodyStyle={{ padding: 0 }}
        >
          <Table
            columns={columns}
            dataSource={offersData?.map((offer) => ({
              ...offer,
              key: offer.id,
            }))}
            pagination={{
              pageSize: 10,
              showSizeChanger: true,
              showTotal: (total, range) =>
                `${range[0]}-${range[1]} of ${total} offers`,
              className: "px-4 py-2",
            }}
            scroll={{ x: 800 }}
            size="middle"
          />
        </Card>
      </div>
    </>
  );
};

export default MesOffres;
