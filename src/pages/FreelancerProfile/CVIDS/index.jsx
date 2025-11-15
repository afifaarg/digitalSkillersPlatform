import React, { useState, useEffect } from "react";
import {
  Table,
  Button,
  Modal,
  Card,
  Tag,
  Typography,
  Spin,
  Alert,
  Empty,
  Space,
  Divider,
  List,
  Avatar,
  Row,
  Col,
} from "antd";
import {
  UserOutlined,
  MailOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
  GlobalOutlined,
  BookOutlined,
  TrophyOutlined,
  BankOutlined,
  FileTextOutlined,
  EyeOutlined,
  CloseOutlined,
} from "@ant-design/icons";
import { NavLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getListCvAsync } from "../../../store/features/gestionUtilisateurs/gestionUsersThunkAction";
import { selectListeCv } from "../../../store/features/gestionUtilisateurs/gestionUsersSlice";

const { Title, Text, Paragraph } = Typography;

const CVIDS = () => {
  const [selectedCv, setSelectedCv] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const dispatch = useDispatch();
  const { data: cvs, isError, loading } = useSelector(selectListeCv);

  useEffect(() => {
    dispatch(getListCvAsync());
  }, []);

  const showDetails = (cv) => {
    setSelectedCv(cv);
    setIsModalVisible(true);
  };

  const handleClose = () => {
    setIsModalVisible(false);
    setSelectedCv(null);
  };

  const columns = [
    {
      title: "Candidat",
      dataIndex: "name",
      key: "name",
      render: (name, record) => (
        <Space>
          <Avatar size="small" icon={<UserOutlined />} />
          <div>
            <Text strong>{name}</Text>
            <br />
            <Text type="secondary" style={{ fontSize: "12px" }}>
              {record.title}
            </Text>
          </div>
        </Space>
      ),
    },
    {
      title: "Contact",
      dataIndex: "email",
      key: "email",
      render: (email, record) => (
        <div>
          <div>
            <MailOutlined style={{ marginRight: 8, color: "#1890ff" }} />
            {email}
          </div>
          {record.phone && (
            <div style={{ marginTop: 4 }}>
              <PhoneOutlined style={{ marginRight: 8, color: "#52c41a" }} />
              <Text type="secondary">{record.phone}</Text>
            </div>
          )}
        </div>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      align: "center",
      render: (_, record) => (
        <Button
          type="primary"
          ghost
          icon={<EyeOutlined />}
          onClick={() => showDetails(record)}
        >
          Voir CV
        </Button>
      ),
    },
  ];

  const InfoItem = ({ icon, title, content, isLast = false }) => (
    <div style={{ marginBottom: isLast ? 0 : 16 }}>
      <Space align="start">
        {icon}
        <div>
          <Text strong>{title}</Text>
          <br />
          {content}
        </div>
      </Space>
    </div>
  );

  return (
    <div style={{ padding: "24px", maxWidth: 1200, margin: "0 auto" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 24,
        }}
      >
        <Title level={2} style={{ margin: 0 }}>
          Liste des CVs
        </Title>
        <NavLink to={"/freelancer/CvMaker"}>
          <Button type="primary">Créer mon CV SKILLID</Button>
        </NavLink>
      </div>

      <Card
        bordered={false}
        style={{
          boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
          borderRadius: 8,
        }}
      >
        <Spin spinning={loading} size="large">
          {isError ? (
            <Alert
              type="error"
              message="Erreur"
              description="Une erreur est survenue. Veuillez réessayer plus tard."
              showIcon
              style={{ marginBottom: 16 }}
            />
          ) : cvs?.length > 0 ? (
            <Table
              dataSource={cvs}
              columns={columns}
              rowKey="id"
              pagination={{
                pageSize: 10,
                showSizeChanger: true,
                showQuickJumper: true,
                showTotal: (total, range) =>
                  `${range[0]}-${range[1]} sur ${total} CVs`,
              }}
              style={{ marginTop: 16 }}
            />
          ) : (
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description="Aucun CV trouvé"
              style={{ padding: "40px 0" }}
            />
          )}
        </Spin>
      </Card>

      <Modal
        title={
          <Space>
            <FileTextOutlined />
            <span>CV de {selectedCv?.name}</span>
          </Space>
        }
        open={isModalVisible}
        onCancel={handleClose}
        footer={[
          <Button key="close" onClick={handleClose} icon={<CloseOutlined />}>
            Fermer
          </Button>,
        ]}
        width={900}
        style={{ top: 20 }}
      >
        {selectedCv && (
          <div
            style={{ maxHeight: "70vh", overflowY: "auto", padding: "0 8px" }}
          >
            {/* Header Section */}
            <Card
              style={{
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                color: "white",
                marginBottom: 24,
              }}
            >
              <div style={{ textAlign: "center", padding: "20px 0" }}>
                <Title level={2} style={{ color: "white", margin: 0 }}>
                  {selectedCv.name}
                </Title>
                <Text
                  style={{ color: "rgba(255,255,255,0.9)", fontSize: "16px" }}
                >
                  {selectedCv.title}
                </Text>
              </div>
            </Card>

            <Row gutter={[24, 24]}>
              {/* Left Column - Personal Info */}
              <Col xs={24} md={8}>
                <Card
                  size="small"
                  title="Informations Personnelles"
                  style={{ marginBottom: 16 }}
                >
                  <Space direction="vertical" style={{ width: "100%" }}>
                    <InfoItem
                      icon={<MailOutlined style={{ color: "#1890ff" }} />}
                      title="Email"
                      content={selectedCv.email}
                    />
                    {selectedCv.phone && (
                      <InfoItem
                        icon={<PhoneOutlined style={{ color: "#52c41a" }} />}
                        title="Téléphone"
                        content={selectedCv.phone}
                      />
                    )}
                    {selectedCv.location && (
                      <InfoItem
                        icon={
                          <EnvironmentOutlined style={{ color: "#fa541c" }} />
                        }
                        title="Localisation"
                        content={selectedCv.location}
                      />
                    )}
                    {selectedCv.website && (
                      <InfoItem
                        icon={<GlobalOutlined style={{ color: "#722ed1" }} />}
                        title="Site Web"
                        content={
                          <a
                            href={selectedCv.website}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {selectedCv.website}
                          </a>
                        }
                      />
                    )}
                  </Space>
                </Card>

                {/* Skills */}
                {selectedCv.skills?.length > 0 && (
                  <Card
                    size="small"
                    title="Compétences"
                    style={{ marginBottom: 16 }}
                  >
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                      {selectedCv.skills.map((skill, index) => (
                        <Tag
                          key={skill}
                          color={
                            ["blue", "green", "orange", "purple", "cyan"][
                              index % 5
                            ]
                          }
                          style={{ margin: 0 }}
                        >
                          {skill}
                        </Tag>
                      ))}
                    </div>
                  </Card>
                )}

                {/* Languages & Certifications */}
                <Space direction="vertical" style={{ width: "100%" }}>
                  {selectedCv.languages && (
                    <Card size="small" title="Langues">
                      <Text>{selectedCv.languages}</Text>
                    </Card>
                  )}
                  {selectedCv.certifications && (
                    <Card size="small" title="Certifications">
                      <Text>{selectedCv.certifications}</Text>
                    </Card>
                  )}
                </Space>
              </Col>

              {/* Right Column - Professional Info */}
              <Col xs={24} md={16}>
                {/* Summary */}
                {selectedCv.summary && (
                  <Card
                    size="small"
                    title="Profil"
                    style={{ marginBottom: 16 }}
                  >
                    <Paragraph style={{ margin: 0 }}>
                      {selectedCv.summary}
                    </Paragraph>
                  </Card>
                )}

                {/* Experience */}
                {selectedCv.experience?.length > 0 && (
                  <Card
                    size="small"
                    title="Expérience Professionnelle"
                    style={{ marginBottom: 16 }}
                  >
                    <List
                      dataSource={selectedCv.experience}
                      renderItem={(exp, idx) => (
                        <List.Item key={idx}>
                          <List.Item.Meta
                            avatar={
                              <BankOutlined
                                style={{ fontSize: 16, color: "#1890ff" }}
                              />
                            }
                            title={
                              <Space direction="vertical" size={0}>
                                <Text strong>{exp.role}</Text>
                                <Text type="secondary">{exp.company}</Text>
                                <Text
                                  type="secondary"
                                  style={{ fontSize: "12px" }}
                                >
                                  {exp.start_date} → {exp.end_date}
                                </Text>
                              </Space>
                            }
                            description={
                              exp.description && (
                                <Text style={{ fontSize: "13px" }}>
                                  {exp.description}
                                </Text>
                              )
                            }
                          />
                        </List.Item>
                      )}
                    />
                  </Card>
                )}

                {/* Education */}
                {selectedCv.education?.length > 0 && (
                  <Card size="small" title="Formation">
                    <List
                      dataSource={selectedCv.education}
                      renderItem={(edu, idx) => (
                        <List.Item key={idx}>
                          <List.Item.Meta
                            avatar={
                              <BankOutlined
                                style={{ fontSize: 16, color: "#52c41a" }}
                              />
                            }
                            title={
                              <Space direction="vertical" size={0}>
                                <Text strong>{edu.degree}</Text>
                                <Text type="secondary">{edu.institution}</Text>
                                <Text
                                  type="secondary"
                                  style={{ fontSize: "12px" }}
                                >
                                  {edu.start_year} → {edu.end_year}
                                </Text>
                              </Space>
                            }
                          />
                        </List.Item>
                      )}
                    />
                  </Card>
                )}
              </Col>
            </Row>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default CVIDS;
