import React, { useState, useEffect } from "react";
import {
  Table,
  Button,
  Space,
  Tag,
  message,
  Popconfirm,
  Spin,
  Empty,
  Alert,
  Badge,
} from "antd";
import {
  EditOutlined,
  DeleteOutlined,
  TeamOutlined,
  ReloadOutlined,
  CalendarOutlined,
  EyeOutlined,
  EyeInvisibleOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { selectGetOffersList } from "../../../../store/features/gestionOffres/gestionOffresSlice";

import { getOffersListAsync } from "../../../../store/features/gestionOffres/gestionOffresThunkAction";
// Mock data matching your API structure
const mockOfferData = [
  {
    id: "1",
    title: "Senior React Developer",
    description:
      "We are looking for an experienced React developer to join our team...",
    job_category: "Software Development",
    required_skills: ["React", "TypeScript", "Redux", "Node.js"],
    required_languages: ["English", "French"],
    experience_level: "Senior",
    budget_min: 120000,
    budget_max: 150000,
    hourly_rate: false,
    project_type: "Full-time",
    work_preference: "Remote",
    created_at: "2023-05-15T00:00:00.000Z",
    isActive: true,
  },
  {
    id: "2",
    title: "UX/UI Designer",
    description:
      "Creative UX/UI designer needed for mobile and web applications...",
    job_category: "Design",
    required_skills: ["Figma", "Adobe XD", "User Research", "Prototyping"],
    required_languages: ["English"],
    experience_level: "Mid-level",
    budget_min: 90000,
    budget_max: 110000,
    hourly_rate: false,
    project_type: "Full-time",
    work_preference: "Hybrid",
    created_at: "2023-06-01T00:00:00.000Z",
    isActive: true,
  },
  {
    id: "3",
    title: "Backend Engineer (Node.js)",
    description:
      "Backend engineer specializing in Node.js and cloud technologies...",
    job_category: "Software Development",
    required_skills: ["Node.js", "Express", "MongoDB", "AWS"],
    required_languages: ["English", "Spanish"],
    experience_level: "Senior",
    budget_min: 130000,
    budget_max: 160000,
    hourly_rate: true,
    project_type: "Contract",
    work_preference: "On-site",
    created_at: "2023-06-10T00:00:00.000Z",
    isActive: false,
  },
];

const OfferList = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Redux state
  const {
    loading,
    data: offers = [],
    isError,
    error,
  } = useSelector(selectGetOffersList);

  // Local state for delete operation
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    dispatch(getOffersListAsync());
  }, [dispatch]);

  const handleEdit = (id) => {
    navigate(`/employer/offers/${id}`);
  };

  const handleDelete = (id) => {
    setDeletingId(id);
    // Simulate API call
    setTimeout(() => {
      // In real app, you would dispatch a delete action here
      message.success("Offer deleted successfully");
      setDeletingId(null);
    }, 500);
  };

  const handleMatchProfiles = (id) => {
    message.info(`Matching profiles for offer ${id}`);
    // Implement matching logic
  };

  const handleRetry = () => {
    dispatch(getOffersListAsync());
  };

  // Format date function
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  // Format budget function
  const formatBudget = (record) => {
    if (record.hourly_rate) {
      return `$${record.budget_min}/hr - $${record.budget_max}/hr`;
    }
    return `$${record.budget_min} - $${record.budget_max}`;
  };

  const columns = [
    {
      title: "Job Details",
      dataIndex: "title",
      key: "title",
      width: 250,
      render: (text, record) => (
        <div className="space-y-2">
          <div className="flex items-start gap-2">
            <Badge
              dot
              color={record.isActive ? "#52c41a" : "#faad14"}
              className="mt-1"
            />
            <div>
              <div className="font-semibold text-gray-900 text-base">
                {text}
              </div>
              <div className="text-sm text-gray-500">{record.job_category}</div>
            </div>
          </div>
          {record.description && (
            <div className="text-xs text-gray-600 line-clamp-2">
              {record.description}
            </div>
          )}
        </div>
      ),
    },
    {
      title: "Work Details",
      key: "work_details",
      width: 180,
      render: (_, record) => (
        <div className="space-y-1">
          <div className="flex items-center gap-1 text-sm">
            <Tag color="blue" className="text-xs">
              {record.project_type}
            </Tag>
          </div>
          <div className="text-xs text-gray-600">{record.work_preference}</div>
          <div className="text-xs font-medium text-green-600">
            {formatBudget(record)}
          </div>
          <div className="text-xs text-gray-500">{record.experience_level}</div>
        </div>
      ),
    },
    {
      title: "Skills & Languages",
      key: "skills_languages",
      width: 200,
      render: (_, record) => (
        <div className="space-y-2">
          {record.required_skills && record.required_skills.length > 0 && (
            <div>
              <div className="text-xs font-medium text-gray-500 mb-1">
                Skills:
              </div>
              <div className="flex flex-wrap gap-1">
                {record.required_skills.slice(0, 3).map((skill) => (
                  <Tag
                    key={skill}
                    className="text-xs bg-blue-50 text-blue-700 border-blue-200"
                  >
                    {skill}
                  </Tag>
                ))}
                {record.required_skills.length > 3 && (
                  <Tag className="text-xs bg-gray-100 text-gray-500">
                    +{record.required_skills.length - 3}
                  </Tag>
                )}
              </div>
            </div>
          )}
          {record.required_languages &&
            record.required_languages.length > 0 && (
              <div>
                <div className="text-xs font-medium text-gray-500 mb-1">
                  Languages:
                </div>
                <div className="flex flex-wrap gap-1">
                  {record.required_languages.map((lang) => (
                    <Tag
                      key={lang}
                      className="text-xs bg-green-50 text-green-700 border-green-200"
                    >
                      {lang}
                    </Tag>
                  ))}
                </div>
              </div>
            )}
        </div>
      ),
    },
    {
      title: "Status & Date",
      key: "status_date",
      width: 150,
      render: (_, record) => (
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            {record.isActive ? (
              <EyeOutlined className="text-green-500" />
            ) : (
              <EyeInvisibleOutlined className="text-orange-500" />
            )}
            <Tag
              color={record.isActive ? "success" : "warning"}
              className="text-xs"
            >
              {record.isActive ? "Active" : "Inactive"}
            </Tag>
          </div>
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <CalendarOutlined />
            {formatDate(record.created_at)}
          </div>
        </div>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      width: 200,
      render: (_, record) => (
        <Space direction="vertical" size="small">
          <Button
            icon={<EditOutlined />}
            onClick={() => handleEdit(record.id)}
            size="small"
            block
          >
            Edit Offer
          </Button>
          <Button
            type="primary"
            icon={<TeamOutlined />}
            onClick={() => handleMatchProfiles(record.id)}
            size="small"
            block
          >
            Match Profiles
          </Button>
          <Popconfirm
            title="Delete this offer?"
            description="This action cannot be undone."
            onConfirm={() => handleDelete(record.id)}
            okText="Yes, Delete"
            cancelText="Cancel"
            okType="danger"
          >
            <Button
              danger
              icon={<DeleteOutlined />}
              loading={deletingId === record.id}
              size="small"
              block
            >
              Delete
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  // Loading state
  if (loading) {
    return (
      <div className="p-6 bg-white rounded-lg shadow flex justify-center items-center min-h-96">
        <Spin size="large" tip="Loading offers...">
          <div className="content" />
        </Spin>
      </div>
    );
  }

  // Error state
  if (isError) {
    return (
      <div className="p-6 bg-white rounded-lg shadow">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Your Job Offers</h2>
          <Button
            type="primary"
            onClick={() => navigate("/employer/offers/create")}
          >
            Create New Offer
          </Button>
        </div>

        <Alert
          message="Error Loading Offers"
          description={error || "Failed to load job offers. Please try again."}
          type="error"
          showIcon
          action={
            <Button
              size="small"
              type="primary"
              onClick={handleRetry}
              icon={<ReloadOutlined />}
            >
              Retry
            </Button>
          }
          className="mb-4"
        />
      </div>
    );
  }

  // Empty state
  if (!offers || offers.length === 0) {
    return (
      <div className="p-6 bg-white rounded-lg shadow">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Your Job Offers</h2>
          <Button
            type="primary"
            onClick={() => navigate("/employer/offers/create")}
          >
            Create New Offer
          </Button>
        </div>

        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description={
            <span className="text-gray-500">No job offers found</span>
          }
        >
          <Button
            type="primary"
            onClick={() => navigate("/employer/offers/create")}
          >
            Create Your First Offer
          </Button>
        </Empty>
      </div>
    );
  }

  return (
    <div className="p-6 bg-white rounded-lg shadow">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Your Job Offers</h2>
          <p className="text-gray-500 mt-1">
            {offers.length} {offers.length === 1 ? "offer" : "offers"} total
          </p>
        </div>
        <Button
          type="primary"
          onClick={() => navigate("/employer/offers/create")}
        >
          Create New Offer
        </Button>
      </div>

      <Table
        columns={columns}
        dataSource={offers}
        rowKey="id"
        pagination={{
          pageSize: 5,
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total, range) =>
            `${range[0]}-${range[1]} of ${total} offers`,
        }}
        scroll={{ x: 1000 }}
        className="custom-table"
      />
    </div>
  );
};

export default OfferList;
