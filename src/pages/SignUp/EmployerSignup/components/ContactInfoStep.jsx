import React from "react";
import { Form, Input, Card, Divider } from "antd";
import {
  UserOutlined,
  MailOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
} from "@ant-design/icons";
import { Typography } from "antd";

const { Title } = Typography;

const ContactInfoStep = ({ form, accountType }) => {
  return (
    <Card bordered={false} className="shadow-none">
      <Title level={4} className="mb-6">
        Contact Information
      </Title>
      <Form form={form} layout="vertical">
        {accountType !== "individual" && (
          <Form.Item
            name="contactPerson"
            label="Contact Person"
            rules={[
              {
                required: true,
                message: "Please enter contact person name!",
              },
            ]}
          >
            <Input
              placeholder="Full name"
              size="large"
              prefix={<UserOutlined className="text-gray-400" />}
            />
          </Form.Item>
        )}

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
            placeholder="contact@company.com"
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
          name="address"
          label={accountType === "individual" ? "Address" : "Company Address"}
          rules={[
            {
              required: true,
              message: "Please enter your address!",
            },
          ]}
        >
          <Input
            prefix={<EnvironmentOutlined className="text-gray-400" />}
            placeholder="123 Business Avenue, New York"
            size="large"
          />
        </Form.Item>

        <Form.Item
          name="website"
          label="Website (Optional)"
          rules={[
            { type: "url", message: "Please enter a valid URL!" },
          ]}
        >
          <Input
            placeholder="https://www.yourcompany.com"
            size="large"
          />
        </Form.Item>
      </Form>
    </Card>
  );
};

export default ContactInfoStep;