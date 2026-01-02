import React from "react";
import { Row, Col, Tag, Typography, Divider } from "antd";
import { skillTagStyle } from "../../styles";

const { Text } = Typography;

const SectionHeader = ({ children }) => (
  <Divider orientation="left">
    <Text strong style={{ fontSize: 16 }}>
      {children}
    </Text>
  </Divider>
);

const SkillsPreview = ({ data }) => (
  <Row gutter={24} style={{ marginBottom: 24 }}>
    <Col span={12}>
      <SectionHeader>Skills</SectionHeader>
      <div>
        {data.skills.map((skill, index) => (
          <Tag key={index} style={skillTagStyle}>
            {skill}
          </Tag>
        ))}
      </div>
    </Col>
    <Col span={12}>
      <SectionHeader>Languages</SectionHeader>
      <Text style={{ color: "#374151" }}>
        {data.languages || "Language proficiency"}
      </Text>
    </Col>
  </Row>
);

export default React.memo(SkillsPreview);
