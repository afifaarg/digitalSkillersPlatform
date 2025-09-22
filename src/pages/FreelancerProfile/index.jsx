import React, { useEffect, useState } from "react";
import {
  Avatar,
  Button,
  Card,
  Col,
  Form,
  Input,
  Modal,
  Row,
  Select,
  Space,
  Tag,
  Typography,
  Tabs,
  List,
  Badge,
  Tooltip,
  Spin,
  Divider,
  Rate,
  Progress,
  Timeline,
  Upload,
  message,
} from "antd";
import {
  EditOutlined,
  MailOutlined,
  PhoneOutlined,
  UserOutlined,
  PlusOutlined,
  DeleteOutlined,
  BookOutlined,
  FolderOutlined,
  BulbOutlined,
  TrophyOutlined,
  GlobalOutlined,
  EnvironmentOutlined,
  CalendarOutlined,
  DollarOutlined,
  ClockCircleOutlined,
  SafetyCertificateOutlined,
  LinkOutlined,
  SaveOutlined,
} from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import {
  profileFreelancerAsync,
  updateProfileFreelancerAsync,
} from "../../store/features/gestionUtilisateurs/gestionUsersThunkAction";
import { selectFreelancerProfile } from "../../store/features/gestionUtilisateurs/gestionUsersSlice";
import useToken from "../../customHooks/useToken";

// Separate Modal Components

import EducationEditModal from "./modals/EducationEditModal";
import ExperienceEditModal from "./modals/ExperienceEditModal";
import CertificationEditModal from "./modals/CertificationEditModal";
import ProfileEditModal from "./Modals/ProfileEditModal";

const { Title, Text, Paragraph } = Typography;
const { TabPane } = Tabs;

const FreelancerProfile = () => {
  const dispatch = useDispatch();
  const { getIdUser } = useToken();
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
    dispatch(
      updateProfileFreelancerAsync(
        {
          id: getIdUser(),
          data: values,
        },
        handleResponse
      )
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

  const handleEducationUpdate = async (values) => {
    try {
      const updatedEducations = editingItem
        ? profileData.educations.map((edu) =>
            edu.id === editingItem.id ? values : edu
          )
        : [...profileData.educations, { ...values, id: Date.now() }];

      await dispatch(
        updateFreelancerProfileAsync({
          id: getIdUser(),
          data: { educations: updatedEducations },
        })
      ).unwrap();

      message.success(
        editingItem ? "Formation mise à jour" : "Formation ajoutée"
      );
      closeModal("education");
    } catch (error) {
      message.error("Erreur lors de la sauvegarde");
    }
  };

  const handleExperienceUpdate = async (values) => {
    try {
      const updatedExperiences = editingItem
        ? profileData.work_experiences.map((exp) =>
            exp.id === editingItem.id ? values : exp
          )
        : [...profileData.work_experiences, { ...values, id: Date.now() }];

      await dispatch(
        updateFreelancerProfileAsync({
          id: getIdUser(),
          data: { work_experiences: updatedExperiences },
        })
      ).unwrap();

      message.success(
        editingItem ? "Expérience mise à jour" : "Expérience ajoutée"
      );
      closeModal("experience");
    } catch (error) {
      message.error("Erreur lors de la sauvegarde");
    }
  };

  const handleCertificationUpdate = async (values) => {
    try {
      const updatedCertifications = editingItem
        ? profileData.certifications.map((cert) =>
            cert.id === editingItem.id ? values : cert
          )
        : [...profileData.certifications, { ...values, id: Date.now() }];

      await dispatch(
        updateFreelancerProfileAsync({
          id: getIdUser(),
          data: { certifications: updatedCertifications },
        })
      ).unwrap();

      message.success(
        editingItem ? "Certification mise à jour" : "Certification ajoutée"
      );
      closeModal("certification");
    } catch (error) {
      message.error("Erreur lors de la sauvegarde");
    }
  };

  // Delete handlers
  const handleDelete = async (type, id) => {
    try {
      const updatedData = {
        [type]: profileData[type].filter((item) => item.id !== id),
      };

      await dispatch(
        updateFreelancerProfileAsync({
          id: getIdUser(),
          data: updatedData,
        })
      ).unwrap();

      message.success("Élément supprimé avec succès");
    } catch (error) {
      message.error("Erreur lors de la suppression");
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
                {profileData.username?.charAt(0).toUpperCase()}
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
                  {profileData.username}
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
          <Card
            title="Expérience Professionnelle"
            extra={
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={() => openModal("experience")}>
                Ajouter une expérience
              </Button>
            }
            style={{ borderRadius: 8 }}>
            {profileData.work_experiences?.length > 0 ? (
              <Timeline>
                {profileData.work_experiences.map((exp) => (
                  <Timeline.Item
                    key={exp.id}
                    dot={<FolderOutlined style={{ color: "#1890ff" }} />}>
                    <Card
                      size="small"
                      style={{
                        marginBottom: 16,
                        borderLeft: "3px solid #1890ff",
                      }}
                      actions={[
                        <EditOutlined
                          onClick={() => openModal("experience", exp)}
                        />,
                        <DeleteOutlined
                          onClick={() =>
                            handleDelete("work_experiences", exp.id)
                          }
                        />,
                      ]}>
                      <Text strong style={{ fontSize: 16 }}>
                        {exp.position}
                      </Text>
                      <br />
                      <Text type="secondary">{exp.company}</Text>
                      <br />
                      <Text type="secondary">
                        <CalendarOutlined />{" "}
                        {new Date(exp.start_date).toLocaleDateString()} -{" "}
                        {new Date(exp.end_date).toLocaleDateString()}
                      </Text>
                      {exp.description && (
                        <Paragraph style={{ marginTop: 8 }}>
                          {exp.description}
                        </Paragraph>
                      )}
                    </Card>
                  </Timeline.Item>
                ))}
              </Timeline>
            ) : (
              <div style={{ textAlign: "center", padding: "40px" }}>
                <Text type="secondary">
                  Aucune expérience professionnelle ajoutée
                </Text>
                <br />
                <Button
                  type="primary"
                  icon={<PlusOutlined />}
                  onClick={() => openModal("experience")}
                  style={{ marginTop: 16 }}>
                  Ajouter votre première expérience
                </Button>
              </div>
            )}
          </Card>
        </TabPane>

        <TabPane
          tab={
            <span>
              <BookOutlined />
              Formation
            </span>
          }
          key="education">
          <Card
            title="Formation"
            extra={
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={() => openModal("education")}>
                Ajouter une formation
              </Button>
            }
            style={{ borderRadius: 8 }}>
            {profileData.educations?.length > 0 ? (
              <Row gutter={[16, 16]}>
                {profileData.educations.map((edu) => (
                  <Col xs={24} md={12} key={edu.id}>
                    <Card
                      size="small"
                      style={{ borderTop: "3px solid #52c41a" }}
                      actions={[
                        <EditOutlined
                          onClick={() => openModal("education", edu)}
                        />,
                        <DeleteOutlined
                          onClick={() => handleDelete("educations", edu.id)}
                        />,
                      ]}>
                      <Text strong>{edu.degree}</Text>
                      <br />
                      <Text>{edu.institution}</Text>
                      <br />
                      <Text type="secondary">{edu.field_of_study}</Text>
                      <br />
                      <Text type="secondary">
                        <CalendarOutlined />{" "}
                        {new Date(edu.start_date).toLocaleDateString()} -{" "}
                        {new Date(edu.end_date).toLocaleDateString()}
                      </Text>
                    </Card>
                  </Col>
                ))}
              </Row>
            ) : (
              <div style={{ textAlign: "center", padding: "40px" }}>
                <Text type="secondary">Aucune formation ajoutée</Text>
                <br />
                <Button
                  type="primary"
                  icon={<PlusOutlined />}
                  onClick={() => openModal("education")}
                  style={{ marginTop: 16 }}>
                  Ajouter votre première formation
                </Button>
              </div>
            )}
          </Card>
        </TabPane>

        <TabPane
          tab={
            <span>
              <SafetyCertificateOutlined />
              Certifications
            </span>
          }
          key="certifications">
          <Card
            title="Certifications"
            extra={
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={() => openModal("certification")}>
                Ajouter une certification
              </Button>
            }
            style={{ borderRadius: 8 }}>
            {profileData.certifications?.length > 0 ? (
              <Row gutter={[16, 16]}>
                {profileData.certifications.map((cert) => (
                  <Col xs={24} sm={12} lg={8} key={cert.id}>
                    <Card
                      size="small"
                      style={{ textAlign: "center" }}
                      actions={[
                        <EditOutlined
                          onClick={() => openModal("certification", cert)}
                        />,
                        <DeleteOutlined
                          onClick={() =>
                            handleDelete("certifications", cert.id)
                          }
                        />,
                      ]}>
                      <SafetyCertificateOutlined
                        style={{
                          fontSize: "32px",
                          color: "#1890ff",
                          marginBottom: 16,
                        }}
                      />
                      <br />
                      <Text strong>{cert.name}</Text>
                      <br />
                      <Text type="secondary">{cert.issuing_organization}</Text>
                      <br />
                      <Text type="secondary">
                        <CalendarOutlined />{" "}
                        {new Date(cert.issue_date).toLocaleDateString()}
                      </Text>
                    </Card>
                  </Col>
                ))}
              </Row>
            ) : (
              <div style={{ textAlign: "center", padding: "40px" }}>
                <Text type="secondary">Aucune certification ajoutée</Text>
                <br />
                <Button
                  type="primary"
                  icon={<PlusOutlined />}
                  onClick={() => openModal("certification")}
                  style={{ marginTop: 16 }}>
                  Ajouter votre première certification
                </Button>
              </div>
            )}
          </Card>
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

      <EducationEditModal
        visible={modals.education}
        onCancel={() => closeModal("education")}
        onSave={handleEducationUpdate}
        initialData={editingItem}
        loading={loading}
      />

      <ExperienceEditModal
        visible={modals.experience}
        onCancel={() => closeModal("experience")}
        onSave={handleExperienceUpdate}
        initialData={editingItem}
        loading={loading}
      />

      <CertificationEditModal
        visible={modals.certification}
        onCancel={() => closeModal("certification")}
        onSave={handleCertificationUpdate}
        initialData={editingItem}
        loading={loading}
      />
    </div>
  );
};

export default FreelancerProfile;
