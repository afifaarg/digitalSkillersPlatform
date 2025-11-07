import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Button,
  Tag,
  message,
  Card,
  Typography,
  Table,
  Empty,
  Progress,
} from "antd";
import {
  TeamOutlined,
  EyeOutlined,
  CrownOutlined,
  LockOutlined,
} from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { selectGetMatchingFreelancers } from "../../../../../store/features/gestionOffres/gestionOffresSlice";
import ProfileModal from "./ProfileModal";
import { getMatchingFreelancersAsync } from "../../../../../store/features/gestionOffres/gestionOffresThunkAction";

const { Text } = Typography;

const ListeProfileMatched = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { data: matchingProfilesData, loading } = useSelector(
    selectGetMatchingFreelancers
  );

  const [selectedProfile, setSelectedProfile] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [visibleRows, setVisibleRows] = useState(null);
  const [hasHiddenProfiles, setHasHiddenProfiles] = useState(false);
  useEffect(() => {
    if (id) handleMatchProfiles();
    handleTokenSubscription();
  }, [id]);

  const handleTokenSubscription = () => {
    try {
      const token = localStorage.getItem("accessToken");
      if (!token) {
        setVisibleRows(1);
        return;
      }

      const payload = JSON.parse(atob(token.split(".")[1]));

      const subscriptionFeature =
        payload?.subscription?.features?.["Profile Match"];

      if (subscriptionFeature === "Unlimited") {
        setHasHiddenProfiles(false);
      } else if (typeof subscriptionFeature === "number") {
        setVisibleRows(subscriptionFeature);
        setHasHiddenProfiles(true);
      } else {
        setVisibleRows(1);
      }
    } catch (err) {
      console.error("Error decoding token:", err);
      setVisibleRows(1);
    }
  };

  const handleMatchProfiles = async () => {
    dispatch(getMatchingFreelancersAsync({ Offer: id }));
  };

  const handleViewProfile = (profile) => {
    setSelectedProfile(profile);
    setModalVisible(true);
  };

  const handleUpgradeClick = () => {
    message.info("Redirecting to upgrade page...");
    // Add your upgrade navigation logic here
  };
  const navigate = useNavigate();
  const handleNavigateToUpgrade = () => {
    navigate("/employer/plans");
  };
  // Table columns
  const columns = [
    {
      title: "Freelancer",
      dataIndex: "freelancer_username",
      key: "freelancer_username",
      render: (freelancer_username, record) =>
        record.blurred ? (
          <div className="blur-sm opacity-60 select-none font-bold">
            Mocking Text
          </div>
        ) : (
          <Text strong>{record.freelancer_username}</Text>
        ),
    },
    {
      title: "Total Match",
      dataIndex: "match_score",
      key: "match_score",
      align: "center",
      render: (match_score, record) =>
        record.blurred ? (
          <div className="blur-sm opacity-60 select-none font-bold">
            <div style={{ width: 80 }}>
              <Progress
                percent={match_score}
                size="small"
                strokeColor="#52c41a"
                showInfo={false}
              />
              <Text type="secondary">{100}%</Text>
            </div>
          </div>
        ) : (
          <div style={{ width: 80 }}>
            <Progress
              percent={match_score}
              size="small"
              strokeColor="#52c41a"
              showInfo={false}
            />
            <Text type="secondary">{match_score}%</Text>
          </div>
        ),
    },
    {
      title: "Skills",
      dataIndex: "skills_match",
      key: "skills_match",
      align: "center",
      render: (skills_match, record) =>
        record.blurred ? (
          <div className="blur-sm opacity-60 select-none font-bold">
            Mocking Text
          </div>
        ) : (
          <Text>{skills_match}%</Text>
        ),
    },
    {
      title: "Experience",
      dataIndex: "experience_match",
      key: "experience_match",
      align: "center",
      render: (experience_match, record) =>
        record.blurred ? (
          <div className="blur-sm opacity-60 select-none font-bold">
            Mocking Text
          </div>
        ) : (
          <Text>{experience_match}%</Text>
        ),
    },
    {
      title: "Budget",
      dataIndex: "budget_match",
      key: "budget_match",
      align: "center",
      render: (budget_match, record) =>
        record.blurred ? (
          <div className="blur-sm opacity-60 select-none font-bold">
            Mocking Text
          </div>
        ) : (
          <Text>{budget_match}%</Text>
        ),
    },
    {
      title: "Matched",
      align: "center",
      render: (budget_match, record) =>
        record.blurred ? (
          <div className="blur-sm opacity-60 select-none font-bold">
            <Tag color="green">Matched</Tag>
          </div>
        ) : record.status == "matched" ? (
          <Tag color="green">Matched</Tag>
        ) : (
          <Tag color="orange">In progress</Tag>
        ),
    },
    {
      title: "Action",
      key: "action",
      align: "center",
      render: (budget_match, record) =>
        record.blurred ? (
          <div className="blur-sm opacity-60 select-none font-bold">
            <Button type="link" icon={<EyeOutlined />}>
              See Details
            </Button>
          </div>
        ) : (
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

  const getAllData = () => {
    if (visibleRows === null) return matchingProfilesData;
    if (visibleRows === Infinity) return matchingProfilesData;
    // Add blurred dummy rows
    const blurredPart = Array(3)
      .fill(0)
      .map((_, i) => ({
        key: `blurred-${i}`,
        freelancer_username: "Locked Profile",
        match_score: "Upgrade your plan to view more freelancers",
        skills_match: "—",
        experience_match: "—",
        budget_match: "—",
        match: "—",
        action: "—",
        blurred: true,
      }));

    let displayedData = [...matchingProfilesData, ...blurredPart];
    return displayedData;
  };
  return (
    <>
      <Card
        bordered={false}
        className="shadow-sm"
        title={
          <div className="flex items-center gap-2">
            <TeamOutlined />
            <span>Matching Freelancers</span>
            {/* <Tag color="blue">{matchingProfilesData?.length}</Tag>
            {visibleRows !== Infinity && (
              <Tag color="orange">
                {visibleRows === 1
                  ? "Limited Plan"
                  : `${visibleRows} of ${matchingProfilesData?.length} Visible`}
              </Tag>
            )} */}
          </div>
        }
        extra={
          <div className="flex gap-2">
            {hasHiddenProfiles && (
              <Button
                type="primary"
                icon={<CrownOutlined />}
                onClick={handleNavigateToUpgrade}
              >
                Upgrade to See All
              </Button>
            )}
            <Button
              icon={<TeamOutlined />}
              loading={loading}
              onClick={handleMatchProfiles}
            >
              Refresh
            </Button>
          </div>
        }
      >
        {hasHiddenProfiles && (
          <div className="mb-4 p-3 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <LockOutlined className="text-blue-500 text-lg" />
                <div>
                  <Text strong className="text-blue-700">
                    High-Quality Matches Hidden
                  </Text>
                  <br />
                  <Text type="secondary">
                    Upgrade to our premium plan to unlock all{" "}
                    {matchingProfilesData?.length} matching profiles and find
                    the perfect freelancer.
                  </Text>
                </div>
              </div>
              <Button
                type="primary"
                icon={<CrownOutlined />}
                onClick={handleNavigateToUpgrade}
              >
                Unlock All Profiles
              </Button>
            </div>
          </div>
        )}

        {matchingProfilesData?.length > 0 ? (
          <>
            <Table
              rowKey="id"
              columns={columns}
              dataSource={getAllData()}
              loading={loading}
              pagination={false}
              size="middle"
            />

            {hasHiddenProfiles && (
              <div className="mt-4 p-4 text-center border border-dashed border-gray-300 rounded-lg bg-gray-50">
                <LockOutlined className="text-gray-400 text-2xl mb-2" />
                <div>
                  <Text strong className="block text-gray-600">
                    More Matching Profiles Available
                  </Text>
                  <Text type="secondary" className="block mb-3">
                    These profiles have high match scores but are hidden in your
                    current plan
                  </Text>
                  <Button
                    type="primary"
                    icon={<CrownOutlined />}
                    onClick={handleUpgradeClick}
                    size="small"
                  >
                    Upgrade to View All Matches
                  </Button>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-8">
            <Empty
              description={
                <Text type="secondary">No matching profiles found yet.</Text>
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
