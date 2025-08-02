import React, { useState } from "react";
import { Steps, Card, Typography, Divider, Form, message } from "antd";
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
  const [idFileList, setIdFileList] = useState([]);
  const [accountType, setAccountType] = useState("company");

  const next = () => setCurrent(current + 1);
  const prev = () => setCurrent(current - 1);
  const dispatch = useDispatch();
  const onFinish = (values) => {
    const payload = values;
    dispatch(signUpEmployeurAsync(payload));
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

export default EmployerSignup;
