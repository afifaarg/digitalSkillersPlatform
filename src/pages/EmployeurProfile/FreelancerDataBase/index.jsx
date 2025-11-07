import React, { useEffect, useState } from "react";
import {
  Table,
  Tag,
  Button,
  Space,
  Card,
  Input,
  Modal,
  Descriptions,
  Badge,
  Divider,
  Rate,
} from "antd";
import {
  SearchOutlined,
  EyeOutlined,
  EditOutlined,
  DeleteOutlined,
  MailOutlined,
  PhoneOutlined,
  CalendarOutlined,
  ExportOutlined,
  FilterOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  DollarOutlined,
  SafetyCertificateOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { getListeFreelancersAsync } from "../../../store/features/gestionUtilisateurs/gestionUsersThunkAction";
import { selectGetListFreelancers } from "../../../store/features/gestionUtilisateurs/gestionUsersSlice";

const FreelancerDataBase = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedFreelancer, setSelectedFreelancer] = useState(null);
  const [searchText, setSearchText] = useState("");
  const dispatch = useDispatch();

  const { data, loading, isError } = useSelector(selectGetListFreelancers);

  useEffect(() => {
    dispatch(getListeFreelancersAsync());
  }, [dispatch]);

  const showModal = (freelancer) => {
    setSelectedFreelancer(freelancer);
    setIsModalVisible(true);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    setSelectedFreelancer(null);
  };

  // Transform API data to match table structure
  const transformFreelancerData = (apiData) => {
    return apiData.map((freelancer) => ({
      key: freelancer.id,
      id: freelancer.id,
      name:
        freelancer.user_profile.first_name && freelancer.user_profile.last_name
          ? `${freelancer.user_profile.first_name} ${freelancer.user_profile.last_name}`
          : freelancer.user_profile.username,
      email: freelancer.user_profile.email,
      phone: freelancer.user_profile.phone,
      specialty: freelancer.job_category,
      jobTitle: freelancer.job_title,
      hourlyRate: parseFloat(freelancer.hourly_rate),
      experienceLevel: freelancer.experience_level,
      location: freelancer.location,
      skills: freelancer.skills || [],
      summary: freelancer.summary,
      workPreference: freelancer.work_preference?.[0] || "Not specified",
      joinDate: new Date(freelancer.created_at).toLocaleDateString(),
      status: "Available", // Default status since API doesn't provide
      rating: 4.5, // Default rating since API doesn't provide
      reviews: 12, // Default reviews count
      educations: freelancer.educations || [],
      certifications: freelancer.certifications || [],
      workExperiences: freelancer.work_experiences || [],
      isVerified: true, // Default verification status
      isOnline: true, // Default online status
    }));
  };

  const tableData = transformFreelancerData(data || []);

  const columns = [
    {
      title: "Freelancer",
      dataIndex: "name",
      key: "name",
      sorter: (a, b) => a.name.localeCompare(b.name),
      render: (name, record) => (
        <div className="flex items-center gap-3">
          <div>
            <div className="font-semibold text-gray-900">{name}</div>
            <div className="text-xs text-gray-500">{record.jobTitle}</div>
          </div>
        </div>
      ),
    },
    {
      title: "Specialty",
      dataIndex: "specialty",
      key: "specialty",
      filters: [
        { text: "Web Development", value: "Web Development" },
        { text: "Marketing", value: "Marketing" },
        { text: "Digital Marketing", value: "Digital Marketing" },
      ],
      onFilter: (value, record) => record.specialty === value,
    },
    {
      title: "Experience",
      dataIndex: "experienceLevel",
      key: "experienceLevel",
      filters: [
        { text: "Beginner", value: "beginner" },
        { text: "Intermediate", value: "intermediate" },
        { text: "Expert", value: "expert" },
      ],
      onFilter: (value, record) => record.experienceLevel === value,
      render: (level) => (
        <Tag
          color={
            level === "expert"
              ? "red"
              : level === "intermediate"
              ? "orange"
              : "blue"
          }
          className="capitalize"
        >
          {level}
        </Tag>
      ),
    },

    {
      title: "Hourly Rate",
      dataIndex: "hourlyRate",
      key: "hourlyRate",
      sorter: (a, b) => a.hourlyRate - b.hourlyRate,
      render: (rate) => (
        <div className="flex items-center gap-2 font-semibold text-green-600">
          <DollarOutlined />${rate}/hr
        </div>
      ),
    },
    {
      title: "Location",
      dataIndex: "location",
      key: "location",
      render: (location) => <div className="text-gray-600">{location}</div>,
    },
    {
      title: "Join Date",
      dataIndex: "joinDate",
      key: "joinDate",
      sorter: (a, b) => new Date(a.joinDate) - new Date(b.joinDate),
      render: (date) => (
        <div className="flex items-center gap-2 text-gray-600">
          <CalendarOutlined className="text-gray-400" />
          {date}
        </div>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      fixed: "right",
      width: 120,
      render: (_, record) => (
        <Space size="small">
          <Button
            type="primary"
            size="small"
            icon={<EyeOutlined />}
            onClick={() => showModal(record)}
            className="bg-blue-500 hover:bg-blue-600 border-blue-500"
          />
        </Space>
      ),
    },
  ];

  const filteredData = tableData.filter(
    (freelancer) =>
      freelancer.name.toLowerCase().includes(searchText.toLowerCase()) ||
      freelancer.email.toLowerCase().includes(searchText.toLowerCase()) ||
      freelancer.specialty.toLowerCase().includes(searchText.toLowerCase()) ||
      freelancer.jobTitle.toLowerCase().includes(searchText.toLowerCase()) ||
      freelancer.location.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Freelancers Database
            </h1>
            <p className="text-gray-600">
              Manage and view all freelancers in the system
            </p>
          </div>
        </div>

        {/* Main Table Card */}
        <Card
          className="rounded-2xl shadow-sm border-0 hover:shadow-md transition-shadow duration-300"
          loading={loading}
        >
          {/* Search and Filters */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6">
            <Input
              placeholder="Search freelancers by name, email, specialty, or location..."
              prefix={<SearchOutlined className="text-gray-400" />}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="w-full lg:w-96 h-10 rounded-lg"
              allowClear
            />
          </div>

          <Table
            columns={columns}
            dataSource={filteredData}
            scroll={{ x: 1200 }}
            pagination={{
              total: filteredData.length,
              pageSize: 10,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total, range) =>
                `Showing ${range[0]}-${range[1]} of ${total} freelancers`,
            }}
            className="rounded-lg overflow-hidden"
          />
        </Card>

        {/* Freelancer Details Modal */}
        <Modal
          title={
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-lg">
                <UserOutlined />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900 m-0">
                  {selectedFreelancer?.name}
                </h2>
                <p className="text-gray-600 text-sm m-0">
                  {selectedFreelancer?.jobTitle} • ID: {selectedFreelancer?.id}
                </p>
              </div>
            </div>
          }
          open={isModalVisible}
          onCancel={handleCancel}
          width={800}
          className="rounded-2xl"
        >
          {selectedFreelancer && (
            <div className="mt-6">
              {/* Status Badge */}
              <div className="flex items-center gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <Tag
                    color="green"
                    className="rounded-full px-3 py-1 font-medium text-sm"
                  >
                    {selectedFreelancer.status}
                  </Tag>
                  {selectedFreelancer.isVerified && (
                    <Tag
                      color="blue"
                      className="rounded-full px-3 py-1 font-medium text-sm"
                    >
                      <SafetyCertificateOutlined className="mr-1" />
                      Verified
                    </Tag>
                  )}
                  <Tag
                    color={
                      selectedFreelancer.experienceLevel === "expert"
                        ? "red"
                        : "orange"
                    }
                    className="rounded-full px-3 py-1 font-medium text-sm capitalize"
                  >
                    {selectedFreelancer.experienceLevel}
                  </Tag>
                </div>
              </div>

              <Descriptions column={2} bordered className="rounded-lg">
                <Descriptions.Item label="Freelancer ID" span={1}>
                  <span className="font-medium">{selectedFreelancer.id}</span>
                </Descriptions.Item>
                <Descriptions.Item label="Hourly Rate" span={1}>
                  <div className="flex items-center gap-2 font-semibold text-green-600">
                    <DollarOutlined />${selectedFreelancer.hourlyRate}/hr
                  </div>
                </Descriptions.Item>
                <Descriptions.Item label="Email" span={1}>
                  <div className="flex items-center gap-2">
                    <MailOutlined className="text-gray-400" />
                    {selectedFreelancer.email}
                  </div>
                </Descriptions.Item>
                <Descriptions.Item label="Phone" span={1}>
                  <div className="flex items-center gap-2">
                    <PhoneOutlined className="text-gray-400" />
                    {selectedFreelancer.phone}
                  </div>
                </Descriptions.Item>
                <Descriptions.Item label="Location" span={1}>
                  {selectedFreelancer.location}
                </Descriptions.Item>
                <Descriptions.Item label="Join Date" span={1}>
                  <div className="flex items-center gap-2">
                    <CalendarOutlined className="text-gray-400" />
                    {selectedFreelancer.joinDate}
                  </div>
                </Descriptions.Item>
                <Descriptions.Item label="Work Preference" span={1}>
                  {selectedFreelancer.workPreference}
                </Descriptions.Item>
                <Descriptions.Item label="Rating" span={1}>
                  <div className="flex items-center gap-2">
                    <Rate
                      disabled
                      defaultValue={selectedFreelancer.rating}
                      className="text-sm"
                    />
                    <span className="font-semibold">
                      {selectedFreelancer.rating}
                    </span>
                    <span className="text-gray-500">
                      ({selectedFreelancer.reviews} reviews)
                    </span>
                  </div>
                </Descriptions.Item>
              </Descriptions>

              <Divider />

              {/* Skills */}
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Skills & Expertise
              </h3>
              <div className="flex flex-wrap gap-2 mb-6">
                {selectedFreelancer.skills.map((skill, index) => (
                  <Tag
                    key={index}
                    color="blue"
                    className="rounded-full px-3 py-1"
                  >
                    {skill}
                  </Tag>
                ))}
              </div>

              {/* Summary */}
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                About
              </h3>
              <p className="text-gray-600 mb-6">
                {selectedFreelancer.summary || "No summary provided."}
              </p>

              {/* Experience & Education Summary */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Work Experience
                  </h3>
                  <div className="space-y-2">
                    {selectedFreelancer.workExperiences
                      .slice(0, 2)
                      .map((exp, index) => (
                        <div key={index} className="p-3 bg-gray-50 rounded-lg">
                          <div className="font-semibold">{exp.position}</div>
                          <div className="text-sm text-gray-600">
                            {exp.company}
                          </div>
                          <div className="text-xs text-gray-500">
                            {new Date(exp.start_date).toLocaleDateString()} -{" "}
                            {exp.end_date
                              ? new Date(exp.end_date).toLocaleDateString()
                              : "Present"}
                          </div>
                        </div>
                      ))}
                    {selectedFreelancer.workExperiences.length === 0 && (
                      <p className="text-gray-500 text-sm">
                        No work experience listed
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Education
                  </h3>
                  <div className="space-y-2">
                    {selectedFreelancer.educations
                      .slice(0, 2)
                      .map((edu, index) => (
                        <div key={index} className="p-3 bg-gray-50 rounded-lg">
                          <div className="font-semibold">{edu.degree}</div>
                          <div className="text-sm text-gray-600">
                            {edu.institution}
                          </div>
                          <div className="text-xs text-gray-500">
                            {new Date(edu.start_date).toLocaleDateString()} -{" "}
                            {new Date(edu.end_date).toLocaleDateString()}
                          </div>
                        </div>
                      ))}
                    {selectedFreelancer.educations.length === 0 && (
                      <p className="text-gray-500 text-sm">
                        No education listed
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </div>
  );
};

export default FreelancerDataBase;
