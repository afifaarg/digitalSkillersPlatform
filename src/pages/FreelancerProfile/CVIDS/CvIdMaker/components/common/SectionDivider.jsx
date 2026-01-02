import React from "react";
import { Divider, Typography } from "antd";

const { Text } = Typography;

const SectionDivider = ({ children, ...props }) => (
  <Divider
    orientation="left"
    style={{ borderColor: "#3b82f6", borderWidth: 2 }}
    {...props}
  >
    <Text strong style={{ fontSize: 16 }}>
      {children}
    </Text>
  </Divider>
);

export default React.memo(SectionDivider);
