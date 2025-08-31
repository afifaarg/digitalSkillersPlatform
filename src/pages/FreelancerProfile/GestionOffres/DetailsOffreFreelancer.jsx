// components/DetailsOffreFreelancer.js
import React, { useState } from "react";
import {
  Card,
  Avatar,
  Progress,
  Steps,
  Button,
  Divider,
  Tag,
  List,
  Input,
  Badge,
  Modal,
  Descriptions,
} from "antd";
import {
  ArrowLeftOutlined,
  MessageOutlined,
  DollarOutlined,
  FileTextOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  UserOutlined,
} from "@ant-design/icons";

const { TextArea } = Input;
const { Step } = Steps;

const DetailsOffreFreelancer = ({ offer, setCurrentView }) => {
  const [message, setMessage] = useState("");
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);

  const handleSendMessage = () => {
    if (message.trim()) {
      console.log("Sending message:", message);
      setMessage("");
    }
  };

  const handleCreateInvoice = () => {
    setShowInvoiceModal(true);
  };

  const messages = [
    {
      id: 1,
      sender: "employer",
      name: "TechCorp Inc.",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
      content:
        "We're impressed with your portfolio. Would you be available for a quick call to discuss the project details?",
      time: "2 hours ago",
    },
    {
      id: 2,
      sender: "me",
      name: "You",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
      content:
        "Yes, I'm available tomorrow between 2-4 PM. Would that work for you?",
      time: "1 hour ago",
    },
  ];

  const invoiceItems = [
    { description: "Research & Planning", quantity: 10, rate: 45, amount: 450 },
    { description: "Wireframing", quantity: 15, rate: 45, amount: 675 },
  ];

  const subtotal = invoiceItems.reduce((sum, item) => sum + item.amount, 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  return (
    <div className="p-6">
      <Button
        icon={<ArrowLeftOutlined />}
        onClick={() => setCurrentView("offers")}
        className="mb-4">
        Back to Offers
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Project Details */}
        <div className="lg:col-span-2">
          <Card
            title="Project Details"
            className="mb-6"
            extra={<Tag color="blue">{offer.status}</Tag>}>
            <div className="flex items-center mb-4">
              <Avatar size={64} src={offer.employerAvatar} />
              <div className="ml-4">
                <h3 className="text-xl font-semibold">{offer.employer}</h3>
                <p className="text-gray-600">Client</p>
              </div>
            </div>

            <Descriptions column={1} bordered size="small" className="mb-4">
              <Descriptions.Item label="Project Title">
                {offer.title}
              </Descriptions.Item>
              <Descriptions.Item label="Description">
                {offer.description}
              </Descriptions.Item>
              <Descriptions.Item label="Budget">
                ${offer.budget}
              </Descriptions.Item>
              <Descriptions.Item label="Timeline">
                {offer.timeline}
              </Descriptions.Item>
              {offer.startedDate && (
                <Descriptions.Item label="Start Date">
                  {new Date(offer.startedDate).toLocaleDateString()}
                </Descriptions.Item>
              )}
              {offer.deadline && (
                <Descriptions.Item label="Deadline">
                  {new Date(offer.deadline).toLocaleDateString()}
                </Descriptions.Item>
              )}
            </Descriptions>

            <Divider />

            <h4 className="font-semibold mb-3">Project Progress</h4>
            {offer.status === "active" || offer.status === "completed" ? (
              <>
                <Progress percent={offer.progress} className="mb-4" />
                <Steps
                  current={offer.milestones.filter((m) => m.completed).length}
                  size="small">
                  {offer.milestones.map((milestone, index) => (
                    <Step
                      key={index}
                      title={milestone.name}
                      status={milestone.completed ? "finish" : "wait"}
                    />
                  ))}
                </Steps>
              </>
            ) : (
              <p>Project not started yet.</p>
            )}
          </Card>

          {/* Communication Section */}
          <Card title="Communication" className="mb-6">
            <div className="h-64 overflow-y-auto mb-4">
              <List
                dataSource={messages}
                renderItem={(item) => (
                  <List.Item>
                    <List.Item.Meta
                      avatar={<Avatar src={item.avatar} />}
                      title={
                        <div className="flex justify-between">
                          <span>{item.name}</span>
                          <span className="text-xs text-gray-500">
                            {item.time}
                          </span>
                        </div>
                      }
                      description={item.content}
                    />
                  </List.Item>
                )}
              />
            </div>

            <div className="flex">
              <TextArea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your message here..."
                className="mr-2"
              />
              <Button
                type="primary"
                onClick={handleSendMessage}
                icon={<MessageOutlined />}>
                Send
              </Button>
            </div>
          </Card>
        </div>

        {/* Right Column - Actions & Info */}
        <div>
          <Card title="Actions" className="mb-6">
            <div className="flex flex-col space-y-3">
              <Button icon={<MessageOutlined />} block>
                Contact Client
              </Button>

              {(offer.status === "active" || offer.status === "completed") && (
                <Button
                  icon={<DollarOutlined />}
                  block
                  onClick={handleCreateInvoice}>
                  Create Invoice
                </Button>
              )}

              {offer.status === "active" && (
                <Button icon={<FileTextOutlined />} block>
                  Submit Work
                </Button>
              )}

              {offer.status === "completed" && (
                <Button icon={<CheckCircleOutlined />} type="primary" block>
                  Request Review
                </Button>
              )}
            </div>
          </Card>

          <Card title="Client Information">
            <div className="flex items-center mb-4">
              <Avatar size={48} src={offer.employerAvatar} />
              <div className="ml-3">
                <h4 className="font-semibold">{offer.employer}</h4>
                <p className="text-gray-600">Client</p>
              </div>
            </div>

            <div className="space-y-2">
              <p>
                <UserOutlined className="mr-2" /> Member since Jan 2022
              </p>
              <p>
                <CheckCircleOutlined className="mr-2" /> 12 projects completed
              </p>
              <p>
                <ClockCircleOutlined className="mr-2" /> Usually responds within
                2 hours
              </p>
            </div>

            <Divider />

            <h4 className="font-semibold mb-2">Rating</h4>
            <div className="flex items-center">
              <span className="text-2xl font-bold text-yellow-500">4.8</span>
              <span className="text-gray-600 ml-2">/5.0</span>
            </div>
          </Card>
        </div>
      </div>

      {/* Invoice Modal */}
      <Modal
        title="Create Invoice"
        visible={showInvoiceModal}
        onCancel={() => setShowInvoiceModal(false)}
        footer={[
          <Button key="cancel" onClick={() => setShowInvoiceModal(false)}>
            Cancel
          </Button>,
          <Button
            key="submit"
            type="primary"
            onClick={() => setShowInvoiceModal(false)}>
            Send Invoice
          </Button>,
        ]}
        width={700}>
        <div className="p-4 border rounded mb-4">
          <h4 className="font-semibold">Invoice Summary</h4>
          <p>Project: {offer.title}</p>
          <p>Client: {offer.employer}</p>
        </div>

        <table className="w-full border-collapse mb-4">
          <thead>
            <tr className="bg-gray-100">
              <th className="text-left p-2 border">Description</th>
              <th className="text-right p-2 border">Hours</th>
              <th className="text-right p-2 border">Rate</th>
              <th className="text-right p-2 border">Amount</th>
            </tr>
          </thead>
          <tbody>
            {invoiceItems.map((item, index) => (
              <tr key={index}>
                <td className="p-2 border">{item.description}</td>
                <td className="p-2 border text-right">{item.quantity}</td>
                <td className="p-2 border text-right">${item.rate}</td>
                <td className="p-2 border text-right">${item.amount}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={3} className="p-2 border text-right font-semibold">
                Subtotal:
              </td>
              <td className="p-2 border text-right">${subtotal}</td>
            </tr>
            <tr>
              <td colSpan={3} className="p-2 border text-right font-semibold">
                Tax (10%):
              </td>
              <td className="p-2 border text-right">${tax.toFixed(2)}</td>
            </tr>
            <tr>
              <td colSpan={3} className="p-2 border text-right font-semibold">
                Total:
              </td>
              <td className="p-2 border text-right font-semibold">
                ${total.toFixed(2)}
              </td>
            </tr>
          </tfoot>
        </table>

        <TextArea
          rows={3}
          placeholder="Add notes to your invoice (optional)"
          className="mb-4"
        />
      </Modal>
    </div>
  );
};

export default DetailsOffreFreelancer;
