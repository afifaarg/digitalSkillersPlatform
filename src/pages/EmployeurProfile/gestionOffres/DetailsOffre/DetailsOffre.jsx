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
} from "antd";
import {
  ArrowLeftOutlined,
  EditOutlined,
  FileTextOutlined,
  TeamOutlined,
  DownloadOutlined,
} from "@ant-design/icons";

import { getMatchingProfiles, getOffer } from "../../mockApi";
import MainLayout from "../../../../layout/EmployerLayout/MainLayout";

const { TabPane } = Tabs;

const DetailsOffre = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [offer, setOffer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [matchingProfiles, setMatchingProfiles] = useState([]);
  const [profilesLoading, setProfilesLoading] = useState(false);

  useEffect(() => {
    const fetchOffer = async () => {
      try {
        const data = await getOffer(id);
        setOffer(data);
      } catch (error) {
        message.error("Failed to load offer details");
        navigate("/offers");
      } finally {
        setLoading(false);
      }
    };

    fetchOffer();
  }, [id, getOffer, navigate]);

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

  if (loading || !offer) {
    return <MainLayout>Loading...</MainLayout>;
  }

  const downloadAttachment = (file) => {
    console.log("Downloading:", file);
  };

  return (
    <MainLayout>
      <div className="offer-details">
        <Button
          icon={<ArrowLeftOutlined />}
          onClick={() => navigate("/offers")}
          className="mb-4"
        >
          Back to Offers
        </Button>

        <div className="flex justify-between items-start mb-6">
          <h1 className="text-2xl font-semibold">{offer.title}</h1>
          <Space>
            <Button
              icon={<EditOutlined />}
              onClick={() => navigate(`/offers/edit/${id}`)}
            >
              Edit
            </Button>
            <Button
              type="primary"
              icon={<TeamOutlined />}
              loading={profilesLoading}
              onClick={handleMatchProfiles}
            >
              Get Matching Profiles
            </Button>
          </Space>
        </div>

        <Tabs defaultActiveKey="1">
          <TabPane tab="Overview" key="1">
            <Descriptions bordered column={2} className="mb-6">
              <Descriptions.Item label="Status">
                <Tag color={offer.status === "active" ? "green" : "orange"}>
                  {offer.status.toUpperCase()}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label="Scope">
                {offer.scope === "one-time"
                  ? "One-time Mission"
                  : "Ongoing Project"}
              </Descriptions.Item>
              <Descriptions.Item label="Duration">
                {offer.duration} weeks
              </Descriptions.Item>
              <Descriptions.Item label="Experience Level">
                <Tag color="blue">{offer.grade.toUpperCase()}</Tag>
              </Descriptions.Item>
              <Descriptions.Item label="Budget">
                {offer.budgetType === "fixed" ? "$" : "$/hour"} {offer.budget}
              </Descriptions.Item>
              <Descriptions.Item label="Created At">
                {new Date(offer.createdAt).toLocaleDateString()}
              </Descriptions.Item>
            </Descriptions>

            <Divider orientation="left">Skills Required</Divider>
            <div className="mb-6">
              {offer.skills.map((skill) => (
                <Tag key={skill} color="geekblue">
                  {skill}
                </Tag>
              ))}
            </div>

            <Divider orientation="left">Job Description</Divider>
            <div className="mb-6 whitespace-pre-line">{offer.description}</div>

            {offer.attachments?.length > 0 && (
              <>
                <Divider orientation="left">Attachments</Divider>
                <List
                  dataSource={offer.attachments}
                  renderItem={(file) => (
                    <List.Item>
                      <List.Item.Meta
                        avatar={<FileTextOutlined />}
                        title={file.name}
                        description={`${(file.size / 1024).toFixed(2)} KB`}
                      />
                      <Button
                        icon={<DownloadOutlined />}
                        onClick={() => downloadAttachment(file)}
                      >
                        Download
                      </Button>
                    </List.Item>
                  )}
                />
              </>
            )}
          </TabPane>

          <TabPane tab="Matching Profiles" key="2">
            <Card
              title={`Matching Profiles (${matchingProfiles.length})`}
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
                        <Button type="primary">Contact</Button>,
                      ]}
                    >
                      <List.Item.Meta
                        avatar={<Avatar src={profile.avatar} />}
                        title={profile.name}
                        description={
                          <>
                            <div>
                              Match Score:{" "}
                              <Tag color="green">{profile.matchScore}%</Tag>
                            </div>
                            <div>
                              {profile.skills.slice(0, 5).map((skill) => (
                                <Tag key={skill}>{skill}</Tag>
                              ))}
                            </div>
                          </>
                        }
                      />
                    </List.Item>
                  )}
                />
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500">
                    No matching profiles found yet.
                  </p>
                  <Button
                    type="primary"
                    className="mt-4"
                    onClick={handleMatchProfiles}
                    loading={profilesLoading}
                  >
                    Find Matching Profiles
                  </Button>
                </div>
              )}
            </Card>
          </TabPane>
        </Tabs>
      </div>
    </MainLayout>
  );
};

export default DetailsOffre;
