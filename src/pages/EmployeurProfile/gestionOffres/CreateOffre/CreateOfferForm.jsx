// components/Offers/CreateOfferForm.jsx
import React, { useState, useEffect } from "react";
import {
  Form,
  Input,
  Button,
  Select,
  InputNumber,
  Card,
  Typography,
  Popconfirm,
  message,
  Modal,
  Tag,
  Divider,
  Space,
  Collapse,
} from "antd";
import {
  CheckCircleOutlined,
  FileTextOutlined,
  DollarOutlined,
  ToolOutlined,
  ClusterOutlined,
  EyeOutlined,
  RocketOutlined,
} from "@ant-design/icons";
import { useDispatch } from "react-redux";
import SkillsInput from "../../../../components/SkillsInput";
import { createOfferAsync } from "../../../../store/features/gestionOffres/gestionOffresThunkAction";

const { TextArea } = Input;
const { Option } = Select;
const { Panel } = Collapse;
const { Title, Text } = Typography;

const CreateOfferForm = () => {
  const [form] = Form.useForm();
  const [previewVisible, setPreviewVisible] = useState(false);
  const [confirmLoading, setConfirmLoading] = useState(false);
  const [formValues, setFormValues] = useState(null);
  const [jobCategories, setJobCategories] = useState([]);
  const [skillsOptions, setSkillsOptions] = useState([]);
  const [activePanels, setActivePanels] = useState(["1", "2", "3"]); // All panels expanded by default

  // Initialize form with default values
  const initialValues = {
    title: "",
    job_category: "",
    project_type: "",
    experience_level: "",
    budget_min: 0,
    budget_max: 0,
    budget_type: "fixed",
    skills: [],
    languages: [],
    description: "",
    work_preference: [],
  };

  const dispatch = useDispatch();

  // Available languages options
  const languageOptions = [
    "English",
    "Spanish",
    "French",
    "German",
    "Chinese",
    "Japanese",
    "Arabic",
    "Portuguese",
    "Russian",
    "Italian",
    "Korean",
    "Hindi",
    "Dutch",
    "Turkish",
    "Vietnamese",
  ];

  // Fetch job categories from API (mock data for demonstration)
  useEffect(() => {
    const categories = [
      "Web Development",
      "Mobile Development",
      "Graphic Design",
      "Digital Marketing",
      "Content Writing",
      "Video Editing",
      "Photography",
      "SEO/SEM",
      "Social Media Management",
      "Data Entry",
      "Virtual Assistance",
      "Translation",
      "Audio Production",
      "Game Development",
      "3D Modeling",
      "Illustration",
      "UX/UI Design",
      "Project Management",
      "Business Consulting",
      "Accounting",
      "Legal Services",
    ];

    setJobCategories(categories);
  }, []);

  // Fetch skills based on selected category
  const fetchSkills = async (category) => {
    try {
      const mockSkillsData = {
        "Web Development": [
          "HTML",
          "CSS",
          "JavaScript",
          "React",
          "Node.js",
          "PHP",
          "Python",
          "Django",
          "WordPress",
          "TypeScript",
          "Vue.js",
          "Angular",
          "Express.js",
          "MongoDB",
          "MySQL",
        ],
        "Mobile Development": [
          "iOS",
          "Android",
          "React Native",
          "Flutter",
          "Swift",
          "Kotlin",
          "Java",
          "Objective-C",
          "Xamarin",
          "Ionic",
        ],
        "Graphic Design": [
          "Photoshop",
          "Illustrator",
          "InDesign",
          "Canva",
          "Typography",
          "Logo Design",
          "Branding",
          "Figma",
          "Adobe XD",
          "Sketch",
        ],
        "Digital Marketing": [
          "SEO",
          "Google Analytics",
          "Facebook Ads",
          "Google Ads",
          "Content Marketing",
          "Email Marketing",
          "Social Media",
          "PPC",
        ],
        "Content Writing": [
          "Blog Writing",
          "Copywriting",
          "Technical Writing",
          "Proofreading",
          "Editing",
          "Creative Writing",
          "SEO Writing",
          "Content Strategy",
        ],
        "Video Editing": [
          "Premiere Pro",
          "Final Cut Pro",
          "After Effects",
          "DaVinci Resolve",
          "Color Grading",
          "Motion Graphics",
          "Video Production",
          "Animation",
        ],
        Photography: [
          "Portrait Photography",
          "Landscape Photography",
          "Photo Editing",
          "Lightroom",
          "Photoshop",
          "Studio Lighting",
          "Commercial Photography",
        ],
        "SEO/SEM": [
          "Keyword Research",
          "On-Page SEO",
          "Off-Page SEO",
          "Technical SEO",
          "Google Search Console",
          "SEMrush",
          "Ahrefs",
          "Link Building",
        ],
        "Social Media Management": [
          "Content Creation",
          "Community Management",
          "Social Media Strategy",
          "Analytics",
          "Paid Social",
          "Influencer Marketing",
          "Brand Management",
        ],
        "Data Entry": [
          "Typing",
          "Excel",
          "Data Processing",
          "Accuracy",
          "Attention to Detail",
          "Database Management",
          "CRM",
          "QuickBooks",
        ],
      };

      const skills = mockSkillsData[category] || [
        "Communication",
        "Time Management",
        "Problem Solving",
        "Creativity",
        "Adaptability",
        "Teamwork",
        "Leadership",
      ];

      setSkillsOptions(skills);
    } catch (error) {
      console.error("Error fetching skills:", error);
    }
  };

  const handleCategoryChange = (category) => {
    fetchSkills(category);
  };

  const handleSubmit = async () => {
    try {
      setConfirmLoading(true);
      const values = await form.validateFields();
      setFormValues(values);

      const payload = {
        title: values.title,
        description: values.description,
        job_category: values.job_category,
        required_skills: values.skills,
        required_languages: values.languages,
        experience_level: values.experience_level,
        budget_min: values.budget_min,
        budget_max: values.budget_max,
        hourly_rate: values.budget_type === "hourly",
        project_type: values.project_type,
        work_preference: values.work_preference,
      };

      dispatch(createOfferAsync(payload));

      message.success({
        content: "Job offer created successfully!",
        icon: <CheckCircleOutlined className="text-green-500" />,
      });
      setPreviewVisible(false);
    } catch (error) {
      console.error("Submit failed:", error);
      message.error("Failed to create job offer. Please try again.");
    } finally {
      setConfirmLoading(false);
    }
  };
  const showPreview = async () => {
    try {
      const values = await form.validateFields();
      setFormValues(values);
      setPreviewVisible(true);
    } catch (error) {
      console.error("Validation failed:", error);
    }
  };

  const handlePanelChange = (keys) => {
    setActivePanels(keys);
  };

  const expandAll = () => {
    setActivePanels(["1", "2", "3"]);
  };

  const collapseAll = () => {
    setActivePanels([]);
  };

  const formSections = [
    {
      key: "1",
      title: "Basic Information",
      icon: <FileTextOutlined />,
      color: "blue",
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Form.Item
            name="job_category"
            label={
              <Text strong className="text-gray-700">
                Job Category
              </Text>
            }
            rules={[{ required: true, message: "Please select job category!" }]}
          >
            <Select
              size="large"
              placeholder="Select category"
              className="rounded-lg"
              dropdownClassName="rounded-lg"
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
            name="title"
            label={
              <Text strong className="text-gray-700">
                Job Title
              </Text>
            }
            rules={[{ required: true, message: "Please input the job title!" }]}
          >
            <Input
              size="large"
              placeholder="e.g. Senior React Developer, UX Designer, etc."
              className="rounded-lg border-gray-300 hover:border-blue-400 focus:border-blue-500"
            />
          </Form.Item>

          <Form.Item
            name="project_type"
            label={
              <Text strong className="text-gray-700">
                Project Type
              </Text>
            }
            rules={[{ required: true, message: "Please select project type!" }]}
          >
            <Select
              size="large"
              className="rounded-lg"
              dropdownClassName="rounded-lg"
            >
              <Option value="short-term">Short Term</Option>
              <Option value="long-term">Long Term</Option>
              <Option value="one-time">One Time</Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="experience_level"
            label={
              <Text strong className="text-gray-700">
                Experience Level
              </Text>
            }
            rules={[
              {
                required: true,
                message: "Please select experience level!",
              },
            ]}
          >
            <Select
              size="large"
              className="rounded-lg"
              dropdownClassName="rounded-lg"
            >
              <Option value="entry-level">Entry Level</Option>
              <Option value="mid-level">Mid Level</Option>
              <Option value="senior-level">Senior Level</Option>
            </Select>
          </Form.Item>
        </div>
      ),
    },
    {
      key: "2",
      title: "Budget & Skills",
      icon: <DollarOutlined />,
      color: "green",
      content: (
        <div className="space-y-8">
          <div>
            <Title level={5} className="!mb-4 !text-gray-700">
              Budget Details
            </Title>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Form.Item
                name="budget_min"
                label={
                  <Text strong className="text-gray-700">
                    Min Budget ($)
                  </Text>
                }
                rules={[
                  { required: true, message: "Please enter minimum budget!" },
                ]}
              >
                <InputNumber
                  min={0}
                  size="large"
                  style={{ width: "100%" }}
                  className="rounded-lg w-full"
                  placeholder="0"
                  formatter={(value) =>
                    `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                  }
                  parser={(value) => value.replace(/\$\s?|(,*)/g, "")}
                />
              </Form.Item>

              <Form.Item
                name="budget_max"
                label={
                  <Text strong className="text-gray-700">
                    Max Budget ($)
                  </Text>
                }
                rules={[
                  { required: true, message: "Please enter maximum budget!" },
                ]}
              >
                <InputNumber
                  min={0}
                  size="large"
                  style={{ width: "100%" }}
                  className="rounded-lg w-full"
                  placeholder="1000"
                  formatter={(value) =>
                    `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                  }
                  parser={(value) => value.replace(/\$\s?|(,*)/g, "")}
                />
              </Form.Item>

              <Form.Item
                name="budget_type"
                label={
                  <Text strong className="text-gray-700">
                    Budget Type
                  </Text>
                }
                rules={[
                  { required: true, message: "Please select budget type!" },
                ]}
              >
                <Select
                  size="large"
                  className="rounded-lg"
                  dropdownClassName="rounded-lg"
                >
                  <Option value="fixed">Fixed Price</Option>
                  <Option value="hourly">Hourly Rate</Option>
                </Select>
              </Form.Item>
            </div>
          </div>

          <Divider />

          <div>
            <Title level={5} className="!mb-4 !text-gray-700">
              Skills & Languages
            </Title>

            {skillsOptions.length > 0 && (
              <div className="mb-6">
                <Text strong className="text-gray-700 block mb-3">
                  Suggested Skills for{" "}
                  {form.getFieldValue("job_category") || "selected category"}
                </Text>
                <div className="flex flex-wrap gap-2 mb-4">
                  {skillsOptions.slice(0, 10).map((skill, index) => (
                    <Tag
                      key={index}
                      color="blue"
                      className="rounded-full px-3 py-1 cursor-pointer hover:bg-blue-100 transition-colors"
                      onClick={() => {
                        const currentSkills =
                          form.getFieldValue("skills") || [];
                        if (!currentSkills.includes(skill)) {
                          form.setFieldsValue({
                            skills: [...currentSkills, skill],
                          });
                        }
                      }}
                    >
                      {skill} +
                    </Tag>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Form.Item
                name="skills"
                label={
                  <Text strong className="text-gray-700">
                    Required Skills
                  </Text>
                }
                rules={[{ required: true, message: "Please add skills!" }]}
              >
                <SkillsInput />
              </Form.Item>

              <Form.Item
                name="languages"
                label={
                  <Text strong className="text-gray-700">
                    Languages
                  </Text>
                }
              >
                <Select
                  mode="multiple"
                  size="large"
                  placeholder="Select required languages"
                  className="rounded-lg"
                  dropdownClassName="rounded-lg"
                  options={languageOptions.map((lang) => ({
                    value: lang,
                    label: lang,
                  }))}
                  filterOption={(input, option) =>
                    option.label.toLowerCase().indexOf(input.toLowerCase()) >= 0
                  }
                />
              </Form.Item>
            </div>
          </div>
        </div>
      ),
    },
    {
      key: "3",
      title: "Job Description & Preferences",
      icon: <ToolOutlined />,
      color: "orange",
      content: (
        <div className="space-y-6">
          <Form.Item
            name="description"
            label={
              <Text strong className="text-gray-700">
                Job Description
              </Text>
            }
            rules={[
              { required: true, message: "Please enter job description!" },
            ]}
          >
            <TextArea
              rows={6}
              placeholder="Describe responsibilities, requirements, and what makes this job special..."
              className="rounded-lg border-gray-300 hover:border-blue-400 focus:border-blue-500 resize-none"
            />
          </Form.Item>

          <Form.Item
            name="work_preference"
            label={
              <Text strong className="text-gray-700">
                Work Preference
              </Text>
            }
            rules={[
              { required: true, message: "Please select work preference!" },
            ]}
          >
            <Select
              mode="multiple"
              placeholder="Select work preference"
              size="large"
              className="rounded-lg"
              dropdownClassName="rounded-lg"
            >
              <Option value="remote">Remote</Option>
              <Option value="on-site">On-site</Option>
              <Option value="hybrid">Hybrid</Option>
            </Select>
          </Form.Item>
        </div>
      ),
    },
  ];

  const renderPreview = () => {
    if (!formValues) return null;

    return (
      <div className="space-y-6">
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-2xl">
          <Title level={3} className="!mb-2 !text-gray-800">
            {formValues.title}
          </Title>
          <Space wrap>
            <Tag color="blue" className="rounded-full px-3 py-1">
              {formValues.job_category}
            </Tag>
            <Tag color="purple" className="rounded-full px-3 py-1">
              {formValues.experience_level}
            </Tag>
            <Tag color="cyan" className="rounded-full px-3 py-1">
              {formValues.project_type}
            </Tag>
          </Space>
        </div>

        <Divider className="my-4" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Text strong className="text-gray-700 block mb-2">
              Budget Range
            </Text>
            <div className="bg-gray-50 p-3 rounded-lg">
              <Text className="text-lg font-semibold text-green-600">
                ${formValues.budget_min} - ${formValues.budget_max}
                <span className="text-gray-600 text-sm ml-2">
                  ({formValues.budget_type})
                </span>
              </Text>
            </div>
          </div>

          <div>
            <Text strong className="text-gray-700 block mb-2">
              Work Preference
            </Text>
            <Space wrap>
              {formValues.work_preference?.map((pref, i) => (
                <Tag key={i} color="orange" className="rounded-full px-3 py-1">
                  {pref}
                </Tag>
              ))}
            </Space>
          </div>
        </div>

        <div>
          <Text strong className="text-gray-700 block mb-3">
            Required Skills
          </Text>
          <div className="flex flex-wrap gap-2">
            {formValues.skills?.map((s, i) => (
              <Tag key={i} color="blue" className="rounded-full px-3 py-1">
                {s}
              </Tag>
            ))}
          </div>
        </div>

        {formValues.languages && formValues.languages.length > 0 && (
          <div>
            <Text strong className="text-gray-700 block mb-3">
              Languages
            </Text>
            <div className="flex flex-wrap gap-2">
              {formValues.languages?.map((l, i) => (
                <Tag key={i} color="green" className="rounded-full px-3 py-1">
                  {l}
                </Tag>
              ))}
            </div>
          </div>
        )}

        <div>
          <Text strong className="text-gray-700 block mb-3">
            Job Description
          </Text>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-gray-700 leading-relaxed">
              {formValues.description}
            </p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <Title level={2} className="!text-gray-800 !mb-2">
          Create New Job Offer
        </Title>
        <Text className="text-gray-600 text-lg">
          Fill in all the details below to create your perfect job offer
        </Text>
      </div>

      <div className="flex gap-2 mb-4 justify-end">
        <Button onClick={expandAll} size="small" className="rounded-lg">
          Expand All
        </Button>
        <Button onClick={collapseAll} size="small" className="rounded-lg">
          Collapse All
        </Button>
      </div>

      <Form
        form={form}
        layout="vertical"
        className="mb-8"
        initialValues={initialValues}
      >
        <Collapse
          activeKey={activePanels}
          onChange={handlePanelChange}
          className="bg-white rounded-2xl shadow-lg overflow-hidden"
          expandIconPosition="right"
        >
          {formSections.map((section) => (
            <Panel
              key={section.key}
              header={
                <div className="flex items-center gap-3 py-2">
                  <div className={`bg-${section.color}-100 p-2 rounded-lg`}>
                    {React.cloneElement(section.icon, {
                      className: `text-${section.color}-600 text-lg`,
                    })}
                  </div>
                  <div>
                    <Title level={4} className="!mb-0 !text-gray-800">
                      {section.title}
                    </Title>
                  </div>
                </div>
              }
              className="border-0"
            >
              <div className="p-4">{section.content}</div>
            </Panel>
          ))}
        </Collapse>

        <div className="flex justify-end gap-3 mt-8">
          <Button
            onClick={showPreview}
            icon={<EyeOutlined />}
            size="large"
            className="rounded-lg px-6 h-11"
          >
            Preview Offer
          </Button>
          <Popconfirm
            title="Are you sure you want to create this offer?"
            onConfirm={handleSubmit}
            okText="Create Offer"
            cancelText="Cancel"
          >
            <Button
              type="primary"
              loading={confirmLoading}
              icon={<RocketOutlined />}
              size="large"
              className="rounded-lg px-6 h-11 bg-green-600 hover:bg-green-700 border-green-600"
            >
              Create Job Offer
            </Button>
          </Popconfirm>
        </div>
      </Form>

      <Modal
        title={
          <div className="flex items-center gap-2">
            <EyeOutlined className="text-blue-600" />
            <span>Job Offer Preview</span>
          </div>
        }
        open={previewVisible}
        onCancel={() => setPreviewVisible(false)}
        width={800}
        className="rounded-2xl"
        footer={[
          <Button
            key="back"
            onClick={() => setPreviewVisible(false)}
            size="large"
            className="rounded-lg px-6 h-10"
          >
            Back to Edit
          </Button>,
          <Popconfirm
            key="submit"
            title="Confirm offer creation?"
            onConfirm={handleSubmit}
            okText="Create Offer"
            cancelText="Cancel"
          >
            <Button
              type="primary"
              loading={confirmLoading}
              size="large"
              className="rounded-lg px-6 h-10 bg-green-600 hover:bg-green-700 border-green-600"
            >
              Confirm & Create
            </Button>
          </Popconfirm>,
        ]}
      >
        {renderPreview()}
      </Modal>
    </div>
  );
};

export default CreateOfferForm;
