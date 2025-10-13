import { useEffect, useState } from "react";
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
  Empty,
} from "antd";
import {
  TeamOutlined,

} from "@ant-design/icons";
import { getMatchingProfiles } from "../../../mockApi";
import ProfileModal from "./ProfileModal";
import { useDispatch, useSelector } from "react-redux";
import { getMatchingFreelancersAsync } from "../../../../../store/features/gestionOffres/gestionOffresThunkAction";
import { selectGetMatchingFreelancers } from "../../../../../store/features/gestionOffres/gestionOffresSlice";

const { Text, Title } = Typography;


const ListeProfileMatched = ({ matchingProfiles }) => {
  const { id } = useParams();
  const [profilesLoading, setProfilesLoading] = useState(false);
  const [matchingProfilesList, setMatchingProfilesList] =
    useState(matchingProfiles);
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const dispatch = useDispatch();
  const {data: matchingProfilesData, loading: matchingProfilesLoading, isError: matchingProfilesError} = useSelector(selectGetMatchingFreelancers)

  useEffect(() => {
    handleMatchProfiles();
  }, [id]);
  const handleMatchProfiles = async () => {
   const payload = {Offer : id }
    dispatch(getMatchingFreelancersAsync(payload));
  };
  console.log("matchingProfilesList", matchingProfilesData);
  const navigate = useNavigate();
  const handleContactProfile = (profile) => {
    navigate("/contractWorkSpaceEmployeur");
  };

  const handleViewProfile = (profile) => {
    setSelectedProfile(profile);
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
        {matchingProfilesData?.length > 0 ? (
          <List
            itemLayout="horizontal"
            dataSource={matchingProfilesData}
            renderItem={(profile) => (
              <List.Item
                actions={[
                  <Button
                    type="link"
                    onClick={() => handleViewProfile(profile)}>
                    View Profile
                  </Button>,
                  // <Button
                  //   type="success"
                  //   onClick={() => handleContactProfile(profile)}
                  //   ghost>
                  //   Accept & Contact
                  // </Button>,
                  // <Button
                  //   type="danger"
                  //   onClick={() => handleContactProfile(profile)}
                  //   ghost>
                  //   Refuse
                  // </Button>
                ]}>
                <List.Item.Meta
                  avatar={<Avatar src={profile.avatar} size="large" />}
                  title={<Text strong>{profile.freelancer_username}</Text>}
                  description={
                    <div className="space-y-2">
                      <div>
                        <Progress
                          percent={profile.match_score}
                          size="small"
                          strokeColor="#52c41a"
                          showInfo={false}
                        />
                        <Text type="bold">
                          Total Match: <Text strong>{profile.match_score}%</Text>
                        </Text>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        <Text type="secondary">
                          Skill Match: <Text strong>{profile.skills_match}%</Text>
                        </Text>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        <Text type="secondary">
                          Experience Match: <Text strong>{profile.experience_match}%</Text>
                        </Text>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        <Text type="secondary">
                          Skill Match: <Text strong>{profile.budget_match}%</Text>
                        </Text>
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
