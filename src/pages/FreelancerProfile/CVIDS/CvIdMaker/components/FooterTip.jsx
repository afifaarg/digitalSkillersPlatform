import React from "react";
import { Typography } from "antd";

const { Text } = Typography;

const FooterTip = () => (
  <div style={{ textAlign: "center", marginTop: 24 }}>
    <Text type="secondary">
      Tip: Use the "Download PDF" button to generate a print-ready PDF. For best
      ATS results, keep content concise and use standard section headings.
    </Text>
  </div>
);

export default FooterTip;
