import React from "react";
import { Form, Input, Card, Row, Col, Divider, Select } from "antd";
import {
  UserOutlined,
  MailOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
} from "@ant-design/icons";

const { Option } = Select;

const PersonalInfoStep = ({
  form,
  initialValues,
  onFormChange,
  formValues,
  onValuesChange,
}) => {
  return (
    <Card bordered={false} className="shadow-none">
      <Form
        form={form}
        layout="vertical"
        onValuesChange={onValuesChange}
        initialValues={initialValues}
        onFieldsChange={onFormChange}
      >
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

        <Form.Item
          name="location"
          label="Location"
          rules={[
            {
              required: true,
              message: "Please enter your location!",
            },
          ]}
        >
          <Input
            prefix={<EnvironmentOutlined className="text-gray-400" />}
            placeholder="City, Country"
            size="large"
          />
        </Form.Item>
      </Form>
    </Card>
  );
};

export default PersonalInfoStep;
