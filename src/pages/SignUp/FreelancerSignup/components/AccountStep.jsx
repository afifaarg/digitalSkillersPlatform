import React from "react";
import { Form, Input, Checkbox, Card, Row, Col } from "antd";
import { UserOutlined, LockOutlined } from "@ant-design/icons";
import { Typography } from "antd";

const { Title, Text } = Typography;

const AccountStep = ({ form, initialValues, onFormChange, formValues }) => {
  return (
    <Card bordered={false} className="shadow-none text-center">
      <div className="py-8">
        <LockOutlined className="text-5xl text-primary mb-4" />
        <Title level={3} className="mb-2">
          Complete Your Account
        </Title>
        <Text type="secondary" className="text-lg">
          Create your credentials to access your account
        </Text>

        <div className="mt-8 max-w-md mx-auto">
          <Form
            form={form}
            layout="vertical"
            initialValues={initialValues}
            onFieldsChange={onFormChange}
          >
            <Form.Item
              name="username"
              label="Username"
              rules={[{ required: true, message: "Username is required!" }]}
            >
              <Input
                prefix={<UserOutlined className="text-gray-400" />}
                placeholder="john.doe1234"
                size="large"
                disabled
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
                      message: "Please input your password!",
                    },
                    {
                      min: 8,
                      message: "Password must be at least 8 characters!",
                    },
                  ]}
                >
                  <Input.Password
                    placeholder="Minimum 8 characters"
                    size="large"
                    prefix={<LockOutlined className="text-gray-400" />}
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
                        return Promise.reject("The passwords don't match!");
                      },
                    }),
                  ]}
                >
                  <Input.Password
                    placeholder="Confirm your password"
                    size="large"
                    prefix={<LockOutlined className="text-gray-400" />}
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
            >
              <Checkbox>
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
            >
              <Checkbox>
                I accept that my information may be used in the context of this
                platform
              </Checkbox>
            </Form.Item>

            <Form.Item
              name="newsletter"
              valuePropName="checked"
              initialValue={true}
            >
              <Checkbox>
                I want to receive newsletters and updates about new
                opportunities
              </Checkbox>
            </Form.Item>
          </Form>
        </div>
      </div>
    </Card>
  );
};

export default AccountStep;
