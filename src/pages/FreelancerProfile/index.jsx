import React, { useState } from "react";
import {
  Avatar,
  Button,
  Card,
  Col,
  Divider,
  Form,
  Input,
  Modal,
  Row,
  Select,
  Space,
  Tag,
  Typography,
  Upload,
  message,
  Timeline,
  DatePicker,
  Rate,
  Progress,
} from "antd";
import {
  EditOutlined,
  MailOutlined,
  PhoneOutlined,
  LinkOutlined,
  UserOutlined,
  UploadOutlined,
  CheckOutlined,
  StarFilled,
  PlusOutlined,
  DeleteOutlined,
  BookOutlined,
  FolderOutlined,
  BulbOutlined,
  TrophyOutlined,
  GlobalOutlined,
  EnvironmentOutlined,
  CalendarOutlined,
  InfoCircleOutlined,
} from "@ant-design/icons";
import { generateInitialsAvatar } from "../../global/Utils/avatarUtils";

const { Title, Text, Paragraph } = Typography;
const { Option } = Select;
const { TextArea } = Input;

const FreelancerProfile = () => {
  // Profile data state
  const [profileData, setProfileData] = useState({
    firstName: "Jean",
    lastName: "Dupont",
    email: "jean.dupont@example.com",
    phone: "+212 6 12 34 56 78",
    userType: "freelancer",
    titreProfil: "Développeur Web Fullstack",
    competences: ["developpement-web", "design-graphique"],
    experience: "3-5",
    bio: "Développeur web fullstack avec 4 ans d'expérience dans la création d'applications modernes. Spécialisé en React, Node.js et bases de données relationnelles.",
    portfolio: [],
    secteurActivite: "informatique",
    pseudo: "jeandev2023",
    location: "Casablanca, Maroc",
    languages: ["Français", "Anglais", "Arabe"],
    education: [
      {
        id: 1,
        degree: "Master en Informatique",
        institution: "Université d'Alger",
        startDate: "2015-09-01",
        endDate: "2018-06-30",
        description: "Spécialisation en systèmes distribués",
      },
    ],
    experiences: [
      {
        id: 1,
        position: "Développeur Fullstack",
        company: "Tech Solutions SARL",
        startDate: "2019-01-15",
        endDate: "2022-12-31",
        description: "Développement d'applications web avec React et Node.js",
        location: "Casablanca, Maroc",
      },
    ],
    certifications: [
      {
        id: 1,
        name: "Certification AWS Solutions Architect",
        issuer: "Amazon Web Services",
        date: "2021-03-15",
      },
    ],
  });

  // Modal states
  const [isProfileModalVisible, setIsProfileModalVisible] = useState(false);
  const [isEducationModalVisible, setIsEducationModalVisible] = useState(false);
  const [isExperienceModalVisible, setIsExperienceModalVisible] =
    useState(false);
  const [isCertificationModalVisible, setIsCertificationModalVisible] =
    useState(false);

  // Editing states
  const [editingEducationId, setEditingEducationId] = useState(null);
  const [editingExperienceId, setEditingExperienceId] = useState(null);
  const [editingCertificationId, setEditingCertificationId] = useState(null);

  // Form states
  const [profileForm] = Form.useForm();
  const [educationForm] = Form.useForm();
  const [experienceForm] = Form.useForm();
  const [certificationForm] = Form.useForm();

  // Constants
  const skillLabels = {
    "developpement-web": "Développement Web",
    "design-graphique": "Design Graphique",
    "marketing-digital": "Marketing Digital",
    "developpement-mobile": "Développement Mobile",
    redaction: "Rédaction",
    react: "React.js",
    node: "Node.js",
    "ux-ui": "UX/UI Design",
  };

  const experienceLabels = {
    "0-1": "0-1 ans",
    "1-3": "1-3 ans",
    "3-5": "3-5 ans",
    "5+": "5+ ans",
  };

  const secteurLabels = {
    informatique: "Informatique et Technologie",
    design: "Design et Création",
    marketing: "Marketing Digital",
    consulting: "Consulting",
    education: "Éducation et Formation",
  };

  const languageProficiency = {
    Français: 100,
    Anglais: 80,
    Arabe: 90,
  };

  const avatarUrl = generateInitialsAvatar(
    `${profileData.firstName} ${profileData.lastName}`
  );

  // Profile Modal Handlers
  const showProfileModal = () => {
    profileForm.setFieldsValue(profileData);
    setIsProfileModalVisible(true);
  };

  const handleProfileSave = (values) => {
    setProfileData({ ...profileData, ...values });
    setIsProfileModalVisible(false);
    message.success("Profil mis à jour avec succès");
  };

  // Education Modal Handlers
  const showEducationModal = (educationId = null) => {
    setEditingEducationId(educationId);
    if (educationId) {
      const education = profileData.education.find(
        (edu) => edu.id === educationId
      );
      educationForm.setFieldsValue(education);
    } else {
      educationForm.resetFields();
    }
    setIsEducationModalVisible(true);
  };

  const handleEducationSave = () => {
    educationForm.validateFields().then((values) => {
      if (editingEducationId) {
        // Update existing education
        setProfileData((prev) => ({
          ...prev,
          education: prev.education.map((edu) =>
            edu.id === editingEducationId
              ? { ...values, id: editingEducationId }
              : edu
          ),
        }));
        message.success("Formation mise à jour");
      } else {
        // Add new education
        setProfileData((prev) => ({
          ...prev,
          education: [...prev.education, { ...values, id: Date.now() }],
        }));
        message.success("Formation ajoutée");
      }
      setIsEducationModalVisible(false);
    });
  };

  // Experience Modal Handlers
  const showExperienceModal = (experienceId = null) => {
    setEditingExperienceId(experienceId);
    if (experienceId) {
      const experience = profileData.experiences.find(
        (exp) => exp.id === experienceId
      );
      experienceForm.setFieldsValue(experience);
    } else {
      experienceForm.resetFields();
    }
    setIsExperienceModalVisible(true);
  };

  const handleExperienceSave = () => {
    experienceForm.validateFields().then((values) => {
      if (editingExperienceId) {
        // Update existing experience
        setProfileData((prev) => ({
          ...prev,
          experiences: prev.experiences.map((exp) =>
            exp.id === editingExperienceId
              ? { ...values, id: editingExperienceId }
              : exp
          ),
        }));
        message.success("Expérience mise à jour");
      } else {
        // Add new experience
        setProfileData((prev) => ({
          ...prev,
          experiences: [...prev.experiences, { ...values, id: Date.now() }],
        }));
        message.success("Expérience ajoutée");
      }
      setIsExperienceModalVisible(false);
    });
  };

  // Certification Modal Handlers
  const showCertificationModal = (certificationId = null) => {
    setEditingCertificationId(certificationId);
    if (certificationId) {
      const certification = profileData.certifications.find(
        (cert) => cert.id === certificationId
      );
      certificationForm.setFieldsValue(certification);
    } else {
      certificationForm.resetFields();
    }
    setIsCertificationModalVisible(true);
  };

  const handleCertificationSave = () => {
    certificationForm.validateFields().then((values) => {
      if (editingCertificationId) {
        // Update existing certification
        setProfileData((prev) => ({
          ...prev,
          certifications: prev.certifications.map((cert) =>
            cert.id === editingCertificationId
              ? { ...values, id: editingCertificationId }
              : cert
          ),
        }));
        message.success("Certification mise à jour");
      } else {
        // Add new certification
        setProfileData((prev) => ({
          ...prev,
          certifications: [
            ...prev.certifications,
            { ...values, id: Date.now() },
          ],
        }));
        message.success("Certification ajoutée");
      }
      setIsCertificationModalVisible(false);
    });
  };

  // Delete Handlers
  const deleteEducation = (id) => {
    setProfileData((prev) => ({
      ...prev,
      education: prev.education.filter((edu) => edu.id !== id),
    }));
    message.success("Formation supprimée");
  };

  const deleteExperience = (id) => {
    setProfileData((prev) => ({
      ...prev,
      experiences: prev.experiences.filter((exp) => exp.id !== id),
    }));
    message.success("Expérience supprimée");
  };

  const deleteCertification = (id) => {
    setProfileData((prev) => ({
      ...prev,
      certifications: prev.certifications.filter((cert) => cert.id !== id),
    }));
    message.success("Certification supprimée");
  };

  return (
    <div
      className="freelancer-profile"
      style={{ maxWidth: 1200, margin: "0 auto", padding: "24px 16px" }}>
      {/* Header Section */}
      <Card
        bordered={false}
        style={{
          marginBottom: 24,
          background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
          borderRadius: 12,
        }}>
        <Row gutter={24} align="middle">
          <Col xs={24} sm={8} style={{ textAlign: "center" }}>
            <Avatar
              size={160}
              src={avatarUrl}
              style={{
                border: "4px solid white",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              }}
            />
            <div style={{ marginTop: 16 }}>
              <Rate
                disabled
                defaultValue={4.9}
                allowHalf
                style={{ color: "#faad14", fontSize: 18 }}
              />
              <Text style={{ display: "block", marginTop: 4 }}>
                24 projets réalisés
              </Text>
            </div>
          </Col>
          <Col xs={24} sm={16}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
              }}>
              <div>
                <Title level={2} style={{ marginBottom: 0 }}>
                  {profileData.firstName} {profileData.lastName}
                </Title>
                <Title level={4} type="secondary" style={{ marginTop: 0 }}>
                  {profileData.titreProfil}
                </Title>
                <Space style={{ margin: "8px 0" }}>
                  <Tag icon={<EnvironmentOutlined />} color="geekblue">
                    {profileData.location}
                  </Tag>
                  <Tag color="blue">
                    {secteurLabels[profileData.secteurActivite]}
                  </Tag>
                  <Tag color="geekblue">
                    {experienceLabels[profileData.experience]} d'expérience
                  </Tag>
                </Space>
              </div>
              <Button
                type="primary"
                icon={<EditOutlined />}
                onClick={showProfileModal}
                style={{ borderRadius: 6 }}>
                Modifier
              </Button>
            </div>

            <Paragraph style={{ fontSize: 16, margin: "16px 0" }}>
              {profileData.bio}
            </Paragraph>

            <Space size="large" style={{ marginTop: 16 }}>
              <Space>
                <MailOutlined style={{ color: "#1890ff" }} />
                <Text>{profileData.email}</Text>
              </Space>
              <Space>
                <PhoneOutlined style={{ color: "#1890ff" }} />
                <Text>{profileData.phone}</Text>
              </Space>
              <Space>
                <GlobalOutlined style={{ color: "#1890ff" }} />
                <Text>@{profileData.pseudo}</Text>
              </Space>
            </Space>
          </Col>
        </Row>
      </Card>

      {/* Skills and Stats Section */}
      <Row gutter={24}>
        <Col xs={24} sm={12}>
          <Card
            title={
              <span style={{ fontSize: 18 }}>
                <BulbOutlined style={{ marginRight: 8 }} />
                Compétences
              </span>
            }
            bordered={false}
            style={{ marginBottom: 24, borderRadius: 12 }}
            extra={
              <Button
                type="text"
                icon={<EditOutlined />}
                onClick={showProfileModal}
              />
            }>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {profileData.competences.map((skill) => (
                <Tag
                  key={skill}
                  color="processing"
                  style={{
                    padding: "6px 12px",
                    fontSize: 14,
                    borderRadius: 20,
                    display: "flex",
                    alignItems: "center",
                  }}>
                  {skillLabels[skill]}
                </Tag>
              ))}
            </div>
          </Card>
        </Col>

        <Col xs={24} sm={12}>
          <Card
            title={
              <span style={{ fontSize: 18 }}>
                <TrophyOutlined style={{ marginRight: 8 }} />
                Langues
              </span>
            }
            bordered={false}
            style={{ marginBottom: 24, borderRadius: 12 }}
            extra={
              <Button
                type="text"
                icon={<EditOutlined />}
                onClick={showProfileModal}
              />
            }>
            {profileData.languages.map((lang) => (
              <div key={lang} style={{ marginBottom: 12 }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: 4,
                  }}>
                  <Text strong>{lang}</Text>
                  <Text type="secondary">{languageProficiency[lang]}%</Text>
                </div>
                <Progress
                  percent={languageProficiency[lang]}
                  showInfo={false}
                  strokeColor="#1890ff"
                  trailColor="#f0f0f0"
                />
              </div>
            ))}
          </Card>
        </Col>
      </Row>

      {/* Education and Experience Section */}
      <Row gutter={24}>
        <Col xs={24} md={12}>
          <Card
            title={
              <span style={{ fontSize: 18 }}>
                <BookOutlined style={{ marginRight: 8 }} />
                Formation
              </span>
            }
            bordered={false}
            style={{ marginBottom: 24, borderRadius: 12 }}
            extra={
              <Button
                type="text"
                icon={<PlusOutlined />}
                onClick={() => showEducationModal()}
              />
            }>
            <Timeline mode="left">
              {profileData.education.map((edu) => (
                <Timeline.Item
                  key={edu.id}
                  dot={
                    <BookOutlined
                      style={{ fontSize: "16px", color: "#1890ff" }}
                    />
                  }>
                  <div
                    style={{
                      background: "#f9f9f9",
                      padding: 16,
                      borderRadius: 8,
                      position: "relative",
                    }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                      }}>
                      <div>
                        <Text strong style={{ fontSize: 16 }}>
                          {edu.degree}
                        </Text>
                        <br />
                        <Text>{edu.institution}</Text>
                        <br />
                        <Text type="secondary">
                          <CalendarOutlined style={{ marginRight: 4 }} />
                          {new Date(edu.startDate).toLocaleDateString()} -{" "}
                          {new Date(edu.endDate).toLocaleDateString()}
                        </Text>
                        {edu.description && (
                          <>
                            <br />
                            <Text
                              style={{ marginTop: 8, display: "inline-block" }}>
                              <InfoCircleOutlined style={{ marginRight: 4 }} />
                              {edu.description}
                            </Text>
                          </>
                        )}
                      </div>
                      <Space>
                        <Button
                          type="text"
                          icon={<EditOutlined />}
                          onClick={() => showEducationModal(edu.id)}
                        />
                        <Button
                          type="text"
                          icon={<DeleteOutlined />}
                          onClick={() => deleteEducation(edu.id)}
                        />
                      </Space>
                    </div>
                  </div>
                </Timeline.Item>
              ))}
            </Timeline>
          </Card>
        </Col>

        <Col xs={24} md={12}>
          <Card
            title={
              <span style={{ fontSize: 18 }}>
                <FolderOutlined style={{ marginRight: 8 }} />
                Expérience Professionnelle
              </span>
            }
            bordered={false}
            style={{ marginBottom: 24, borderRadius: 12 }}
            extra={
              <Button
                type="text"
                icon={<PlusOutlined />}
                onClick={() => showExperienceModal()}
              />
            }>
            <Timeline mode="left">
              {profileData.experiences.map((exp) => (
                <Timeline.Item
                  key={exp.id}
                  dot={
                    <FolderOutlined
                      style={{ fontSize: "16px", color: "#1890ff" }}
                    />
                  }>
                  <div
                    style={{
                      background: "#f9f9f9",
                      padding: 16,
                      borderRadius: 8,
                      position: "relative",
                    }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                      }}>
                      <div>
                        <Text strong style={{ fontSize: 16 }}>
                          {exp.position}
                        </Text>
                        <br />
                        <Text>{exp.company}</Text>
                        {exp.location && (
                          <>
                            <br />
                            <Text type="secondary">
                              <EnvironmentOutlined style={{ marginRight: 4 }} />
                              {exp.location}
                            </Text>
                          </>
                        )}
                        <br />
                        <Text type="secondary">
                          <CalendarOutlined style={{ marginRight: 4 }} />
                          {new Date(exp.startDate).toLocaleDateString()} -{" "}
                          {new Date(exp.endDate).toLocaleDateString()}
                        </Text>
                        {exp.description && (
                          <>
                            <br />
                            <Text
                              style={{ marginTop: 8, display: "inline-block" }}>
                              <InfoCircleOutlined style={{ marginRight: 4 }} />
                              {exp.description}
                            </Text>
                          </>
                        )}
                      </div>
                      <Space>
                        <Button
                          type="text"
                          icon={<EditOutlined />}
                          onClick={() => showExperienceModal(exp.id)}
                        />
                        <Button
                          type="text"
                          icon={<DeleteOutlined />}
                          onClick={() => deleteExperience(exp.id)}
                        />
                      </Space>
                    </div>
                  </div>
                </Timeline.Item>
              ))}
            </Timeline>
          </Card>
        </Col>
      </Row>

      {/* Certifications Section */}
      <Card
        title={
          <span style={{ fontSize: 18 }}>
            <TrophyOutlined style={{ marginRight: 8 }} />
            Certifications
          </span>
        }
        bordered={false}
        style={{ marginBottom: 24, borderRadius: 12 }}
        extra={
          <Button
            type="text"
            icon={<PlusOutlined />}
            onClick={() => showCertificationModal()}
          />
        }>
        {profileData.certifications.length > 0 ? (
          <Row gutter={16}>
            {profileData.certifications.map((cert) => (
              <Col xs={24} sm={12} key={cert.id} style={{ marginBottom: 16 }}>
                <Card
                  size="small"
                  style={{ borderRadius: 8, background: "#f9f9f9" }}
                  actions={[
                    <EditOutlined
                      key="edit"
                      onClick={() => showCertificationModal(cert.id)}
                    />,
                    <DeleteOutlined
                      key="delete"
                      onClick={() => deleteCertification(cert.id)}
                    />,
                  ]}>
                  <Card.Meta
                    title={<Text strong>{cert.name}</Text>}
                    description={
                      <>
                        <Text>{cert.issuer}</Text>
                        <br />
                        <Text type="secondary">
                          <CalendarOutlined style={{ marginRight: 4 }} />
                          {new Date(cert.date).toLocaleDateString()}
                        </Text>
                      </>
                    }
                  />
                </Card>
              </Col>
            ))}
          </Row>
        ) : (
          <div style={{ textAlign: "center", padding: 24 }}>
            <Text type="secondary">Aucune certification ajoutée</Text>
          </div>
        )}
      </Card>

      {/* Portfolio Section */}
      <Card
        title={
          <span style={{ fontSize: 18 }}>
            <FolderOutlined style={{ marginRight: 8 }} />
            Portfolio
          </span>
        }
        bordered={false}
        style={{ marginBottom: 24, borderRadius: 12 }}
        extra={
          <Button
            type="primary"
            icon={<PlusOutlined />}
            style={{ borderRadius: 6 }}>
            Ajouter un projet
          </Button>
        }>
        {profileData.portfolio && profileData.portfolio.length > 0 ? (
          <div>Portfolio items here</div>
        ) : (
          <div style={{ textAlign: "center", padding: 24 }}>
            <Text type="secondary">Aucun projet ajouté au portfolio</Text>
            <div style={{ marginTop: 16 }}>
              <Button
                type="primary"
                icon={<UploadOutlined />}
                style={{ borderRadius: 6 }}>
                Ajouter des projets
              </Button>
            </div>
          </div>
        )}
      </Card>

      {/* Profile Edit Modal */}
      <Modal
        title="Modifier le Profil"
        visible={isProfileModalVisible}
        onCancel={() => setIsProfileModalVisible(false)}
        footer={[
          <Button key="cancel" onClick={() => setIsProfileModalVisible(false)}>
            Annuler
          </Button>,
          <Button
            key="save"
            type="primary"
            onClick={() => profileForm.submit()}>
            Enregistrer
          </Button>,
        ]}
        width={800}>
        <Form form={profileForm} onFinish={handleProfileSave} layout="vertical">
          <Row gutter={24}>
            <Col span={24} style={{ textAlign: "center", marginBottom: 24 }}>
              <Upload
                accept="image/*"
                showUploadList={false}
                beforeUpload={() => false}>
                <Avatar
                  size={120}
                  src={avatarUrl}
                  icon={<UserOutlined />}
                  style={{ cursor: "pointer", border: "2px dashed #d9d9d9" }}
                />
                <div style={{ marginTop: 8 }}>
                  <Button type="link" icon={<UploadOutlined />}>
                    Changer la photo
                  </Button>
                </div>
              </Upload>
            </Col>

            <Col span={24}>
              <Title level={4} style={{ marginBottom: 24 }}>
                Informations Personnelles
              </Title>
              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item
                    name="firstName"
                    label="Prénom"
                    rules={[{ required: true }]}>
                    <Input prefix={<UserOutlined />} />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    name="lastName"
                    label="Nom"
                    rules={[{ required: true }]}>
                    <Input prefix={<UserOutlined />} />
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item
                    name="email"
                    label="Email"
                    rules={[{ required: true, type: "email" }]}>
                    <Input prefix={<MailOutlined />} />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item name="phone" label="Téléphone">
                    <Input prefix={<PhoneOutlined />} />
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item name="location" label="Localisation">
                <Input prefix={<EnvironmentOutlined />} />
              </Form.Item>

              <Form.Item name="secteurActivite" label="Secteur d'Activité">
                <Select>
                  {Object.entries(secteurLabels).map(([value, label]) => (
                    <Option key={value} value={value}>
                      {label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>

            <Col span={24}>
              <Divider />
              <Title level={4} style={{ marginBottom: 24 }}>
                Profil Professionnel
              </Title>

              <Form.Item name="titreProfil" label="Titre de Profil">
                <Input placeholder="Ex: Développeur Web Fullstack" />
              </Form.Item>

              <Form.Item name="competences" label="Compétences">
                <Select
                  mode="multiple"
                  placeholder="Sélectionnez vos compétences">
                  {Object.entries(skillLabels).map(([value, label]) => (
                    <Option key={value} value={value}>
                      {label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>

              <Form.Item name="experience" label="Années d'Expérience">
                <Select>
                  {Object.entries(experienceLabels).map(([value, label]) => (
                    <Option key={value} value={value}>
                      {label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>

              <Form.Item name="bio" label="Description Professionnelle">
                <TextArea rows={4} maxLength={500} showCount />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>

      {/* Education Edit Modal */}
      <Modal
        title={`${editingEducationId ? "Modifier" : "Ajouter"} une Formation`}
        visible={isEducationModalVisible}
        onCancel={() => setIsEducationModalVisible(false)}
        footer={[
          <Button
            key="cancel"
            onClick={() => setIsEducationModalVisible(false)}>
            Annuler
          </Button>,
          <Button key="save" type="primary" onClick={handleEducationSave}>
            {editingEducationId ? "Mettre à jour" : "Ajouter"}
          </Button>,
        ]}>
        <Form form={educationForm} layout="vertical">
          <Form.Item name="degree" label="Diplôme" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item
            name="institution"
            label="Établissement"
            rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name={["startDate", "endDate"]} label="Période">
            <DatePicker.RangePicker style={{ width: "100%" }} />
          </Form.Item>
          <Form.Item name="description" label="Description">
            <TextArea rows={3} />
          </Form.Item>
        </Form>
      </Modal>

      {/* Experience Edit Modal */}
      <Modal
        title={`${editingExperienceId ? "Modifier" : "Ajouter"} une Expérience`}
        visible={isExperienceModalVisible}
        onCancel={() => setIsExperienceModalVisible(false)}
        footer={[
          <Button
            key="cancel"
            onClick={() => setIsExperienceModalVisible(false)}>
            Annuler
          </Button>,
          <Button key="save" type="primary" onClick={handleExperienceSave}>
            {editingExperienceId ? "Mettre à jour" : "Ajouter"}
          </Button>,
        ]}>
        <Form form={experienceForm} layout="vertical">
          <Form.Item name="position" label="Poste" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item
            name="company"
            label="Entreprise"
            rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="location" label="Localisation">
            <Input />
          </Form.Item>
          <Form.Item name={["startDate", "endDate"]} label="Période">
            <DatePicker.RangePicker style={{ width: "100%" }} />
          </Form.Item>
          <Form.Item name="description" label="Description">
            <TextArea rows={3} />
          </Form.Item>
        </Form>
      </Modal>

      {/* Certification Edit Modal */}
      <Modal
        title={`${
          editingCertificationId ? "Modifier" : "Ajouter"
        } une Certification`}
        visible={isCertificationModalVisible}
        onCancel={() => setIsCertificationModalVisible(false)}
        footer={[
          <Button
            key="cancel"
            onClick={() => setIsCertificationModalVisible(false)}>
            Annuler
          </Button>,
          <Button key="save" type="primary" onClick={handleCertificationSave}>
            {editingCertificationId ? "Mettre à jour" : "Ajouter"}
          </Button>,
        ]}>
        <Form form={certificationForm} layout="vertical">
          <Form.Item
            name="name"
            label="Nom de la certification"
            rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item
            name="issuer"
            label="Organisme émetteur"
            rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="date" label="Date d'obtention">
            <DatePicker style={{ width: "100%" }} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default FreelancerProfile;
