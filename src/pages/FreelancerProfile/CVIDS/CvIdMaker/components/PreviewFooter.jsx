import React from "react";
import { Typography } from "antd";

const { Text } = Typography;

const PreviewFooter = () => (
  <div style={{ textAlign: "center", marginTop: 16 }}>
    <Text type="secondary">
      Your CV will be optimized for both human readers and Applicant Tracking
      Systems (ATS)
    </Text>
  </div>
);

export default PreviewFooter;
