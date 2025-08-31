// components/MesOffres.js
import React, { useState } from "react";
import { Table, Avatar, Progress, Button, Tag, Space } from "antd";
import {
  EyeOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  MessageOutlined,
} from "@ant-design/icons";
import { freelancerOffers } from "../mockData";

const MesOffres = ({ setCurrentView, setSelectedOffer }) => {
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);

  const renderStatus = (status) => {
    const statusConfig = {
      active: {
        color: "blue",
        text: "Active",
      },
      pending: {
        color: "orange",
        text: "Pending",
      },
      completed: {
        color: "green",
        text: "Completed",
      },
      negotiation: {
        color: "purple",
        text: "Negotiation",
      },
      declined: {
        color: "red",
        text: "Declined",
      },
    };

    const config = statusConfig[status] || statusConfig.pending;

    return (
      <Tag color={config.color} className="flex items-center">
        {config.text}
      </Tag>
    );
  };

  const handleViewDetails = (offer) => {
    setSelectedOffer(offer);
    setCurrentView("detailsOffreFreelancer");
  };

  const handleRespondToOffer = (offer, response) => {
    // In a real app, this would make an API call
    console.log(`Responding to offer ${offer.id} with: ${response}`);

    if (response === "accept") {
      setSelectedOffer({ ...offer, status: "active" });
      setCurrentView("detailsOffreFreelancer");
    } else {
      // Update the offer status to declined
      const updatedOffers = freelancerOffers.map((o) =>
        o.id === offer.id ? { ...o, status: "declined" } : o
      );
      // In a real app, we would set state with updatedOffers
      console.log("Offer declined", updatedOffers);
    }
  };

  const columns = [
    {
      title: "Project",
      dataIndex: "title",
      key: "title",
      render: (text, record) => (
        <div className="flex items-center">
          <Avatar src={record.employerAvatar} className="mr-3" />
          <div>
            <div className="font-medium">{text}</div>
            <div className="text-sm text-gray-500">{record.employer}</div>
          </div>
        </div>
      ),
    },
    {
      title: "Description",
      dataIndex: "description",
      key: "description",
      ellipsis: true,
    },
    {
      title: "Budget",
      dataIndex: "budget",
      key: "budget",
      render: (budget) => `$${budget}`,
      sorter: (a, b) => a.budget - b.budget,
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => renderStatus(status),
      filters: [
        { text: "Active", value: "active" },
        { text: "Pending", value: "pending" },
        { text: "Completed", value: "completed" },
        { text: "Negotiation", value: "negotiation" },
        { text: "Declined", value: "declined" },
      ],
      onFilter: (value, record) => record.status === value,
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
            />
            <span className="text-xs">{progress}%</span>
          </div>
        ) : (
          "-"
        ),
    },
    {
      title: "Timeline",
      dataIndex: "timeline",
      key: "timeline",
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space size="middle">
          <Button
            icon={<EyeOutlined />}
            size="small"
            onClick={() => handleViewDetails(record)}>
            View Details
          </Button>

          {record.status === "pending" && (
            <>
              <Button
                type="primary"
                size="small"
                icon={<CheckCircleOutlined />}
                onClick={() => handleRespondToOffer(record, "accept")}>
                Accept
              </Button>
              <Button
                danger
                size="small"
                icon={<CloseCircleOutlined />}
                onClick={() => handleRespondToOffer(record, "decline")}>
                Decline
              </Button>
            </>
          )}

          {record.status === "negotiation" && (
            <Button
              type="primary"
              size="small"
              icon={<MessageOutlined />}
              onClick={() => handleViewDetails(record)}>
              Negotiate
            </Button>
          )}
        </Space>
      ),
    },
  ];

  const onSelectChange = (newSelectedRowKeys) => {
    setSelectedRowKeys(newSelectedRowKeys);
  };

  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">My Offers</h2>
        <div>
          <span className="mr-2 text-sm text-gray-600">
            {selectedRowKeys.length} selected
          </span>
          <Button disabled={selectedRowKeys.length === 0} className="mr-2">
            Export Selected
          </Button>
        </div>
      </div>

      <Table
        rowSelection={rowSelection}
        columns={columns}
        dataSource={freelancerOffers.map((offer) => ({
          ...offer,
          key: offer.id,
        }))}
        pagination={{ pageSize: 10 }}
        scroll={{ x: 1000 }}
      />
    </div>
  );
};

export default MesOffres;
