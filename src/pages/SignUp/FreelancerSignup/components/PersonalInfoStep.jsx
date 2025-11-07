import React, { useEffect, useState } from "react";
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
    primaryColor: isFemaleTheme ? "#e91e63" : "#1890ff",
    borderColor: isFemaleTheme ? "#e91e63" : "#d9d9d9",
    iconColor: isFemaleTheme ? "#e91e63" : "#bfbfbf",
    cardHeaderColor: isFemaleTheme ? "#fdf2f8" : "#fafafa",
    textColor: isFemaleTheme ? "#831843" : "#000000",
  };
  const [countries, setCountries] = useState([]);
  const [loadingCountries, setLoadingCountries] = useState(false);

  useEffect(() => {
    const fetchCountries = async () => {
      setLoadingCountries(true);
      try {
        const response = await fetch(
          "https://restcountries.com/v3.1/all?fields=name,cca2"
        );
        const data = await response.json();

        const countryList = data
          .map((country) => ({
            value: country.name.common,
            label: country.name.common,
            code: country.cca2,
          }))
          .sort((a, b) => a.value.localeCompare(b.value));

        setCountries(countryList);
      } catch (error) {
        console.error("Error fetching countries:", error);
        setCountries([
          { value: "United States", label: "United States" },
          { value: "United Kingdom", label: "United Kingdom" },
          { value: "Canada", label: "Canada" },
          { value: "France", label: "France" },
          { value: "Germany", label: "Germany" },
        ]);
      } finally {
        setLoadingCountries(false);
      }
    };

    fetchCountries();
  }, []);

  return (
    <Card
      bordered={false}
      className="shadow-none"
      headStyle={
        isFemaleTheme
          ? {
              backgroundColor: themeConfig.cardHeaderColor,
              borderBottom: `1px solid ${themeConfig.primaryColor}20`,
            }
          : {}
      }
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
          style={
            isFemaleTheme
              ? {
                  color: themeConfig.primaryColor,
                  borderColor: themeConfig.primaryColor,
                }
              : {}
          }
        >
          {isFemaleTheme ? (
            <span>
              <WomanOutlined
                style={{ marginRight: 8, color: themeConfig.primaryColor }}
              />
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
                style={
                  isFemaleTheme
                    ? {
                        borderColor: themeConfig.borderColor,
                        transition: "all 0.3s",
                      }
                    : {}
                }
                onFocus={(e) => {
                  if (isFemaleTheme) {
                    e.target.style.borderColor = themeConfig.primaryColor;
                    e.target.style.boxShadow = `0 0 0 2px ${themeConfig.primaryColor}20`;
                  }
                }}
                onBlur={(e) => {
                  if (isFemaleTheme) {
                    e.target.style.borderColor = themeConfig.borderColor;
                    e.target.style.boxShadow = "none";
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
                style={
                  isFemaleTheme
                    ? {
                        borderColor: themeConfig.borderColor,
                        transition: "all 0.3s",
                      }
                    : {}
                }
                onFocus={(e) => {
                  if (isFemaleTheme) {
                    e.target.style.borderColor = themeConfig.primaryColor;
                    e.target.style.boxShadow = `0 0 0 2px ${themeConfig.primaryColor}20`;
                  }
                }}
                onBlur={(e) => {
                  if (isFemaleTheme) {
                    e.target.style.borderColor = themeConfig.borderColor;
                    e.target.style.boxShadow = "none";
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
            prefix={
              <MailOutlined
                style={{
                  color: isFemaleTheme ? themeConfig.iconColor : "#bfbfbf",
                }}
              />
            }
            placeholder={
              isFemaleTheme
                ? "sarah.wilson@example.com"
                : "john.doe@example.com"
            }
            size="large"
            style={
              isFemaleTheme
                ? {
                    borderColor: themeConfig.borderColor,
                    transition: "all 0.3s",
                  }
                : {}
            }
            onFocus={(e) => {
              if (isFemaleTheme) {
                e.target.style.borderColor = themeConfig.primaryColor;
                e.target.style.boxShadow = `0 0 0 2px ${themeConfig.primaryColor}20`;
              }
            }}
            onBlur={(e) => {
              if (isFemaleTheme) {
                e.target.style.borderColor = themeConfig.borderColor;
                e.target.style.boxShadow = "none";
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
            prefix={
              <PhoneOutlined
                style={{
                  color: isFemaleTheme ? themeConfig.iconColor : "#bfbfbf",
                }}
              />
            }
            placeholder="+1 123 456 7890"
            size="large"
            style={
              isFemaleTheme
                ? {
                    borderColor: themeConfig.borderColor,
                    transition: "all 0.3s",
                  }
                : {}
            }
            onFocus={(e) => {
              if (isFemaleTheme) {
                e.target.style.borderColor = themeConfig.primaryColor;
                e.target.style.boxShadow = `0 0 0 2px ${themeConfig.primaryColor}20`;
              }
            }}
            onBlur={(e) => {
              if (isFemaleTheme) {
                e.target.style.borderColor = themeConfig.borderColor;
                e.target.style.boxShadow = "none";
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
              message: "Please select your location!",
            },
          ]}
        >
          <Select
            placeholder="Select your country"
            size="large"
            loading={loadingCountries}
            showSearch
            filterOption={(input, option) =>
              option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
            }
            notFoundContent={
              loadingCountries ? "Loading countries..." : "No countries found"
            }
          >
            {countries.map((country) => (
              <Option key={country.value} value={country.value}>
                {country.label}
              </Option>
            ))}
          </Select>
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
        <div
          style={{
            marginTop: 16,
            padding: 12,
            backgroundColor: "#fdf2f8",
            border: `1px solid ${themeConfig.primaryColor}20`,
            borderRadius: 6,
            textAlign: "center",
          }}
        >
          <p
            style={{
              margin: 0,
              color: themeConfig.textColor,
              fontSize: "14px",
              fontWeight: 500,
            }}
          >
            🌟 Join our community of talented women professionals! 🌟
          </p>
        </div>
      )}
    </Card>
  );
};

export default PersonalInfoStep;
