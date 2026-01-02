import React from "react";
import { Avatar, Typography, Space } from "antd";
import {
  MailOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
  GlobalOutlined,
  LinkedinOutlined,
  GithubOutlined,
  TwitterOutlined,
} from "@ant-design/icons";

const { Title, Text } = Typography;

const PreviewHeader = ({ data }) => {
  const contactItems = [
    {
      visible: !!data.email,
      icon: <MailOutlined />,
      text: data.email,
    },
    {
      visible: !!data.phone,
      icon: <PhoneOutlined />,
      text: data.phone,
    },
    {
      visible: !!data.location,
      icon: <EnvironmentOutlined />,
      text: data.location,
    },
    {
      visible: !!data.website,
      icon: <GlobalOutlined />,
      text: data.website,
    },
    {
      visible: !!data.linkedin,
      icon: <LinkedinOutlined />,
      text: data.linkedin,
    },
    {
      visible: !!data.github,
      icon: <GithubOutlined />,
      text: data.github,
    },
    {
      visible: !!data.twitter,
      icon: <TwitterOutlined />,
      text: data.twitter,
    },
  ].filter((item) => item.visible);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        marginBottom: 24,
        paddingBottom: 24,
        borderBottom: "1px solid #f0f0f0",
      }}
    >
      <div style={{ flex: 1 }}>
        <Title
          level={1}
          style={{
            margin: "0 0 8px 0",
            color: "#1a1a1a",
            fontWeight: 600,
            fontSize: 32,
          }}
        >
          {data.name || "Your Name"}
        </Title>
        <Text
          style={{
            fontSize: 18,
            color: "#1890ff",
            fontWeight: 500,
            display: "block",
            marginBottom: 20,
          }}
        >
          {data.title || "Professional Title"}
        </Text>

        {contactItems.length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
            {contactItems.map((item, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <span style={{ color: "#666" }}>{item.icon}</span>
                <Text style={{ color: "#666", fontSize: 14 }}>{item.text}</Text>
              </div>
            ))}
          </div>
        )}
      </div>
      {data.photo && (
        <Avatar
          size={100}
          src={data.photo}
          style={{
            backgroundColor: "#f0f2f5",
            border: "3px solid white",
            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15)",
          }}
          icon={!data.photo && "User"}
        />
      )}
    </div>
  );
};

export default React.memo(PreviewHeader);
