import React from "react";
import { Form, Input, Checkbox, Card, Row, Col } from "antd";
import { UserOutlined, LockOutlined } from "@ant-design/icons";
import { Typography } from "antd";

const { Title, Text } = Typography;

const AccountStep = ({ form, initialValues, onFormChange, formValues }) => {
  return (
    <Card bordered={false} className="shadow-none text-center">
      <div className="py-8">
        <LockOutlined className="text-5xl text-blue-500 mb-4" />
        <Title level={3} className="mb-2">
          Complete Your Account
        </Title>
        <Text type="secondary" className="text-lg">
          Create your credentials to access your account
        </Text>

        <div className="mt-8 max-w-md mx-auto">
          <Form.Item
            name="username"
            label="Username"
            rules={[{ required: true, message: "Please enter a username!" }]}
            initialValue={initialValues.username}
          >
            <Input
              prefix={<UserOutlined className="text-gray-400" />}
              placeholder="johnemployer2024"
              size="large"
              onChange={(e) =>
                onFormChange(
                  [{ name: ["username"], value: e.target.value }],
                  form.getFieldsValue()
                )
              }
            />
          </Form.Item>

          <Row gutter={24}>
            <Col span={12}>
              <Form.Item
                name="password"
                label="Password"
                rules={[
                  {
                    required: true,
                    message: "Please enter your password!",
                  },
                  {
                    min: 8,
                    message: "Password must be at least 8 characters!",
                  },
                ]}
                initialValue={initialValues.password}
              >
                <Input.Password
                  placeholder="Minimum 8 characters"
                  size="large"
                  onChange={(e) =>
                    onFormChange(
                      [{ name: ["password"], value: e.target.value }],
                      form.getFieldsValue()
                    )
                  }
                />
              </Form.Item>
            </Col>
            <Col span={12}>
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
                      return Promise.reject("Passwords don't match!");
                    },
                  }),
                ]}
                initialValue={initialValues.confirmPassword}
              >
                <Input.Password
                  placeholder="Confirm your password"
                  size="large"
                  onChange={(e) =>
                    onFormChange(
                      [{ name: ["confirmPassword"], value: e.target.value }],
                      form.getFieldsValue()
                    )
                  }
                />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="terms"
            valuePropName="checked"
            rules={[
              {
                validator: (_, value) =>
                  value
                    ? Promise.resolve()
                    : Promise.reject("You must accept the terms"),
              },
            ]}
            initialValue={initialValues.terms}
          >
            <Checkbox
              onChange={(e) =>
                onFormChange(
                  [{ name: ["terms"], value: e.target.checked }],
                  form.getFieldsValue()
                )
              }
            >
              I accept the <a href="#">terms and conditions</a> and the{" "}
              <a href="#">privacy policy</a>
            </Checkbox>
          </Form.Item>

          <Form.Item
            name="dataUsage"
            valuePropName="checked"
            rules={[
              {
                validator: (_, value) =>
                  value
                    ? Promise.resolve()
                    : Promise.reject("You must consent to data usage"),
              },
            ]}
            initialValue={initialValues.dataUsage}
          >
            <Checkbox
              onChange={(e) =>
                onFormChange(
                  [{ name: ["dataUsage"], value: e.target.checked }],
                  form.getFieldsValue()
                )
              }
            >
              I accept that my information may be used in the context of this
              platform
            </Checkbox>
          </Form.Item>
        </div>
      </div>
    </Card>
  );
};

export default AccountStep;
