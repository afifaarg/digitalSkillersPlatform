import React, { useState } from "react";
import { LockOutlined, MailOutlined } from "@ant-design/icons";
import {
  Button,
  Checkbox,
  Form,
  Input,
  Divider,
  Modal,
  message,
  Select,
} from "antd";
import { useNavigate, Link } from "react-router-dom";

const { Option } = Select;

const LoginPage = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [forgotPasswordModalVisible, setForgotPasswordModalVisible] =
    useState(false);
  const [forgotPasswordForm] = Form.useForm();
  const [fieldsDisabled, setFieldsDisabled] = useState(true);
  const [modalFieldsDisabled, setModalFieldsDisabled] = useState(true);

  const onFinish = (values) => {
    console.log("Login values:", values);
    if (values.userType === "serviceSeeker") {
       const user = {
        id: 1,
        name: "John Doe",
        email: "john@example.com",
        role: "employer",
        token: "fake-jwt-token",
      };
      localStorage.setItem("user", JSON.stringify(user));
  
      navigate("/pricing");
     
    }else if (values.userType === "freelancer") {
      const user = {
        id: 2,
        name: "Jane Smith",
        email: "jane@gmail.com",
        role: "freelancer",
        token: "fake-jwt-token-freelancer",
      };
      localStorage.setItem("user", JSON.stringify(user));
      navigate("/profile");
    }
  };

  const handleForgotPassword = () => {
    setForgotPasswordModalVisible(true);
  };

  const handleForgotPasswordSubmit = (values) => {
    console.log("Forgot password values:", values);
    message.success(
      `Un lien de réinitialisation a été envoyé à ${values.email} `
    );
    setForgotPasswordModalVisible(false);
    forgotPasswordForm.resetFields();
    setModalFieldsDisabled(true);
  };

  const handleCancelForgotPassword = () => {
    setForgotPasswordModalVisible(false);
    forgotPasswordForm.resetFields();
    setModalFieldsDisabled(true);
  };

  const handleUserTypeChange = (value) => {
    setFieldsDisabled(false);
    form.setFieldsValue({ email: undefined, password: undefined });
  };

  const handleModalUserTypeChange = (value) => {
    setModalFieldsDisabled(false);
    forgotPasswordForm.setFieldsValue({ email: undefined });
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gray-50">
      {/* Right Section - Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-primary">Connexion</h1>
            <p className="text-gray-600">
              Entrez vos identifiants pour accéder à votre compte
            </p>
          </div>

          <Form
            form={form}
            name="login"
            initialValues={{ remember: true }}
            onFinish={onFinish}
            layout="vertical"
          >
            <Form.Item
              name="userType"
              label="Vous êtes"
              help="Sélectionnez votre profil pour pouvoir vous connecter."
              rules={[
                {
                  required: true,
                  message: "Veuillez sélectionner votre profil!",
                },
              ]}
            >
              <Select
                size="large"
                onChange={handleUserTypeChange}
                placeholder="Sélectionnez votre profil"
              >
                <Option value="serviceSeeker">Service Seeker </Option>
                <Option value="freelancer">Service Provider</Option>
              </Select>
            </Form.Item>

            <Form.Item
              name="email"
              label="Adresse Email"
              rules={[
                {
                  required: true,
                  message: "Veuillez entrer votre adresse email!",
                },
                {
                  type: "email",
                  message: "Veuillez entrer une adresse email valide!",
                },
              ]}
            >
              <Input
                prefix={<MailOutlined className="text-gray-400" />}
                placeholder="votre@email.com"
                size="large"
                disabled={fieldsDisabled}
              />
            </Form.Item>

            <Form.Item
              name="password"
              label="Mot de passe"
              rules={[
                {
                  required: true,
                  message: "Veuillez entrer votre mot de passe!",
                },
              ]}
            >
              <Input.Password
                prefix={<LockOutlined className="text-gray-400" />}
                type="password"
                placeholder="••••••••"
                size="large"
                disabled={fieldsDisabled}
              />
            </Form.Item>

            <div className="flex justify-between items-center mb-6">
              <Form.Item name="remember" valuePropName="checked" noStyle>
                <Checkbox disabled={fieldsDisabled}>
                  Se souvenir de moi
                </Checkbox>
              </Form.Item>

              <button
                type="button"
                onClick={handleForgotPassword}
                className="text-primary hover:underline text-sm font-medium cursor-pointer"
                disabled={fieldsDisabled}
              >
                Mot de passe oublié?
              </button>
            </div>

            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                size="large"
                block
                style={{ backgroundColor: "#004792", borderColor: "#004792" }}
                disabled={fieldsDisabled}
              >
                Se connecter
              </Button>
            </Form.Item>

            <Divider plain>ou</Divider>

            <div className="text-center">
              <p className="text-gray-600">
                Vous n'avez pas de compte?{" "}
                <Link
                  to="/signup"
                  className="text-primary hover:text-[#003366] font-medium"
                >
                  S'inscrire
                </Link>
              </p>
            </div>
          </Form>
        </div>
      </div>
      {/* Left Section - Image/Animation */}
      <div className="w-full md:w-1/2 bg-gradient-to-br from-primary to-[#002d5a] flex items-center justify-center p-8">
        <div className="max-w-md text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Bienvenue sur Mise en Relation
          </h2>
          <p className="text-gray-200 mb-8">
            Connectez-vous pour accéder à votre espace personnel et commencer à
            établir des relations professionnelles.
          </p>
          <div className="bg-white bg-opacity-20 rounded-lg p-4">
            <div className="h-64 flex items-center justify-center text-white">
              <svg
                className="w-32 h-32"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                ></path>
              </svg>
            </div>
          </div>
        </div>
      </div>
      {/* Forgot Password Modal */}
      <Modal
        title="Réinitialisation du mot de passe"
        visible={forgotPasswordModalVisible}
        onCancel={handleCancelForgotPassword}
        footer={null}
      >
        <Form
          form={forgotPasswordForm}
          layout="vertical"
          onFinish={handleForgotPasswordSubmit}
        >
          <p className="mb-4">
            Veuillez sélectionner votre profil et entrer votre adresse email.
            Nous vous enverrons un lien pour réinitialiser votre mot de passe.
          </p>

          <Form.Item
            name="email"
            label="Adresse Email"
            rules={[
              {
                required: true,
                message: "Veuillez entrer votre adresse email!",
              },
              {
                type: "email",
                message: "Veuillez entrer une adresse email valide!",
              },
            ]}
          >
            <Input
              prefix={<MailOutlined className="text-gray-400" />}
              placeholder="votre@email.com"
              size="large"
            />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" size="large" block>
              Envoyer le lien de réinitialisation
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default LoginPage;
