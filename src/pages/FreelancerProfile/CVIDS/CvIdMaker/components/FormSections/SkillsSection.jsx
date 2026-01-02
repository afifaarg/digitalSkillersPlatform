import React, { useState } from "react";
import { Card, Form, Input, Button, Tag, Row, Col } from "antd";
import { SkillTag } from "../common/SkillTag";

const SkillsSection = ({ skills, onSkillInput, onSkillRemove }) => {
  const [skillInput, setSkillInput] = useState("");

  const handleAddSkill = () => {
    if (skillInput.trim()) {
      onSkillInput(skillInput.trim());
      setSkillInput("");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddSkill();
    }
  };

  return (
    <Card title="Skills & Languages" style={{ marginBottom: 24 }}>
      <Row gutter={16}>
        <Col span={24}>
          <Form.Item label="Skills">
            <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
              <Input
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="JavaScript"
              />
              <Button type="primary" onClick={handleAddSkill}>
                Add Skill
              </Button>
            </div>
            <div>
              {skills.map((skill, index) => (
                <SkillTag
                  key={index}
                  skill={skill}
                  onClose={() => onSkillRemove(index)}
                />
              ))}
            </div>
          </Form.Item>
        </Col>
        <Col span={24}>
          <Form.Item label="Languages (comma separated)" name="languages">
            <Input placeholder="Arabic, English, French" />
          </Form.Item>
        </Col>
      </Row>
    </Card>
  );
};

export default React.memo(SkillsSection);
