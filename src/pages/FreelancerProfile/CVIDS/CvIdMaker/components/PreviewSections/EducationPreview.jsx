import React from "react";
import { Typography } from "antd";
import DateRange from "../common/DateRange";

const { Text } = Typography;

const EducationItem = ({ education, index }) => (
  <div
    key={index}
    style={{
      borderLeft: "3px solid #3b82f6",
      paddingLeft: 16,
      marginBottom: 16,
    }}
  >
    <Text strong style={{ display: "block" }}>
      {education.degree || "Degree"}
    </Text>
    <Text style={{ color: "#374151" }}>
      {education.institution || "Institution Name"}
    </Text>
    <DateRange
      start={education.start_year}
      end={education.end_year}
      format="year"
    />
  </div>
);

const EducationPreview = ({ education }) => (
  <>
    {education.map((edu, index) => (
      <EducationItem key={index} education={edu} index={index} />
    ))}
  </>
);

export default React.memo(EducationPreview);
