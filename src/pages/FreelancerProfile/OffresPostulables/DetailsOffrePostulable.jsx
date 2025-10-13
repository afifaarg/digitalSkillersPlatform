import React, { useEffect, useState } from "react";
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
  Row,
  Col,
  Statistic,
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
  CalendarOutlined,
  DollarCircleOutlined,
  FileDoneOutlined,
} from "@ant-design/icons";
import { useNavigate, useParams } from "react-router-dom";
import dayjs from "dayjs";
import { useDispatch, useSelector } from "react-redux";

const { TextArea } = Input;
const { Step } = Steps;
const { Text } = Typography;
import Typography from "antd/es/typography/Typography";
import { detailsContractAsync } from "../../../store/features/gestionProfileFreelancer/profileFreelancerThunkAction";
import { selectDetailsContract } from "../../../store/features/gestionProfileFreelancer/profileFreelancerSlice";

const DetailsOffreFreelancer = () => {
  const [messageText, setMessageText] = useState("");
  const [showDevisModal, setShowDevisModal] = useState(false);
  const [devisForm] = Form.useForm();
  const [invoiceItems, setInvoiceItems] = useState([
    { description: "", quantity: 1, rate: 0, amount: 0 },
  ]);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { id } = useParams();

  const {
    loading,
    isError,
    data: contract,
  } = useSelector(selectDetailsContract);

  useEffect(() => {
    dispatch(detailsContractAsync(id));
  }, [dispatch, id]);

  const handleSendMessage = () => {
    if (messageText.trim()) {
      console.log("Sending message:", messageText);
      setMessageText("");
    }
  };

  const handleCreateInvoice = () => {
    setShowDevisModal(true);
  };

  const getStepStatus = (contractStatus) => {
    const statusMap = {
      draft: 0,
      active: 2,
      in_progress: 4,
      completed: 8,
      cancelled: -1,
    };
    return statusMap[contractStatus] || 0;
  };

  const getStatusColor = (status) => {
    const colorMap = {
      draft: "default",
      active: "blue",
      in_progress: "orange",
      completed: "green",
      cancelled: "red",
    };
    return colorMap[status] || "default";
  };

  const calculateEstimatedTotal = () => {
    if (
      contract?.payment_type === "hourly" &&
      contract?.hourly_rate &&
      contract?.estimated_hours
    ) {
      return (
        parseFloat(contract.hourly_rate) * parseInt(contract.estimated_hours)
      ).toFixed(2);
    }
    return contract?.total_amount || "0.00";
  };

  const messages = [
    {
      id: 1,
      sender: "employer",
      name: contract?.employer_username || "Client",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
      content:
        "We're impressed with your profile. Let's discuss the project details.",
      time: "2 hours ago",
    },
    {
      id: 2,
      sender: "me",
      name: "You",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
      content:
        "I'm available to start working on this project. Looking forward to our collaboration!",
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

    // Here you would typically dispatch an action to update the contract
    console.log("Invoice submitted:", devisData);

    setShowDevisModal(false);
    message.success("Invoice submitted successfully!");
  };

  if (loading) {
    return <div className="p-6">Loading contract details...</div>;
  }

  if (isError || !contract) {
    return (
      <div className="p-6">
        <Alert
          message="Error"
          description="Failed to load contract details."
          type="error"
          showIcon
        />
        <Button
          icon={<ArrowLeftOutlined />}
          onClick={() => navigate("/MesOffres")}
          className="mt-4"
        >
          Back to Offers
        </Button>
      </div>
    );
  }

  return (
    <div className="p-6">
      <Button
        icon={<ArrowLeftOutlined />}
        onClick={() => navigate("/MesOffres")}
        className="mb-4"
      >
        Back to Contracts
      </Button>

      <Steps
        current={getStepStatus(contract.status)}
        style={{ marginBottom: 40 }}
        responsive={false}
      >
        <Step title="Draft" />
        <Step title="Review" />
        <Step title="Active" />
        <Step title="In Progress" />
        <Step title="Milestones" />
        <Step title="Review" />
        <Step title="Approval" />
        <Step title="Payment" />
        <Step title="Completed" />
      </Steps>

      <div className="flex flex-row gap-6">
        {/* Left Column - Contract Details */}
        <div className="w-3/4">
          <Tabs
            defaultActiveKey="details"
            type="card"
            items={[
              {
                key: "details",
                label: "Contract Details",
                children: (
                  <Card
                    className="mb-6"
                    extra={
                      <Tag color={getStatusColor(contract.status)}>
                        {contract.status_display}
                      </Tag>
                    }
                  >
                    <div className="flex items-center mb-4">
                      <Avatar size={64} icon={<UserOutlined />} />
                      <div className="ml-4">
                        <h3 className="text-xl font-semibold">
                          {contract.title}
                        </h3>
                        <p className="text-gray-600">
                          Contract with {contract.employer_username}
                        </p>
                      </div>
                    </div>

                    <Row gutter={16} className="mb-6">
                      <Col span={8}>
                        <Statistic
                          title="Payment Type"
                          value={contract.payment_type_display}
                          prefix={<DollarCircleOutlined />}
                        />
                      </Col>
                      <Col span={8}>
                        <Statistic
                          title="Hourly Rate"
                          value={`$${contract.hourly_rate}`}
                          precision={2}
                          prefix={<DollarOutlined />}
                        />
                      </Col>
                      <Col span={8}>
                        <Statistic
                          title="Estimated Total"
                          value={`$${calculateEstimatedTotal()}`}
                          precision={2}
                        />
                      </Col>
                    </Row>

                    <Descriptions
                      column={1}
                      bordered
                      size="small"
                      className="mb-4"
                    >
                      <Descriptions.Item label="Contract Title">
                        {contract.title}
                      </Descriptions.Item>
                      <Descriptions.Item label="Description">
                        {contract.description}
                      </Descriptions.Item>
                      <Descriptions.Item label="Freelancer">
                        {contract.freelancer_username} -{" "}
                        {contract.freelancer_job_title}
                      </Descriptions.Item>
                      <Descriptions.Item label="Client">
                        {contract.employer_username}
                      </Descriptions.Item>
                      <Descriptions.Item label="Payment Type">
                        {contract.payment_type_display}
                      </Descriptions.Item>
                      {contract.hourly_rate && (
                        <Descriptions.Item label="Hourly Rate">
                          ${contract.hourly_rate}
                        </Descriptions.Item>
                      )}
                      {contract.estimated_hours && (
                        <Descriptions.Item label="Estimated Hours">
                          {contract.estimated_hours} hours
                        </Descriptions.Item>
                      )}
                      {contract.total_amount && (
                        <Descriptions.Item label="Total Amount">
                          ${contract.total_amount}
                        </Descriptions.Item>
                      )}
                      <Descriptions.Item label="Start Date">
                        {contract.start_date
                          ? new Date(contract.start_date).toLocaleDateString()
                          : "Not started"}
                      </Descriptions.Item>
                      {contract.end_date && (
                        <Descriptions.Item label="End Date">
                          {new Date(contract.end_date).toLocaleDateString()}
                        </Descriptions.Item>
                      )}
                      <Descriptions.Item label="Created">
                        {new Date(contract.created_at).toLocaleDateString()}
                      </Descriptions.Item>
                    </Descriptions>

                    {contract.milestones && contract.milestones.length > 0 && (
                      <>
                        <Divider />
                        <h4 className="font-semibold mb-4">Milestones</h4>
                        <List
                          dataSource={contract.milestones}
                          renderItem={(milestone, index) => (
                            <List.Item>
                              <List.Item.Meta
                                avatar={<CheckCircleOutlined />}
                                title={`Milestone ${index + 1}`}
                                description={
                                  milestone.description ||
                                  `Milestone ${index + 1}`
                                }
                              />
                              <div>
                                <Tag
                                  color={milestone.completed ? "green" : "blue"}
                                >
                                  {milestone.completed
                                    ? "Completed"
                                    : "Pending"}
                                </Tag>
                                {milestone.amount && (
                                  <Text strong>${milestone.amount}</Text>
                                )}
                              </div>
                            </List.Item>
                          )}
                        />
                      </>
                    )}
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
              <Avatar size={48} icon={<UserOutlined />} />
              <div className="ml-3">
                <h4 className="font-semibold">{contract.employer_username}</h4>
                <p className="text-gray-600">Client</p>
              </div>
            </div>

            <div className="space-y-2">
              <p>
                <CalendarOutlined className="mr-2" />
                Contract started{" "}
                {contract.start_date
                  ? new Date(contract.start_date).toLocaleDateString()
                  : "Not started"}
              </p>
              <p>
                <FileDoneOutlined className="mr-2" />
                Status: {contract.status_display}
              </p>
            </div>

            <Divider />

            <h4 className="font-semibold mb-2">Contract Details</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Type:</span>
                <span>{contract.payment_type_display}</span>
              </div>
              {contract.hourly_rate && (
                <div className="flex justify-between">
                  <span>Rate:</span>
                  <span>${contract.hourly_rate}/hr</span>
                </div>
              )}
              {contract.estimated_hours && (
                <div className="flex justify-between">
                  <span>Est. Hours:</span>
                  <span>{contract.estimated_hours}</span>
                </div>
              )}
            </div>
          </Card>

          <Card title="Actions" className="mt-6">
            {contract.status === "draft" && (
              <Alert
                message="Contract is in draft status"
                description="Waiting for client confirmation."
                type="info"
                showIcon
              />
            )}

            {contract.status === "active" && (
              <div className="flex flex-col space-y-3">
                <Button
                  icon={<DollarOutlined />}
                  onClick={handleCreateInvoice}
                  type="primary"
                >
                  Create Invoice
                </Button>
                <Button icon={<FileTextOutlined />} type="dashed" block>
                  Submit Work
                </Button>
                <Button icon={<CloseCircleFilled />} block danger>
                  Cancel Contract
                </Button>
              </div>
            )}

            {contract.status === "in_progress" && (
              <div className="flex flex-col space-y-3">
                <Button
                  icon={<DollarOutlined />}
                  onClick={handleCreateInvoice}
                  type="primary"
                >
                  Create Invoice
                </Button>
                <Button icon={<FileTextOutlined />} type="dashed" block>
                  Update Progress
                </Button>
                <Button icon={<CheckCircleOutlined />} block>
                  Mark as Complete
                </Button>
              </div>
            )}

            {contract.status === "completed" && (
              <Alert
                message="Contract Completed"
                description="All work has been delivered and approved."
                type="success"
                showIcon
              />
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
            label="Work Description"
            rules={[{ required: true }]}
          >
            <TextArea
              rows={4}
              placeholder="Describe the work completed for this invoice..."
              style={{ borderRadius: 8 }}
            />
          </Form.Item>

          <Form.Item
            name="deadline"
            label="Payment Due Date"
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
