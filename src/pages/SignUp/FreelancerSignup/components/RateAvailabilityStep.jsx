import React from "react";
import { Form, Input, Select, Card, Divider, Row, Col } from "antd";
import {
  DollarOutlined,
  GlobalOutlined,
  ClockCircleOutlined,
} from "@ant-design/icons";

const { Option } = Select;

const RateAvailabilityStep = ({
  form,
  initialValues,
  onFormChange,
  formValues,
}) => {
  return (
    <Card bordered={false} className="shadow-none">
      <Form
        form={form}
        layout="vertical"
        initialValues={initialValues}
        onFieldsChange={onFormChange}
      >
        <Divider orientation="left">Rate & Availability</Divider>

        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name="hourlyRate"
              label="Hourly Rate (USD)"
              rules={[
                {
                  required: true,
                  message: "Please specify your hourly rate!",
                },
                {
                  pattern: /^[0-9]+$/,
                  message: "Please enter a valid number!",
                },
              ]}
            >
              <Input
                type="number"
                min="5"
                max="200"
                placeholder="e.g. 25"
                size="large"
                addonBefore="$"
                prefix={<DollarOutlined className="text-gray-400" />}
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="availability"
              label="Availability"
              rules={[
                {
                  required: true,
                  message: "Please select your availability!",
                },
              ]}
            >
              <Select
                placeholder="Select availability"
                size="large"
                suffixIcon={<ClockCircleOutlined />}
              >
                <Option value="full-time">Full-Time (40+ hrs/week)</Option>
                <Option value="part-time">Part-Time (20-30 hrs/week)</Option>
                <Option value="less-than-20">Less than 20 hrs/week</Option>
                <Option value="as-needed">As Needed (Project Basis)</Option>
              </Select>
            </Form.Item>
          </Col>
        </Row>

        <Form.Item
          name="timezone"
          label="Timezone"
          rules={[
            {
              required: true,
              message: "Please select your timezone!",
            },
          ]}
        >
          <Select
            placeholder="Select your timezone"
            size="large"
            suffixIcon={<GlobalOutlined />}
            showSearch
          >
            <Option value="est">EST (Eastern Time)</Option>
            <Option value="pst">PST (Pacific Time)</Option>
            <Option value="cst">CST (Central Time)</Option>
            <Option value="gmt">GMT (Greenwich Mean Time)</Option>
            <Option value="cet">CET (Central European Time)</Option>
            <Option value="ist">IST (India Standard Time)</Option>
            <Option value="aest">AEST (Australian Eastern Time)</Option>
            <Option value="jst">JST (Japan Standard Time)</Option>
            <Option value="cst-china">CST (China Standard Time)</Option>
          </Select>
        </Form.Item>

        <Form.Item
          name="languages"
          label="Languages You Speak"
          rules={[
            {
              required: true,
              message: "Please select at least one language!",
            },
          ]}
        >
          <Select
            mode="multiple"
            placeholder="Select languages you're fluent in"
            size="large"
          >
            <Option value="english">English</Option>
            <Option value="spanish">Spanish</Option>
            <Option value="french">French</Option>
            <Option value="german">German</Option>
            <Option value="mandarin">Mandarin</Option>
            <Option value="hindi">Hindi</Option>
            <Option value="arabic">Arabic</Option>
            <Option value="portuguese">Portuguese</Option>
            <Option value="russian">Russian</Option>
            <Option value="japanese">Japanese</Option>
            <Option value="italian">Italian</Option>
            <Option value="dutch">Dutch</Option>
            <Option value="korean">Korean</Option>
          </Select>
        </Form.Item>

        <Divider orientation="left">Preferred Work Arrangement</Divider>

        <Form.Item name="workPreference" label="Work Preference">
          <Select
            mode="multiple"
            placeholder="Select your work preferences"
            size="large"
          >
            <Option value="remote">Remote Work</Option>
            <Option value="onsite">On-site</Option>
            <Option value="hybrid">Hybrid</Option>
            <Option value="freelance">Freelance/Contract</Option>
            <Option value="part-time">Part-time Employment</Option>
            <Option value="full-time">Full-time Employment</Option>
          </Select>
        </Form.Item>

        <Form.Item name="preferredProjects" label="Preferred Project Types">
          <Select
            mode="multiple"
            placeholder="Select project types you prefer"
            size="large"
          >
            <Option value="short-term">Short-term (less than 1 month)</Option>
            <Option value="medium-term">Medium-term (1-6 months)</Option>
            <Option value="long-term">Long-term (6+ months)</Option>
            <Option value="one-time">One-time projects</Option>
            <Option value="ongoing">Ongoing work</Option>
          </Select>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default RateAvailabilityStep;
