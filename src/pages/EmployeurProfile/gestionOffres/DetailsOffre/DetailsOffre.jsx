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
  Spin,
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

import { getMatchingProfiles, getOffer } from "../../mockApi";
import UpdateOfferModal from "./UpdateOffre/UpdateOfferModal";
import ListeProfileMatched from "./MatchingProfiles/ListeProfileMatched";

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
      // const updatedOffer = await updateOffer(id, {
      //   ...values,
      //   attachments: fileList,
      // });
      setOffer({});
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
    return <Spin spinning={loading}>Loading...</Spin>;
  }

  const currentStatus = statusConfig[offer.status] || statusConfig.draft;

  return (
    <div className="offer-details w-full mx-auto px-4 py-6">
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
                  {offer.budgetType === "fixed" ? "$" : "$/hour"} {offer.budget}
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
          <ListeProfileMatched matchingProfiles={matchingProfiles} />
        </TabPane>
      </Tabs>

      {/* Edit Offer Modal */}
      {editModalVisible && (
        <UpdateOfferModal
          offer={offer}
          editModalVisible={editModalVisible}
          setEditModalVisible={setEditModalVisible}
        />
      )}
    </div>
  );
};

export default DetailsOffre;
