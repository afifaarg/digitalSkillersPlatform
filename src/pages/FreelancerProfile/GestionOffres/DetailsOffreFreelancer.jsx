// components/DetailsOffreFreelancer.js
import React, { useState } from "react";
import {
  Card,
  Avatar,
  Steps,
  Button,
  Divider,
  Tag,
  List,
  Input,
  Modal,
  Descriptions,
  Tabs,
  Form,
  InputNumber,
  DatePicker,
  Space,
  message,
  Alert,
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
  PlusOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";

const { TextArea } = Input;
const { Step } = Steps;
const { Text } = Typography;
import Typography from "antd/es/typography/Typography";

// Mock data for the offer
const offer = {
  id: "1",
  title: "E-commerce Website Redesign",
  description:
    "We need a complete redesign of our e-commerce website to improve user experience and increase conversions. The project includes UI/UX design, frontend development, and integration with our existing backend systems.",
  budget: 4500,
  timeline: "4 weeks",
  status: "active",
  progress: 3,
  employer: "TechCorp Inc.",
  employerAvatar: "https://randomuser.me/api/portraits/men/32.jpg",
  startedDate: "2023-10-15",
  deadline: "2023-11-15",
  milestones: [
    { name: "Research & Planning", completed: true },
    { name: "Wireframing", completed: true },
    { name: "UI Design", completed: true },
    { name: "Frontend Development", completed: false },
    { name: "Testing & Deployment", completed: false },
  ],
};

const DetailsOffreFreelancer = () => {
  const [messageText, setMessageText] = useState("");
  const [showDevisModal, setShowDevisModal] = useState(false);
  const [devisForm] = Form.useForm();
  const [contract, setContract] = useState(offer);
  const [invoiceItems, setInvoiceItems] = useState([
    { description: "", quantity: 1, rate: 0, amount: 0 },
  ]);

  const navigate = useNavigate();

  const handleSendMessage = () => {
    if (messageText.trim()) {
      console.log("Sending message:", messageText);
      setMessageText("");
    }
  };

  const handleCreateInvoice = () => {
    setShowDevisModal(true);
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

  const handleAddInvoiceItem = () => {
    setInvoiceItems([
      ...invoiceItems,
      { description: "", quantity: 1, rate: 0, amount: 0 },
    ]);
  };

  const handleRemoveInvoiceItem = (index) => {
    const newItems = [...invoiceItems];
    newItems.splice(index, 1);
    setInvoiceItems(newItems);
  };

  const handleInvoiceItemChange = (index, field, value) => {
    const newItems = [...invoiceItems];
    newItems[index][field] = value;

    // Calculate amount if quantity or rate changes
    if (field === "quantity" || field === "rate") {
      newItems[index].amount = newItems[index].quantity * newItems[index].rate;
    }

    setInvoiceItems(newItems);
  };

  const calculateTotal = () => {
    return invoiceItems.reduce((sum, item) => sum + item.amount, 0);
  };

  const handleDevisSubmit = (values) => {
    const totalAmount = calculateTotal();
    const devisData = {
      ...values,
      items: invoiceItems,
      total: totalAmount,
      submittedDate: new Date().toISOString(),
    };

    setContract({
      ...contract,
      status: "devis_submitted",
      budget: totalAmount,
      deadline: values.deadline.format("YYYY-MM-DD"),
      devis: devisData,
      progress: 4,
    });

    setShowDevisModal(false);
    message.success("Invoice submitted successfully!");
  };

  return (
    <div className="p-6">
      <Button
        icon={<ArrowLeftOutlined />}
        onClick={() => navigate("/MesOffres")}
        className="mb-4"
      >
        Back to Offers
      </Button>

      <Steps
        current={contract.progress - 1}
        style={{ marginBottom: 40 }}
        responsive={false}
      >
        <Step title="Matched" />
        <Step title="Contacted" />
        <Step title="Proposal" />
        <Step title="Review" />
        <Step title="In Progress" />
        <Step title="Submitted" />
        <Step title="Approved" />
        <Step title="Payment" />
        <Step title="Completed" />
      </Steps>

      <div className="flex flex-row gap-6">
        {/* Left Column - Project Details */}
        <div className="w-3/4">
          <Tabs
            defaultActiveKey="details"
            type="card"
            items={[
              {
                key: "details",
                label: "Project Details",
                children: (
                  <Card
                    className="mb-6"
                    extra={<Tag color="blue">{contract.status}</Tag>}
                  >
                    <div className="flex items-center mb-4">
                      <Avatar size={64} src={contract.employerAvatar} />
                      <div className="ml-4">
                        <h3 className="text-xl font-semibold">
                          {contract.employer}
                        </h3>
                        <p className="text-gray-600">Client</p>
                      </div>
                    </div>

                    <Descriptions
                      column={1}
                      bordered
                      size="small"
                      className="mb-4"
                    >
                      <Descriptions.Item label="Project Title">
                        {contract.title}
                      </Descriptions.Item>
                      <Descriptions.Item label="Description">
                        {contract.description}
                      </Descriptions.Item>
                      <Descriptions.Item label="Budget">
                        ${contract.budget}
                      </Descriptions.Item>
                      <Descriptions.Item label="Timeline">
                        {contract.timeline}
                      </Descriptions.Item>
                      {contract.startedDate && (
                        <Descriptions.Item label="Start Date">
                          {new Date(contract.startedDate).toLocaleDateString()}
                        </Descriptions.Item>
                      )}
                      {contract.deadline && (
                        <Descriptions.Item label="Deadline">
                          {new Date(contract.deadline).toLocaleDateString()}
                        </Descriptions.Item>
                      )}
                    </Descriptions>

                    <Divider />
                  </Card>
                ),
              },
              {
                key: "communication",
                label: "Communication",
                children: (
                  <Card className="mb-6">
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
                        value={messageText}
                        onChange={(e) => setMessageText(e.target.value)}
                        placeholder="Type your message here..."
                        className="mr-2"
                      />
                      <Button
                        type="primary"
                        onClick={handleSendMessage}
                        icon={<MessageOutlined />}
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

        {/* Right Column - Actions & Info */}
        <div className="w-1/4 flex flex-col gap-4">
          <Card title="Client Information">
            <div className="flex items-center mb-4">
              <Avatar size={48} src={contract.employerAvatar} />
              <div className="ml-3">
                <h4 className="font-semibold">{contract.employer}</h4>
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
          <Card title="Actions" className="mt-6">
            {contract.status === "devis_submitted" ? (
              <Alert
                message="Invoice submitted. Waiting for client approval."
                type="info"
                showIcon
              />
            ) : (
              <div className="flex flex-col space-y-3">
                {(contract.status === "active" ||
                  contract.status === "completed") && (
                  <>
                    <Button
                      icon={<DollarOutlined />}
                      onClick={handleCreateInvoice}
                    >
                      Create Invoice
                    </Button>
                    <Button icon={<CloseCircleFilled />} block danger>
                      Decline Offer
                    </Button>
                  </>
                )}

                {contract.status === "active" && (
                  <Button icon={<FileTextOutlined />} type="dashed" block>
                    Submit Work
                  </Button>
                )}

                {contract.status === "completed" && (
                  <Button icon={<CheckCircleOutlined />} type="primary" block>
                    Request Review
                  </Button>
                )}
              </div>
            )}
          </Card>
        </div>
      </div>

      {/* Invoice Modal */}
      <Modal
        title="Create Invoice"
        open={showDevisModal}
        onCancel={() => setShowDevisModal(false)}
        footer={null}
        width={800}
      >
        <Form form={devisForm} onFinish={handleDevisSubmit} layout="vertical">
          <Card title="Invoice Items" style={{ marginBottom: 24 }}>
            <table style={{ width: "100%" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid #f0f0f0" }}>
                  <th style={{ textAlign: "left", padding: "8px 16px" }}>
                    Description
                  </th>
                  <th style={{ textAlign: "right", padding: "8px 16px" }}>
                    Quantity
                  </th>
                  <th style={{ textAlign: "right", padding: "8px 16px" }}>
                    Rate ($)
                  </th>
                  <th style={{ textAlign: "right", padding: "8px 16px" }}>
                    Amount ($)
                  </th>
                  <th style={{ width: 50 }}></th>
                </tr>
              </thead>
              <tbody>
                {invoiceItems.map((item, index) => (
                  <tr key={index} style={{ borderBottom: "1px solid #f0f0f0" }}>
                    <td style={{ padding: "8px 16px" }}>
                      <Form.Item
                        name={["items", index, "description"]}
                        style={{ margin: 0 }}
                        rules={[{ required: true, message: "Required" }]}
                      >
                        <Input
                          placeholder="Item description"
                          value={item.description}
                          onChange={(e) =>
                            handleInvoiceItemChange(
                              index,
                              "description",
                              e.target.value
                            )
                          }
                        />
                      </Form.Item>
                    </td>
                    <td style={{ padding: "8px 16px", textAlign: "right" }}>
                      <Form.Item
                        name={["items", index, "quantity"]}
                        style={{ margin: 0 }}
                        rules={[{ required: true, message: "Required" }]}
                      >
                        <InputNumber
                          min={1}
                          value={item.quantity}
                          onChange={(value) =>
                            handleInvoiceItemChange(index, "quantity", value)
                          }
                          style={{ width: "100%" }}
                        />
                      </Form.Item>
                    </td>
                    <td style={{ padding: "8px 16px", textAlign: "right" }}>
                      <Form.Item
                        name={["items", index, "rate"]}
                        style={{ margin: 0 }}
                        rules={[{ required: true, message: "Required" }]}
                      >
                        <InputNumber
                          min={0}
                          step={10}
                          value={item.rate}
                          onChange={(value) =>
                            handleInvoiceItemChange(index, "rate", value)
                          }
                          style={{ width: "100%" }}
                        />
                      </Form.Item>
                    </td>
                    <td style={{ padding: "8px 16px", textAlign: "right" }}>
                      ${item.amount.toLocaleString()}
                    </td>
                    <td style={{ textAlign: "center" }}>
                      {invoiceItems.length > 1 && (
                        <Button
                          type="text"
                          danger
                          icon={<DeleteOutlined />}
                          onClick={() => handleRemoveInvoiceItem(index)}
                        />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan={5} style={{ padding: "8px 16px" }}>
                    <Button
                      type="dashed"
                      onClick={handleAddInvoiceItem}
                      block
                      icon={<PlusOutlined />}
                    >
                      Add Item
                    </Button>
                  </td>
                </tr>
                <tr>
                  <td
                    colSpan={3}
                    style={{ textAlign: "right", padding: "16px" }}
                  >
                    <Text strong>Total:</Text>
                  </td>
                  <td style={{ textAlign: "right", padding: "16px" }}>
                    <Text strong>${calculateTotal().toLocaleString()}</Text>
                  </td>
                  <td></td>
                </tr>
              </tfoot>
            </table>
          </Card>

          <Form.Item
            name="description"
            label="Work Proposal"
            rules={[{ required: true }]}
          >
            <TextArea
              rows={4}
              placeholder="Describe your approach to this project..."
              style={{ borderRadius: 8 }}
            />
          </Form.Item>

          <Form.Item
            name="deadline"
            label="Estimated Completion Date"
            rules={[{ required: true }]}
          >
            <DatePicker
              style={{ width: "100%" }}
              disabledDate={(current) =>
                current && current < dayjs().startOf("day")
              }
            />
          </Form.Item>

          <Form.Item style={{ textAlign: "right", marginBottom: 0 }}>
            <Space>
              <Button onClick={() => setShowDevisModal(false)}>Cancel</Button>
              <Button type="primary" htmlType="submit">
                Submit Invoice
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default DetailsOffreFreelancer;
