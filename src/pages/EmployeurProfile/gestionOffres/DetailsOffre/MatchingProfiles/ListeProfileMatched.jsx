import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Button,
  Tag,
  message,
  Tabs,
  List,
  Avatar,
  Card,
  Badge,
  Progress,
  Typography,
  Input,
  Select,
  Empty,
} from "antd";
import { TeamOutlined } from "@ant-design/icons";
import { getMatchingProfiles } from "../../../mockApi";

const { Text } = Typography;

const ListeProfileMatched = ({ matchingProfiles }) => {
  const { id } = useParams();

  const [profilesLoading, setProfilesLoading] = useState(false);
  const [matchingProfilesList, setMatchingProfilesList] =
    useState(matchingProfiles);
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
  return (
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
          onClick={() => handleContactProfile(profile)}
        >
          Refresh Matches
        </Button>
      }
    >
      {matchingProfilesList.length > 0 ? (
        <List
          itemLayout="horizontal"
          dataSource={matchingProfilesList}
          renderItem={(profile) => (
            <List.Item
              actions={[
                <Button type="link">View Profile</Button>,
                <Button
                  type="primary"
                  onClick={() => handleContactProfile(profile)}
                  ghost
                >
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
            icon={<TeamOutlined />}
          >
            Find Matching Profiles
          </Button>
        </div>
      )}
    </Card>
  );
};
export default ListeProfileMatched;
