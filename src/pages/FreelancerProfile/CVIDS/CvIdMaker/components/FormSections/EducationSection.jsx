import React from "react";
import { Card, Form, Input, Button, Space, Row, Col } from "antd";
import { PlusOutlined, DeleteOutlined } from "@ant-design/icons";

const EducationItem = ({ index, education, onUpdate, onRemove }) => (
  <Card
    type="inner"
    style={{ marginBottom: 16 }}
    title={`Education ${index + 1}`}
    extra={
      <Space>
        <Button
          size="small"
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => onUpdate(index, "add", true)}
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
        <Form.Item label="Degree">
          <Input
            value={education.degree}
            onChange={(e) => onUpdate(index, "degree", e.target.value)}
            placeholder="BSc in Computer Science"
          />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item label="Institution">
          <Input
            value={education.institution}
            onChange={(e) => onUpdate(index, "institution", e.target.value)}
            placeholder="University Name"
          />
        </Form.Item>
      </Col>
      <Col xs={24} sm={12}>
        <Form.Item label="Start Year">
          <Input
            type="number"
            value={education.start_year}
            onChange={(e) =>
              onUpdate(index, "start_year", parseInt(e.target.value) || "")
            }
            placeholder="2016"
          />
        </Form.Item>
      </Col>
      <Col xs={24} sm={12}>
        <Form.Item label="End Year">
          <Input
            type="number"
            value={education.end_year}
            onChange={(e) =>
              onUpdate(index, "end_year", parseInt(e.target.value) || "")
            }
            placeholder="2019"
          />
        </Form.Item>
      </Col>
    </Row>
  </Card>
);

const EducationSection = ({ education, onUpdate, onAdd, onRemove }) => (
  <Card title="Education" style={{ marginBottom: 24 }}>
    {education.map((edu, index) => (
      <EducationItem
        key={index}
        index={index}
        education={edu}
        onUpdate={onUpdate}
        onRemove={onRemove}
      />
    ))}
    <Button
      type="dashed"
      block
      icon={<PlusOutlined />}
      onClick={() => onAdd(education.length)}
    >
      Add Education
    </Button>
  </Card>
);

export default React.memo(EducationSection);
