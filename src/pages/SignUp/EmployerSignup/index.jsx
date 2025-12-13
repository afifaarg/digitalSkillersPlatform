import React, { useState } from "react";
import { Steps, Typography, Form, Modal } from "antd";
import {
  SolutionOutlined,
  ContactsOutlined,
  LockOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
} from "@ant-design/icons";
import GeneralInfoStep from "./components/GeneralInfoStep";
import ContactInfoStep from "./components/ContactInfoStep";
import AccountStep from "./components/AccountStep";
import ProgressControls from "./components/ProgressControls";
import { useDispatch } from "react-redux";
import { signUpEmployeurAsync } from "../../../store/features/gestionUtilisateurs/gestionUsersThunkAction";
import { redirect, useNavigate } from "react-router-dom";

const { Step } = Steps;
const { Title, Text } = Typography;

const EmployerSignup = () => {
  const [current, setCurrent] = useState(0);
  const [accountType, setAccountType] = useState("company");
  const [loading, setLoading] = useState(false);
  const [formValues, setFormValues] = useState({});
  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState(""); // 'success' or 'error'
  const [modalMessage, setModalMessage] = useState("");
  const dispatch = useDispatch();

  const initialValues = {
    account_type: "company",
    company_name: "",
    registre_commerce: "",
    first_name: "",
    last_name: "",
    industry: "",
    company_size: "",
    contact_person: "",
    country: "",
    email: "",
    phone: "",
    address: "",
    // website: "",
    username: "",
    password: "",
    terms: false,
    dataUsage: false,
  };

  const [form] = Form.useForm();

  const handleFormChange = (changedFields, allFields) => {
    const updatedValues = {};
    allFields.forEach((field) => {
      updatedValues[field.name[0]] = field.value;
    });

    setFormValues((prev) => ({
      ...prev,
      ...updatedValues,
    }));
  };

  const next = async () => {
    try {
      await form.validateFields();
      const currentValues = form.getFieldsValue(true);
      setFormValues((prev) => ({
        ...prev,
        ...currentValues,
      }));

      setCurrent(current + 1);
    } catch (error) {
      console.error("Validation failed:", error);
      showModal("error", "Please complete all required fields correctly");
    }
  };

  const prev = () => {
    const currentValues = form.getFieldsValue(true);
    setFormValues((prev) => ({
      ...prev,
      ...currentValues,
    }));

    setCurrent(current - 1);
  };

  const onFinish = async () => {
    try {
      await form.validateFields();
      const finalValues = form.getFieldsValue(true);

      console.log("Submitting form data:", {
        ...formValues,
        ...finalValues,
        is_foreign: formValues.country?.toLowerCase() !== "algeria",
        account_type: finalValues.account_type || accountType,
      });

      setLoading(true);
      dispatch(
        signUpEmployeurAsync(
          {
            ...formValues,
            ...finalValues,
            is_foreign: formValues.country?.toLowerCase() !== "algeria",
            account_type: finalValues.account_type || accountType,
          },
          handleResponseSignUp
        )
      );
    } catch (error) {
      console.error("Validation failed:", error);
      showModal("error", "Please complete all required fields correctly");
    }
  };

  const navigate = useNavigate();

  const handleResponseSignUp = (isError) => {
    setLoading(false);
    if (isError) {
      showModal("error", "Registration failed. Please check your information.");
    } else {
      showModal(
        "success",
        "Registration successful! You can now login with your credentials."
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
      navigate("/login");
    }
  };

  const steps = [
    {
      title: "Information",
      icon: <SolutionOutlined />,
      content: (
        <GeneralInfoStep
          form={form}
          accountType={accountType}
          setAccountType={setAccountType}
          initialValues={initialValues}
          onFormChange={handleFormChange}
          formValues={formValues}
        />
      ),
    },
    {
      title: "Contact Details",
      icon: <ContactsOutlined />,
      content: (
        <ContactInfoStep
          form={form}
          accountType={accountType}
          initialValues={initialValues}
          onFormChange={handleFormChange}
          formValues={formValues}
        />
      ),
    },
    {
      title: "Account Creation",
      icon: <LockOutlined />,
      content: (
        <AccountStep
          form={form}
          initialValues={initialValues}
          onFormChange={handleFormChange}
          formValues={formValues}
        />
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-sm p-6">
        <div className="text-center mb-8">
          <Title level={2} className="mb-2">
            Employer Registration
          </Title>
          <Text type="secondary">
            Create your account to find the best service providers
          </Text>
        </div>

        <Steps current={current} className="mb-8">
          {steps.map((item) => (
            <Step key={item.title} title={item.title} icon={item.icon} />
          ))}
        </Steps>

        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          preserve={false}
          initialValues={{ ...initialValues, ...formValues }}
          onFieldsChange={handleFormChange}
        >
          {steps[current].content}

          <ProgressControls
            current={current}
            steps={steps}
            prev={prev}
            next={next}
            onFinish={onFinish}
            loading={loading}
          />
        </Form>

        <Modal
          visible={modalVisible}
          onOk={handleModalOk}
          onCancel={() => setModalVisible(false)}
          cancelButtonProps={
            modalType === "success" ? { style: { display: "none" } } : {}
          }
          okText={modalType === "success" ? "Go to Login" : "Try Again"}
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
    </div>
  );
};

export default EmployerSignup;
