import React, { useState, useEffect } from "react";
import {
  Modal,
  Form,
  Input,
  Select,
  Button,
  Row,
  Col,
  Tabs,
  Divider,
  AutoComplete,
  Tag,
} from "antd";
import {
  MailOutlined,
  UserOutlined,
  EnvironmentOutlined,
  PhoneOutlined,
} from "@ant-design/icons";

const { TabPane } = Tabs;
const { TextArea } = Input;
const { Option } = Select;

// Tag render function for skills
const tagRender = (props) => {
  const { label, value, closable, onClose } = props;
  const onPreventMouseDown = (event) => {
    event.preventDefault();
    event.stopPropagation();
  };
  return (
    <Tag
      color="blue"
      onMouseDown={onPreventMouseDown}
      closable={closable}
      onClose={onClose}
      style={{ marginRight: 3 }}
    >
      {label}
    </Tag>
  );
};

// Sample data - you can replace with your actual data
const jobTitles = [
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "UI/UX Designer",
  "Graphic Designer",
  "Project Manager",
  "Data Scientist",
  "DevOps Engineer",
  "Mobile Developer",
  "Software Architect"
];

const jobCategories = [
  "Software Development",
  "Design & Creative",
  "Marketing",
  "Writing & Translation",
  "Admin Support",
  "Customer Service",
  "Sales",
  "Accounting & Consulting",
  "Engineering & Architecture"
];

const skillsOptions = [
  "JavaScript",
  "React",
  "Node.js",
  "Python",
  "HTML/CSS",
  "TypeScript",
  "Vue.js",
  "Angular",
  "PHP",
  "Java",
  "C#",
  "Ruby",
  "Go",
  "Swift",
  "Kotlin",
  "MySQL",
  "PostgreSQL",
  "MongoDB",
  "AWS",
  "Docker",
  "Kubernetes",
  "Git",
  "REST API",
  "GraphQL",
  "Firebase"
];

const ProfileEditModal = ({
  visible,
  onCancel,
  onSave,
  initialData,
  loading,
  onFormChange,
  onValuesChange,
}) => {
  const [form] = Form.useForm();
  const [countries, setCountries] = useState([]);
  const [loadingCountries, setLoadingCountries] = useState(false);

  // Fetch countries from REST Countries API
  useEffect(() => {
    const fetchCountries = async () => {
      setLoadingCountries(true);
      try {
        const response = await fetch("https://restcountries.com/v3.1/all?fields=name,cca2");
        const data = await response.json();
        
        const countryList = data
          .map(country => ({
            value: country.name.common,
            label: country.name.common,
            code: country.cca2
          }))
          .sort((a, b) => a.value.localeCompare(b.value));
        
        setCountries(countryList);
      } catch (error) {
        console.error("Error fetching countries:", error);
        // Fallback to some common countries if API fails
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

    if (visible) {
      fetchCountries();
    }
  }, [visible]);

  const onFinish = (values) => {
    onSave(values);
  };

  const handleCategoryChange = (value) => {
    // You can add logic here to filter skills based on category if needed
    console.log("Category changed:", value);
  };

  return (
    <Modal
      title="Edit Professional Profile"
      open={visible}
      onCancel={onCancel}
      footer={null}
      width={700}
      style={{ top: 20 }}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        onValuesChange={onValuesChange}
        onFieldsChange={onFormChange}
        initialValues={initialData}
      >
        <Tabs defaultActiveKey="personal">
          <TabPane tab="Personal Information" key="personal">
            <Divider orientation="left">Personal Information</Divider>
            
            <Row gutter={24}>
              <Col span={12}>
                <Form.Item
                  name={["user_profile", "first_name"]}
                  label="First Name"
                  rules={[
                    {
                      required: true,
                      message: "Please enter your first name!",
                    },
                  ]}
                >
                  <Input
                    prefix={<UserOutlined className="text-gray-400" />}
                    placeholder="John"
                    size="large"
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  name={["user_profile", "last_name"]}
                  label="Last Name"
                  rules={[
                    { required: true, message: "Please enter your last name!" },
                  ]}
                >
                  <Input
                    prefix={<UserOutlined className="text-gray-400" />}
                    placeholder="Doe"
                    size="large"
                  />
                </Form.Item>
              </Col>
            </Row>

            <Form.Item
              name={["user_profile", "email"]}
              label="Email"
              rules={[
                { required: true, message: "Please enter your email!" },
                { type: "email", message: "Please enter a valid email!" },
              ]}
            >
              <Input
                prefix={<MailOutlined className="text-gray-400" />}
                placeholder="john.doe@example.com"
                size="large"
              />
            </Form.Item>

            <Form.Item
              name={["user_profile", "phone"]}
              label="Phone Number"
              rules={[
                {
                  required: true,
                  message: "Please enter your phone number!",
                },
              ]}
            >
              <Input
                prefix={<PhoneOutlined className="text-gray-400" />}
                placeholder="+1 123 456 7890"
                size="large"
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
                notFoundContent={loadingCountries ? "Loading countries..." : "No countries found"}
              >
                {countries.map((country) => (
                  <Option key={country.value} value={country.value}>
                    {country.label}
                  </Option>
                ))}
              </Select>
            </Form.Item>
          </TabPane>

          <TabPane tab="Professional Profile" key="professional">
            <Divider orientation="left">Professional Profile</Divider>

            <Form.Item
              name="job_title"
              label="Job Title"
              rules={[
                {
                  required: true,
                  message: "Please select your job title!",
                },
              ]}
            >
              <AutoComplete
                options={jobTitles.map((title) => ({ value: title }))}
                placeholder="e.g. Frontend Developer, Graphic Designer"
                filterOption={(inputValue, option) =>
                  option.value.toUpperCase().indexOf(inputValue.toUpperCase()) !== -1
                }
                size="large"
              />
            </Form.Item>

            <Form.Item
              name="job_category"
              label="Primary Job Category"
              rules={[
                {
                  required: true,
                  message: "Please select your primary job category!",
                },
              ]}
            >
              <Select
                placeholder="Select your main category"
                size="large"
                onChange={handleCategoryChange}
                showSearch
                filterOption={(input, option) =>
                  option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
                }
              >
                {jobCategories.map((category) => (
                  <Option key={category} value={category}>
                    {category}
                  </Option>
                ))}
              </Select>
            </Form.Item>

            <Form.Item
              name="skills"
              label="Skills & Expertise"
              rules={[
                {
                  required: true,
                  message: "Please select your skills!",
                },
              ]}
            >
              <Select
                mode="multiple"
                placeholder="Select your skills"
                size="large"
                tagRender={tagRender}
                optionFilterProp="children"
                filterOption={(input, option) =>
                  option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
                }
              >
                {skillsOptions.map((skill) => (
                  <Option key={skill} value={skill}>
                    {skill}
                  </Option>
                ))}
              </Select>
            </Form.Item>

            <Form.Item
              name="experience_level"
              label="Experience Level"
              rules={[
                {
                  required: true,
                  message: "Please select your experience level!",
                },
              ]}
            >
              <Select placeholder="Select your experience level" size="large">
                <Option value="entry-level">Entry Level (0-2 years)</Option>
                <Option value="intermediate">Intermediate (2-5 years)</Option>
                <Option value="expert">Expert (5+ years)</Option>
                <Option value="veteran">Veteran (10+ years)</Option>
              </Select>
            </Form.Item>

            <Form.Item
              name="summary"
              label="Professional Summary"
              rules={[
                {
                  required: false,
                  message: "Please write a professional summary!",
                },
              ]}
            >
              <TextArea
                rows={4}
                placeholder="Briefly describe your professional background and expertise..."
                showCount
                maxLength={500}
                size="large"
              />
            </Form.Item>
          </TabPane>
        </Tabs>

        <Divider />
        <div style={{ textAlign: "right" }}>
          <Button onClick={onCancel} style={{ marginRight: 8 }} size="large">
            Cancel
          </Button>
          <Button type="primary" htmlType="submit" loading={loading} size="large">
            Save Profile
          </Button>
        </div>
      </Form>
    </Modal>
  );
};

export default ProfileEditModal;