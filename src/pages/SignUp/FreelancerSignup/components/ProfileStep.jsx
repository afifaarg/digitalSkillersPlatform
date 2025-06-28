import React from "react";
import {
  Form,
  Input,
  Select,
  Upload,
  Button,
  Card,
  Row,
  Col,
  Divider,
} from "antd";
import { UploadOutlined } from "@ant-design/icons";

const ProfileStep = ({ form, portfolioFiles, setPortfolioFiles }) => {
  const portfolioUploadProps = {
    beforeUpload: (file) => {
      if (!file.type.match("image.*") && !file.type.match("application/pdf")) {
        message.error("You can only upload images or PDF files!");
        return Upload.LIST_IGNORE;
      }
      return true;
    },
    fileList: portfolioFiles,
    onChange: ({ fileList }) => setPortfolioFiles(fileList),
    multiple: true,
  };

  return (
    <Card bordered={false} className="shadow-none">
      <Form form={form} layout="vertical">
        <Form.Item
          name="profileTitle"
          label="Profile Title"
          rules={[
            {
              required: true,
              message: "Please enter a title for your profile!",
            },
          ]}
        >
          <Input placeholder="Ex: Fullstack Web Developer" size="large" />
        </Form.Item>

        <Form.Item
          name="skills"
          label="Technical Skills"
          rules={[
            {
              required: true,
              message: "Please select your skills!",
            },
          ]}
        >
          <Select
            mode="tags"
            placeholder="Select your skills"
            size="large"
            optionLabelProp="label"
          >
            <Option value="web-development" label="Web">
              Web Development
            </Option>
            <Option value="graphic-design" label="Design">
              Graphic Design
            </Option>
            <Option value="digital-marketing" label="Marketing">
              Digital Marketing
            </Option>
            <Option value="mobile-development" label="Mobile">
              Mobile Development
            </Option>
            <Option value="content-writing" label="Writing">
              Content Writing
            </Option>
          </Select>
        </Form.Item>

        <Form.Item
          name="softSkills"
          label="Soft Skills"
          rules={[
            {
              required: true,
              message: "Please select your soft skills!",
            },
          ]}
        >
          <Select
            mode="multiple"
            placeholder="Select your soft skills"
            size="large"
          >
            <Option value="communication">Communication</Option>
            <Option value="teamwork">Teamwork</Option>
            <Option value="problem-solving">Problem Solving</Option>
            <Option value="time-management">Time Management</Option>
            <Option value="adaptability">Adaptability</Option>
            <Option value="creativity">Creativity</Option>
            <Option value="leadership">Leadership</Option>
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
          <Select placeholder="Select your experience" size="large">
            <Option value="0-1">0-1 years</Option>
            <Option value="1-3">1-3 years</Option>
            <Option value="3-5">3-5 years</Option>
            <Option value="5+">5+ years</Option>
          </Select>
        </Form.Item>

        <Divider orientation="left">Professional Background</Divider>

        <Form.Item
          name="specialization"
          label="What is your main specialization?"
          rules={[
            {
              required: true,
              message: "Please specify your specialization!",
            },
          ]}
        >
          <Input
            placeholder="Ex: React Development, UI/UX Design, etc."
            size="large"
          />
        </Form.Item>

        <Form.Item
          name="methodology"
          label="What work methodology do you use?"
          rules={[
            {
              required: true,
              message: "Please specify your methodology!",
            },
          ]}
        >
          <Select placeholder="Select your methodology" size="large">
            <Option value="agile">Agile Methodology</Option>
            <Option value="waterfall">Waterfall</Option>
            <Option value="hybrid">Hybrid Approach</Option>
            <Option value="other">Other</Option>
          </Select>
        </Form.Item>

        <Form.Item
          name="tools"
          label="What tools/technologies are you proficient with?"
          rules={[
            {
              required: true,
              message: "Please specify your tools/technologies!",
            },
          ]}
        >
          <Select
            mode="tags"
            placeholder="List your tools/technologies"
            size="large"
          >
            <Option value="react">React</Option>
            <Option value="node">Node.js</Option>
            <Option value="figma">Figma</Option>
            <Option value="photoshop">Photoshop</Option>
            <Option value="wordpress">WordPress</Option>
          </Select>
        </Form.Item>

        <Form.Item
          name="achievement"
          label="Describe an achievement you're proud of"
          rules={[
            {
              required: true,
              message: "Please describe an achievement!",
            },
          ]}
        >
          <Input.TextArea
            rows={3}
            placeholder="Briefly describe an important project you completed"
            size="large"
            maxLength={300}
          />
        </Form.Item>

            <Divider orientation="left">Company References</Divider>

            <Form.Item
              name="companyName"
              label="Company Name (if applicable)"
            >
              <Input placeholder="Your company name" size="large" />
            </Form.Item>

            <Row gutter={24}>
              <Col span={12}>
                <Form.Item
                  name="companyPhone"
                  label="Company Phone"
                >
                  <Input placeholder="Company phone number" size="large" />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  name="companyEmail"
                  label="Company Email"
                  rules={[
                    { type: "email", message: "Please enter a valid email!" },
                  ]}
                >
                  <Input placeholder="contact@company.com" size="large" />
                </Form.Item>
              </Col>
            </Row>
        <Form.Item
          name="portfolio"
          label="Portfolio (Completed Projects)"
        >
          <Upload {...portfolioUploadProps}>
            <Button
              icon={<UploadOutlined />}
              size="large"
              block
              className="h-full flex items-center justify-center"
            >
              Upload Projects
            </Button>
          </Upload>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default ProfileStep;