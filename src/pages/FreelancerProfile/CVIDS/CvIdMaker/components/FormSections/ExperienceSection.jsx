import React from "react";
import { Card, Form, Input, Button, Space, Row, Col, DatePicker } from "antd";
import { PlusOutlined, CopyOutlined, DeleteOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
const { TextArea } = Input;

const ExperienceItem = ({
  index,
  experience,
  onUpdate,
  onDuplicate,
  onRemove,
}) => (
  <Card
    type="inner"
    style={{ marginBottom: 16 }}
    title={`Experience ${index + 1}`}
    extra={
      <Space>
        <Button
          size="small"
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => onDuplicate(index)}
        />
        <Button
          size="small"
          icon={<CopyOutlined />}
          onClick={() => onDuplicate(index)}
        />
        <Button
          size="small"
          danger
          icon={<DeleteOutlined />}
          onClick={() => onRemove(index)}
        />
      </Space>
    }
  >
    <Row gutter={16}>
      <Col span={24}>
        <Form.Item label="Role/Title">
          <Input
            value={experience.role}
            onChange={(e) => onUpdate(index, "role", e.target.value)}
            placeholder="Frontend Developer"
          />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item label="Company">
          <Input
            value={experience.company}
            onChange={(e) => onUpdate(index, "company", e.target.value)}
            placeholder="Company Name"
          />
        </Form.Item>
      </Col>
      <Col xs={24} sm={12}>
        <Form.Item label="Start Date">
          <DatePicker
            format="DD/MM/YYYY"
            value={experience.start_date ? dayjs(experience.start_date) : null}
            onChange={(date) =>
              onUpdate(
                index,
                "start_date",
                date ? date.format("YYYY-MM-DD") : null
              )
            }
          />
        </Form.Item>
      </Col>
      <Col xs={24} sm={12}>
        <Form.Item label="End Date">
          <DatePicker
            format="DD/MM/YYYY"
            value={experience.end_date ? dayjs(experience.end_date) : null}
            onChange={(date) =>
              onUpdate(
                index,
                "end_date",
                date ? date.format("YYYY-MM-DD") : null
              )
            }
          />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item label="Description">
          <TextArea
            rows={3}
            value={experience.description}
            onChange={(e) => onUpdate(index, "description", e.target.value)}
            placeholder="Describe your accomplishments, use bullet-style sentences."
          />
        </Form.Item>
      </Col>
    </Row>
  </Card>
);

const ExperienceSection = ({
  experiences,
  onUpdate,
  onAdd,
  onDuplicate,
  onRemove,
}) => (
  <Card title="Work Experience" style={{ marginBottom: 24 }}>
    {experiences.map((exp, index) => (
      <ExperienceItem
        key={index}
        index={index}
        experience={exp}
        onUpdate={onUpdate}
        onDuplicate={onDuplicate}
        onRemove={onRemove}
      />
    ))}
    <Button
      type="dashed"
      block
      icon={<PlusOutlined />}
      onClick={() => onAdd(experiences.length)}
    >
      Add Experience
    </Button>
  </Card>
);

export default React.memo(ExperienceSection);
