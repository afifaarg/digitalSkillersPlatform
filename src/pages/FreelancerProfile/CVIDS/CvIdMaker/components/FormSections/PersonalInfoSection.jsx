import React from "react";
import { Card, Form, Input, Button, Upload, Space, Row, Col } from "antd";
import { PlusOutlined, DeleteOutlined } from "@ant-design/icons";
import { UPLOAD_PROPS } from "../../utils/constants";

const { TextArea } = Input;

const PersonalInfoSection = ({ onPhotoUpload, onUpdate, photo }) => (
  <Card title="Personal Information" style={{ marginBottom: 24 }}>
    <Row gutter={16}>
      <Col span={24}>
        <Form.Item
          onChange={(e) => onUpdate("name", e.target.value)}
          label="Full name"
          name="name"
        >
          <Input placeholder="Jane Doe" />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item
          onChange={(e) => onUpdate("title", e.target.value)}
          label="Job title / Headline"
          name="title"
        >
          <Input placeholder="Frontend Developer" />
        </Form.Item>
      </Col>
      <Col xs={24} sm={12}>
        <Form.Item
          onChange={(e) => onUpdate("email", e.target.value)}
          label="Email"
          name="email"
        >
          <Input placeholder="you@domain.com" />
        </Form.Item>
      </Col>
      <Col xs={24} sm={12}>
        <Form.Item
          onChange={(e) => onUpdate("phone", e.target.value)}
          label="Phone"
          name="phone"
        >
          <Input placeholder="+213 5x xx xx xx" />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item
          onChange={(e) => onUpdate("location", e.target.value)}
          label="Location (city, country)"
          name="location"
        >
          <Input placeholder="Algiers, Algeria" />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item
          onChange={(e) => onUpdate("website", e.target.value)}
          label="LinkedIn / Portfolio"
          name="website"
        >
          <Input placeholder="https://..." />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item
          onChange={(e) => onUpdate("summary", e.target.value)}
          label="Professional summary (2-4 lines)"
          name="summary"
        >
          <TextArea
            rows={4}
            placeholder="Short summary for ATS and recruiters."
          />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item label="Photo">
          <Space>
            <Upload {...UPLOAD_PROPS} onChange={onPhotoUpload}>
              <Button icon={<PlusOutlined />}>Upload Photo</Button>
            </Upload>
            {photo && (
              <Button
                danger
                icon={<DeleteOutlined />}
                onClick={() => onPhotoUpload({ file: { status: "removed" } })}
              >
                Remove
              </Button>
            )}
          </Space>
        </Form.Item>
      </Col>
    </Row>
  </Card>
);

export default React.memo(PersonalInfoSection);
