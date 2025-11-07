import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Button,
  Tag,
  message,
  Avatar,
  Card,
  Typography,
  Table,
  Empty,
  Progress,
} from "antd";
import { TeamOutlined, EyeOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import {
  getMatchingFreelancersAsync,
} from "../../../../../store/features/gestionOffres/gestionOffresThunkAction";
import { selectGetMatchingFreelancers } from "../../../../../store/features/gestionOffres/gestionOffresSlice";
import ProfileModal from "./ProfileModal";

const { Text } = Typography;

const ListeProfileMatched = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { data: matchingProfilesData = [], loading } = useSelector(selectGetMatchingFreelancers);

  const [selectedProfile, setSelectedProfile] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    if (id) handleMatchProfiles();
  }, [id]);

  const handleMatchProfiles = async () => {
    dispatch(getMatchingFreelancersAsync({ Offer: id }));
  };
  

  const handleViewProfile = (profile) => {
    setSelectedProfile(profile);
    setModalVisible(true);
  };

  // Table columns
  const columns = [
 
    {
      title: "Freelancer",
      dataIndex: "freelancer_username",
      key: "freelancer_username",
      render: (name) => <Text strong>{name}</Text>,
    },
    {
      title: "Total Match",
      dataIndex: "match_score",
      key: "match_score",
      align: "center",
      render: (score) => (
        <div style={{ width: 80 }}>
          <Progress
            percent={score}
            size="small"
            strokeColor="#52c41a"
            showInfo={false}
          />
          <Text type="secondary">{score}%</Text>
        </div>
      ),
    },
    {
      title: "Skills",
      dataIndex: "skills_match",
      key: "skills_match",
      align: "center",
      render: (val) => <Text>{val}%</Text>,
    },
    {
      title: "Experience",
      dataIndex: "experience_match",
      key: "experience_match",
      align: "center",
      render: (val) => <Text>{val}%</Text>,
    },
    {
      title: "Budget",
      dataIndex: "budget_match",
      key: "budget_match",
      align: "center",
      render: (val) => <Text>{val}%</Text>,
    },
    {
      title: "Matched",
  
      align: "center",
      render: (record) =>
        record.status == "matched" ? <Tag color="green">Matched</Tag> : <Tag color="orange">In progress</Tag>,
    },
    {
      title: "Action",
      key: "action",
      align: "center",
      render: (_, record) => (
        <Button
          type="link"
          icon={<EyeOutlined />}
          onClick={() => handleViewProfile(record)}
        >
          See Details
        </Button>
      ),
    },
  ];

  return (
    <>
      <Card
        bordered={false}
        className="shadow-sm"
        title={
          <div className="flex items-center gap-2">
            <TeamOutlined />
            <span>Matching Freelancers</span>
            <Tag color="blue">{matchingProfilesData?.length}</Tag>
          </div>
        }
        extra={
          <Button
            type="primary"
            icon={<TeamOutlined />}
            loading={loading}
            onClick={handleMatchProfiles}
          >
            Refresh
          </Button>
        }
      >
        {matchingProfilesData?.length > 0 ? (
          <Table
            rowKey="id"
            columns={columns}
            dataSource={matchingProfilesData}
            loading={loading}
            pagination={false}
            size="middle"
          />
        ) : (
          <div className="text-center py-8">
            <Empty
              description={
                <Text type="secondary">
                  No matching profiles found yet.
                </Text>
              }
            />
            <Button
              type="primary"
              onClick={handleMatchProfiles}
              loading={loading}
              icon={<TeamOutlined />}
            >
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
