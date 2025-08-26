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
import { redirect, useNavigate } from "react-router-dom";

const { Step } = Steps;
const { Title, Text } = Typography;

const EmployerSignup = () => {
  const [current, setCurrent] = useState(0);
  const [accountType, setAccountType] = useState("company");
  const [loading, setLoading] = useState(false);
  const [formValues, setFormValues] = useState({});
  const dispatch = useDispatch();

  const initialValues = {
    account_type: "company",
    company_name: "",
    commerceRegisterNumber: "",
    firstName: "",
    lastName: "",
    industry: "",
    company_size: "",
    contact_person: "",
    email: "",
    phone: "",
    address: "",
    website: "",
    username: "",
    password: "",
    terms: false,
    dataUsage: false,
  };

  const [form] = Form.useForm();

  // Handle form field changes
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
      message.error("Please complete all required fields correctly");
    }
  };

  const prev = () => {
    // Update form values before going back
    const currentValues = form.getFieldsValue(true);
    setFormValues((prev) => ({
      ...prev,
      ...currentValues,
    }));

    setCurrent(current - 1);
  };

  const onFinish = async () => {
    setLoading(true);
    try {
      // Validate all fields
      await form.validateFields();

      // Get the final values from the form
      const finalValues = form.getFieldsValue(true);

      console.log("Submitting form data:", {
        ...formValues,
        ...finalValues,
        account_type: finalValues.account_type || accountType,
      });
      dispatch(
        signUpEmployeurAsync(
          {
            ...formValues,
            ...finalValues,
            account_type: finalValues.account_type || accountType,
          },
          handleResponseSignUp
        )
      );
      message.success("Registration successful!");
    } catch (error) {
      console.error("Submission error:", error);
      message.error("Registration failed. Please check your information.");
    } finally {
      setLoading(false);
    }
  };
  const navigate = useNavigate();
  const handleResponseSignUp = (isError) => {
    if (isError) {
      message.error("Registration failed. Please check your information.");
    } else {
      message.success("Registration successful!");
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
          onFieldsChange={handleFormChange}>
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
