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
  Typography,
  Card,
  Space,
  Radio,
  Checkbox,
} from "antd";
import {
  UploadOutlined,
  BankOutlined,
  MailOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
  UserOutlined,
  ArrowLeftOutlined,
  ArrowRightOutlined,
  CheckOutlined,
  SolutionOutlined,
  ContactsOutlined,
  LockOutlined,
} from "@ant-design/icons";

const { Step } = Steps;
const { Option } = Select;
const { TextArea } = Input;
const { Title, Text } = Typography;

const EmployerSignup = () => {
  const [current, setCurrent] = useState(0);
  const [form] = Form.useForm();
  const [idFileList, setIdFileList] = useState([]);
  const [accountType, setAccountType] = useState("entreprise");

  const next = () => setCurrent(current + 1);
  const prev = () => setCurrent(current - 1);

  const onFinish = (values) => {
    console.log("Received values:", values);
    message.success("Compte créé avec succès !");
    // Submit to backend
  };

  const idUploadProps = {
    beforeUpload: (file) => {
      if (!file.type.match("image.*") && !file.type.match("application/pdf")) {
        message.error(
          "Vous ne pouvez télécharger que des images ou des PDFs !"
        );
        return Upload.LIST_IGNORE;
      }
      return true;
    },
    fileList: idFileList,
    onChange: ({ fileList }) => setIdFileList(fileList),
    maxCount: 1,
  };

  const steps = [
    {
      title: "Informations",
      icon: <SolutionOutlined />,
      content: (
        <Card bordered={false} className="shadow-none">
          <Title level={4} className="mb-6">
            Informations{" "}
            {accountType === "particulier" ? "Personnelles" : "de l'Entreprise"}
          </Title>
          <Form form={form} layout="vertical">
            <Form.Item
              name="accountType"
              label="Type de Compte"
              rules={[{ required: true }]}
              initialValue="entreprise"
            >
              <Radio.Group
                onChange={(e) => setAccountType(e.target.value)}
                buttonStyle="solid"
              >
                <Radio.Button value="entreprise">Entreprise</Radio.Button>
                <Radio.Button value="startup">Startup</Radio.Button>
                <Radio.Button value="particulier">Particulier</Radio.Button>
              </Radio.Group>
            </Form.Item>

            <Divider orientation="left">
              {accountType === "particulier"
                ? "Informations Personnelles"
                : "Informations de l'Entreprise"}
            </Divider>

            {accountType !== "particulier" && (
              <>
                <Form.Item
                  name="companyName"
                  label="Nom de l'Entreprise"
                  rules={[
                    {
                      required: true,
                      message: "Veuillez saisir le nom de l'entreprise !",
                    },
                  ]}
                >
                  <Input
                    prefix={<BankOutlined className="text-gray-400" />}
                    placeholder="Nom de votre entreprise"
                    size="large"
                  />
                </Form.Item>

                <Form.Item
                  name="commerceRegisterNumber"
                  label="Numéro de Registre de Commerce"
                  rules={[
                    {
                      required: true,
                      message: "Veuillez saisir votre numéro de registre !",
                    },
                  ]}
                >
                  <Input placeholder="RC123456789" size="large" />
                </Form.Item>

                <Form.Item
                  name="idProof"
                  label="Attestation d'Enregistrement"
                  rules={[
                    {
                      required: true,
                      message: "Veuillez télécharger votre attestation !",
                    },
                  ]}
                >
                  <Upload {...idUploadProps}>
                    <Button icon={<UploadOutlined />} size="large" block>
                      Télécharger le Document
                    </Button>
                  </Upload>
                </Form.Item>
              </>
            )}

            {accountType === "particulier" && (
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
                      {
                        required: true,
                        message: "Veuillez saisir votre nom !",
                      },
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
            )}

            <Form.Item
              name="industry"
              label={
                accountType === "particulier"
                  ? "Domaine d'Activité"
                  : "Secteur d'Activité"
              }
              rules={[
                {
                  required: true,
                  message: "Veuillez sélectionner votre secteur !",
                },
              ]}
            >
              <Select placeholder="Sélectionnez votre secteur" size="large">
                <Option value="technology">Technologie</Option>
                <Option value="finance">Finance</Option>
                <Option value="healthcare">Santé</Option>
                <Option value="education">Éducation</Option>
                <Option value="retail">Commerce</Option>
                <Option value="construction">Construction</Option>
                <Option value="other">Autre</Option>
              </Select>
            </Form.Item>

            {accountType !== "particulier" && (
              <Form.Item
                name="companySize"
                label="Taille de l'Entreprise"
                rules={[
                  {
                    required: true,
                    message:
                      "Veuillez sélectionner la taille de votre entreprise !",
                  },
                ]}
              >
                <Select placeholder="Sélectionnez la taille" size="large">
                  <Option value="1-10">1-10 employés</Option>
                  <Option value="11-50">11-50 employés</Option>
                  <Option value="51-200">51-200 employés</Option>
                  <Option value="201-500">201-500 employés</Option>
                  <Option value="501+">501+ employés</Option>
                </Select>
              </Form.Item>
            )}
          </Form>
        </Card>
      ),
    },
    {
      title: "Coordonnées",
      icon: <ContactsOutlined />,
      content: (
        <Card bordered={false} className="shadow-none">
          <Title level={4} className="mb-6">
            Informations de Contact
          </Title>
          <Form form={form} layout="vertical">
            {accountType !== "particulier" && (
              <Form.Item
                name="contactPerson"
                label="Personne de Contact"
                rules={[
                  {
                    required: true,
                    message: "Veuillez saisir le nom du contact !",
                  },
                ]}
              >
                <Input
                  placeholder="Nom complet"
                  size="large"
                  prefix={<UserOutlined className="text-gray-400" />}
                />
              </Form.Item>
            )}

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
                placeholder="contact@entreprise.com"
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

            <Form.Item
              name="address"
              label={
                accountType === "particulier"
                  ? "Adresse"
                  : "Adresse de l'Entreprise"
              }
              rules={[
                {
                  required: true,
                  message: "Veuillez saisir votre adresse !",
                },
              ]}
            >
              <Input
                prefix={<EnvironmentOutlined className="text-gray-400" />}
                placeholder="123 Avenue des Entreprises, Casablanca"
                size="large"
              />
            </Form.Item>

            <Form.Item
              name="website"
              label="Site Web (Optionnel)"
              rules={[
                { type: "url", message: "Veuillez saisir une URL valide !" },
              ]}
            >
              <Input
                placeholder="https://www.votreentreprise.com"
                size="large"
              />
            </Form.Item>
          </Form>
        </Card>
      ),
    },
    {
      title: "Creation de Compte",
      icon: <LockOutlined />,
      content: (
        <Card bordered={false} className="shadow-none text-center">
          <LockOutlined className="text-5xl text-blue-500 mb-4" />
          <Title level={3} className="mb-2">
            Finalisation de Votre Compte
          </Title>
          <Text type="secondary" className="text-lg">
            Créez vos identifiants pour accéder à votre compte
          </Text>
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
                placeholder="jeanemp2024"
                size="large"
              />
            </Form.Item>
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
              <Input.Password placeholder="8 caractères minimum" size="large" />
            </Form.Item>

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

            <Form.Item
              name="conditions"
              valuePropName="checked"
              rules={[
                {
                  validator: (_, value) =>
                    value
                      ? Promise.resolve()
                      : Promise.reject("Vous devez accepter les conditions"),
                },
              ]}
            >
              <Checkbox>
                J'accepte les <a href="#">conditions générales</a> et la{" "}
                <a href="#">politique de confidentialité</a>
              </Checkbox>
            </Form.Item>
          </Form>
        </Card>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-sm p-6">
        <div className="text-center mb-8">
          <Title level={2} className="mb-2">
            Inscription Entreprise
          </Title>
          <Text type="secondary">
            Créez votre compte pour trouver les meilleurs prestataires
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

export default EmployerSignup;
