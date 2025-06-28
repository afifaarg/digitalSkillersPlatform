import React from "react";
import { Form, Input, Select, Radio, Row, Col, Divider, Card } from "antd";
import { BankOutlined, UserOutlined } from "@ant-design/icons";
import { Typography } from "antd";

const { Title } = Typography;
const { Option } = Select;

const GeneralInfoStep = ({ form, accountType, setAccountType }) => {
  return (
    <Card bordered={false} className="shadow-none">
      <Title level={4} className="mb-6">
        {accountType === "individual" ? "Personal" : "Company"} Information
      </Title>
      <Form form={form} layout="vertical">
        <Form.Item
          name="accountType"
          label="Account Type"
          rules={[{ required: true }]}
          initialValue="company"
        >
          <Radio.Group
            onChange={(e) => setAccountType(e.target.value)}
            buttonStyle="solid"
          >
            <Radio.Button value="company">Company</Radio.Button>
            <Radio.Button value="startup">Startup</Radio.Button>
            <Radio.Button value="individual">Individual</Radio.Button>
          </Radio.Group>
        </Form.Item>

        <Divider orientation="left">
          {accountType === "individual" 
            ? "Personal Information" 
            : "Company Information"}
        </Divider>

        {accountType !== "individual" && (
          <>
            <Form.Item
              name="companyName"
              label="Company Name"
              rules={[
                {
                  required: true,
                  message: "Please enter your company name!",
                },
              ]}
            >
              <Input
                prefix={<BankOutlined className="text-gray-400" />}
                placeholder="Your company name"
                size="large"
              />
            </Form.Item>

            <Form.Item
              name="commerceRegisterNumber"
              label="Commerce Register Number"
              rules={[
                {
                  required: true,
                  message: "Please enter your register number!",
                },
              ]}
            >
              <Input placeholder="RC123456789" size="large" />
            </Form.Item>
          </>
        )}

        {accountType === "individual" && (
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
                  {
                    required: true,
                    message: "Please enter your last name!",
                  },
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
        )}

        <Form.Item
          name="industry"
          label={accountType === "individual" ? "Field of Activity" : "Industry Sector"}
          rules={[
            {
              required: true,
              message: "Please select your sector!",
            },
          ]}
        >
          <Select placeholder="Select your sector" size="large">
            <Option value="technology">Technology</Option>
            <Option value="finance">Finance</Option>
            <Option value="healthcare">Healthcare</Option>
            <Option value="education">Education</Option>
            <Option value="retail">Retail</Option>
            <Option value="construction">Construction</Option>
            <Option value="other">Other</Option>
          </Select>
        </Form.Item>

        {accountType !== "individual" && (
          <Form.Item
            name="companySize"
            label="Company Size"
            rules={[
              {
                required: true,
                message: "Please select your company size!",
              },
            ]}
          >
            <Select placeholder="Select company size" size="large">
              <Option value="1-10">1-10 employees</Option>
              <Option value="11-50">11-50 employees</Option>
              <Option value="51-200">51-200 employees</Option>
              <Option value="201-500">201-500 employees</Option>
              <Option value="501+">501+ employees</Option>
            </Select>
          </Form.Item>
        )}
      </Form>
    </Card>
  );
};

export default GeneralInfoStep;