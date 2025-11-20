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
  Form,
  Input as AntInput,
  Select,
  Rate,
  Divider,
  List,
  Descriptions,
  message,
  Upload,
  Tooltip,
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
  StarOutlined,
  EnvironmentOutlined,
  GlobalOutlined,
  CalendarOutlined,
  DollarCircleOutlined,
  PaperClipOutlined,
  SendOutlined,
  UserOutlined,
  CodeOutlined,
  MessageOutlined,
  FileTextOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { freelancerOffers } from "../mockData";
import { useDispatch, useSelector } from "react-redux";
import {
  selectMesContracts,
  selectOffresPostulables,
} from "../../../store/features/gestionProfileFreelancer/profileFreelancerSlice";
import {
  mesContractsAsync,
  offresPostulablesAsync,
} from "../../../store/features/gestionProfileFreelancer/profileFreelancerThunkAction";
import useToken from "../../../customHooks/useToken";
import ResultModal from "../../../components/ResultModal";
import { applyToOfferAsync } from "../../../store/features/gestionOffres/gestionOffresThunkAction";

const { Search, TextArea } = Input;
const { Option } = Select;

const OffresPostulables = () => {
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedOffer, setSelectedOffer] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isApplyModalVisible, setIsApplyModalVisible] = useState(false);
  const [applyForm] = Form.useForm();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { loading, isError, data } = useSelector(selectOffresPostulables);
  const offersData = data?.offers;
  const { getIdUser, getUserId } = useToken();

  useEffect(() => {
    if (getIdUser()) {
      dispatch(offresPostulablesAsync(getIdUser()));
    }
  }, []);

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
      draft: {
        color: "gray",
        text: "Draft",
        icon: <ClockCircleOutlined />,
      },
    };

    const config = statusConfig[status] || statusConfig.pending;

    return (
      <Badge
        color={config.color}
        text={config.text}
        className="flex items-center gap-1">
        {config.icon}
      </Badge>
    );
  };

  const handleViewDetails = (offer) => {
    setSelectedOffer(offer);
    setIsModalVisible(true);
  };

  const handleApply = (offer) => {
    setSelectedOffer(offer);
    setIsApplyModalVisible(true);
  };

  const handleCloseModal = () => {
    setIsModalVisible(false);
    setSelectedOffer(null);
  };

  const filteredOffers =
    offersData?.filter((offer) => {
      const matchesSearch =
        offer.title?.toLowerCase().includes(searchText.toLowerCase()) ||
        offer.job_category?.toLowerCase().includes(searchText.toLowerCase());
      const matchesStatus =
        statusFilter === "all" || offer.status === statusFilter;

      return matchesSearch && matchesStatus;
    }) || [];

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
        { key: "draft", label: "Draft" },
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
          <div>
            <div className="font-semibold text-gray-900">{text}</div>
            <div className="text-sm text-gray-500">{record.job_category}</div>
          </div>
        </div>
      ),
    },
    {
      title: "Budget",
      dataIndex: "budget_min",
      key: "budget",
      render: (minBudget, record) => (
        <div className="font-medium text-blue-600">
          ${minBudget} - ${record.budget_max}
          {record.hourly_rate && (
            <span className="text-xs text-gray-500">/hour</span>
          )}
        </div>
      ),
      sorter: (a, b) => a.budget_min - b.budget_min,
      responsive: ["lg"],
    },
    {
      title: "Experience",
      dataIndex: "experience_level",
      key: "experience_level",
      render: (level) => (
        <Tag
          color={
            level === "entry-level"
              ? "green"
              : level === "mid-level"
              ? "orange"
              : "red"
          }>
          {level?.replace("-", " ").toUpperCase()}
        </Tag>
      ),
      responsive: ["md"],
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => renderStatus(status),
      responsive: ["md"],
    },
    {
      title: "Skills",
      dataIndex: "required_skills",
      key: "skills",
      render: (skills) => (
        <div className="max-w-[150px]">
          {skills?.slice(0, 2).map((skill, index) => (
            <Tag key={index} color="blue" className="mb-1">
              {skill}
            </Tag>
          ))}
          {skills?.length > 2 && (
            <Tooltip title={skills.slice(2).join(", ")}>
              <Tag>+{skills.length - 2} more</Tag>
            </Tooltip>
          )}
        </div>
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
            className="bg-blue-600 hover:bg-blue-700 border-blue-600">
            View
          </Button>
          <Button
            type="default"
            size="small"
            icon={<SendOutlined />}
            onClick={() => handleApply(record)}
            className="bg-green-600 hover:bg-green-700 text-white border-green-600">
            Apply
          </Button>
        </Space>
      ),
    },
  ];

  const stats = [
    {
      title: "Total Offers",
      value: filteredOffers.length,
      suffix: "",
      prefix: null,
    },
    {
      title: "Active Projects",
      value: filteredOffers.filter((o) => o.status === "active").length,
      suffix: "",
      prefix: null,
    },
    {
      title: "Entry Level",
      value: filteredOffers.filter((o) => o.experience_level === "entry-level")
        .length,
      suffix: "",
      prefix: null,
    },
    {
      title: "Remote Work",
      value: filteredOffers.filter((o) => o.work_preference?.includes("remote"))
        .length,
      suffix: "",
      prefix: null,
    },
  ];

  const renderOfferDetails = () => {
    if (!selectedOffer) return null;

    return (
      <div className="max-h-[70vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg mb-6">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                {selectedOffer.title}
              </h2>
              <div className="flex flex-wrap gap-2 mb-3">
                <Tag color="blue" icon={<CodeOutlined />}>
                  {selectedOffer.job_category}
                </Tag>
                <Tag
                  color={
                    selectedOffer.experience_level === "entry-level"
                      ? "green"
                      : "orange"
                  }
                  icon={<StarOutlined />}>
                  {selectedOffer.experience_level
                    ?.replace("-", " ")
                    .toUpperCase()}
                </Tag>
                <Tag color="purple" icon={<DollarCircleOutlined />}>
                  ${selectedOffer.budget_min} - ${selectedOffer.budget_max}
                  {selectedOffer.hourly_rate && "/hour"}
                </Tag>
              </div>
            </div>
            <Button
              type="primary"
              size="large"
              icon={<SendOutlined />}
              onClick={() => {
                setIsModalVisible(false);
                handleApply(selectedOffer);
              }}
              className="bg-green-600 hover:bg-green-700 border-green-600">
              Apply Now
            </Button>
          </div>
        </div>

        <Row gutter={[16, 16]}>
          {/* Left Column */}
          <Col xs={24} lg={16}>
            {/* Description */}
            <Card title="Project Description" className="mb-4">
              <p className="text-gray-700 leading-relaxed">
                {selectedOffer.description}
              </p>
            </Card>

            {/* Skills Required */}
            <Card title="Required Skills" className="mb-4">
              <div className="flex flex-wrap gap-2">
                {selectedOffer.required_skills?.map((skill, index) => (
                  <Tag key={index} color="blue" className="text-sm py-1 px-3">
                    {skill}
                  </Tag>
                ))}
              </div>
            </Card>

            {/* Project Details */}
            <Card title="Project Details">
              <Descriptions column={1} bordered size="small">
                <Descriptions.Item label="Project Type">
                  {selectedOffer.project_type?.replace("-", " ").toUpperCase()}
                </Descriptions.Item>
                <Descriptions.Item label="Work Preference">
                  {selectedOffer.work_preference?.map((pref, index) => (
                    <Tag key={index} color="green" className="mr-1 mb-1">
                      {pref.toUpperCase()}
                    </Tag>
                  ))}
                </Descriptions.Item>
                <Descriptions.Item label="Required Languages">
                  {selectedOffer.required_languages?.map((lang, index) => (
                    <Tag key={index} color="orange" className="mr-1 mb-1">
                      {lang.toUpperCase()}
                    </Tag>
                  ))}
                </Descriptions.Item>
                <Descriptions.Item label="Current Status">
                  {renderStatus(selectedOffer.status)}
                </Descriptions.Item>
              </Descriptions>
            </Card>
          </Col>

          {/* Right Column */}
          <Col xs={24} lg={8}>
            {/* Budget Card */}
            <Card title="Budget" className="mb-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">
                  ${selectedOffer.budget_min} - ${selectedOffer.budget_max}
                </div>
                <div className="text-gray-600">
                  {selectedOffer.hourly_rate ? "Per Hour" : "Fixed Price"}
                </div>
              </div>
            </Card>

            {/* Timeline Card */}
            <Card title="Timeline" className="mb-4">
              <div className="space-y-3">
                <div className="flex items-center text-gray-600">
                  <CalendarOutlined className="mr-2" />
                  <span>
                    Posted:{" "}
                    {new Date(selectedOffer.created_at).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center text-gray-600">
                  <ClockCircleOutlined className="mr-2" />
                  <span>
                    Type:{" "}
                    {selectedOffer.project_type
                      ?.replace("-", " ")
                      .toUpperCase()}
                  </span>
                </div>
              </div>
            </Card>

            {/* Client Info */}
            <Card title="About the Client">
              <div className="text-center">
                <Avatar size={64} icon={<UserOutlined />} className="mb-3" />
                <div className="font-semibold">
                  Client #{selectedOffer.employer}
                </div>
                <div className="text-gray-600 text-sm mt-2">
                  Looking for{" "}
                  {selectedOffer.experience_level?.replace("-", " ")} level
                  talent
                </div>
              </div>
            </Card>
          </Col>
        </Row>
      </div>
    );
  };
  const handleApplySubmit = async (values) => {
    const formData = new FormData();
    if (values.cv_file && values.cv_file[0]) {
      formData.append("cv_file", values.cv_file[0].originFileObj);
    }
    if (values.cover_letter) {
      formData.append("cover_letter", values.cover_letter);
    }

    formData.append("offer", selectedOffer.id);

    dispatch(applyToOfferAsync(formData, handleResponse));
  };
  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState("");
  const [modalMessage, setModalMessage] = useState("");

  const handleResponse = (isError, error) => {
    if (isError) {
      showModal(
        "error",
        error || "Error occurred. Please check your information."
      );
    } else {
      showModal("success", "Operation completed successfully!");
    }
  };
  const showModal = (type, message) => {
    setModalType(type);
    setModalMessage(message);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    dispatch(getListInvoiceAsync(id));
  };

  const handleCloseApplyModal = () => {
    setIsApplyModalVisible(false);
    applyForm.resetFields();
  };

  return (
    <>
      <div className="p-6 bg-gray-50 min-h-screen">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Available Offers</h2>
          <p className="text-gray-600">
            Find and apply to projects that match your skills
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
              placeholder="Search projects or categories..."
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

        {/* Offers Table */}
        <Card
          className="border-0 shadow-sm rounded-xl overflow-hidden"
          bodyStyle={{ padding: 0 }}>
          <Table
            columns={columns}
            dataSource={filteredOffers.map((offer) => ({
              ...offer,
              key: offer.id,
            }))}
            loading={loading}
            pagination={{
              pageSize: 10,
              showSizeChanger: true,
              showTotal: (total, range) =>
                `${range[0]}-${range[1]} of ${total} offers`,
              className: "px-4 py-2",
            }}
            scroll={{ x: 1000 }}
            size="middle"
          />
        </Card>

        {/* Offer Details Modal */}
        <Modal
          title="Offer Details"
          open={isModalVisible}
          onCancel={handleCloseModal}
          footer={null}
          width={900}
          centered>
          {renderOfferDetails()}
        </Modal>

        {/* Apply Modal */}
        {isApplyModalVisible && (
          <Modal
            title={
              <div className="flex items-center">
                <SendOutlined className="mr-2 text-green-600" />
                Apply for {selectedOffer.title}
              </div>
            }
            open={isApplyModalVisible}
            onCancel={handleCloseApplyModal}
            footer={null}
            width={600}
            centered>
            <Form
              form={applyForm}
              layout="vertical"
              onFinish={handleApplySubmit}
              className="mt-4">
              {/* CV Upload */}
              <Form.Item
                label="CV/Resume"
                name="cv_file"
                rules={[
                  {
                    required: true,
                    message: "Please upload your CV/Resume",
                  },
                ]}>
                <Upload.Dragger
                  name="cv_file"
                  maxCount={1}
                  beforeUpload={() => false} // Prevent auto upload
                  accept=".pdf,.doc,.docx"
                  fileList={applyForm.getFieldValue("cv_file") || []}
                  onChange={({ fileList }) => {
                    applyForm.setFieldsValue({ cv_file: fileList });
                  }}>
                  <p className="ant-upload-drag-icon">
                    <FileTextOutlined />
                  </p>
                  <p className="ant-upload-text">
                    Click or drag CV file to upload
                  </p>
                  <p className="ant-upload-hint">
                    Support for PDF, DOC, DOCX files (Max: 5MB)
                  </p>
                </Upload.Dragger>
              </Form.Item>

              {/* Cover Letter Upload */}
              <Form.Item
                label="Cover Letter"
                name="cover_letter"
                rules={[
                  {
                    required: true,
                    message: "Please write a cover letter",
                  },
                  {
                    min: 50,
                    message: "Cover letter should be at least 50 characters",
                  },
                  {
                    max: 2000,
                    message: "Cover letter should not exceed 2000 characters",
                  },
                ]}>
                <TextArea
                  rows={6}
                  placeholder="Describe why you're the best fit for this project, your relevant experience, and how you plan to approach the work..."
                  showCount
                  maxLength={2000}
                />
              </Form.Item>

              <Divider />

              <div className="flex justify-end gap-3">
                <Button onClick={handleCloseApplyModal}>Cancel</Button>
                <Button
                  type="primary"
                  htmlType="submit"
                  icon={<SendOutlined />}
                  className="bg-green-600 hover:bg-green-700 border-green-600"
                  size="large"
                  loading={loading} // Add loading state from thunk
                >
                  Submit Application
                </Button>
              </div>
            </Form>
          </Modal>
        )}

        {/* Result Modal  */}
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
    </>
  );
};

export default OffresPostulables;
