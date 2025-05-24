import React, { useState } from "react";
import {
  Steps,
  Form,
  Input,
  Upload,
  Button,
  Select,
  message,
  Card,
  Divider,
  Row,
  Col,
} from "antd";
import {
  UploadOutlined,
  BankOutlined,
  MailOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
} from "@ant-design/icons";

const { Step } = Steps;
const { Option } = Select;
const { TextArea } = Input;

const EmployerSignup = () => {
  const [current, setCurrent] = useState(0);
  const [form] = Form.useForm();
  const [idFileList, setIdFileList] = useState([]);

  const next = () => setCurrent(current + 1);
  const prev = () => setCurrent(current - 1);

  const onFinish = (values) => {
    console.log("Received values:", values);
    message.success("Account created successfully!");
    // Submit to backend
  };

  const idUploadProps = {
    beforeUpload: (file) => {
      if (!file.type.match("image.*") && !file.type.match("application/pdf")) {
        message.error("You can only upload images or PDFs!");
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
      title: "Company Information",
      content: (
        <div className="max-w-2xl mx-auto">
          <Form form={form} layout="vertical">
            <Form.Item
              name="companyName"
              label="Company Name"
              rules={[
                { required: true, message: "Please input your company name!" },
              ]}
            >
              <Input
                prefix={<BankOutlined />}
                placeholder="Your Company Name"
              />
            </Form.Item>

            <Form.Item
              name="commerceRegisterNumber"
              label="Commerce Register Number"
              rules={[
                {
                  required: true,
                  message: "Please input your commerce register number!",
                },
                {
                  pattern: /^[0-9]+$/,
                  message: "Please enter a valid number!",
                },
              ]}
            >
              <Input placeholder="RC123456789" />
            </Form.Item>

            <Form.Item
              name="idProof"
              label="Upload Commerce Register"
              rules={[
                {
                  required: true,
                  message: "Please upload your commerce register proof!",
                },
              ]}
            >
              <Upload {...idUploadProps}>
                <Button icon={<UploadOutlined />}>Click to Upload</Button>
              </Upload>
            </Form.Item>

            <Form.Item
              name="industry"
              label="Industry"
              rules={[
                { required: true, message: "Please select your industry!" },
              ]}
            >
              <Select placeholder="Select your industry">
                <Option value="technology">Technology</Option>
                <Option value="finance">Finance</Option>
                <Option value="healthcare">Healthcare</Option>
                <Option value="education">Education</Option>
                <Option value="retail">Retail</Option>
              </Select>
            </Form.Item>

            <Form.Item
              name="companySize"
              label="Company Size"
              rules={[
                { required: true, message: "Please select your company size!" },
              ]}
            >
              <Select placeholder="Select company size">
                <Option value="1-10">1-10 employees</Option>
                <Option value="11-50">11-50 employees</Option>
                <Option value="51-200">51-200 employees</Option>
                <Option value="201-500">201-500 employees</Option>
                <Option value="501+">501+ employees</Option>
              </Select>
            </Form.Item>
          </Form>
        </div>
      ),
    },
    {
      title: "Contact Details",
      content: (
        <div className="max-w-2xl mx-auto">
          <Form form={form} layout="vertical">
            <Form.Item
              name="contactPerson"
              label="Contact Person"
              rules={[
                {
                  required: true,
                  message: "Please input contact person name!",
                },
              ]}
            >
              <Input placeholder="Full Name" />
            </Form.Item>

            <Form.Item
              name="email"
              label="Email"
              rules={[
                { required: true, message: "Please input your email!" },
                { type: "email", message: "Please enter a valid email!" },
              ]}
            >
              <Input
                prefix={<MailOutlined />}
                placeholder="contact@company.com"
              />
            </Form.Item>

            <Form.Item
              name="phone"
              label="Phone Number"
              rules={[
                { required: true, message: "Please input your phone number!" },
              ]}
            >
              <Input
                prefix={<PhoneOutlined />}
                placeholder="+212 6 12 34 56 78"
              />
            </Form.Item>

            <Form.Item
              name="address"
              label="Company Address"
              rules={[
                {
                  required: true,
                  message: "Please input your company address!",
                },
              ]}
            >
              <Input
                prefix={<EnvironmentOutlined />}
                placeholder="123 Business Ave, City"
              />
            </Form.Item>

            <Form.Item
              name="website"
              label="Website (Optional)"
              rules={[{ type: "url", message: "Please enter a valid URL!" }]}
            >
              <Input placeholder="https://www.example.com" />
            </Form.Item>

            <Form.Item
              name="password"
              label="Password"
              rules={[
                { required: true, message: "Please input your password!" },
              ]}
            >
              <Input.Password placeholder="At least 8 characters" />
            </Form.Item>

            <Form.Item
              name="confirmPassword"
              label="Confirm Password"
              dependencies={["password"]}
              rules={[
                { required: true },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue("password") === value) {
                      return Promise.resolve();
                    }
                    return Promise.reject("The two passwords do not match!");
                  },
                }),
              ]}
            >
              <Input.Password placeholder="Confirm your password" />
            </Form.Item>
          </Form>
        </div>
      ),
    },
    {
      title: "Complete Registration",
      content: (
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-xl font-semibold mb-4">
            Review Your Information
          </h2>
          <p className="mb-6">
            Please review your company information before submitting
          </p>

          <Button type="primary" size="large" onClick={onFinish}>
            Complete Registration
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-8">
        <h1 className="text-2xl font-bold text-center mb-8">
          Employer Registration
        </h1>

        <Steps current={current} className="mb-8">
          {steps.map((item) => (
            <Step key={item.title} title={item.title} />
          ))}
        </Steps>

        <div className="steps-content">{steps[current].content}</div>

        <div className="steps-action mt-8 flex justify-between">
          {current > 0 && <Button onClick={prev}>Previous</Button>}
          {current < steps.length - 1 && (
            <Button type="primary" onClick={next}>
              Next
            </Button>
          )}
          {current === steps.length - 1 && (
            <Button type="primary" onClick={onFinish}>
              Done
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmployerSignup;
