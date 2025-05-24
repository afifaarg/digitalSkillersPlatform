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
  Avatar,
} from "antd";
import {
  UploadOutlined,
  UserOutlined,
  MailOutlined,
  PhoneOutlined,
  IdcardOutlined,
} from "@ant-design/icons";

const { Step } = Steps;
const { Option } = Select;
const { TextArea } = Input;

const FreelancerSignup = () => {
  const [current, setCurrent] = useState(0);
  const [form] = Form.useForm();
  const [idFileList, setIdFileList] = useState([]);
  const [portfolioFiles, setPortfolioFiles] = useState([]);
  const [profileImage, setProfileImage] = useState(null);

  const next = () => setCurrent(current + 1);
  const prev = () => setCurrent(current - 1);

  const onFinish = (values) => {
    console.log("Received values:", values);
    message.success("Account created successfully!");
    // Submit to backend
  };

  const idUploadProps = {
    beforeUpload: (file) => {
      if (!file.type.match("image.*")) {
        message.error("You can only upload image files!");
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
        message.error("You can only upload images or PDFs!");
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
        message.error("You can only upload image files!");
        return Upload.LIST_IGNORE;
      }
      setProfileImage(file);
      return false; // Prevent automatic upload
    },
    showUploadList: false,
  };

  const steps = [
    {
      title: "Personal Information",
      content: (
        <div className="max-w-2xl mx-auto">
          <Form form={form} layout="vertical">
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  name="firstName"
                  label="First Name"
                  rules={[
                    {
                      required: true,
                      message: "Please input your first name!",
                    },
                  ]}
                >
                  <Input prefix={<UserOutlined />} placeholder="John" />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  name="lastName"
                  label="Last Name"
                  rules={[
                    { required: true, message: "Please input your last name!" },
                  ]}
                >
                  <Input prefix={<UserOutlined />} placeholder="Doe" />
                </Form.Item>
              </Col>
            </Row>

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
                placeholder="john.doe@example.com"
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
      title: "Professional Details",
      content: (
        <div className="max-w-2xl mx-auto">
          <Form form={form} layout="vertical">
            <Form.Item
              name="autoEntrepreneurNumber"
              label="Auto-Entrepreneur Registration Number"
              rules={[
                {
                  required: true,
                  message: "Please input your registration number!",
                },
                {
                  pattern: /^[0-9]+$/,
                  message: "Please enter a valid number!",
                },
              ]}
            >
              <Input prefix={<IdcardOutlined />} placeholder="123456789" />
            </Form.Item>

            <Form.Item
              name="idProof"
              label="Upload Registration Card"
              rules={[
                {
                  required: true,
                  message: "Please upload your registration proof!",
                },
              ]}
            >
              <Upload {...idUploadProps}>
                <Button icon={<UploadOutlined />}>Click to Upload</Button>
              </Upload>
            </Form.Item>

            <Form.Item
              name="skills"
              label="Skills/Expertise"
              rules={[
                { required: true, message: "Please select your skills!" },
              ]}
            >
              <Select mode="tags" placeholder="Select your skills">
                <Option value="web-development">Web Development</Option>
                <Option value="graphic-design">Graphic Design</Option>
                <Option value="digital-marketing">Digital Marketing</Option>
                <Option value="mobile-development">Mobile Development</Option>
                <Option value="copywriting">Copywriting</Option>
              </Select>
            </Form.Item>

            <Form.Item
              name="experience"
              label="Years of Experience"
              rules={[
                {
                  required: true,
                  message: "Please select your experience level!",
                },
              ]}
            >
              <Select placeholder="Select your experience">
                <Option value="0-1">0-1 years</Option>
                <Option value="1-3">1-3 years</Option>
                <Option value="3-5">3-5 years</Option>
                <Option value="5+">5+ years</Option>
              </Select>
            </Form.Item>

            <Form.Item
              name="bio"
              label="Professional Bio"
              rules={[{ required: true, message: "Please write a short bio!" }]}
            >
              <TextArea
                rows={4}
                placeholder="Tell us about your professional background..."
              />
            </Form.Item>

            <Form.Item label="Profile Picture">
              <Upload {...profileUploadProps}>
                <div className="flex items-center space-x-4">
                  <Avatar
                    size={80}
                    icon={<UserOutlined />}
                    src={
                      profileImage ? URL.createObjectURL(profileImage) : null
                    }
                  />
                  <Button icon={<UploadOutlined />}>Upload Photo</Button>
                </div>
              </Upload>
            </Form.Item>

            <Form.Item name="portfolio" label="Portfolio Samples">
              <Upload {...portfolioUploadProps}>
                <Button icon={<UploadOutlined />}>
                  Upload Portfolio Items
                </Button>
              </Upload>
            </Form.Item>
          </Form>
        </div>
      ),
    },
    {
      title: "Complete Profile",
      content: (
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-xl font-semibold mb-4">
            Review Your Information
          </h2>
          <p className="mb-6">
            Please review your information before submitting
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
          Freelancer Registration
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

export default FreelancerSignup;
