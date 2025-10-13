import React from "react";
import { Form, Input, Checkbox, Card, Row, Col } from "antd";
import { UserOutlined, LockOutlined, WomanOutlined, SafetyCertificateOutlined } from "@ant-design/icons";
import { Typography } from "antd";

const { Title, Text } = Typography;

const AccountStep = ({ 
  form, 
  initialValues, 
  onFormChange, 
  formValues, 
  isFemaleTheme = false // Add this prop with default value
}) => {
  // Theme configuration for female theme
  const themeConfig = {
    primaryColor: isFemaleTheme ? '#e91e63' : '#1890ff',
    borderColor: isFemaleTheme ? '#e91e63' : '#d9d9d9',
    iconColor: isFemaleTheme ? '#e91e63' : '#bfbfbf',
    cardHeaderColor: isFemaleTheme ? '#fdf2f8' : '#fafafa',
    textColor: isFemaleTheme ? '#831843' : '#000000',
    checkboxColor: isFemaleTheme ? '#e91e63' : '#1890ff',
  };

  // Custom input styles for female theme
  const inputStyle = isFemaleTheme ? { 
    borderColor: themeConfig.borderColor,
    transition: 'all 0.3s'
  } : {};

  const handleInputFocus = (e) => {
    if (isFemaleTheme) {
      e.target.style.borderColor = themeConfig.primaryColor;
      e.target.style.boxShadow = `0 0 0 2px ${themeConfig.primaryColor}20`;
    }
  };

  const handleInputBlur = (e) => {
    if (isFemaleTheme) {
      e.target.style.borderColor = themeConfig.borderColor;
      e.target.style.boxShadow = 'none';
    }
  };

  return (
    <Card 
      bordered={false} 
      className="shadow-none text-center"
      headStyle={isFemaleTheme ? { 
        backgroundColor: themeConfig.cardHeaderColor,
        borderBottom: `1px solid ${themeConfig.primaryColor}20`
      } : {}}
    >
      <div className="py-8">
        {isFemaleTheme ? (
          <SafetyCertificateOutlined 
            style={{ 
              fontSize: '48px', 
              color: themeConfig.primaryColor, 
              marginBottom: '16px' 
            }} 
          />
        ) : (
          <LockOutlined className="text-5xl text-primary mb-4" />
        )}
        
        <Title 
          level={3} 
          className="mb-2"
          style={isFemaleTheme ? { color: themeConfig.primaryColor } : {}}
        >
          {isFemaleTheme ? "Complete Your HER Account" : "Complete Your Account"}
        </Title>
        
        <Text 
          type="secondary" 
          className="text-lg"
          style={isFemaleTheme ? { color: themeConfig.textColor } : {}}
        >
          {isFemaleTheme 
            ? "Create secure credentials to join our community of professional women" 
            : "Create your credentials to access your account"
          }
        </Text>

        <div className="mt-8 max-w-md mx-auto">
          <Form
            form={form}
            layout="vertical"
            initialValues={initialValues}
            onFieldsChange={onFormChange}
          >
            <Form.Item
              name="username"
              label={
                <span style={isFemaleTheme ? { color: themeConfig.textColor, fontWeight: 500 } : {}}>
                  Username
                </span>
              }
              rules={[{ required: true, message: "Username is required!" }]}
            >
              <Input
                prefix={
                  isFemaleTheme ? (
                    <WomanOutlined style={{ color: themeConfig.iconColor }} />
                  ) : (
                    <UserOutlined className="text-gray-400" />
                  )
                }
                placeholder={isFemaleTheme ? "your.unique.username" : "john.doe1234"}
                size="large"
                disabled
                style={isFemaleTheme ? { 
                  ...inputStyle,
                  backgroundColor: '#fdf2f8'
                } : {}}
              />
            </Form.Item>

            <Row gutter={24}>
              <Col span={12}>
                <Form.Item
                  name="password"
                  label={
                    <span style={isFemaleTheme ? { color: themeConfig.textColor, fontWeight: 500 } : {}}>
                      Password
                    </span>
                  }
                  rules={[
                    {
                      required: true,
                      message: "Please input your password!",
                    },
                    {
                      min: 8,
                      message: "Password must be at least 8 characters!",
                    },
                  ]}
                >
                  <Input.Password
                    placeholder={isFemaleTheme ? "Secure password" : "Minimum 8 characters"}
                    size="large"
                    prefix={<LockOutlined style={{ color: isFemaleTheme ? themeConfig.iconColor : '#bfbfbf' }} />}
                    style={inputStyle}
                    onFocus={handleInputFocus}
                    onBlur={handleInputBlur}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  name="confirmPassword"
                  label={
                    <span style={isFemaleTheme ? { color: themeConfig.textColor, fontWeight: 500 } : {}}>
                      Confirm Password
                    </span>
                  }
                  dependencies={["password"]}
                  rules={[
                    { required: true },
                    ({ getFieldValue }) => ({
                      validator(_, value) {
                        if (!value || getFieldValue("password") === value) {
                          return Promise.resolve();
                        }
                        return Promise.reject("The passwords don't match!");
                      },
                    }),
                  ]}
                >
                  <Input.Password
                    placeholder={isFemaleTheme ? "Re-enter password" : "Confirm your password"}
                    size="large"
                    prefix={<LockOutlined style={{ color: isFemaleTheme ? themeConfig.iconColor : '#bfbfbf' }} />}
                    style={inputStyle}
                    onFocus={handleInputFocus}
                    onBlur={handleInputBlur}
                  />
                </Form.Item>
              </Col>
            </Row>

            {/* Security Note for Female Theme */}
            {isFemaleTheme && (
              <div style={{ 
                marginBottom: 24,
                padding: 12,
                backgroundColor: '#fdf2f8',
                border: `1px solid ${themeConfig.primaryColor}20`,
                borderRadius: 6,
                textAlign: 'left'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: 4 }}>
                  <SafetyCertificateOutlined style={{ color: themeConfig.primaryColor, marginRight: 8 }} />
                  <strong style={{ color: themeConfig.textColor, fontSize: '14px' }}>
                    Security First
                  </strong>
                </div>
                <p style={{ 
                  margin: 0, 
                  color: themeConfig.textColor,
                  fontSize: '12px',
                  lineHeight: '1.4'
                }}>
                  Your security is our priority. We use industry-standard encryption to protect your data and ensure a safe environment for all women in our community.
                </p>
              </div>
            )}

            <Form.Item
              name="terms"
              valuePropName="checked"
              rules={[
                {
                  validator: (_, value) =>
                    value
                      ? Promise.resolve()
                      : Promise.reject("You must accept the terms"),
                },
              ]}
            >
              <Checkbox
                style={isFemaleTheme ? {
                  '& .ant-checkbox-checked .ant-checkbox-inner': {
                    backgroundColor: themeConfig.checkboxColor,
                    borderColor: themeConfig.checkboxColor,
                  }
                } : {}}
              >
                I accept the{" "}
                <a 
                  href="#" 
                  style={isFemaleTheme ? { color: themeConfig.primaryColor } : {}}
                >
                  terms and conditions
                </a>{" "}
                and the{" "}
                <a 
                  href="#" 
                  style={isFemaleTheme ? { color: themeConfig.primaryColor } : {}}
                >
                  privacy policy
                </a>
              </Checkbox>
            </Form.Item>

            <Form.Item
              name="dataUsage"
              valuePropName="checked"
              rules={[
                {
                  validator: (_, value) =>
                    value
                      ? Promise.resolve()
                      : Promise.reject("You must consent to data usage"),
                },
              ]}
            >
              <Checkbox
                style={isFemaleTheme ? {
                  '& .ant-checkbox-checked .ant-checkbox-inner': {
                    backgroundColor: themeConfig.checkboxColor,
                    borderColor: themeConfig.checkboxColor,
                  }
                } : {}}
              >
                I accept that my information may be used in the context of this platform
              </Checkbox>
            </Form.Item>

            <Form.Item
              name="newsletter"
              valuePropName="checked"
              initialValue={true}
            >
              <Checkbox
                style={isFemaleTheme ? {
                  '& .ant-checkbox-checked .ant-checkbox-inner': {
                    backgroundColor: themeConfig.checkboxColor,
                    borderColor: themeConfig.checkboxColor,
                  }
                } : {}}
              >
                {isFemaleTheme 
                  ? "I want to receive newsletters, updates, and opportunities for women professionals"
                  : "I want to receive newsletters and updates about new opportunities"
                }
              </Checkbox>
            </Form.Item>

            {/* Community Commitment for Female Theme */}
            {isFemaleTheme && (
              <Form.Item
                name="communityCommitment"
                valuePropName="checked"
                initialValue={true}
              >
                <Checkbox
                  style={isFemaleTheme ? {
                    '& .ant-checkbox-checked .ant-checkbox-inner': {
                      backgroundColor: themeConfig.checkboxColor,
                      borderColor: themeConfig.checkboxColor,
                    }
                  } : {}}
                >
                  I commit to supporting and respecting other women in our community
                </Checkbox>
              </Form.Item>
            )}
          </Form>

          {/* Final Motivational Message for Female Theme */}
          {isFemaleTheme && (
            <div style={{ 
              marginTop: 24,
              padding: 16,
              backgroundColor: '#fdf2f8',
              border: `1px solid ${themeConfig.primaryColor}20`,
              borderRadius: 8,
              borderLeft: `4px solid ${themeConfig.primaryColor}`
            }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
                <WomanOutlined style={{ color: themeConfig.primaryColor, marginRight: 8 }} />
                <strong style={{ color: themeConfig.textColor }}>
                  Welcome to Our Community!
                </strong>
              </div>
              <p style={{ 
                margin: 0, 
                color: themeConfig.textColor,
                fontSize: '14px',
                lineHeight: '1.5',
                textAlign: 'left'
              }}>
                You're about to join a network of talented women supporting each other's growth. 
                Together, we're building a safer, more inclusive professional environment for women everywhere.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Add custom styles for checkbox in female theme */}
      <style jsx>{`
        ${isFemaleTheme ? `
          .ant-checkbox-checked .ant-checkbox-inner {
            background-color: ${themeConfig.checkboxColor} !important;
            border-color: ${themeConfig.checkboxColor} !important;
          }
          .ant-checkbox-wrapper:hover .ant-checkbox-inner,
          .ant-checkbox:hover .ant-checkbox-inner,
          .ant-checkbox-input:focus + .ant-checkbox-inner {
            border-color: ${themeConfig.checkboxColor} !important;
          }
        ` : ''}
      `}</style>
    </Card>
  );
};

export default AccountStep;