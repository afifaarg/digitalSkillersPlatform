import React, { useState } from "react";
import { Steps, Typography, Form, message } from "antd";
import {
  SolutionOutlined,
  ContactsOutlined,
  LockOutlined,
} from "@ant-design/icons";
import GeneralInfoStep from "./components/GeneralInfoStep";
import ContactInfoStep from "./components/ContactInfoStep";
import AccountStep from "./components/AccountStep";
import ProgressControls from "./components/ProgressControls";
import { useDispatch } from "react-redux";
import { signUpEmployeurAsync } from "../../../store/features/gestionUtilisateurs/gestionUsersThunkAction";

const { Step } = Steps;
const { Title, Text } = Typography;

const EmployerSignup = () => {
  const [current, setCurrent] = useState(0);
  const [form] = Form.useForm();
  const [accountType, setAccountType] = useState("company");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const next = async () => {
    try {
      // Validate current step fields
      await form.validateFields();
      setCurrent(current + 1);
    } catch (error) {
      console.error("Validation failed:", error);
      message.error("Please complete all required fields correctly");
    }
  };

  const prev = () => setCurrent(current - 1);

  const onFinish = async () => {
    setLoading(true);
    try {
      // Validate all fields
      await form.validateFields();

      // Get all form values
      const values = form.getFieldsValue(true);

      // Prepare payload
      const payload = {
        ...values,
        accountType: values.accountType || accountType, // Fallback to state if not in form
      };

      console.log("Submitting form data:", payload);
      await dispatch(signUpEmployeurAsync(payload));
      message.success("Registration successful!");
    } catch (error) {
      console.error("Submission error:", error);
      message.error("Registration failed. Please check your information.");
    } finally {
      setLoading(false);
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
        />
      ),
    },
    {
      title: "Contact Details",
      icon: <ContactsOutlined />,
      content: <ContactInfoStep form={form} accountType={accountType} />,
    },
    {
      title: "Account Creation",
      icon: <LockOutlined />,
      content: <AccountStep form={form} />,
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
          preserve={false} // Important for multi-step forms
          initialValues={{ accountType: "company" }} // Set default account type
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
      </div>
    </div>
  );
};

export default EmployerSignup;
