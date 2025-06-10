import React, { useState } from "react";
import { 
  Avatar, Button, Card, Col, Divider, Form, Input, Modal, Row, Select, 
  Space, Tag, Typography, Upload, message, Timeline, DatePicker 
} from "antd";
import { 
  EditOutlined, MailOutlined, PhoneOutlined, LinkOutlined, UserOutlined,
  UploadOutlined, CheckOutlined, StarFilled, PlusOutlined, DeleteOutlined,
  BookOutlined, FolderOutlined
} from "@ant-design/icons";
import { generateInitialsAvatar } from "../../global/Utils/avatarUtils"; // Adjust the import path as necessary

const { Title, Text, Paragraph } = Typography;
const { Option } = Select;
const { TextArea } = Input;

const FreelancerProfile = () => {
  const [form] = Form.useForm();
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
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
    education: [
      {
        id: 1,
        degree: "Master en Informatique",
        institution: "Université d'Alger",
        startDate: "2015-09-01",
        endDate: "2018-06-30",
        description: "Spécialisation en systèmes distribués"
      }
    ],
    experiences: [
      {
        id: 1,
        position: "Développeur Fullstack",
        company: "Tech Solutions SARL",
        startDate: "2019-01-15",
        endDate: "2022-12-31",
        description: "Développement d'applications web avec React et Node.js"
      }
    ]
  });

  const [newEducation, setNewEducation] = useState({
    degree: "",
    institution: "",
    startDate: "",
    endDate: "",
    description: ""
  });

  const [newExperience, setNewExperience] = useState({
    position: "",
    company: "",
    startDate: "",
    endDate: "",
    description: ""
  });

  const avatarUrl = generateInitialsAvatar(`${profileData.firstName} ${profileData.lastName}`);

  const skillLabels = {
    "developpement-web": "Développement Web",
    "design-graphique": "Design Graphique",
    "marketing-digital": "Marketing Digital",
    "developpement-mobile": "Développement Mobile",
    "redaction": "Rédaction"
  };

  const experienceLabels = {
    "0-1": "0-1 ans",
    "1-3": "1-3 ans",
    "3-5": "3-5 ans",
    "5+": "5+ ans"
  };

  const secteurLabels = {
    "informatique": "Informatique et Technologie",
    "design": "Design et Création",
    "marketing": "Marketing Digital",
    "consulting": "Consulting",
    "education": "Éducation et Formation"
  };

  const handleSave = (values) => {
    setProfileData({ ...profileData, ...values });
    setIsEditModalVisible(false);
    message.success("Profil mis à jour avec succès");
  };

  const addEducation = () => {
    if (!newEducation.degree || !newEducation.institution) {
      message.warning("Veuillez remplir les champs obligatoires");
      return;
    }
    
    setProfileData({
      ...profileData,
      education: [
        ...profileData.education,
        {
          ...newEducation,
          id: Date.now()
        }
      ]
    });
    setNewEducation({
      degree: "",
      institution: "",
      startDate: "",
      endDate: "",
      description: ""
    });
    message.success("Formation ajoutée");
  };

  const addExperience = () => {
    if (!newExperience.position || !newExperience.company) {
      message.warning("Veuillez remplir les champs obligatoires");
      return;
    }
    
    setProfileData({
      ...profileData,
      experiences: [
        ...profileData.experiences,
        {
          ...newExperience,
          id: Date.now()
        }
      ]
    });
    setNewExperience({
      position: "",
      company: "",
      startDate: "",
      endDate: "",
      description: ""
    });
    message.success("Expérience ajoutée");
  };

  const removeEducation = (id) => {
    setProfileData({
      ...profileData,
      education: profileData.education.filter(edu => edu.id !== id)
    });
    message.success("Formation supprimée");
  };

  const removeExperience = (id) => {
    setProfileData({
      ...profileData,
      experiences: profileData.experiences.filter(exp => exp.id !== id)
    });
    message.success("Expérience supprimée");
  };

  return (
    <div className="freelancer-profile" style={{ maxWidth: 1200, margin: '0 auto', padding: 24 }}>
      <Card bordered={false} style={{ marginBottom: 24 }}>
        <Row gutter={24} align="middle">
          <Col xs={24} sm={8} style={{ textAlign: 'center' }}>
            <Avatar size={160} src={avatarUrl} />
          </Col>
          <Col xs={24} sm={16}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <Title level={2} style={{ marginBottom: 0 }}>
                  {profileData.firstName} {profileData.lastName}
                </Title>
                <Title level={4} type="secondary" style={{ marginTop: 0 }}>
                  {profileData.titreProfil}
                </Title>
              </div>
              <Button 
                type="primary" 
                icon={<EditOutlined />} 
                onClick={() => setIsEditModalVisible(true)}
              >
                Modifier
              </Button>
            </div>

            <div style={{ margin: '16px 0' }}>
              <Tag color="blue">{secteurLabels[profileData.secteurActivite]}</Tag>
              <Tag color="geekblue">{experienceLabels[profileData.experience]} d'expérience</Tag>
            </div>

            <Paragraph>{profileData.bio}</Paragraph>

            <Space size="large" style={{ marginTop: 16 }}>
              <Space>
                <MailOutlined />
                <Text>{profileData.email}</Text>
              </Space>
              <Space>
                <PhoneOutlined />
                <Text>{profileData.phone}</Text>
              </Space>
            </Space>
          </Col>
        </Row>
      </Card>

      <Row gutter={24}>
        <Col xs={24} sm={12}>
          <Card title="Compétences" bordered={false} style={{ marginBottom: 24 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {profileData.competences.map(skill => (
                <Tag key={skill} color="processing" style={{ padding: '4px 8px', fontSize: 14 }}>
                  {skillLabels[skill]}
                </Tag>
              ))}
            </div>
          </Card>
        </Col>

        <Col xs={24} sm={12}>
          <Card title="Statistiques" bordered={false} style={{ marginBottom: 24 }}>
            <Row gutter={16}>
              <Col span={12}>
                <div style={{ textAlign: 'center' }}>
                  <Title level={2} style={{ marginBottom: 0 }}>4.9</Title>
                  <Text type="secondary">Note moyenne</Text>
                  <div>
                    {[...Array(5)].map((_, i) => (
                      <StarFilled key={i} style={{ color: i < 4.9 ? '#faad14' : '#f0f0f0' }} />
                    ))}
                  </div>
                </div>
              </Col>
              <Col span={12}>
                <div style={{ textAlign: 'center' }}>
                  <Title level={2} style={{ marginBottom: 0 }}>24</Title>
                  <Text type="secondary">Projets réalisés</Text>
                </div>
              </Col>
            </Row>
          </Card>
        </Col>
      </Row>

      <Row gutter={24}>
        <Col xs={24} md={12}>
          <Card title="Formation" bordered={false} style={{ marginBottom: 24 }}>
            <Timeline>
              {profileData.education.map(edu => (
                <Timeline.Item 
                  key={edu.id} 
                  dot={<BookOutlined style={{ fontSize: '16px' }} />}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <div>
                      <Text strong>{edu.degree}</Text>
                      <br />
                      <Text>{edu.institution}</Text>
                      <br />
                      <Text type="secondary">
                        {new Date(edu.startDate).toLocaleDateString()} - {new Date(edu.endDate).toLocaleDateString()}
                      </Text>
                      {edu.description && (
                        <>
                          <br />
                          <Text>{edu.description}</Text>
                        </>
                      )}
                    </div>
                    <Button 
                      type="text" 
                      icon={<DeleteOutlined />} 
                      onClick={() => removeEducation(edu.id)}
                    />
                  </div>
                </Timeline.Item>
              ))}
            </Timeline>
            
            <Divider />
            
            <Title level={5}>Ajouter une formation</Title>
            <Space direction="vertical" style={{ width: '100%' }}>
              <Input
                placeholder="Diplôme"
                value={newEducation.degree}
                onChange={(e) => setNewEducation({...newEducation, degree: e.target.value})}
              />
              <Input
                placeholder="Établissement"
                value={newEducation.institution}
                onChange={(e) => setNewEducation({...newEducation, institution: e.target.value})}
              />
              <DatePicker.RangePicker
                style={{ width: '100%' }}
                onChange={(dates) => {
                  if (dates) {
                    setNewEducation({
                      ...newEducation,
                      startDate: dates[0].format('YYYY-MM-DD'),
                      endDate: dates[1].format('YYYY-MM-DD')
                    });
                  }
                }}
              />
              <TextArea
                placeholder="Description"
                rows={2}
                value={newEducation.description}
                onChange={(e) => setNewEducation({...newEducation, description: e.target.value})}
              />
              <Button 
                type="dashed" 
                icon={<PlusOutlined />} 
                onClick={addEducation}
                block
              >
                Ajouter
              </Button>
            </Space>
          </Card>
        </Col>

        <Col xs={24} md={12}>
          <Card title="Expérience Professionnelle" bordered={false} style={{ marginBottom: 24 }}>
            <Timeline>
              {profileData.experiences.map(exp => (
                <Timeline.Item 
                  key={exp.id} 
                  dot={<FolderOutlined style={{ fontSize: '16px' }} />}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <div>
                      <Text strong>{exp.position}</Text>
                      <br />
                      <Text>{exp.company}</Text>
                      <br />
                      <Text type="secondary">
                        {new Date(exp.startDate).toLocaleDateString()} - {new Date(exp.endDate).toLocaleDateString()}
                      </Text>
                      {exp.description && (
                        <>
                          <br />
                          <Text>{exp.description}</Text>
                        </>
                      )}
                    </div>
                    <Button 
                      type="text" 
                      icon={<DeleteOutlined />} 
                      onClick={() => removeExperience(exp.id)}
                    />
                  </div>
                </Timeline.Item>
              ))}
            </Timeline>
            
            <Divider />
            
            <Title level={5}>Ajouter une expérience</Title>
            <Space direction="vertical" style={{ width: '100%' }}>
              <Input
                placeholder="Poste"
                value={newExperience.position}
                onChange={(e) => setNewExperience({...newExperience, position: e.target.value})}
              />
              <Input
                placeholder="Entreprise"
                value={newExperience.company}
                onChange={(e) => setNewExperience({...newExperience, company: e.target.value})}
              />
              <DatePicker.RangePicker
                style={{ width: '100%' }}
                onChange={(dates) => {
                  if (dates) {
                    setNewExperience({
                      ...newExperience,
                      startDate: dates[0].format('YYYY-MM-DD'),
                      endDate: dates[1].format('YYYY-MM-DD')
                    });
                  }
                }}
              />
              <TextArea
                placeholder="Description"
                rows={2}
                value={newExperience.description}
                onChange={(e) => setNewExperience({...newExperience, description: e.target.value})}
              />
              <Button 
                type="dashed" 
                icon={<PlusOutlined />} 
                onClick={addExperience}
                block
              >
                Ajouter
              </Button>
            </Space>
          </Card>
        </Col>
      </Row>

      <Card title="Portfolio" bordered={false} style={{ marginBottom: 24 }}>
        {profileData.portfolio && profileData.portfolio.length > 0 ? (
          <div>Portfolio items here</div>
        ) : (
          <div style={{ textAlign: 'center', padding: 24 }}>
            <Text type="secondary">Aucun projet ajouté au portfolio</Text>
            <div style={{ marginTop: 16 }}>
              <Button type="primary" icon={<UploadOutlined />}>
                Ajouter des projets
              </Button>
            </div>
          </div>
        )}
      </Card>

      {/* Edit Profile Modal */}
      <Modal
        title="Modifier le Profil"
        visible={isEditModalVisible}
        onCancel={() => setIsEditModalVisible(false)}
        footer={null}
        width={800}
      >
        <Form
          form={form}
          initialValues={profileData}
          onFinish={handleSave}
          layout="vertical"
        >
          <Row gutter={24}>
            <Col span={24} style={{ textAlign: 'center', marginBottom: 24 }}>
              <Upload
                accept="image/*"
                showUploadList={false}
                beforeUpload={() => false}
                onChange={({ file }) => {
                  // Handle image upload
                }}
              >
                <Avatar
                  size={120}
                  src={avatarUrl}
                  icon={<UserOutlined />}
                  style={{ cursor: 'pointer', border: '2px dashed #d9d9d9' }}
                />
                <div style={{ marginTop: 8 }}>
                  <Button type="link" icon={<UploadOutlined />}>
                    Changer la photo
                  </Button>
                </div>
              </Upload>
            </Col>

            <Col span={24}>
              <Title level={4} style={{ marginBottom: 24 }}>Informations Personnelles</Title>
              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item name="firstName" label="Prénom">
                    <Input prefix={<UserOutlined />} />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item name="lastName" label="Nom">
                    <Input prefix={<UserOutlined />} />
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item name="email" label="Email">
                    <Input prefix={<MailOutlined />} />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item name="phone" label="Téléphone">
                    <Input prefix={<PhoneOutlined />} />
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item name="secteurActivite" label="Secteur d'Activité">
                <Select>
                  {Object.entries(secteurLabels).map(([value, label]) => (
                    <Option key={value} value={value}>{label}</Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>

            <Col span={24}>
              <Divider />
              <Title level={4} style={{ marginBottom: 24 }}>Profil Professionnel</Title>
              
              <Form.Item name="titreProfil" label="Titre de Profil">
                <Input placeholder="Ex: Développeur Web Fullstack" />
              </Form.Item>

              <Form.Item name="competences" label="Compétences">
                <Select mode="tags" placeholder="Sélectionnez vos compétences">
                  {Object.entries(skillLabels).map(([value, label]) => (
                    <Option key={value} value={value}>{label}</Option>
                  ))}
                </Select>
              </Form.Item>

              <Form.Item name="experience" label="Années d'Expérience">
                <Select>
                  {Object.entries(experienceLabels).map(([value, label]) => (
                    <Option key={value} value={value}>{label}</Option>
                  ))}
                </Select>
              </Form.Item>

              <Form.Item name="bio" label="Description Professionnelle">
                <TextArea rows={4} maxLength={500} showCount />
              </Form.Item>
            </Col>

            <Col span={24}>
              <Divider />
              <Space>
                <Button type="primary" htmlType="submit" icon={<CheckOutlined />}>
                  Enregistrer
                </Button>
                <Button onClick={() => setIsEditModalVisible(false)}>
                  Annuler
                </Button>
              </Space>
            </Col>
          </Row>
        </Form>
      </Modal>
    </div>
  );
};

export default FreelancerProfile;