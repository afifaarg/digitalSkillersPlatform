import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Button,
  Tag,
  message,
  List,
  Avatar,
  Card,
  Progress,
  Typography,
  Modal,
  Divider,
  Row,
  Col,
  Descriptions,
  Space,
  Empty,
} from "antd";
import {
  TeamOutlined,
  MailOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
  UserOutlined,
  CalendarOutlined,
  BookOutlined,
  StarOutlined,
  BankOutlined,
} from "@ant-design/icons";
import { getMatchingProfiles } from "../../../mockApi";

const { Text, Title } = Typography;

const ProfileModal = ({ profile, visible, onClose }) => {
  if (!profile) return null;

  return (
    <Modal
      title={
        <h3 className="text-xl font-semibold text-gray-800">
          {profile.name}'s Profile
        </h3>
      }
      visible={visible}
      onCancel={onClose}
      footer={null}
      width={700}
      centered
      className="rounded-lg">
      <div className="p-4">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row gap-6 items-center mb-6">
          <div className="relative">
            <Avatar
              size={120}
              src={profile.avatar}
              className="border-2 border-blue-100"
            />
            <div className="absolute -bottom-3 -right-3 bg-white p-1 rounded-full shadow-md">
              <Progress
                type="circle"
                width={60}
                percent={profile.matchScore}
                strokeColor={{
                  "0%": "#ff4d4f",
                  "100%": "#52c41a",
                }}
                format={(percent) => `${percent}%`}
              />
            </div>
          </div>

          <div className="flex-1">
            <h4 className="text-2xl font-medium text-gray-900 mb-1">
              {profile.name}
            </h4>
            <p className="text-lg text-gray-500 mb-3">{profile.title}</p>

            <div className="space-y-1 text-gray-700">
              <div className="flex items-center gap-2">
                <MailOutlined className="text-gray-400" />
                <span>{profile.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <PhoneOutlined className="text-gray-400" />
                <span>{profile.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <EnvironmentOutlined className="text-gray-400" />
                <span>{profile.location}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 my-4"></div>

        {/* Main Content */}
        <div className="space-y-6">
          {/* About Section */}
          <div>
            <h5 className="text-lg font-medium text-gray-800 mb-2">About</h5>
            <p className="text-gray-700">{profile.bio}</p>
          </div>

          {/* Personal Details */}
          <div>
            <h5 className="text-lg font-medium text-gray-800 mb-3">
              Personal Details
            </h5>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex gap-2">
                <span className="font-medium text-gray-700">Age:</span>
                <span>{profile.age}</span>
              </div>
              <div className="flex gap-2">
                <span className="font-medium text-gray-700">Gender:</span>
                <span>{profile.gender}</span>
              </div>
              <div className="flex gap-2">
                <span className="font-medium text-gray-700">Nationality:</span>
                <span>{profile.nationality}</span>
              </div>
              <div className="flex gap-2">
                <span className="font-medium text-gray-700">Languages:</span>
                <span>{profile.languages.join(", ")}</span>
              </div>
            </div>
          </div>

          {/* Education */}
          <div>
            <h5 className="text-lg font-medium text-gray-800 mb-3">
              Education
            </h5>
            <div className="space-y-4">
              {profile.education.map((edu, index) => (
                <div key={index} className="border-l-4 border-blue-200 pl-4">
                  <h6 className="font-medium text-gray-900">{edu.degree}</h6>
                  <p className="text-gray-700">{edu.institution}</p>
                  <p className="text-sm text-gray-500">
                    {edu.startYear} - {edu.endYear || "Present"}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div>
            <h5 className="text-lg font-medium text-gray-800 mb-3">
              Experience
            </h5>
            <div className="space-y-4">
              {profile.experience.map((exp, index) => (
                <div key={index} className="border-l-4 border-blue-200 pl-4">
                  <h6 className="font-medium text-gray-900">{exp.position}</h6>
                  <p className="text-gray-700">{exp.company}</p>
                  <p className="text-sm text-gray-500">
                    {exp.startDate} - {exp.endDate || "Present"}
                  </p>
                  {exp.description && (
                    <p className="text-gray-600 mt-1">{exp.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div>
            <h5 className="text-lg font-medium text-gray-800 mb-3">Skills</h5>
            <div className="flex flex-wrap gap-2">
              {profile.skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

const ListeProfileMatched = ({ matchingProfiles }) => {
  const { id } = useParams();
  const [profilesLoading, setProfilesLoading] = useState(false);
  const [matchingProfilesList, setMatchingProfilesList] =
    useState(matchingProfiles);
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  const handleMatchProfiles = async () => {
    setProfilesLoading(true);
    try {
      const profiles = await getMatchingProfiles(id);
      setMatchingProfilesList(profiles);
      message.success(`Found ${profiles.length} matching profiles`);
    } catch (error) {
      message.error("Failed to match profiles");
    } finally {
      setProfilesLoading(false);
    }
  };

  const navigate = useNavigate();
  const handleContactProfile = (profile) => {
    navigate("/contractWorkSpaceEmployeur");
  };

  const handleViewProfile = (profile) => {
    setSelectedProfile({
      ...profile,
      // Adding mock CV data for demonstration
      title: "Senior Software Engineer",
      email: "john.doe@example.com",
      phone: "+1 (555) 123-4567",
      location: "San Francisco, CA",
      bio: "Experienced software engineer with 5+ years of experience in building scalable web applications. Specialized in React, Node.js, and cloud technologies.",
      age: 32,
      gender: "Male",
      nationality: "American",
      languages: ["English", "Spanish"],
      education: [
        {
          degree: "Master of Computer Science",
          institution: "Stanford University",
          startYear: "2012",
          endYear: "2014",
        },
        {
          degree: "Bachelor of Science in Software Engineering",
          institution: "University of California",
          startYear: "2008",
          endYear: "2012",
        },
      ],
      experience: [
        {
          position: "Senior Software Engineer",
          company: "Tech Corp Inc.",
          startDate: "2019",
          endDate: "Present",
          description:
            "Leading a team of 5 developers to build enterprise SaaS solutions.",
        },
        {
          position: "Software Engineer",
          company: "Web Solutions LLC",
          startDate: "2016",
          endDate: "2019",
          description:
            "Developed and maintained multiple client-facing web applications.",
        },
      ],
    });
    setModalVisible(true);
  };

  return (
    <>
      <Card
        title={
          <div className="flex items-center gap-2">
            <span>Matching Profiles</span>
            <Tag>{matchingProfilesList.length}</Tag>
          </div>
        }
        extra={
          <Button
            type="primary"
            icon={<TeamOutlined />}
            loading={profilesLoading}
            onClick={handleMatchProfiles}>
            Refresh Matches
          </Button>
        }>
        {matchingProfilesList.length > 0 ? (
          <List
            itemLayout="horizontal"
            dataSource={matchingProfilesList}
            renderItem={(profile) => (
              <List.Item
                actions={[
                  <Button
                    type="link"
                    onClick={() => handleViewProfile(profile)}>
                    View Profile
                  </Button>,
                  <Button
                    type="primary"
                    onClick={() => handleContactProfile(profile)}
                    ghost>
                    Contact
                  </Button>,
                ]}>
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
            <Empty
              description={
                <Text type="secondary" className="block mb-4">
                  No matching profiles found yet.
                </Text>
              }
            />

            <Button
              type="primary"
              onClick={handleMatchProfiles}
              loading={profilesLoading}
              icon={<TeamOutlined />}>
              Find Matching Profiles
            </Button>
          </div>
        )}
      </Card>

      <ProfileModal
        profile={selectedProfile}
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
      />
    </>
  );
};

export default ListeProfileMatched;
