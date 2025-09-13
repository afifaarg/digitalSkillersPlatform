import React from "react";
import { Form, Input, Select, Radio, Row, Col, Divider, Card } from "antd";
import {
  UserOutlined,
  MailOutlined,
  PhoneOutlined,
  IdcardOutlined,
} from "@ant-design/icons";

const { Option } = Select;

const GeneralInfoStep = ({
  form,
  initialValues,
  onFormChange,
  formValues,
  onValuesChange,
}) => {
  const userType =
    formValues?.userType || initialValues?.userType || "freelancer";

  return (
    <Card bordered={false} className="shadow-none">
      <Form
        form={form}
        layout="vertical"
        onValuesChange={onValuesChange}
        initialValues={initialValues}
      >
        <Divider orientation="left">Professional Information</Divider>
        <Form.Item
          name="userType"
          label="Account Type"
          rules={[{ required: true }]}
        >
          <Radio.Group buttonStyle="solid">
            <Radio.Button value="freelancer">Freelancer</Radio.Button>
            <Radio.Button value="soleProprietor">Sole Proprietor</Radio.Button>
            <Radio.Button value="company">Company/Startup</Radio.Button>
          </Radio.Group>
        </Form.Item>

        {userType === "soleProprietor" && (
          <Form.Item
            name="businessNumber"
            label="Business Registration Number"
            rules={[
              {
                required: true,
                message: "Please enter your business number!",
              },
            ]}
          >
            <Input
              prefix={<IdcardOutlined className="text-gray-400" />}
              placeholder="123456789"
              size="large"
            />
          </Form.Item>
        )}

        {userType === "company" && (
          <Form.Item
            name="companyRegistration"
            label="Company Registration Number"
            rules={[
              {
                required: true,
                message: "Please enter your registration number!",
              },
            ]}
          >
            <Input
              prefix={<IdcardOutlined className="text-gray-400" />}
              placeholder="RC123456789"
              size="large"
            />
          </Form.Item>
        )}

        <Form.Item
          name="industry"
          label="Industry Sector"
          rules={[
            {
              required: true,
              message: "Please select your industry!",
            },
          ]}
        >
          <Select placeholder="Select your industry" size="large">
            <Option value="it">IT and Technology</Option>
            <Option value="design">Design and Creative</Option>
            <Option value="marketing">Digital Marketing</Option>
            <Option value="consulting">Consulting</Option>
            <Option value="education">Education and Training</Option>
          </Select>
        </Form.Item>

        <Divider orientation="left">Personal Information</Divider>

        <Row gutter={24}>
          <Col span={12}>
            <Form.Item
              name="firstName"
              label="First Name"
              rules={[
                {
                  required: true,
                  message: "Please enter your first name!",
                },
              ]}
            >
              <Input
                prefix={<UserOutlined className="text-gray-400" />}
                placeholder="John"
                size="large"
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="lastName"
              label="Last Name"
              rules={[
                { required: true, message: "Please enter your last name!" },
              ]}
            >
              <Input
                prefix={<UserOutlined className="text-gray-400" />}
                placeholder="Doe"
                size="large"
              />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item
          name="email"
          label="Email"
          rules={[
            { required: true, message: "Please enter your email!" },
            { type: "email", message: "Please enter a valid email!" },
          ]}
        >
          <Input
            prefix={<MailOutlined className="text-gray-400" />}
            placeholder="john.doe@example.com"
            size="large"
          />
        </Form.Item>

        <Form.Item
          name="phone"
          label="Phone Number"
          rules={[
            {
              required: true,
              message: "Please enter your phone number!",
            },
          ]}
        >
          <Input
            prefix={<PhoneOutlined className="text-gray-400" />}
            placeholder="+1 123 456 7890"
            size="large"
          />
        </Form.Item>
      </Form>
    </Card>
  );
};

export default GeneralInfoStep;
