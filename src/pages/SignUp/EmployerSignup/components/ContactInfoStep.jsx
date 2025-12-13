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

const ContactInfoStep = ({
  form,
  accountType,
  initialValues,
  onFormChange,
  formValues,
}) => {
  return (
    <Card bordered={false} className="shadow-none">
      <Title level={4} className="mb-6">
        Contact Information
      </Title>

      {accountType !== "individual" && (
        <Form.Item
          name="contact_person"
          label="Contact Person"
          rules={[
            {
              required: true,
              message: "Please enter contact person name!",
            },
          ]}
          initialValue={initialValues.contact_person}
        >
          <Input
            placeholder="Full name"
            size="large"
            prefix={<UserOutlined className="text-gray-400" />}
            onChange={(e) =>
              onFormChange(
                [{ name: ["contact_person"], value: e.target.value }],
                form.getFieldsValue()
              )
            }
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
        initialValue={initialValues.email}
      >
        <Input
          prefix={<MailOutlined className="text-gray-400" />}
          placeholder="contact@company.com"
          size="large"
          onChange={(e) =>
            onFormChange(
              [{ name: ["email"], value: e.target.value }],
              form.getFieldsValue()
            )
          }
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
        initialValue={initialValues.phone}
      >
        <Input
          prefix={<PhoneOutlined className="text-gray-400" />}
          placeholder="+1 123 456 7890"
          size="large"
          onChange={(e) =>
            onFormChange(
              [{ name: ["phone"], value: e.target.value }],
              form.getFieldsValue()
            )
          }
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
        initialValue={initialValues.address}
      >
        <Input
          prefix={<EnvironmentOutlined className="text-gray-400" />}
          placeholder="123 Business Avenue, New York"
          size="large"
          onChange={(e) =>
            onFormChange(
              [{ name: ["address"], value: e.target.value }],
              form.getFieldsValue()
            )
          }
        />
      </Form.Item>

      {/* <Form.Item
        name="website"
        label="Website (Optional)"
        rules={[{ type: "url", message: "Please enter a valid URL!" }]}
        initialValue={initialValues.website}
      >
        <Input
          placeholder="https://www.yourcompany.com"
          size="large"
          onChange={(e) =>
            onFormChange(
              [{ name: ["website"], value: e.target.value }],
              form.getFieldsValue()
            )
          }
        />
      </Form.Item> */}
    </Card>
  );
};

export default ContactInfoStep;
