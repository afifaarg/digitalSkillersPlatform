// pages/OfferDetails.jsx
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Button,
  Descriptions,
  Tag,
  Space,
  Divider,
  message,
  Tabs,
  List,
  Avatar,
  Card,
  Badge,
  Progress,
  Typography,
  Dropdown,
  Menu,
  Modal,
  Form,
  Input,
  InputNumber,
  Select,
  DatePicker,
  Upload,
} from "antd";
import {
  ArrowLeftOutlined,
  EditOutlined,
  FileTextOutlined,
  TeamOutlined,
  DownloadOutlined,
  EllipsisOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  CloseCircleOutlined,
  PlusOutlined,
  UploadOutlined,
} from "@ant-design/icons";

import { getMatchingProfiles, getOffer, updateOffer } from "../../mockApi";
import MainLayout from "../../../../layout/EmployerLayout/MainLayout";

const { TabPane } = Tabs;
const { Text, Title } = Typography;
const { TextArea } = Input;
const { Option } = Select;

const statusConfig = {
  draft: {
    color: "default",
    icon: <ClockCircleOutlined />,
    text: "Draft",
  },
  published: {
    color: "processing",
    icon: <CheckCircleOutlined />,
    text: "Published",
  },
  closed: {
    color: "error",
    icon: <CloseCircleOutlined />,
    text: "Closed",
  },
};

const DetailsOffre = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form] = Form.useForm();

  const [offer, setOffer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [matchingProfiles, setMatchingProfiles] = useState([]);
  const [profilesLoading, setProfilesLoading] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editLoading, setEditLoading] = useState(false);
  const [fileList, setFileList] = useState([]);

  useEffect(() => {
    const fetchOffer = async () => {
      try {
        const data = await getOffer(id);
        setOffer(data);
        if (data.attachments) {
          setFileList(
            data.attachments.map((file, index) => ({
              uid: index,
              name: file.name,
              status: "done",
              url: file.url,
            }))
          );
        }
      } catch (error) {
        message.error("Failed to load offer details");
        navigate("/offers");
      } finally {
        setLoading(false);
      }
    };

    fetchOffer();
  }, [id]);

  const handleMatchProfiles = async () => {
    setProfilesLoading(true);
    try {
      const profiles = await getMatchingProfiles(id);
      setMatchingProfiles(profiles);
      message.success(`Found ${profiles.length} matching profiles`);
    } catch (error) {
      message.error("Failed to match profiles");
    } finally {
      setProfilesLoading(false);
    }
  };

  const downloadAttachment = (file) => {
    console.log("Downloading:", file);
  };

  const handleStatusChange = (newStatus) => {
    setOffer({ ...offer, status: newStatus });
    message.success(`Offer status updated to ${newStatus}`);
  };

  const showEditModal = () => {
    form.setFieldsValue({
      title: offer.title,
      description: offer.description,
      scope: offer.scope,
      duration: offer.duration,
      grade: offer.grade,
      budgetType: offer.budgetType,
      budget: offer.budget,
      skills: offer.skills,
    });
    setEditModalVisible(true);
  };

  const handleEditSubmit = async () => {
    try {
      setEditLoading(true);
      const values = await form.validateFields();
      const updatedOffer = await updateOffer(id, {
        ...values,
        attachments: fileList,
      });
      setOffer(updatedOffer);
      message.success("Offer updated successfully");
      setEditModalVisible(false);
    } catch (error) {
      message.error("Failed to update offer");
    } finally {
      setEditLoading(false);
    }
  };

  const handleFileChange = ({ fileList: newFileList }) => {
    setFileList(newFileList);
  };

  const statusMenu = (
    <Menu onClick={({ key }) => handleStatusChange(key)}>
      <Menu.Item key="draft" icon={<ClockCircleOutlined />}>
        Mark as Draft
      </Menu.Item>
      <Menu.Item key="published" icon={<CheckCircleOutlined />}>
        Publish Offer
      </Menu.Item>
      <Menu.Item key="closed" icon={<CloseCircleOutlined />} danger>
        Close Offer
      </Menu.Item>
    </Menu>
  );

  if (loading || !offer) {
    return <MainLayout>Loading...</MainLayout>;
  }

  const currentStatus = statusConfig[offer.status] || statusConfig.draft;

  return (
    <MainLayout>
      <div className="offer-details max-w-6xl mx-auto px-4 py-6">
        <Button
          icon={<ArrowLeftOutlined />}
          onClick={() => navigate("/offers")}
          className="mb-6"
          type="text"
        >
          Back to Offers
        </Button>

        <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Badge
                status={currentStatus.color}
                text={
                  <Text type="secondary" className="text-sm">
                    {currentStatus.text}
                  </Text>
                }
              />
              <Dropdown overlay={statusMenu} trigger={["click"]}>
                <Button type="text" size="small" icon={<EllipsisOutlined />} />
              </Dropdown>
            </div>
            <Title level={2} className="!mb-0">
              {offer.title}
            </Title>
            <Text type="secondary">
              Posted {new Date(offer.createdAt).toLocaleDateString()}
            </Text>
          </div>

          <Space>
            <Button icon={<EditOutlined />} onClick={showEditModal}>
              Edit
            </Button>
            <Button
              type="primary"
              icon={<TeamOutlined />}
              loading={profilesLoading}
              onClick={handleMatchProfiles}
              disabled={offer.status !== "published"}
            >
              Find Candidates
            </Button>
          </Space>
        </div>

        <Tabs defaultActiveKey="1" className="custom-tabs">
          <TabPane tab="Overview" key="1">
            <Card className="mb-6">
              <Descriptions column={{ xs: 1, sm: 2 }} size="middle">
                <Descriptions.Item label="Scope">
                  <Tag color="geekblue">
                    {offer.scope === "one-time"
                      ? "One-time Mission"
                      : "Ongoing Project"}
                  </Tag>
                </Descriptions.Item>
                <Descriptions.Item label="Duration">
                  {offer.duration} weeks
                </Descriptions.Item>
                <Descriptions.Item label="Experience Level">
                  <Tag color="blue">{offer.grade.toUpperCase()}</Tag>
                </Descriptions.Item>
                <Descriptions.Item label="Budget">
                  <Text strong>
                    {offer.budgetType === "fixed" ? "$" : "$/hour"}{" "}
                    {offer.budget}
                  </Text>
                </Descriptions.Item>
              </Descriptions>
            </Card>

            <Card title="Skills Required" className="mb-6">
              <div className="flex flex-wrap gap-2">
                {offer.skills.map((skill) => (
                  <Tag key={skill} color="geekblue" className="py-1 px-3">
                    {skill}
                  </Tag>
                ))}
              </div>
            </Card>

            <Card title="Job Description" className="mb-6">
              <div className="whitespace-pre-line text-gray-800">
                {offer.description}
              </div>
            </Card>

            {offer.attachments?.length > 0 && (
              <Card title="Attachments">
                <List
                  dataSource={offer.attachments}
                  renderItem={(file) => (
                    <List.Item className="!px-0">
                      <List.Item.Meta
                        avatar={<FileTextOutlined className="text-lg" />}
                        title={<Text strong>{file.name}</Text>}
                        description={`${(file.size / 1024).toFixed(2)} KB`}
                      />
                      <Button
                        icon={<DownloadOutlined />}
                        onClick={() => downloadAttachment(file)}
                        type="text"
                      >
                        Download
                      </Button>
                    </List.Item>
                  )}
                />
              </Card>
            )}
          </TabPane>

          <TabPane
            tab="Candidates"
            key="2"
            disabled={offer.status !== "published"}
          >
            <Card
              title={
                <div className="flex items-center gap-2">
                  <span>Matching Profiles</span>
                  <Tag>{matchingProfiles.length}</Tag>
                </div>
              }
              extra={
                <Button
                  type="primary"
                  icon={<TeamOutlined />}
                  loading={profilesLoading}
                  onClick={handleMatchProfiles}
                >
                  Refresh Matches
                </Button>
              }
            >
              {matchingProfiles.length > 0 ? (
                <List
                  itemLayout="horizontal"
                  dataSource={matchingProfiles}
                  renderItem={(profile) => (
                    <List.Item
                      actions={[
                        <Button type="link">View Profile</Button>,
                        <Button type="primary" ghost>
                          Contact
                        </Button>,
                      ]}
                    >
                      <List.Item.Meta
                        avatar={<Avatar src={profile.avatar} size="large" />}
                        title={<Text strong>{profile.name}</Text>}
                        description={
                          <div className="space-y-2">
                            <div>
                              <Progress
                                percent={profile.matchScore}
                                size="small"
                                strokeColor="#52c41a"
                                showInfo={false}
                              />
                              <Text type="secondary">
                                Match: <Text strong>{profile.matchScore}%</Text>
                              </Text>
                            </div>
                            <div className="flex flex-wrap gap-1">
                              {profile.skills.slice(0, 5).map((skill) => (
                                <Tag key={skill}>{skill}</Tag>
                              ))}
                              {profile.skills.length > 5 && (
                                <Tag>+{profile.skills.length - 5}</Tag>
                              )}
                            </div>
                          </div>
                        }
                      />
                    </List.Item>
                  )}
                />
              ) : (
                <div className="text-center py-8">
                  <img
                    src="/empty-state.svg"
                    alt="No profiles"
                    className="h-40 mx-auto mb-4 opacity-70"
                  />
                  <Text type="secondary" className="block mb-4">
                    No matching profiles found yet.
                  </Text>
                  <Button
                    type="primary"
                    onClick={handleMatchProfiles}
                    loading={profilesLoading}
                    icon={<TeamOutlined />}
                  >
                    Find Matching Profiles
                  </Button>
                </div>
              )}
            </Card>
          </TabPane>
        </Tabs>

        {/* Edit Offer Modal */}
        <Modal
          title="Edit Offer"
          width={800}
          visible={editModalVisible}
          onOk={handleEditSubmit}
          onCancel={() => setEditModalVisible(false)}
          confirmLoading={editLoading}
          okText="Save Changes"
        >
          <Form
            form={form}
            layout="vertical"
            initialValues={{
              title: offer.title,
              description: offer.description,
              scope: offer.scope,
              duration: offer.duration,
              grade: offer.grade,
              budgetType: offer.budgetType,
              budget: offer.budget,
              skills: offer.skills,
            }}
          >
            <Form.Item
              name="title"
              label="Job Title"
              rules={[{ required: true, message: "Please enter a job title" }]}
            >
              <Input placeholder="e.g. Senior Frontend Developer" />
            </Form.Item>

            <Form.Item
              name="description"
              label="Job Description"
              rules={[
                { required: true, message: "Please enter a job description" },
              ]}
            >
              <TextArea rows={6} placeholder="Detailed job description..." />
            </Form.Item>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Form.Item
                name="scope"
                label="Project Scope"
                rules={[
                  { required: true, message: "Please select project scope" },
                ]}
              >
                <Select>
                  <Option value="one-time">One-time Mission</Option>
                  <Option value="ongoing">Ongoing Project</Option>
                </Select>
              </Form.Item>

              <Form.Item
                name="duration"
                label="Duration (weeks)"
                rules={[
                  { required: true, message: "Please enter project duration" },
                ]}
              >
                <InputNumber min={1} style={{ width: "100%" }} />
              </Form.Item>

              <Form.Item
                name="grade"
                label="Experience Level"
                rules={[
                  { required: true, message: "Please select experience level" },
                ]}
              >
                <Select>
                  <Option value="junior">Junior</Option>
                  <Option value="mid-level">Mid-Level</Option>
                  <Option value="senior">Senior</Option>
                  <Option value="expert">Expert</Option>
                </Select>
              </Form.Item>

              <Form.Item
                name="budgetType"
                label="Budget Type"
                rules={[
                  { required: true, message: "Please select budget type" },
                ]}
              >
                <Select>
                  <Option value="fixed">Fixed Price</Option>
                  <Option value="hourly">Hourly Rate</Option>
                </Select>
              </Form.Item>

              <Form.Item
                name="budget"
                label="Budget Amount"
                rules={[
                  { required: true, message: "Please enter budget amount" },
                  { type: "number", min: 1, message: "Must be positive" },
                ]}
              >
                <InputNumber
                  style={{ width: "100%" }}
                  formatter={(value) =>
                    `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                  }
                  parser={(value) => value.replace(/\$\s?|(,*)/g, "")}
                />
              </Form.Item>
            </div>

            <Form.Item
              name="skills"
              label="Required Skills"
              rules={[
                { required: true, message: "Please select at least one skill" },
              ]}
            >
              <Select
                mode="tags"
                style={{ width: "100%" }}
                placeholder="Add skills (type and press enter)"
              />
            </Form.Item>

            <Form.Item label="Attachments">
              <Upload
                fileList={fileList}
                onChange={handleFileChange}
                beforeUpload={() => false} // Prevent automatic upload
                multiple
              >
                <Button icon={<UploadOutlined />}>Upload Files</Button>
              </Upload>
            </Form.Item>
          </Form>
        </Modal>
      </div>
    </MainLayout>
  );
};

export default DetailsOffre;
