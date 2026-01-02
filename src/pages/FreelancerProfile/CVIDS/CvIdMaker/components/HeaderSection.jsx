import React from "react";
import { Card, Button, Space, Typography } from "antd";
import {
  ReloadOutlined,
  DownloadOutlined,
  ArrowLeftOutlined,
} from "@ant-design/icons";
import { headerContainerStyle, headerLeftStyle } from "../styles";

const { Title, Text } = Typography;

const HeaderSection = ({
  isEditing,
  navigate,
  handleReset,
  downloadPDF,
  cvLoading,
}) => (
  <Card style={{ marginBottom: 24 }}>
    <div style={headerContainerStyle}>
      <div style={headerLeftStyle}>
        <Button icon={<ArrowLeftOutlined />} onClick={() => navigate(-1)}>
          Back
        </Button>
        <div>
          <Title level={2} style={{ margin: "8px 0" }}>
            SKILL ID - {isEditing ? "Edit CV" : "Your Professional CV Maker"}
          </Title>
          <Text type="secondary">
            {isEditing ? "Edit your" : "Create an"} ATS-friendly, beautifully
            designed resume with SKILL ID{" "}
            <a href="https://thedigitalskillers.com">By DigitalSKillers</a>
          </Text>
        </div>
      </div>
      <Space>
        <Button icon={<ReloadOutlined />} onClick={handleReset}>
          Reset
        </Button>
        <Button
          type="primary"
          icon={<DownloadOutlined />}
          onClick={downloadPDF}
          loading={cvLoading}
        >
          Download PDF
        </Button>
      </Space>
    </div>
  </Card>
);

export default HeaderSection;
