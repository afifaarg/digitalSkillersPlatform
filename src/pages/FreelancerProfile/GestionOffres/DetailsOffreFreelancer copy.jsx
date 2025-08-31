import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import {
  Card,
  Steps,
  Button,
  message,
  Divider,
  Avatar,
  List,
  Input,
  Form,
  Descriptions,
  Tag,
  Badge,
  Space,
  Typography,
  Collapse,
  Upload,
  Progress,
  Tabs,
  Modal,
  Row,
  Col,
  InputNumber,
  DatePicker,
} from "antd";
import {
  MessageOutlined,
  CheckOutlined,
  CloseOutlined,
  FileOutlined,
  DollarOutlined,
  ClockCircleOutlined,
  PaperClipOutlined,
  SendOutlined,
  FileTextOutlined,
  PlusOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import dayjs from "dayjs";
import DetailsOffre from "../../EmployeurProfile/gestionOffres/DetailsOffre/DetailsOffre";

const { Step } = Steps;
const { TextArea } = Input;
const { Text, Title } = Typography;
const { Panel } = Collapse;
const { TabPane } = Tabs;

const DetailsOffreFreelancer = ({ userType = "freelancer" }) => {
  const { contractId } = useParams();
  const [contract, setContract] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [fileList, setFileList] = useState([]);
  const [activeTab, setActiveTab] = useState("messages");
  const [devisForm] = Form.useForm();
  const [showDevisModal, setShowDevisModal] = useState(false);
  const [invoiceItems, setInvoiceItems] = useState([
    { description: "", quantity: 1, rate: 0, amount: 0 },
  ]);

  // Mock data - replace with your API calls
  useEffect(() => {
    const fetchContract = async () => {
      setLoading(true);
      try {
        const mockContract = {
          id: contractId,
          jobTitle: "Website Development with React",
          jobDescription:
            "Need a responsive website built with React and Node.js",
          employer: {
            id: "emp1",
            name: "Tech Solutions Inc.",
            avatar: "https://randomuser.me/api/portraits/men/32.jpg",
          },
          freelancer: {
            id: "free1",
            name: "Alex Johnson",
            avatar: "https://randomuser.me/api/portraits/women/44.jpg",
          },
          status: "waiting_devis",
          createdDate: "2023-05-15",
          budget: null,
          deadline: null,
          matchScore: 87,
          skills: ["React", "Node.js", "MongoDB", "TypeScript"],
          currentStep: 3,
          devis: null,
          workSubmission: null,
        };
        setContract(mockContract);

        const mockMessages = [
          {
            id: "msg1",
            sender: "emp1",
            text: "Hi Alex, we'd like to proceed with your profile for our website project.",
            timestamp: "2023-05-15T10:30:00",
          },
          {
            id: "msg2",
            sender: "free1",
            text: "Thank you! I'll prepare a proposal with timeline and budget.",
            timestamp: "2023-05-15T11:15:00",
          },
        ];
        setMessages(mockMessages);
      } catch (error) {
        message.error("Failed to load contract details");
      } finally {
        setLoading(false);
      }
    };

    fetchContract();
  }, [contractId]);

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    const newMsg = {
      id: `msg${messages.length + 1}`,
      sender: userType === "freelancer" ? "free1" : "emp1",
      text: newMessage,
      timestamp: new Date().toISOString(),
    };

    setMessages([...messages, newMsg]);
    setNewMessage("");
  };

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
      deadline: values.deadline,
      devis: devisData,
      currentStep: 4,
    });

    setShowDevisModal(false);
    message.success("Invoice submitted successfully!");
  };

  const handleAcceptDevis = () => {
    setContract({
      ...contract,
      status: "in_progress",
      currentStep: 5,
    });
    message.success("Invoice accepted! Contract is now in progress.");
  };

  const handleRejectDevis = () => {
    setContract({
      ...contract,
      status: "rejected",
      currentStep: 7,
    });
    message.info("Invoice has been rejected.");
  };

  const handleWorkSubmit = () => {
    setContract({
      ...contract,
      status: "work_submitted",
      workSubmission: {
        date: new Date().toISOString(),
        files: fileList,
      },
      currentStep: 6,
    });
    message.success("Work submitted for review!");
  };

  const handleApproveWork = () => {
    setContract({
      ...contract,
      status: "work_approved",
      currentStep: 7,
    });
    message.success("Work approved! Please proceed with payment.");
  };

  const handlePaymentSent = () => {
    setContract({
      ...contract,
      status: "payment_sent",
      currentStep: 8,
    });
    message.success("Payment sent successfully!");
  };

  const handlePaymentReceived = () => {
    setContract({
      ...contract,
      status: "payment_received",
      currentStep: 9,
    });
    message.success("Payment received! Contract is now complete.");
  };

  const handleCloseContract = () => {
    Modal.confirm({
      title: "Are you sure you want to close this contract?",
      content: "This action cannot be undone.",
      okText: "Yes, close it",
      cancelText: "Cancel",
      onOk: () => {
        setContract({
          ...contract,
          status: "closed",
          currentStep: 9,
        });
        message.info("Contract has been closed.");
      },
    });
  };

  const statusToStep = {
    selected: 1,
    contacted: 2,
    waiting_devis: 3,
    devis_submitted: 4,
    accepted: 5,
    in_progress: 5,
    work_submitted: 6,
    work_approved: 7,
    payment_sent: 8,
    payment_received: 9,
    closed: 9,
    rejected: 7,
  };

  const renderActionButtons = () => {
    if (userType === "freelancer") {
      // Freelancer actions
      switch (contract.status) {
        case "selected":
          return (
            <Button
              type="primary"
              onClick={() =>
                setContract({
                  ...contract,
                  status: "contacted",
                  currentStep: 2,
                })
              }
              size="large"
            >
              Respond to Client
            </Button>
          );
        case "contacted":
          return (
            <Button
              type="primary"
              onClick={() => setShowDevisModal(true)}
              icon={<FileTextOutlined />}
              size="large"
            >
              Create Invoice
            </Button>
          );
        case "waiting_devis":
          return (
            <Button
              type="primary"
              onClick={() => setShowDevisModal(true)}
              icon={<FileTextOutlined />}
              size="large"
            >
              Create Invoice
            </Button>
          );
        case "devis_submitted":
          return (
            <Button type="primary" disabled size="large">
              Waiting for Client Response
            </Button>
          );
        case "accepted":
        case "in_progress":
          return (
            <Button type="primary" onClick={handleWorkSubmit} size="large">
              Submit Work
            </Button>
          );
        case "work_submitted":
          return (
            <Button type="primary" disabled size="large">
              Waiting for Client Approval
            </Button>
          );
        case "work_approved":
          return (
            <Button type="primary" disabled size="large">
              Waiting for Payment
            </Button>
          );
        case "payment_sent":
          return (
            <Button
              type="primary"
              onClick={handlePaymentReceived}
              icon={<CheckOutlined />}
              size="large"
            >
              Confirm Payment Received
            </Button>
          );
        case "payment_received":
          return (
            <Button type="primary" disabled size="large">
              Contract Completed
            </Button>
          );
        default:
          return null;
      }
    } else {
      // Employer actions (kept for reference)
      switch (contract.status) {
        case "selected":
          return (
            <Button
              type="primary"
              onClick={() =>
                setContract({
                  ...contract,
                  status: "contacted",
                  currentStep: 2,
                })
              }
              size="large"
            >
              Send Initial Message
            </Button>
          );
        case "contacted":
          return (
            <Button type="primary" disabled size="large">
              Waiting for Freelancer Response
            </Button>
          );
        case "waiting_devis":
          return (
            <Button type="primary" disabled size="large">
              Waiting for Invoice
            </Button>
          );
        case "devis_submitted":
          return (
            <Space>
              <Button type="primary" onClick={handleAcceptDevis} size="large">
                Accept Invoice
              </Button>
              <Button danger onClick={handleRejectDevis} size="large">
                Reject Invoice
              </Button>
            </Space>
          );
        case "in_progress":
          return (
            <Button type="primary" disabled size="large">
              Work in Progress
            </Button>
          );
        case "work_submitted":
          return (
            <Space>
              <Button type="primary" onClick={handleApproveWork} size="large">
                Approve Work
              </Button>
              <Button
                onClick={() => message.info("Requested revisions")}
                size="large"
              >
                Request Revisions
              </Button>
            </Space>
          );
        case "work_approved":
          return (
            <Button
              type="primary"
              onClick={handlePaymentSent}
              icon={<DollarOutlined />}
              size="large"
            >
              Mark Payment as Sent
            </Button>
          );
        case "payment_sent":
          return (
            <Button type="primary" disabled size="large">
              Waiting for Payment Confirmation
            </Button>
          );
        default:
          return null;
      }
    }
  };

  if (!contract) return <div>Loading...</div>;

  return (
    <div
      className="contract-workspace"
      style={{ maxWidth: 1200, margin: "0 auto" }}
    >
      <Card
        title={
          <div>
            <Title level={4} style={{ marginBottom: 0 }}>
              {contract.jobTitle}
            </Title>
            <Text type="secondary">
              Contract with{" "}
              {userType === "freelancer"
                ? contract.employer.name
                : contract.freelancer.name}
            </Text>
          </div>
        }
        loading={loading}
        extra={
          <Space>
            <Tag
              color={
                contract.status === "closed"
                  ? "green"
                  : contract.status === "rejected"
                  ? "red"
                  : contract.status === "payment_received"
                  ? "cyan"
                  : "blue"
              }
            >
              {contract.status.replace(/_/g, " ").toUpperCase()}
            </Tag>
            <Button
              onClick={handleCloseContract}
              danger={contract.status !== "closed"}
            >
              {contract.status === "closed" ? "Closed" : "Close Contract"}
            </Button>
          </Space>
        }
        bodyStyle={{ padding: 24 }}
      >
        <Steps
          current={contract.currentStep - 1}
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

        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          tabBarStyle={{ marginBottom: 24 }}
        >
          <TabPane
            tab={
              <span>
                <MessageOutlined />
                Messages
              </span>
            }
            key="messages"
          >
            <div
              className="messages-container"
              style={{
                height: 400,
                overflowY: "auto",
                marginBottom: 16,
                border: "1px solid #f0f0f0",
                borderRadius: 8,
                padding: 16,
              }}
            >
              <List
                dataSource={messages}
                renderItem={(msg) => (
                  <List.Item
                    style={{
                      padding: "12px 0",
                      borderBottom: "1px solid #f0f0f0",
                    }}
                  >
                    <List.Item.Meta
                      avatar={
                        <Avatar
                          src={
                            msg.sender === contract.employer.id
                              ? contract.employer.avatar
                              : contract.freelancer.avatar
                          }
                          size="large"
                        />
                      }
                      title={
                        <Text strong>
                          {msg.sender === contract.employer.id
                            ? contract.employer.name
                            : contract.freelancer.name}
                        </Text>
                      }
                      description={
                        <div>
                          <div style={{ marginBottom: 4 }}>{msg.text}</div>
                          <Text type="secondary" style={{ fontSize: 12 }}>
                            {new Date(msg.timestamp).toLocaleString()}
                          </Text>
                        </div>
                      }
                    />
                  </List.Item>
                )}
              />
            </div>
            <div className="message-input">
              <TextArea
                rows={4}
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type your message here..."
                style={{ borderRadius: 8 }}
              />
              <div
                style={{
                  marginTop: 8,
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 8,
                }}
              >
                <Upload
                  fileList={fileList}
                  onChange={({ fileList }) => setFileList(fileList)}
                  beforeUpload={() => false}
                  showUploadList={false}
                >
                  <Button
                    icon={<PaperClipOutlined />}
                    style={{ borderRadius: 8 }}
                  >
                    Attach File
                  </Button>
                </Upload>
                <Button
                  type="primary"
                  icon={<SendOutlined />}
                  onClick={handleSendMessage}
                  style={{ borderRadius: 8 }}
                  disabled={!newMessage.trim()}
                >
                  Send
                </Button>
              </div>
            </div>
          </TabPane>

          <TabPane
            tab={
              <span>
                <FileTextOutlined />
                Contract Details
              </span>
            }
            key="details"
          >
            <Descriptions
              bordered
              column={1}
              labelStyle={{ fontWeight: 500, width: 200 }}
              contentStyle={{ background: "#fff" }}
            >
              <Descriptions.Item label="Job Title">
                <Text strong>{contract.jobTitle}</Text>
              </Descriptions.Item>
              <Descriptions.Item label="Job Description">
                {contract.jobDescription}
              </Descriptions.Item>
              <Descriptions.Item label="Match Score">
                <Progress
                  percent={contract.matchScore}
                  size="small"
                  strokeColor="#52c41a"
                  format={(percent) => `${percent}%`}
                />
              </Descriptions.Item>
              <Descriptions.Item label="Required Skills">
                <Space size={[0, 8]} wrap>
                  {contract.skills.map((skill) => (
                    <Tag key={skill} color="blue">
                      {skill}
                    </Tag>
                  ))}
                </Space>
              </Descriptions.Item>
              {contract.budget && (
                <Descriptions.Item label="Agreed Budget">
                  <Text strong>${contract.budget.toLocaleString()}</Text>
                </Descriptions.Item>
              )}
              {contract.deadline && (
                <Descriptions.Item label="Deadline">
                  <Text strong>
                    {dayjs(contract.deadline).format("MMMM D, YYYY")}
                  </Text>
                </Descriptions.Item>
              )}
              <Descriptions.Item label="Status">
                <Badge
                  status={
                    contract.status === "closed"
                      ? "success"
                      : contract.status === "rejected"
                      ? "error"
                      : "processing"
                  }
                  text={
                    <Text strong>
                      {contract.status.replace(/_/g, " ").toUpperCase()}
                    </Text>
                  }
                />
              </Descriptions.Item>
            </Descriptions>

            {contract.devis && (
              <Card
                title="Invoice Details"
                style={{ marginTop: 24 }}
                headStyle={{ borderBottom: 0 }}
              >
                <div
                  style={{
                    background: "#fafafa",
                    padding: 24,
                    borderRadius: 8,
                    marginBottom: 24,
                  }}
                >
                  <Row gutter={16}>
                    <Col span={12}>
                      <Text strong>From:</Text>
                      <div>{contract.freelancer.name}</div>
                    </Col>
                    <Col span={12} style={{ textAlign: "right" }}>
                      <Text strong>Invoice Date:</Text>
                      <div>
                        {dayjs(contract.devis.submittedDate).format(
                          "MMMM D, YYYY"
                        )}
                      </div>
                    </Col>
                  </Row>
                  <Divider style={{ margin: "16px 0" }} />
                  <Row gutter={16}>
                    <Col span={12}>
                      <Text strong>To:</Text>
                      <div>{contract.employer.name}</div>
                    </Col>
                    <Col span={12} style={{ textAlign: "right" }}>
                      <Text strong>Project:</Text>
                      <div>{contract.jobTitle}</div>
                    </Col>
                  </Row>
                </div>

                <table style={{ width: "100%", marginBottom: 24 }}>
                  <thead>
                    <tr style={{ borderBottom: "1px solid #f0f0f0" }}>
                      <th style={{ textAlign: "left", padding: "8px 0" }}>
                        Description
                      </th>
                      <th style={{ textAlign: "right", padding: "8px 0" }}>
                        Quantity
                      </th>
                      <th style={{ textAlign: "right", padding: "8px 0" }}>
                        Rate
                      </th>
                      <th style={{ textAlign: "right", padding: "8px 0" }}>
                        Amount
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {contract.devis.items.map((item, index) => (
                      <tr
                        key={index}
                        style={{ borderBottom: "1px solid #f0f0f0" }}
                      >
                        <td style={{ padding: "12px 0" }}>
                          {item.description}
                        </td>
                        <td style={{ textAlign: "right", padding: "12px 0" }}>
                          {item.quantity}
                        </td>
                        <td style={{ textAlign: "right", padding: "12px 0" }}>
                          ${item.rate.toLocaleString()}
                        </td>
                        <td style={{ textAlign: "right", padding: "12px 0" }}>
                          ${item.amount.toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr>
                      <td
                        colSpan={3}
                        style={{ textAlign: "right", padding: "12px 0" }}
                      >
                        <Text strong>Total:</Text>
                      </td>
                      <td style={{ textAlign: "right", padding: "12px 0" }}>
                        <Text strong>${contract.budget.toLocaleString()}</Text>
                      </td>
                    </tr>
                  </tfoot>
                </table>

                {contract.devis.description && (
                  <Card
                    title="Work Proposal"
                    bordered={false}
                    style={{ marginBottom: 24 }}
                  >
                    {contract.devis.description}
                  </Card>
                )}
              </Card>
            )}

            {contract.workSubmission && (
              <Card
                title="Submitted Work"
                style={{ marginTop: 24 }}
                headStyle={{ borderBottom: 0 }}
              >
                <Descriptions bordered column={1}>
                  <Descriptions.Item label="Submitted On">
                    {dayjs(contract.workSubmission.date).format(
                      "MMMM D, YYYY h:mm A"
                    )}
                  </Descriptions.Item>
                  <Descriptions.Item label="Attachments">
                    {contract.workSubmission.files.length > 0 ? (
                      <List
                        dataSource={contract.workSubmission.files}
                        renderItem={(file) => (
                          <List.Item>
                            <FileOutlined style={{ marginRight: 8 }} />
                            <a
                              href={file.url}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {file.name}
                            </a>
                          </List.Item>
                        )}
                      />
                    ) : (
                      <Text type="secondary">No files attached</Text>
                    )}
                  </Descriptions.Item>
                </Descriptions>
              </Card>
            )}
          </TabPane>
        </Tabs>

        <Divider />

        <div className="action-buttons" style={{ textAlign: "center" }}>
          {renderActionButtons()}
        </div>
      </Card>

      {/* Invoice/Proposal Modal */}
      <Modal
        title="Create Invoice"
        visible={showDevisModal}
        onCancel={() => setShowDevisModal(false)}
        footer={null}
        width={800}
        destroyOnClose
      >
        <Form form={devisForm} onFinish={handleDevisSubmit} layout="vertical">
          <Card
            title="Invoice Items"
            bodyStyle={{ padding: 0 }}
            style={{ marginBottom: 24 }}
          >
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
