import React from "react";
import { Typography } from "antd";
import DateRange from "../common/DateRange";

const { Text } = Typography;

const ExperienceItem = ({ experience, index }) => (
  <div
    key={index}
    style={{
      borderLeft: "3px solid #3b82f6",
      paddingLeft: 16,
      marginBottom: 20,
    }}
  >
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        marginBottom: 8,
      }}
    >
      <div>
        <Text strong style={{ fontSize: 16, display: "block" }}>
          {experience.role || "Job Title"}
        </Text>
        <Text style={{ color: "#3b82f6", fontWeight: 500 }}>
          {experience.company || "Company Name"}
        </Text>
      </div>
      <DateRange start={experience.start_date} end={experience.end_date} />
    </div>
    <Text
      style={{
        color: "#374151",
        whiteSpace: "pre-line",
        fontSize: 14,
        lineHeight: 1.6,
      }}
    >
      {experience.description ||
        "Description of responsibilities and achievements..."}
    </Text>
  </div>
);

const ExperiencePreview = ({ experiences }) => (
  <>
    {experiences.map((experience, index) => (
      <ExperienceItem key={index} experience={experience} index={index} />
    ))}
  </>
);

export default React.memo(ExperiencePreview);
