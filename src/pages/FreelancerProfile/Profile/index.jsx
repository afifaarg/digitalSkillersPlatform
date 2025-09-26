import { useEffect, useState } from "react";
import {
  Avatar,
  Button,
  Card,
  Col,
  Row,
  Space,
  Tag,
  Typography,
  Tabs,
  Badge,
  Spin,
  Rate,
  Progress,
  message,
} from "antd";
import {
  EditOutlined,
  UserOutlined,
  BookOutlined,
  FolderOutlined,
  BulbOutlined,
  EnvironmentOutlined,
  DollarOutlined,
  ClockCircleOutlined,
  SafetyCertificateOutlined,
} from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import {
  profileFreelancerAsync,
  updateProfileFreelancerAsync,
} from "../../../store/features/gestionUtilisateurs/gestionUsersThunkAction";
import { selectFreelancerProfile } from "../../../store/features/gestionUtilisateurs/gestionUsersSlice";

import ExperienceEditModal from "./Modals/ExperienceEditModal";
import CertificationEditModal from "./Modals/CertificationEditModal";
import ProfileEditModal from "./Modals/ProfileEditModal";
import Education from "./Education";
import useToken from "../../../customHooks/useToken";
import Experience from "./Experience";
import Certifications from "./Certifications";

const { Title, Text, Paragraph } = Typography;
const { TabPane } = Tabs;

const FreelancerProfile = () => {
  const dispatch = useDispatch();
  const { getIdUser , getUserId} = useToken();
  const {
    isError,
    loading,
    data: profileData,
  } = useSelector(selectFreelancerProfile);

  // Modal states
  const [modals, setModals] = useState({
    profile: false,
    education: false,
    experience: false,
    certification: false,
  });

  // Editing states
  const [editingItem, setEditingItem] = useState(null);

  useEffect(() => {
    if (getIdUser()) {
      dispatch(profileFreelancerAsync(getIdUser()));
    }
  }, []);

  // Modal handlers
  const openModal = (modalName, item = null) => {
    setEditingItem(item);
    setModals((prev) => ({ ...prev, [modalName]: true }));
  };

  const closeModal = (modalName) => {
    setModals((prev) => ({ ...prev, [modalName]: false }));
    setEditingItem(null);
  };

  // Update handlers
  const handleProfileUpdate = (values) => {
    const payload = {
      id: getIdUser(),
      user_profile: {
        id: getUserId(),
        first_name: values.user_profile.first_name,
        last_name: values.user_profile.last_name,
        email: values.user_profile.email,
        phone: values.user_profile.phone,
      },
      ...values
    };

    dispatch(
      updateProfileFreelancerAsync(payload, handleResponse)
    );
  };

  const handleResponse = (isError) => {
    if (isError) {
      closeModal("profile");
      message.error("Erreur");
    } else {
      message.success("Profil mis à jour avec succès");
    }
  };

  
  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "50vh",
        }}>
        <Spin size="large" />
      </div>
    );
  }

  if (isError || !profileData) {
    return (
      <div style={{ textAlign: "center", padding: "50px" }}>
        <Text type="danger">Erreur lors du chargement du profil</Text>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "24px 16px" }}>
      {/* Header Section */}
      <Card
        bordered={false}
        style={{
          marginBottom: 24,
          borderRadius: 12,
          border: "1px solid #f0f0f0",
        }}
        bodyStyle={{ padding: "32px" }}>
        <Row gutter={[32, 32]} align="middle">
          <Col xs={24} sm={8} style={{ textAlign: "center" }}>
            <Badge
              count={
                <EditOutlined style={{ color: "#fff", fontSize: "12px" }} />
              }
              offset={[-10, 10]}>
              <Avatar
                size={120}
                icon={<UserOutlined />}
                style={{
                  backgroundColor: "#1890ff",
                  fontSize: "48px",
                }}>
                {profileData.user_profile?.username?.charAt(0).toUpperCase()}
              </Avatar>
            </Badge>
            <div style={{ marginTop: 16 }}>
              <Rate disabled defaultValue={4.5} allowHalf />
              <Text
                style={{
                  display: "block",
                  marginTop: 8,
                  color: "rgba(0,0,0,0.45)",
                }}>
                12 avis clients
              </Text>
            </div>
          </Col>

          <Col xs={24} sm={16}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                marginBottom: 16,
              }}>
              <div>
                <Title level={2} style={{ marginBottom: 8 }}>
                  {profileData?.user_profile?.username}
                </Title>
                <Title level={4} type="secondary" style={{ marginTop: 0 }}>
                  {profileData.job_title}
                </Title>
              </div>

              <Button
                type="primary"
                icon={<EditOutlined />}
                onClick={() => openModal("profile")}
                style={{ borderRadius: 6 }}>
                Modifier le profil
              </Button>
            </div>

            <Space size={[8, 8]} wrap style={{ marginBottom: 16 }}>
              <Tag icon={<EnvironmentOutlined />} color="blue">
                {profileData.location}
              </Tag>
              <Tag icon={<DollarOutlined />} color="green">
                ${profileData.hourly_rate}/h
              </Tag>
              <Tag icon={<ClockCircleOutlined />} color="orange">
                {profileData.experience_level}
              </Tag>
            </Space>

            <Paragraph style={{ fontSize: 16, margin: 0 }}>
              {profileData.summary || "Aucune description fournie"}
            </Paragraph>
          </Col>
        </Row>
      </Card>

      {/* Main Content Tabs */}
      <Tabs defaultActiveKey="overview" size="large">
        <TabPane
          tab={
            <span>
              <BulbOutlined />
              Aperçu
            </span>
          }
          key="overview">
          <Row gutter={[24, 24]}>
            {/* Skills Section */}
            <Col xs={24} lg={12}>
              <Card
                title="Compétences"
                extra={
                  <Button
                    type="text"
                    icon={<EditOutlined />}
                    onClick={() => openModal("profile")}
                  />
                }
                style={{ borderRadius: 8 }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {profileData.skills?.map((skill, index) => (
                    <Tag
                      key={index}
                      color="blue"
                      style={{ padding: "4px 12px", borderRadius: 16 }}>
                      {skill}
                    </Tag>
                  ))}
                </div>
              </Card>
            </Col>

            {/* Languages Section */}
            <Col xs={24} lg={12}>
              <Card title="Langues" style={{ borderRadius: 8 }}>
                {profileData.languages?.map((lang) => (
                  <div key={lang} style={{ marginBottom: 16 }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: 4,
                      }}>
                      <Text strong style={{ textTransform: "capitalize" }}>
                        {lang}
                      </Text>
                      <Text type="secondary">80%</Text>
                    </div>
                    <Progress percent={80} showInfo={false} size="small" />
                  </div>
                ))}
              </Card>
            </Col>

            {/* Work Preferences */}
            <Col xs={24}>
              <Card title="Préférences de travail" style={{ borderRadius: 8 }}>
                <Row gutter={[16, 16]}>
                  <Col xs={24} sm={12}>
                    <Text strong>Type de travail préféré: </Text>
                    <br />
                    {profileData.work_preference?.map((pref) => (
                      <Tag key={pref} color="green" style={{ marginTop: 8 }}>
                        {pref}
                      </Tag>
                    ))}
                  </Col>
                  <Col xs={24} sm={12}>
                    <Text strong>Durée de projet préférée: </Text>
                    <br />
                    {profileData.preferred_projects?.map((project) => (
                      <Tag
                        key={project}
                        color="orange"
                        style={{ marginTop: 8 }}>
                        {project}
                      </Tag>
                    ))}
                  </Col>
                </Row>
              </Card>
            </Col>
          </Row>
        </TabPane>

        <TabPane
          tab={
            <span>
              <FolderOutlined />
              Expérience
            </span>
          }
          key="experience">
          <Experience />
        </TabPane>

        <TabPane
          tab={
            <span>
              <BookOutlined />
              Formation
            </span>
          }
          key="education">
          <Education />
        </TabPane>

        <TabPane
          tab={
            <span>
              <SafetyCertificateOutlined />
              Certifications
            </span>
          }
          key="certifications">
          <Certifications />
        </TabPane>
      </Tabs>

      {/* Modal Components */}

      <ProfileEditModal
        visible={modals.profile}
        onCancel={() => closeModal("profile")}
        onSave={handleProfileUpdate}
        initialData={profileData}
        loading={loading}
      />

     
    </div>
  );
};

export default FreelancerProfile;
