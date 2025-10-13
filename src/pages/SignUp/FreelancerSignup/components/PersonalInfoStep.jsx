import React from "react";
import { Form, Input, Card, Row, Col, Divider, Select } from "antd";
import {
  UserOutlined,
  MailOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
  WomanOutlined,
} from "@ant-design/icons";

const { Option } = Select;

const PersonalInfoStep = ({
  form,
  initialValues,
  onFormChange,
  formValues,
  onValuesChange,
  isFemaleTheme = false, // Add this prop with default value
}) => {
  // Theme configuration for female theme
  const themeConfig = {
    primaryColor: isFemaleTheme ? '#e91e63' : '#1890ff',
    borderColor: isFemaleTheme ? '#e91e63' : '#d9d9d9',
    iconColor: isFemaleTheme ? '#e91e63' : '#bfbfbf',
    cardHeaderColor: isFemaleTheme ? '#fdf2f8' : '#fafafa',
    textColor: isFemaleTheme ? '#831843' : '#000000',
  };

  return (
    <Card 
      bordered={false} 
      className="shadow-none"
      headStyle={isFemaleTheme ? { 
        backgroundColor: themeConfig.cardHeaderColor,
        borderBottom: `1px solid ${themeConfig.primaryColor}20`
      } : {}}
    >
      <Form
        form={form}
        layout="vertical"
        onValuesChange={onValuesChange}
        initialValues={initialValues}
        onFieldsChange={onFormChange}
      >
        <Divider 
          orientation="left"
          style={isFemaleTheme ? { 
            color: themeConfig.primaryColor,
            borderColor: themeConfig.primaryColor
          } : {}}
        >
          {isFemaleTheme ? (
            <span>
              <WomanOutlined style={{ marginRight: 8, color: themeConfig.primaryColor }} />
              HER Personal Information
            </span>
          ) : (
            "Personal Information"
          )}
        </Divider>

        <Row gutter={24}>
          <Col span={12}>
            <Form.Item
              name="firstName"
              label="First Name"
              rules={[
                {
                  required: true,
                  message: "Please enter your first name!",
                },
              ]}
            >
              <Input
                prefix={
                  isFemaleTheme ? (
                    <WomanOutlined style={{ color: themeConfig.iconColor }} />
                  ) : (
                    <UserOutlined className="text-gray-400" />
                  )
                }
                placeholder={isFemaleTheme ? "Sarah" : "John"}
                size="large"
                style={isFemaleTheme ? { 
                  borderColor: themeConfig.borderColor,
                  transition: 'all 0.3s'
                } : {}}
                onFocus={(e) => {
                  if (isFemaleTheme) {
                    e.target.style.borderColor = themeConfig.primaryColor;
                    e.target.style.boxShadow = `0 0 0 2px ${themeConfig.primaryColor}20`;
                  }
                }}
                onBlur={(e) => {
                  if (isFemaleTheme) {
                    e.target.style.borderColor = themeConfig.borderColor;
                    e.target.style.boxShadow = 'none';
                  }
                }}
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="lastName"
              label="Last Name"
              rules={[
                { required: true, message: "Please enter your last name!" },
              ]}
            >
              <Input
                prefix={
                  isFemaleTheme ? (
                    <WomanOutlined style={{ color: themeConfig.iconColor }} />
                  ) : (
                    <UserOutlined className="text-gray-400" />
                  )
                }
                placeholder={isFemaleTheme ? "Wilson" : "Doe"}
                size="large"
                style={isFemaleTheme ? { 
                  borderColor: themeConfig.borderColor,
                  transition: 'all 0.3s'
                } : {}}
                onFocus={(e) => {
                  if (isFemaleTheme) {
                    e.target.style.borderColor = themeConfig.primaryColor;
                    e.target.style.boxShadow = `0 0 0 2px ${themeConfig.primaryColor}20`;
                  }
                }}
                onBlur={(e) => {
                  if (isFemaleTheme) {
                    e.target.style.borderColor = themeConfig.borderColor;
                    e.target.style.boxShadow = 'none';
                  }
                }}
              />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item
          name="email"
          label="Email"
          rules={[
            { required: true, message: "Please enter your email!" },
            { type: "email", message: "Please enter a valid email!" },
          ]}
        >
          <Input
            prefix={<MailOutlined style={{ color: isFemaleTheme ? themeConfig.iconColor : '#bfbfbf' }} />}
            placeholder={isFemaleTheme ? "sarah.wilson@example.com" : "john.doe@example.com"}
            size="large"
            style={isFemaleTheme ? { 
              borderColor: themeConfig.borderColor,
              transition: 'all 0.3s'
            } : {}}
            onFocus={(e) => {
              if (isFemaleTheme) {
                e.target.style.borderColor = themeConfig.primaryColor;
                e.target.style.boxShadow = `0 0 0 2px ${themeConfig.primaryColor}20`;
              }
            }}
            onBlur={(e) => {
              if (isFemaleTheme) {
                e.target.style.borderColor = themeConfig.borderColor;
                e.target.style.boxShadow = 'none';
              }
            }}
          />
        </Form.Item>

        <Form.Item
          name="phone"
          label="Phone Number"
          rules={[
            {
              required: true,
              message: "Please enter your phone number!",
            },
          ]}
        >
          <Input
            prefix={<PhoneOutlined style={{ color: isFemaleTheme ? themeConfig.iconColor : '#bfbfbf' }} />}
            placeholder="+1 123 456 7890"
            size="large"
            style={isFemaleTheme ? { 
              borderColor: themeConfig.borderColor,
              transition: 'all 0.3s'
            } : {}}
            onFocus={(e) => {
              if (isFemaleTheme) {
                e.target.style.borderColor = themeConfig.primaryColor;
                e.target.style.boxShadow = `0 0 0 2px ${themeConfig.primaryColor}20`;
              }
            }}
            onBlur={(e) => {
              if (isFemaleTheme) {
                e.target.style.borderColor = themeConfig.borderColor;
                e.target.style.boxShadow = 'none';
              }
            }}
          />
        </Form.Item>

        <Form.Item
          name="location"
          label="Location"
          rules={[
            {
              required: true,
              message: "Please enter your location!",
            },
          ]}
        >
          <Input
            prefix={<EnvironmentOutlined style={{ color: isFemaleTheme ? themeConfig.iconColor : '#bfbfbf' }} />}
            placeholder={isFemaleTheme ? "Your city and country" : "City, Country"}
            size="large"
            style={isFemaleTheme ? { 
              borderColor: themeConfig.borderColor,
              transition: 'all 0.3s'
            } : {}}
            onFocus={(e) => {
              if (isFemaleTheme) {
                e.target.style.borderColor = themeConfig.primaryColor;
                e.target.style.boxShadow = `0 0 0 2px ${themeConfig.primaryColor}20`;
              }
            }}
            onBlur={(e) => {
              if (isFemaleTheme) {
                e.target.style.borderColor = themeConfig.borderColor;
                e.target.style.boxShadow = 'none';
              }
            }}
          />
        </Form.Item>

        {/* Add Gender Field if not present in other steps */}
        <Form.Item
          name="gender"
          label="Gender"
          initialValue={isFemaleTheme ? "female" : ""}
          hidden // Hide it since we're setting it automatically, or remove hidden to show it
        >
          <Input type="hidden" />
        </Form.Item>
      </Form>

      {/* Optional: Add female-themed motivational message */}
      {isFemaleTheme && (
        <div style={{ 
          marginTop: 16,
          padding: 12,
          backgroundColor: '#fdf2f8',
          border: `1px solid ${themeConfig.primaryColor}20`,
          borderRadius: 6,
          textAlign: 'center'
        }}>
          <p style={{ 
            margin: 0, 
            color: themeConfig.textColor,
            fontSize: '14px',
            fontWeight: 500
          }}>
            🌟 Join our community of talented women professionals! 🌟
          </p>
        </div>
      )}
    </Card>
  );
};

export default PersonalInfoStep;