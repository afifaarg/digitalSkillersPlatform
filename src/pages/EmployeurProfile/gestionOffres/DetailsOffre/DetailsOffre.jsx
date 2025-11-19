// pages/OfferDetails.jsx
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Button,
  Descriptions,
  Tag,
  Space,
  Card,
  Badge,
  Tabs,
  List,
  Typography,
  Dropdown,
  Menu,
  Spin,
  Row,
  Col,
  Statistic,
  Tooltip,
  Popconfirm,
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
  DollarOutlined,
  CalendarOutlined,
  CodeOutlined,
  GlobalOutlined,
  InfoCircleFilled,
} from "@ant-design/icons";

import { getMatchingProfiles } from "../../mockApi";
import UpdateOfferModal from "./UpdateOffre/UpdateOfferModal";
import ListeProfileMatched from "./MatchingProfiles/ListeProfileMatched";
import { useDispatch, useSelector } from "react-redux";
import {
  getOffersDetailsAsync,
  updateOfferAsync,
} from "../../../../store/features/gestionOffres/gestionOffresThunkAction";
import { selectDetailsOffer } from "../../../../store/features/gestionOffres/gestionOffresSlice";
import ResultModal from "../../../../components/ResultModal";

const { TabPane } = Tabs;
const { Text, Title } = Typography;

const statusConfig = {
  draft: {
    color: "gray",
    icon: <ClockCircleOutlined />,
    text: "Draft",
  },
  published: {
    color: "green",
    icon: <CheckCircleOutlined />,
    text: "Published",
  },
  inprogress: {
    color: "orange",
    icon: <ClockCircleOutlined />,
    text: "In Progress",
  },

  active: {
    color: "green",
    icon: <CheckCircleOutlined />,
    text: "Active",
  },
};

const workPreferenceConfig = {
  remote: { color: "blue", icon: "🌐", label: "Remote" },
  onsite: { color: "green", icon: "🏢", label: "On-site" },
  hybrid: { color: "orange", icon: "⚡", label: "Hybrid" },
};

const experienceLevelConfig = {
  "entry-level": { color: "green", label: "Entry Level" },
  intermediate: { color: "orange", label: "Intermediate" },
  expert: { color: "red", label: "Expert" },
};

const projectTypeConfig = {
  "short-term": { color: "blue", label: "Short Term" },
  "long-term": { color: "purple", label: "Long Term" },
  "one-time": { color: "cyan", label: "One-time Mission" },
};

const DetailsOffre = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const {
    data: offer,
    loading: detailsLoading,
    isError,
  } = useSelector(selectDetailsOffer);
  const [matchingProfiles, setMatchingProfiles] = useState([]);
  const [profilesLoading, setProfilesLoading] = useState(false);
  const [editModalVisible, setEditModalVisible] = useState(false);

  useEffect(() => {
    dispatch(getOffersDetailsAsync(id));
  }, [id, dispatch]);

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

  const handleStatusChange = () => {
    const updatedOffer = { ...offer, status: "published" };
    dispatch(updateOfferAsync(updatedOffer, handleResponse));
  };
  const handleMakeItPostulable = (valuePostulable) => {
    const updatedOffer = {
      ...offer,
      postulable: valuePostulable,
    };
    dispatch(updateOfferAsync(updatedOffer, handleResponse));
  };
  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState("");
  const [modalMessage, setModalMessage] = useState("");

  const handleResponse = (isError, error) => {
    if (isError) {
      showModal(
        "error",
        error || "Error occurred. Please check your information."
      );
    } else {
      showModal("success", "Operation completed successfully!");
    }
  };

  const showModal = (type, message) => {
    setModalType(type);
    setModalMessage(message);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setEditModalVisible(false);
    dispatch(getOffersDetailsAsync(offer?.id));
  };

  const downloadAttachment = (file) => {
    console.log("Downloading:", file);
  };

  const statusMenu = (
    <Menu onClick={({ key }) => handleStatusChange(key)}>
      {/* <Menu.Item key="draft" icon={<ClockCircleOutlined />}>
        Mark as Draft
      </Menu.Item> */}
      <Menu.Item key="active" icon={<CheckCircleOutlined />}>
        Publish Offer
      </Menu.Item>
      {/* <Menu.Item key="closed" icon={<CloseCircleOutlined />} danger>
        Close Offer
      </Menu.Item> */}
    </Menu>
  );

  if (detailsLoading || !offer) {
    return (
      <div className="flex justify-center items-center min-h-96">
        <Spin size="large" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center py-12">
        <Text type="danger">Failed to load offer details</Text>
        <br />
        <Button onClick={() => navigate("/offers")} className="mt-4">
          Back to Offers
        </Button>
      </div>
    );
  }

  const currentStatus =
    offer.status == "draft"
      ? statusConfig.draft
      : offer.status == "published"
      ? statusConfig.published
      : statusConfig.inprogress;
  const experienceLevel =
    experienceLevelConfig[offer.experience_level] ||
    experienceLevelConfig["entry-level"];
  const projectType =
    projectTypeConfig[offer.project_type] || projectTypeConfig["short-term"];

  return (
    <div className="offer-details w-full mx-auto px-4 py-6 max-w-6xl">
      {/* Header Section */}
      <div className="mb-6">
        <Button
          icon={<ArrowLeftOutlined />}
          onClick={() => navigate("/offers")}
          className="mb-4"
          type="text">
          Back to Offers
        </Button>

        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <Tag color={currentStatus.color} icon={currentStatus.icon}>
                <Text
                  className="font-medium capitalize"
                  style={{ color: currentStatus.color }}>
                  {currentStatus.text}
                </Text>
              </Tag>
              <Tag color="blue" icon={<InfoCircleFilled />}>
                {offer?.postulable ? "Applicable" : "Non-Applicable"}
              </Tag>
              {offer.status == "draft" && (
                <Dropdown overlay={statusMenu} trigger={["click"]}>
                  <Button
                    type="text"
                    size="small"
                    icon={<EllipsisOutlined />}
                  />
                </Dropdown>
              )}
            </div>
            <Title level={1} className="!mb-2 !text-3xl">
              {offer.title}
            </Title>
            <div className="flex items-center gap-4 text-gray-600">
              <div className="flex items-center gap-1">
                <CalendarOutlined />
                <Text>
                  Posted {new Date(offer.created_at).toLocaleDateString()}
                </Text>
              </div>
              <div className="flex items-center gap-1">
                <CodeOutlined />
                <Text className="capitalize">{offer.job_category}</Text>
              </div>
            </div>
          </div>

          <Space size="middle">
            <Tooltip
              title={
                offer.postulable
                  ? "Make Offer non-Applicable!"
                  : "Make Offer Applicable"
              }>
              <Popconfirm
                title={
                  offer.postulable
                    ? "Make Offer non-Applicable!"
                    : "Make Offer Applicable"
                }
                description={`Are you sure you want to make this offer ${
                  offer.postulable ? "non-applicable" : "applicable"
                }?`}
                onConfirm={() => handleMakeItPostulable(!offer.postulable)}
                okText="Yes"
                cancelText="No">
                <Button
                  icon={<CheckCircleOutlined />}
                  size="large"
                  type="primary"
                  className="bg-green-600 hover:bg-green-700 border-green-600">
                  {offer.postulable
                    ? "Make Offer non-Applicable!"
                    : "Make Offer Applicable"}
                </Button>
              </Popconfirm>
            </Tooltip>
            <Tooltip
              title={
                offer.status !== "draft"
                  ? "Only draft offers can be edited"
                  : ""
              }>
              <Button
                icon={<EditOutlined />}
                onClick={() => setEditModalVisible(true)}
                disabled={offer.status !== "draft"}
                size="large">
                Edit Offer
              </Button>
            </Tooltip>
            <Tooltip
              title={
                offer.status !== "draft"
                  ? "Only draft offers can be edited"
                  : ""
              }>
              <Button
                icon={<EditOutlined />}
                onClick={() => setEditModalVisible(true)}
                disabled={offer.status !== "draft"}
                size="large">
                Edit Offer
              </Button>
            </Tooltip>
            <Tooltip
              title={
                offer.status == "draft"
                  ? "Activate the offer to find candidates"
                  : ""
              }>
              <Button
                type="primary"
                icon={<TeamOutlined />}
                loading={profilesLoading}
                onClick={handleMatchProfiles}
                disabled={offer.status !== "published"}
                size="large">
                Find Candidates
              </Button>
            </Tooltip>
          </Space>
        </div>
      </div>

      {/* Key Metrics */}
      <Row gutter={[16, 16]} className="mb-6">
        <Col xs={24} sm={8}>
          <Card className="text-center h-full">
            <Statistic
              title="Budget Range"
              value={offer.budget_min}
              suffix={`- $${offer.budget_max}`}
              prefix={<DollarOutlined />}
              valueStyle={{ color: "#3f8600" }}
            />
            <Text type="secondary" className="text-sm">
              {offer.hourly_rate ? "Hourly Rate" : "Fixed Price"}
            </Text>
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card className="text-center h-full">
            <Statistic
              title="Experience Level"
              value={experienceLevel.label}
              valueStyle={{
                color:
                  experienceLevel.color === "green"
                    ? "#3f8600"
                    : experienceLevel.color === "orange"
                    ? "#fa8c16"
                    : "#cf1322",
                fontSize: "18px",
              }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card className="text-center h-full">
            <Statistic
              title="Project Type"
              value={projectType.label}
              valueStyle={{ fontSize: "18px" }}
            />
          </Card>
        </Col>
      </Row>

      <Tabs defaultActiveKey="1" className="custom-tabs" size="large">
        {/* Overview Tab */}
        <TabPane tab="Overview" key="1">
          <Row gutter={[24, 24]}>
            <Col xs={24} lg={16}>
              <Card title="Job Description" className="h-full">
                <div className="prose max-w-none">
                  <Text className="text-gray-800 leading-7">
                    {offer.description}
                  </Text>
                </div>
              </Card>
            </Col>

            <Col xs={24} lg={8}>
              <Card title="Project Details" className="h-full">
                <Descriptions column={1} size="small" className="mt-4">
                  <Descriptions.Item label="Project Type">
                    <Tag color={projectType.color} icon={<CodeOutlined />}>
                      {projectType.label}
                    </Tag>
                  </Descriptions.Item>
                  <Descriptions.Item label="Experience Level">
                    <Tag color={experienceLevel.color}>
                      {experienceLevel.label}
                    </Tag>
                  </Descriptions.Item>
                  <Descriptions.Item label="Budget Type">
                    <Tag color={offer.hourly_rate ? "blue" : "purple"}>
                      {offer.hourly_rate ? "Hourly Rate" : "Fixed Price"}
                    </Tag>
                  </Descriptions.Item>
                  <Descriptions.Item label="Budget Range">
                    <Text strong className="text-lg">
                      ${offer.budget_min} - ${offer.budget_max}
                    </Text>
                  </Descriptions.Item>
                  {offer.work_preference &&
                    offer.work_preference.length > 0 && (
                      <Descriptions.Item label="Work Preference">
                        <Space direction="vertical" size="small">
                          {offer.work_preference.map((pref) => {
                            const config = workPreferenceConfig[pref];
                            return config ? (
                              <Tag key={pref} color={config.color}>
                                {config.icon} {config.label}
                              </Tag>
                            ) : null;
                          })}
                        </Space>
                      </Descriptions.Item>
                    )}
                </Descriptions>
              </Card>
            </Col>
          </Row>

          {/* Skills Section */}
          <Card title="Required Skills" className="mt-6">
            <div className="flex flex-wrap gap-3">
              {offer.required_skills.map((skill, index) => (
                <Tag
                  key={skill}
                  color="blue"
                  className="py-2 px-4 text-sm font-medium rounded-full">
                  {skill}
                </Tag>
              ))}
            </div>
          </Card>

          {/* Languages Section */}
          {offer.required_languages && offer.required_languages.length > 0 && (
            <Card title="Required Languages" className="mt-6">
              <div className="flex flex-wrap gap-3">
                {offer.required_languages.map((language) => (
                  <Tag
                    key={language}
                    color="green"
                    className="py-2 px-4 text-sm font-medium rounded-full">
                    <GlobalOutlined /> {language}
                  </Tag>
                ))}
              </div>
            </Card>
          )}

          {/* Attachments Section */}
          {offer.attachments?.length > 0 && (
            <Card title="Attachments" className="mt-6">
              <List
                dataSource={offer.attachments}
                renderItem={(file) => (
                  <List.Item className="!px-0 hover:bg-gray-50 rounded-lg p-2">
                    <List.Item.Meta
                      avatar={
                        <FileTextOutlined className="text-xl text-blue-500" />
                      }
                      title={
                        <Text strong className="text-base">
                          {file.name}
                        </Text>
                      }
                      description={`${(file.size / 1024).toFixed(2)} KB`}
                    />
                    <Button
                      icon={<DownloadOutlined />}
                      onClick={() => downloadAttachment(file)}
                      type="text"
                      className="text-blue-500">
                      Download
                    </Button>
                  </List.Item>
                )}
              />
            </Card>
          )}
        </TabPane>

        {/* Candidates Tab */}
        <TabPane
          tab={
            <span>
              <TeamOutlined />
              Candidates{" "}
              {matchingProfiles.length > 0 && `(${matchingProfiles.length})`}
            </span>
          }
          key="2"
          disabled={offer.status === "draft"}>
          <ListeProfileMatched matchingProfiles={matchingProfiles} />
        </TabPane>

        {offer.postulable && (
          <TabPane
            tab={
              <span>
                <TeamOutlined />
                Applicants{" "}
              </span>
            }
            key="3"
            disabled={offer.status === "draft"}>
            <ListeProfileMatched matchingProfiles={matchingProfiles} />
          </TabPane>
        )}
      </Tabs>

      {/* Edit Offer Modal */}
      <UpdateOfferModal
        offer={offer}
        editModalVisible={editModalVisible}
        setEditModalVisible={setEditModalVisible}
      />
      {modalVisible && (
        <ResultModal
          modalVisible={modalVisible}
          modalMessage={modalMessage}
          closeModal={closeModal}
          setModalVisible={setModalVisible}
          modalType={modalType}
        />
      )}
    </div>
  );
};

export default DetailsOffre;
