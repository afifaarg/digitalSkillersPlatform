import React from "react";
import { Tag } from "antd";
import { skillTagStyle } from "../../styles";

export const SkillTag = ({ skill, onClose }) => (
  <Tag closable onClose={onClose} style={skillTagStyle}>
    {skill}
  </Tag>
);

export default SkillTag;
