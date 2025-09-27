import React, { useState } from "react";
import {
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  LockOutlined,
  MailOutlined,
} from "@ant-design/icons";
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
import { useDispatch, useSelector } from "react-redux";
import { signInAuthAsync } from "../../store/features/gestionUtilisateurs/gestionUsersThunkAction";
import { selectSignInAuth } from "../../store/features/gestionUtilisateurs/gestionUsersSlice";

const { Option } = Select;

const LoginPage = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [forgotPasswordModalVisible, setForgotPasswordModalVisible] =
    useState(false);
  const [forgotPasswordForm] = Form.useForm();
  const [fieldsDisabled, setFieldsDisabled] = useState(true);
  const [modalFieldsDisabled, setModalFieldsDisabled] = useState(true);
  const dispatch = useDispatch();
  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState(""); // 'success' or 'error'
  const [modalMessage, setModalMessage] = useState("");
  const { data: authData, loading, isError } = useSelector(selectSignInAuth);
  const handleResponse = (isError, error) => {
    if (isError) {
      showModal(
        "error",
        error || "Login failed. Please check your information."
      );
    } else {
      showModal(
        "success",
        "Login successful! You can now login with your credentials."
      );
    }
  };

  const showModal = (type, message) => {
    setModalType(type);
    setModalMessage(message);
    setModalVisible(true);
  };

  const handleModalOk = () => {
    setModalVisible(false);
    if (modalType === "success") {
      if (authData.role === "FREELANCER") {
        localStorage.setItem("accessToken", authData?.access);
        localStorage.setItem("refreshToken", authData?.refresh);
        localStorage.setItem("user_id", authData?.user_id);
        localStorage.setItem("Userid", authData?.id);
        localStorage.setItem("role", authData?.role);
        navigate("/profile");
      } else if (authData.role === "EMPLOYER") {
        localStorage.setItem("accessToken", authData?.access);
        localStorage.setItem("refreshToken", authData?.refresh);
        localStorage.setItem("user_id", authData?.user_id);
        localStorage.setItem("Userid", authData?.id);
        localStorage.setItem("role", authData?.role);
        navigate("/employer/dashboard");
      } else {
        navigate("/login");
      }
    }
  };
  const onFinish = (values) => {
    const payload = {
      username: values["username"],
      password: values["password"],
    };
    dispatch(signInAuthAsync(payload, handleResponse));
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
            {/* <Form.Item
              name="userType"
              label="Vous êtes"
              help="Sélectionnez votre profil pour pouvoir vous connecter."
              rules={[
                {
                  required: true,
                  message: "Veuillez sélectionner votre profil!",
                },
              ]}>
              <Select
                size="large"
                onChange={handleUserTypeChange}
                placeholder="Sélectionnez votre profil">
                <Option value="serviceSeeker">Service Seeker </Option>
                <Option value="freelancer">Service Provider</Option>
              </Select>
            </Form.Item> */}

            <Form.Item
              name="username"
              label="Nom d'utilisateur"
              rules={[
                {
                  required: true,
                  message: "Veuillez entrer username!",
                },
              ]}
            >
              <Input
                prefix={<MailOutlined className="text-gray-400" />}
                placeholder="vote username"
                size="large"
                //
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
                //
              />
            </Form.Item>

            <div className="flex justify-between items-center mb-6">
              <Form.Item name="remember" valuePropName="checked" noStyle>
                <Checkbox>Se souvenir de moi</Checkbox>
              </Form.Item>

              <button
                type="button"
                onClick={handleForgotPassword}
                className="text-primary hover:underline text-sm font-medium cursor-pointer"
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
                loading={loading}
                style={{ backgroundColor: "#004792", borderColor: "#004792" }}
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
      <Modal
        visible={modalVisible}
        onOk={handleModalOk}
        onCancel={() => setModalVisible(false)}
        cancelButtonProps={
          modalType === "success" ? { style: { display: "none" } } : {}
        }
        okText={modalType === "success" ? "OK" : "Try Again"}
        closable={false}
        maskClosable={false}
      >
        <div style={{ textAlign: "center", padding: "20px 0" }}>
          {modalType === "success" ? (
            <CheckCircleOutlined
              style={{
                fontSize: "48px",
                color: "#52c41a",
                marginBottom: "16px",
              }}
            />
          ) : (
            <ExclamationCircleOutlined
              style={{
                fontSize: "48px",
                color: "#ff4d4f",
                marginBottom: "16px",
              }}
            />
          )}
          <p>{modalMessage}</p>
        </div>
      </Modal>
    </div>
  );
};

export default LoginPage;
