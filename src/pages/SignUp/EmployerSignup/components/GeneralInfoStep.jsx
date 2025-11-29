import React, { useEffect, useState } from "react";
import { Form, Input, Select, Radio, Row, Col, Divider, Card } from "antd";
import { BankOutlined, UserOutlined } from "@ant-design/icons";
import { Typography } from "antd";

const { Title } = Typography;
const { Option } = Select;

const GeneralInfoStep = ({
  form,
  accountType,
  setAccountType,
  initialValues,
  onFormChange,
  formValues,
}) => {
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
    <Card bordered={false} className="shadow-none">
      <Title level={4} className="mb-6">
        {accountType === "individual" ? "Personal" : "Company"} Information
      </Title>

      <Form.Item
        name="accountType"
        label="Account Type"
        rules={[{ required: true }]}
        initialValue={initialValues.accountType}
      >
        <Radio.Group
          onChange={(e) => {
            setAccountType(e.target.value);
            onFormChange(
              [{ name: ["accountType"], value: e.target.value }],
              form.getFieldsValue()
            );
          }}
          buttonStyle="solid"
        >
          <Radio.Button value="company">Company</Radio.Button>
          <Radio.Button value="startup">Startup</Radio.Button>
          <Radio.Button value="individual">Individual</Radio.Button>
        </Radio.Group>
      </Form.Item>

      <Divider orientation="left">
        {accountType === "individual"
          ? "Personal Information"
          : "Company Information"}
      </Divider>

      {accountType !== "individual" && (
        <>
          <Form.Item
            name="company_name"
            label="Company Name"
            rules={[
              {
                required: true,
                message: "Please enter your company name!",
              },
            ]}
            initialValue={initialValues.company_name}
          >
            <Input
              prefix={<BankOutlined className="text-gray-400" />}
              placeholder="Your company name"
              size="large"
              onChange={(e) =>
                onFormChange(
                  [{ name: ["company_name"], value: e.target.value }],
                  form.getFieldsValue()
                )
              }
            />
          </Form.Item>

          <Form.Item
            name="registre_commerce"
            label="Commerce Register Number"
            rules={[
              {
                required: true,
                message: "Please enter your register number!",
              },
            ]}
            initialValue={initialValues.registre_commerce}
          >
            <Input
              placeholder="RC123456789"
              value={initialValues.registre_commerce}
              size="large"
              onChange={(e) =>
                onFormChange(
                  [{ name: ["registre_commerce"], value: e.target.value }],
                  form.getFieldsValue()
                )
              }
            />
          </Form.Item>
        </>
      )}

      {accountType === "individual" && (
        <Row gutter={24}>
          <Col span={12}>
            <Form.Item
              name="first_name"
              label="First Name"
              rules={[
                {
                  required: true,
                  message: "Please enter your first name!",
                },
              ]}
              initialValue={initialValues.first_name}
            >
              <Input
                prefix={<UserOutlined className="text-gray-400" />}
                placeholder="John"
                size="large"
                onChange={(e) =>
                  onFormChange(
                    [{ name: ["first_name"], value: e.target.value }],
                    form.getFieldsValue()
                  )
                }
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="last_name"
              label="Last Name"
              rules={[
                {
                  required: true,
                  message: "Please enter your last name!",
                },
              ]}
              initialValue={initialValues.last_name}
            >
              <Input
                prefix={<UserOutlined className="text-gray-400" />}
                placeholder="Doe"
                size="large"
                onChange={(e) =>
                  onFormChange(
                    [{ name: ["last_name"], value: e.target.value }],
                    form.getFieldsValue()
                  )
                }
              />
            </Form.Item>
          </Col>
        </Row>
      )}

      <Form.Item
        name="industry"
        label={
          accountType === "individual" ? "Field of Activity" : "Industry Sector"
        }
        rules={[
          {
            required: true,
            message: "Please select your sector!",
          },
        ]}
        initialValue={initialValues.industry}
      >
        <Select
          placeholder="Select your sector"
          size="large"
          onChange={(value) =>
            onFormChange([{ name: ["industry"], value }], form.getFieldsValue())
          }
        >
          <Option value="technology">Technology</Option>
          <Option value="finance">Finance</Option>
          <Option value="healthcare">Healthcare</Option>
          <Option value="education">Education</Option>
          <Option value="retail">Retail</Option>
          <Option value="construction">Construction</Option>
          <Option value="other">Other</Option>
        </Select>
      </Form.Item>

      {accountType !== "individual" && (
        <Form.Item
          name="company_size"
          label="Company Size"
          rules={[
            {
              required: true,
              message: "Please select your company size!",
            },
          ]}
          initialValue={initialValues.company_size}
        >
          <Select
            placeholder="Select company size"
            size="large"
            onChange={(value) =>
              onFormChange(
                [{ name: ["company_size"], value }],
                form.getFieldsValue()
              )
            }
          >
            <Option value="1-10">1-10 employees</Option>
            <Option value="11-50">11-50 employees</Option>
            <Option value="51-200">51-200 employees</Option>
            <Option value="201-500">201-500 employees</Option>
            <Option value="501+">501+ employees</Option>
          </Select>
        </Form.Item>
      )}
      <Form.Item
        name="country"
        label="Country"
        rules={[
          {
            required: true,
            message: "Please select your country!",
          },
          {
            validator: (_, value) => {
              if (!value || countries.find((c) => c.value === value)) {
                return Promise.resolve();
              }
              return Promise.reject(
                new Error("Please select a valid country from the list!")
              );
            },
          },
        ]}
      >
        <Select
          placeholder="Select your Country"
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
    </Card>
  );
};

export default GeneralInfoStep;
