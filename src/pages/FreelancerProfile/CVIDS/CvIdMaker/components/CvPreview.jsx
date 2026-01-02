import React, { useMemo } from "react";
import { Avatar, Typography, Divider, Row, Col, Space } from "antd";
import {
  MailOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
  GlobalOutlined,
} from "@ant-design/icons";
import PreviewHeader from "./PreviewSections/PreviewHeader";
import ExperiencePreview from "./PreviewSections/ExperiencePreview";
import EducationPreview from "./PreviewSections/EducationPreview";
import SkillsPreview from "./PreviewSections/SkillsPreview";
import { previewContainerStyle } from "../styles";

const { Title, Text } = Typography;

const SectionHeader = ({ children }) => (
  <Divider orientation="left">
    <Text strong style={{ fontSize: 16 }}>
      {children}
    </Text>
  </Divider>
);

const ProfessionalSummary = ({ summary }) => (
  <div style={{ marginBottom: 24 }}>
    <Text style={{ color: "#374151", lineHeight: 1.6 }}>
      {summary ||
        "Experienced professional with a proven track record of success..."}
    </Text>
  </div>
);

const CvPreview = ({ data }) => {
  console.log(data);
  return (
    <div style={previewContainerStyle}>
      <PreviewHeader data={data} />

      {/* Professional Summary */}
      <ProfessionalSummary summary={data.summary} />

      {/* Work Experience */}
      <div style={{ marginBottom: 24 }}>
        <SectionHeader>Work Experience</SectionHeader>
        <ExperiencePreview experiences={data.experience} />
      </div>

      {/* Education */}
      <div style={{ marginBottom: 24 }}>
        <SectionHeader>Education</SectionHeader>
        <EducationPreview education={data.education} />
      </div>

      {/* Skills & Languages */}
      <SkillsPreview data={data} />

      {/* Certifications */}
      {data.certifications && (
        <div style={{ marginBottom: 24 }}>
          <SectionHeader>Certifications & Awards</SectionHeader>
          <Text style={{ color: "#374151", whiteSpace: "pre-line" }}>
            {data.certifications}
          </Text>
        </div>
      )}

      <Divider />
      <Text
        style={{
          textAlign: "center",
          display: "block",
          fontSize: 12,
          color: "#6b7280",
        }}
      >
        Generated with SkillId - DigitalSkillers
      </Text>
    </div>
  );
};

export default CvPreview;
