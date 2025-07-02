import React, { useState } from "react";
import { Table, Button, Space, Tag, message, Popconfirm } from "antd";
import { EditOutlined, DeleteOutlined, TeamOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

// Mock data for offers
const mockOfferData = [
  {
    id: "1",
    title: "Senior React Developer",
    company: "Tech Corp Inc.",
    location: "Remote",
    salary: "$120,000 - $150,000",
    status: "active",
    applications: 15,
    createdAt: "2023-05-15",
    skills: ["React", "TypeScript", "Redux", "Node.js"],
  },
  {
    id: "2",
    title: "UX/UI Designer",
    company: "Creative Solutions",
    location: "New York, NY",
    salary: "$90,000 - $110,000",
    status: "active",
    applications: 8,
    createdAt: "2023-06-01",
    skills: ["Figma", "Adobe XD", "User Research"],
  },
  {
    id: "3",
    title: "Backend Engineer (Node.js)",
    company: "Data Systems LLC",
    location: "San Francisco, CA",
    salary: "$130,000 - $160,000",
    status: "draft",
    applications: 0,
    createdAt: "2023-06-10",
    skills: ["Node.js", "Express", "MongoDB", "AWS"],
  },
];

const OfferList = () => {
  const [offers, setOffers] = useState(mockOfferData);
  const [loading, setLoading] = useState(false);

  const handleEdit = (id) => {
    message.info(`Edit offer ${id}`);
    // Navigate to edit page or show modal
  };

  const handleDelete = (id) => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setOffers(offers.filter((offer) => offer.id !== id));
      message.success("Offer deleted successfully");
      setLoading(false);
    }, 500);
  };

  const handleMatchProfiles = (id) => {
    message.info(`Matching profiles for offer ${id}`);
    // Implement matching logic
  };

  const columns = [
    {
      title: "Job Title",
      dataIndex: "title",
      key: "title",
      render: (text, record) => (
        <div>
          <strong>{text}</strong>
          <div className="text-sm text-gray-500">{record.company}</div>
        </div>
      ),
    },
    {
      title: "Location",
      dataIndex: "location",
      key: "location",
    },
    {
      title: "Salary",
      dataIndex: "salary",
      key: "salary",
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => (
        <Tag color={status === "active" ? "green" : "orange"}>
          {status.toUpperCase()}
        </Tag>
      ),
    },
    {
      title: "Applications",
      dataIndex: "applications",
      key: "applications",
      render: (count) => (
        <Tag color={count > 0 ? "blue" : "default"}>
          {count} {count === 1 ? "application" : "applications"}
        </Tag>
      ),
    },
    {
      title: "Skills",
      dataIndex: "skills",
      key: "skills",
      render: (skills) => (
        <div className="flex flex-wrap gap-1">
          {skills.map((skill) => (
            <Tag key={skill}>{skill}</Tag>
          ))}
        </div>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space size="middle">
          <Button
            icon={<EditOutlined />}
            onClick={() => navigate(`/employer/offers/${record.id}`)}
          >
            Edit
          </Button>
          <Button
            type="primary"
            icon={<TeamOutlined />}
            onClick={() => handleMatchProfiles(record.id)}
          >
            Match Profiles
          </Button>
          <Popconfirm
            title="Delete this offer?"
            onConfirm={() => handleDelete(record.id)}
            okText="Yes"
            cancelText="No"
          >
            <Button danger icon={<DeleteOutlined />} loading={loading}>
              Delete
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];
  const navigate = useNavigate();
  return (
    <div className="p-6 bg-white rounded-lg shadow">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Your Job Offers</h2>
        <Button
          type="primary"
          onClick={() => {
            navigate("/employer/offers/create");
          }}
        >
          Create New Offer
        </Button>
      </div>

      <Table
        columns={columns}
        dataSource={offers}
        rowKey="id"
        pagination={{ pageSize: 5 }}
        bordered
      />
    </div>
  );
};

export default OfferList;
