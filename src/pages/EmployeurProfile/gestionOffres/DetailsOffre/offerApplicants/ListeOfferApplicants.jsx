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
  Badge,
} from "antd";
import {
  TeamOutlined,
  EyeOutlined,
  CrownOutlined,
  LockOutlined,
  FileTextOutlined,
  DownloadOutlined,
} from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import {
  selectGetMatchingFreelancers,
  selectListApplicantOffer,
} from "../../../../../store/features/gestionOffres/gestionOffresSlice";
import ProfileModal from "./ApplicantModal";
import {
  getListOfferApplicationsAsync,
  getMatchingFreelancersAsync,
} from "../../../../../store/features/gestionOffres/gestionOffresThunkAction";
import ApplicantModal from "./ApplicantModal";

const { Text, Title } = Typography;

const ListeOfferApplicants = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { data: applicationsData, loading } = useSelector(
    selectListApplicantOffer
  );

  const [selectedProfile, setSelectedProfile] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [visibleRows, setVisibleRows] = useState(null);
  const [hasHiddenProfiles, setHasHiddenProfiles] = useState(false);

  useEffect(() => {
    if (id) handleGetApplications();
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

  const handleGetApplications = async () => {
    dispatch(getListOfferApplicationsAsync({ Offer: id }));
  };

  const handleViewProfile = (application) => {
    setSelectedProfile(application);
    setModalVisible(true);
  };

  const handleDownloadCV = (cvUrl, freelancerName) => {
    const link = document.createElement("a");
    link.href = cvUrl;
    link.download = `CV_${freelancerName || "applicant"}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getStatusColor = (status) => {
    const colors = {
      applied: "blue",
      reviewed: "orange",
      interviewed: "purple",
      rejected: "red",
      accepted: "green",
    };
    return colors[status] || "default";
  };

  const getStatusText = (status) => {
    const statusMap = {
      applied: "Applied",
      reviewed: "Under Review",
      interviewed: "Interview",
      rejected: "Rejected",
      accepted: "Accepted",
    };
    return statusMap[status] || status;
  };

  const navigate = useNavigate();
  const handleNavigateToUpgrade = () => {
    navigate("/employer/plans");
  };

  // Table columns for applicants
  const columns = [
    {
      title: "Freelancer",
      dataIndex: "freelancer",
      key: "freelancer",
      render: (freelancer, record) =>
        record.blurred ? (
          <div className="blur-sm opacity-60 select-none font-bold">
            Mocking Text
          </div>
        ) : (
          <div>
            <Text strong>Freelancer #{record.freelancer}</Text>
          </div>
        ),
    },
    {
      title: "Application Date",
      dataIndex: "application_date",
      key: "application_date",
      render: (date, record) =>
        record.blurred ? (
          <div className="blur-sm opacity-60 select-none font-bold">
            Mocking Date
          </div>
        ) : (
          <Text>{new Date(date).toLocaleDateString()}</Text>
        ),
    },

    {
      title: "CV",
      dataIndex: "cv_file",
      key: "cv_file",
      align: "center",
      render: (cv_file, record) =>
        record.blurred ? (
          <div className="blur-sm opacity-60 select-none font-bold">
            <FileTextOutlined />
          </div>
        ) : cv_file ? (
          <Button
            type="link"
            icon={<DownloadOutlined />}
            onClick={() =>
              handleDownloadCV(cv_file, `Freelancer_${record.freelancer}`)
            }
          >
            Download CV
          </Button>
        ) : (
          <Text type="secondary">No CV</Text>
        ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      align: "center",
      render: (status, record) =>
        record.blurred ? (
          <div className="blur-sm opacity-60 select-none font-bold">
            <Tag color="default">Status</Tag>
          </div>
        ) : (
          <Badge status={getStatusColor(status)} text={getStatusText(status)} />
        ),
    },
    {
      title: "Action",
      key: "action",
      align: "center",
      render: (_, record) =>
        record.blurred ? (
          <div className="blur-sm opacity-60 select-none font-bold">
            <Button type="link" icon={<EyeOutlined />}>
              View Profile
            </Button>
          </div>
        ) : (
          <Button
            type="link"
            icon={<EyeOutlined />}
            onClick={() => handleViewProfile(record)}
          >
            View Profile
          </Button>
        ),
    },
  ];

  const getAllData = () => {
    if (!applicationsData) return [];
    if (visibleRows === null) return applicationsData;
    if (visibleRows === Infinity) return applicationsData;

    // Add blurred dummy rows for limited plans
    const blurredPart = Array(3)
      .fill(0)
      .map((_, i) => ({
        key: `blurred-${i}`,
        freelancer: "Locked",
        application_date: "2025-01-01",
        cover_letter: "Upgrade your plan to view more applicants",
        cv_file: null,
        status: "applied",
        blurred: true,
      }));

    let displayedData = [...applicationsData, ...blurredPart];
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
            <span>Job Applications</span>
            <Tag color="blue">{applicationsData?.length || 0}</Tag>
            {hasHiddenProfiles && (
              <Tag color="orange">
                {visibleRows === 1
                  ? "Limited Plan"
                  : `${visibleRows} of ${applicationsData?.length} Visible`}
              </Tag>
            )}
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
              onClick={handleGetApplications}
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
                    Applications Hidden
                  </Text>
                  <br />
                  <Text type="secondary">
                    Upgrade to our premium plan to unlock all{" "}
                    {applicationsData?.length} applications and find the perfect
                    candidate.
                  </Text>
                </div>
              </div>
              <Button
                type="primary"
                icon={<CrownOutlined />}
                onClick={handleNavigateToUpgrade}
              >
                Unlock All Applications
              </Button>
            </div>
          </div>
        )}

        {applicationsData?.length > 0 ? (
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
                    More Applications Available
                  </Text>
                  <Text type="secondary" className="block mb-3">
                    These applications are hidden in your current plan
                  </Text>
                  <Button
                    type="primary"
                    icon={<CrownOutlined />}
                    onClick={handleNavigateToUpgrade}
                    size="small"
                  >
                    Upgrade to View All Applications
                  </Button>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-8">
            <Empty
              description={
                <Text type="secondary">No applications received yet.</Text>
              }
            />
            <Button
              type="primary"
              onClick={handleGetApplications}
              loading={loading}
              icon={<TeamOutlined />}
            >
              Refresh Applications
            </Button>
          </div>
        )}
      </Card>

      <ApplicantModal
        profile={selectedProfile}
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
      />
    </>
  );
};

export default ListeOfferApplicants;
