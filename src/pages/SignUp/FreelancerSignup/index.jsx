import React, { useState } from "react";
import { Steps, Card, Typography, Divider, Form, message } from "antd";
import {
  SolutionOutlined,
  ProfileOutlined,
  LockOutlined,
} from "@ant-design/icons";
import GeneralInfoStep from "./components/GeneralInfoStep";
import ProfileStep from "./components/ProfileStep";
import AccountStep from "./components/AccountStep";
import ProgressControls from "./components/ProgressControls";

const { Step } = Steps;
const { Title, Text } = Typography;

const FreelancerSignup = () => {
  const [current, setCurrent] = useState(0);
  const [form] = Form.useForm();
  const [userType, setUserType] = useState("freelancer");
  const [portfolioFiles, setPortfolioFiles] = useState([]);

  const next = () => setCurrent(current + 1);
  const prev = () => setCurrent(current - 1);

  const generateUsername = (firstName, lastName) => {
    const cleanFirst = firstName.toLowerCase().replace(/\s+/g, '');
    const cleanLast = lastName.toLowerCase().replace(/\s+/g, '');
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    return `${cleanFirst}.${cleanLast}${randomNum}`;
  };

  const onValuesChange = (changedValues, allValues) => {
    if (changedValues.firstName || changedValues.lastName) {
      if (allValues.firstName && allValues.lastName) {
        form.setFieldsValue({
          username: generateUsername(allValues.firstName, allValues.lastName)
        });
      }
    }
  };

  const onFinish = (values) => {
    console.log("Received values:", values);
    message.success("Account created successfully!");
    // Submit to backend
  };

  const steps = [
    {
      title: "General Information",
      icon: <SolutionOutlined />,
      content: (
        <GeneralInfoStep 
          form={form} 
          userType={userType} 
          setUserType={setUserType} 
          onValuesChange={onValuesChange}
        />
      ),
    },
    {
      title: "Professional Profile",
      icon: <ProfileOutlined />,
      content: (
        <ProfileStep 
          form={form} 
          portfolioFiles={portfolioFiles} 
          setPortfolioFiles={setPortfolioFiles} 
        />
      ),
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
            Professional Registration
          </Title>
          <Text type="secondary">
            Complete your profile to start receiving projects
          </Text>
        </div>

        <Steps current={current} className="mb-8">
          {steps.map((item) => (
            <Step key={item.title} title={item.title} icon={item.icon} />
          ))}
        </Steps>

        <div className="steps-content px-4">{steps[current].content}</div>

        <ProgressControls 
          current={current} 
          steps={steps} 
          prev={prev} 
          next={next} 
          onFinish={onFinish} 
        />
      </div>
    </div>
  );
};

export default FreelancerSignup;