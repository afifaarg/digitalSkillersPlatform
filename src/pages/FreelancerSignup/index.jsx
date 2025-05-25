import React, { useState } from "react";
import {
  Steps,
  Form,
  Input,
  Upload,
  Button,
  Select,
  message,
  Divider,
  Row,
  Col,
  Avatar,
  Typography,
  Card,
  Space,
  Radio,
  Checkbox,
} from "antd";
import {
  UploadOutlined,
  UserOutlined,
  MailOutlined,
  PhoneOutlined,
  IdcardOutlined,
  ArrowLeftOutlined,
  ArrowRightOutlined,
  CheckOutlined,
  SolutionOutlined,
  ProfileOutlined,
  LockOutlined,
} from "@ant-design/icons";

const { Step } = Steps;
const { Option } = Select;
const { TextArea } = Input;
const { Title, Text } = Typography;

const FreelancerSignup = () => {
  const [current, setCurrent] = useState(0);
  const [form] = Form.useForm();
  const [idFileList, setIdFileList] = useState([]);
  const [portfolioFiles, setPortfolioFiles] = useState([]);
  const [profileImage, setProfileImage] = useState(null);
  const [userType, setUserType] = useState("freelancer");

  const next = () => setCurrent(current + 1);
  const prev = () => setCurrent(current - 1);

  const onFinish = (values) => {
    console.log("Received values:", values);
    message.success("Compte créé avec succès !");
    // Submit to backend
  };

  const idUploadProps = {
    beforeUpload: (file) => {
      if (!file.type.match("image.*")) {
        message.error("Vous ne pouvez télécharger que des fichiers image !");
        return Upload.LIST_IGNORE;
      }
      return true;
    },
    fileList: idFileList,
    onChange: ({ fileList }) => setIdFileList(fileList),
    maxCount: 1,
  };

  const portfolioUploadProps = {
    beforeUpload: (file) => {
      if (!file.type.match("image.*") && !file.type.match("application/pdf")) {
        message.error(
          "Vous ne pouvez télécharger que des images ou des PDFs !"
        );
        return Upload.LIST_IGNORE;
      }
      return true;
    },
    fileList: portfolioFiles,
    onChange: ({ fileList }) => setPortfolioFiles(fileList),
    multiple: true,
  };

  const profileUploadProps = {
    beforeUpload: (file) => {
      if (!file.type.match("image.*")) {
        message.error("Vous ne pouvez télécharger que des fichiers image !");
        return Upload.LIST_IGNORE;
      }
      setProfileImage(file);
      return false;
    },
    showUploadList: false,
  };

  const steps = [
    {
      title: "Informations Générales",
      icon: <SolutionOutlined />,
      content: (
        <Card bordered={false} className="shadow-none">
          <Title level={4} className="mb-6">
            Informations Personnelles et Professionnelles
          </Title>
          <Form form={form} layout="vertical">
            <Divider orientation="left">Informations Professionnelles</Divider>
            <Form.Item
              name="userType"
              label="Type de Compte"
              rules={[{ required: true }]}
              initialValue="freelancer"
            >
              <Radio.Group
                onChange={(e) => setUserType(e.target.value)}
                buttonStyle="solid"
              >
                <Radio.Button value="freelancer">Freelance</Radio.Button>
                <Radio.Button value="autoentrepreneur">
                  Auto-entrepreneur
                </Radio.Button>
                <Radio.Button value="startup">Startup/Entreprise</Radio.Button>
              </Radio.Group>
            </Form.Item>

            {userType === "autoentrepreneur" && (
              <Form.Item
                name="numCarteAutoentrepreneur"
                label="Numéro de Carte d'Auto-entrepreneur"
                rules={[
                  {
                    required: true,
                    message: "Veuillez saisir votre numéro de carte !",
                  },
                ]}
              >
                <Input
                  prefix={<IdcardOutlined className="text-gray-400" />}
                  placeholder="123456789"
                  size="large"
                />
              </Form.Item>
            )}

            {userType === "startup" && (
              <Form.Item
                name="registreCommerce"
                label="Numéro de Registre de Commerce"
                rules={[
                  {
                    required: true,
                    message: "Veuillez saisir votre numéro de registre !",
                  },
                ]}
              >
                <Input
                  prefix={<IdcardOutlined className="text-gray-400" />}
                  placeholder="RC123456789"
                  size="large"
                />
              </Form.Item>
            )}
            <Form.Item
              name="secteurActivite"
              label="Secteur d'Activité"
              rules={[
                {
                  required: true,
                  message: "Veuillez sélectionner votre secteur !",
                },
              ]}
            >
              <Select placeholder="Sélectionnez votre secteur" size="large">
                <Option value="informatique">
                  Informatique et Technologie
                </Option>
                <Option value="design">Design et Création</Option>
                <Option value="marketing">Marketing Digital</Option>
                <Option value="consulting">Consulting</Option>
                <Option value="education">Éducation et Formation</Option>
              </Select>
            </Form.Item>

            <Divider orientation="left">Informations Personnelles</Divider>

            <Row gutter={24}>
              <Col span={12}>
                <Form.Item
                  name="firstName"
                  label="Prénom"
                  rules={[
                    {
                      required: true,
                      message: "Veuillez saisir votre prénom !",
                    },
                  ]}
                >
                  <Input
                    prefix={<UserOutlined className="text-gray-400" />}
                    placeholder="Jean"
                    size="large"
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  name="lastName"
                  label="Nom"
                  rules={[
                    { required: true, message: "Veuillez saisir votre nom !" },
                  ]}
                >
                  <Input
                    prefix={<UserOutlined className="text-gray-400" />}
                    placeholder="Dupont"
                    size="large"
                  />
                </Form.Item>
              </Col>
            </Row>

            <Form.Item
              name="email"
              label="Email"
              rules={[
                { required: true, message: "Veuillez saisir votre email !" },
                { type: "email", message: "Veuillez saisir un email valide !" },
              ]}
            >
              <Input
                prefix={<MailOutlined className="text-gray-400" />}
                placeholder="jean.dupont@example.com"
                size="large"
              />
            </Form.Item>

            <Form.Item
              name="phone"
              label="Numéro de Téléphone"
              rules={[
                {
                  required: true,
                  message: "Veuillez saisir votre numéro de téléphone !",
                },
              ]}
            >
              <Input
                prefix={<PhoneOutlined className="text-gray-400" />}
                placeholder="+212 6 12 34 56 78"
                size="large"
              />
            </Form.Item>
          </Form>
        </Card>
      ),
    },
    {
      title: "Profil Professionnel",
      icon: <ProfileOutlined />,
      content: (
        <Card bordered={false} className="shadow-none">
          <Title level={4} className="mb-6">
            Création de Votre Profil
          </Title>
          <Form form={form} layout="vertical">
            <Form.Item
              name="titreProfil"
              label="Titre de Profil"
              rules={[
                {
                  required: true,
                  message: "Veuillez saisir un titre pour votre profil !",
                },
              ]}
            >
              <Input placeholder="Ex: Développeur Web Fullstack" size="large" />
            </Form.Item>

            <Form.Item
              name="competences"
              label="Compétences"
              rules={[
                {
                  required: true,
                  message: "Veuillez sélectionner vos compétences !",
                },
              ]}
            >
              <Select
                mode="tags"
                placeholder="Sélectionnez vos compétences"
                size="large"
                optionLabelProp="label"
              >
                <Option value="developpement-web" label="Web">
                  Développement Web
                </Option>
                <Option value="design-graphique" label="Design">
                  Design Graphique
                </Option>
                <Option value="marketing-digital" label="Marketing">
                  Marketing Digital
                </Option>
                <Option value="developpement-mobile" label="Mobile">
                  Développement Mobile
                </Option>
                <Option value="redaction" label="Rédaction">
                  Rédaction
                </Option>
              </Select>
            </Form.Item>

            <Form.Item
              name="experience"
              label="Années d'Expérience"
              rules={[
                {
                  required: true,
                  message: "Veuillez sélectionner votre expérience !",
                },
              ]}
            >
              <Select placeholder="Sélectionnez votre expérience" size="large">
                <Option value="0-1">0-1 ans</Option>
                <Option value="1-3">1-3 ans</Option>
                <Option value="3-5">3-5 ans</Option>
                <Option value="5+">5+ ans</Option>
              </Select>
            </Form.Item>

            <Form.Item
              name="bio"
              label="Description Professionnelle"
              rules={[
                {
                  required: true,
                  message: "Veuillez écrire une description professionnelle !",
                },
              ]}
            >
              <TextArea
                rows={4}
                placeholder="Décrivez votre parcours professionnel, vos compétences et vos réalisations..."
                size="large"
                showCount
                maxLength={500}
              />
            </Form.Item>

            <Row gutter={24}>
              <Col span={12}>
                <Form.Item label="Photo de Profil">
                  <Space direction="vertical" align="center">
                    <Upload {...profileUploadProps}>
                      <Avatar
                        size={100}
                        icon={<UserOutlined />}
                        src={
                          profileImage
                            ? URL.createObjectURL(profileImage)
                            : null
                        }
                        className="cursor-pointer border-2 border-dashed border-gray-300 hover:border-blue-500 transition-colors"
                      />
                    </Upload>
                    <Text type="secondary">Cliquez pour télécharger</Text>
                  </Space>
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  name="portfolio"
                  label="Portfolio (Projets Réalisés)"
                >
                  <Upload {...portfolioUploadProps}>
                    <Button
                      icon={<UploadOutlined />}
                      size="large"
                      block
                      className="h-full flex items-center justify-center"
                    >
                      Télécharger des Projets
                    </Button>
                  </Upload>
                </Form.Item>
              </Col>
            </Row>
          </Form>
        </Card>
      ),
    },
    {
      title: "Création de Compte",
      icon: <LockOutlined />,
      content: (
        <Card bordered={false} className="shadow-none text-center">
          <div className="py-8">
            <LockOutlined className="text-5xl text-blue-500 mb-4" />
            <Title level={3} className="mb-2">
              Finalisation de Votre Compte
            </Title>
            <Text type="secondary" className="text-lg">
              Créez vos identifiants pour accéder à votre compte
            </Text>

            <div className="mt-8 max-w-md mx-auto">
              <Form form={form} layout="vertical">
                <Form.Item
                  name="pseudo"
                  label="Votre Pseudo"
                  rules={[
                    { required: true, message: "Veuillez saisir un pseudo !" },
                  ]}
                >
                  <Input
                    prefix={<UserOutlined className="text-gray-400" />}
                    placeholder="jeandev2023"
                    size="large"
                  />
                </Form.Item>

                <Row gutter={24}>
                  <Col span={12}>
                    <Form.Item
                      name="password"
                      label="Mot de Passe"
                      rules={[
                        {
                          required: true,
                          message: "Veuillez saisir un mot de passe !",
                        },
                      ]}
                    >
                      <Input.Password
                        placeholder="8 caractères minimum"
                        size="large"
                      />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item
                      name="confirmPassword"
                      label="Confirmer le Mot de Passe"
                      dependencies={["password"]}
                      rules={[
                        { required: true },
                        ({ getFieldValue }) => ({
                          validator(_, value) {
                            if (!value || getFieldValue("password") === value) {
                              return Promise.resolve();
                            }
                            return Promise.reject(
                              "Les mots de passe ne correspondent pas !"
                            );
                          },
                        }),
                      ]}
                    >
                      <Input.Password
                        placeholder="Confirmez votre mot de passe"
                        size="large"
                      />
                    </Form.Item>
                  </Col>
                </Row>

                <Form.Item
                  name="conditions"
                  valuePropName="checked"
                  rules={[
                    {
                      validator: (_, value) =>
                        value
                          ? Promise.resolve()
                          : Promise.reject(
                              "Vous devez accepter les conditions"
                            ),
                    },
                  ]}
                >
                  <Checkbox>
                    J'accepte les <a href="#">conditions générales</a> et la{" "}
                    <a href="#">politique de confidentialité</a>
                  </Checkbox>
                </Form.Item>
              </Form>
            </div>
          </div>
        </Card>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-sm p-6">
        <div className="text-center mb-8">
          <Title level={2} className="mb-2">
            Inscription Professionnelle
          </Title>
          <Text type="secondary">
            Complétez votre profil pour commencer à recevoir des projets
          </Text>
        </div>

        <Steps
          current={current}
          className="mb-8"
          direction="horizontal"
          responsive={false}
        >
          {steps.map((item) => (
            <Step key={item.title} title={item.title} icon={item.icon} />
          ))}
        </Steps>

        <div className="steps-content px-4">{steps[current].content}</div>

        <div className="steps-action mt-8 flex justify-between">
          <div>
            {current > 0 && (
              <Button
                onClick={prev}
                size="large"
                className="rounded-lg"
                icon={<ArrowLeftOutlined />}
              >
                Précédent
              </Button>
            )}
          </div>
          <div>
            {current < steps.length - 1 ? (
              <Button
                type="primary"
                onClick={next}
                size="large"
                className="rounded-lg"
                icon={<ArrowRightOutlined />}
              >
                Suivant
              </Button>
            ) : (
              <Button
                type="primary"
                onClick={onFinish}
                size="large"
                className="rounded-lg"
                icon={<CheckOutlined />}
              >
                Finaliser l'Inscription
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FreelancerSignup;
