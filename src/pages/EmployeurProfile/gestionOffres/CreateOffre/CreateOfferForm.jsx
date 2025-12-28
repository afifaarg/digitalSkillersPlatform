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
  Steps,
  Row,
  Col,
} from "antd";
import {
  CheckCircleOutlined,
  FileTextOutlined,
  DollarOutlined,
  ToolOutlined,
  EyeOutlined,
  RocketOutlined,
  ArrowLeftOutlined,
  ArrowRightOutlined,
} from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import {
  createOfferAsync,
  getOffersListAsync,
} from "../../../../store/features/gestionOffres/gestionOffresThunkAction";
import ResultModal from "../../../../components/ResultModal";
import { useNavigate } from "react-router-dom";
import { selectCreateOffer } from "../../../../store/features/gestionOffres/gestionOffresSlice";

const { TextArea } = Input;
const { Option } = Select;
const { Title, Text } = Typography;
const { Step } = Steps;

const CreateOfferForm = () => {
  const [form] = Form.useForm();
  const [previewVisible, setPreviewVisible] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    // Step 1: Job Details
    title: "",
    job_category: "",
    job_field: "",
    project_type: "",
    experience_level: "",

    // Step 2: Budget & Skills
    budget_min: 0,
    budget_max: 0,
    budget_type: "fixed",
    skills: [],
    languages: [],

    // Step 3: Description
    description: "",
    cahier_charge: "",
    work_preference: [],
  });

  const [jobCategories, setJobCategories] = useState([]);
  const [jobFields, setJobFields] = useState([]);
  const [skillsOptions, setSkillsOptions] = useState([]);

  const dispatch = useDispatch();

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
  ];

  const jobData = {
    categories: [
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
    ],
    fields: {
      "Web Development": [
        "Frontend Developer",
        "Backend Developer",
        "Full Stack Developer",
        "DevOps Engineer",
        "Web Designer",
      ],
      "Mobile Development": [
        "iOS Developer",
        "Android Developer",
        "React Native Developer",
        "Flutter Developer",
        "Mobile App Designer",
      ],
      "Graphic Design": [
        "Graphic Designer",
        "Brand Identity Designer",
        "Print Designer",
        "Digital Illustrator",
        "Motion Graphics Designer",
      ],
      "Digital Marketing": [
        "Digital Marketing Specialist",
        "SEO Expert",
        "PPC Specialist",
        "Content Marketer",
        "Social Media Manager",
      ],
      "Content Writing": [
        "Content Writer",
        "Copywriter",
        "Technical Writer",
        "Blog Writer",
        "SEO Writer",
      ],
      "Video Editing": [
        "Video Editor",
        "Motion Graphics Artist",
        "Colorist",
        "Video Producer",
        "Audio Video Technician",
      ],
      Photography: [
        "Portrait Photographer",
        "Product Photographer",
        "Event Photographer",
        "Photo Editor",
        "Commercial Photographer",
      ],
      "UX/UI Design": [
        "UX Designer",
        "UI Designer",
        "Product Designer",
        "Interaction Designer",
        "User Researcher",
      ],
      "Project Management": [
        "Project Manager",
        "Scrum Master",
        "Product Owner",
        "Agile Coach",
        "Project Coordinator",
      ],
    },
    skills: {
      "Web Development": [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Vue.js",
        "Angular",
        "Node.js",
        "Python",
        "PHP",
        "TypeScript",
        "MongoDB",
        "MySQL",
        "PostgreSQL",
        "Git",
        "REST APIs",
        "GraphQL",
        "Docker",
        "AWS",
      ],
      "Mobile Development": [
        "Swift",
        "Kotlin",
        "Java",
        "React Native",
        "Flutter",
        "iOS SDK",
        "Android SDK",
        "Firebase",
        "Mobile UI/UX",
        "REST APIs",
        "Git",
      ],
      "Graphic Design": [
        "Adobe Photoshop",
        "Adobe Illustrator",
        "Figma",
        "Sketch",
        "Adobe InDesign",
        "Canva",
        "Typography",
        "Color Theory",
        "Branding",
        "Layout Design",
        "Print Design",
      ],
      "Digital Marketing": [
        "SEO",
        "Google Analytics",
        "Facebook Ads",
        "Google Ads",
        "Content Marketing",
        "Email Marketing",
        "Social Media Marketing",
        "PPC",
        "Marketing Strategy",
        "Conversion Optimization",
      ],
      "Content Writing": [
        "Blog Writing",
        "Copywriting",
        "Technical Writing",
        "Proofreading",
        "Editing",
        "SEO Writing",
        "Content Strategy",
        "Research",
        "Creative Writing",
        "Grammar",
      ],
      "Video Editing": [
        "Adobe Premiere Pro",
        "Final Cut Pro",
        "After Effects",
        "DaVinci Resolve",
        "Color Grading",
        "Motion Graphics",
        "Video Production",
        "Audio Editing",
        "Visual Effects",
      ],
      Photography: [
        "Portrait Photography",
        "Product Photography",
        "Photo Editing",
        "Lightroom",
        "Photoshop",
        "Studio Lighting",
        "Composition",
        "Color Correction",
        "Retouching",
      ],
      "UX/UI Design": [
        "User Research",
        "Wireframing",
        "Prototyping",
        "Figma",
        "Adobe XD",
        "User Testing",
        "Information Architecture",
        "Interaction Design",
        "Design Systems",
      ],
      "Project Management": [
        "Agile Methodology",
        "Scrum",
        "JIRA",
        "Project Planning",
        "Risk Management",
        "Stakeholder Management",
        "Budgeting",
        "Team Leadership",
        "Communication",
        "Time Management",
      ],
    },
  };

  useEffect(() => {
    setJobCategories(jobData.categories);

    form.setFieldsValue(formData);
  }, [form, formData]);

  const handleCategoryChange = (category) => {
    const fields = jobData.fields[category] || [];
    const skills = jobData.skills[category] || [];

    setJobFields(fields);
    setSkillsOptions(skills);

    setFormData((prev) => ({
      ...prev,
      job_category: category,
      job_field: "",
    }));
  };

  const handleFieldChange = (field) => {
    setFormData((prev) => ({
      ...prev,
      job_field: field,
    }));
  };

  const handleFormChange = (changedFields, allFields) => {
    const changedValues = {};
    changedFields.forEach((field) => {
      changedValues[field.name[0]] = field.value;
    });

    setFormData((prev) => ({
      ...prev,
      ...changedValues,
    }));
  };

  const steps = [
    {
      title: "Job Details",
      icon: <FileTextOutlined />,
      content: (
        <div className="space-y-6">
          <Row gutter={[24, 16]}>
            <Col span={24}>
              <Form.Item
                name="job_category"
                label={
                  <Text strong className="text-gray-700">
                    Job Category
                  </Text>
                }
                rules={[
                  { required: true, message: "Please select job category!" },
                ]}>
                <Select
                  size="large"
                  placeholder="Select a category"
                  className="rounded-lg"
                  onChange={handleCategoryChange}
                  value={formData.job_category}
                  showSearch
                  filterOption={(input, option) =>
                    option.children
                      .toLowerCase()
                      .indexOf(input.toLowerCase()) >= 0
                  }>
                  {jobCategories.map((category) => (
                    <Option key={category} value={category}>
                      {category}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>

            <Col span={24}>
              <Form.Item
                name="job_field"
                label={
                  <Text strong className="text-gray-700">
                    Job Field / Role
                  </Text>
                }
                rules={[
                  { required: true, message: "Please select job field!" },
                ]}>
                <Select
                  size="large"
                  placeholder="Select a specific role"
                  className="rounded-lg"
                  onChange={handleFieldChange}
                  value={formData.job_field}
                  disabled={!formData.job_category}
                  showSearch
                  filterOption={(input, option) =>
                    option.children
                      .toLowerCase()
                      .indexOf(input.toLowerCase()) >= 0
                  }>
                  {jobFields.map((field) => (
                    <Option key={field} value={field}>
                      {field}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>

            <Col span={24}>
              <Form.Item
                name="title"
                label={
                  <Text strong className="text-gray-700">
                    Job Title
                  </Text>
                }
                rules={[
                  { required: true, message: "Please input the job title!" },
                ]}>
                <Input
                  size="large"
                  placeholder="e.g. Senior React Developer, UX Designer, etc."
                  className="rounded-lg"
                  value={formData.title}
                />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="project_type"
                label={
                  <Text strong className="text-gray-700">
                    Project Type
                  </Text>
                }
                rules={[
                  { required: true, message: "Please select project type!" },
                ]}>
                <Select
                  size="large"
                  className="rounded-lg"
                  value={formData.project_type}>
                  <Option value="short-term">Short Term</Option>
                  <Option value="long-term">Long Term</Option>
                  <Option value="one-time">One Time</Option>
                </Select>
              </Form.Item>
            </Col>

            <Col span={12}>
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
                ]}>
                <Select
                  size="large"
                  className="rounded-lg"
                  value={formData.experience_level}>
                  <Option value="entry-level">Entry Level (0-2 years)</Option>
                  <Option value="mid-level">Mid Level (2-5 years)</Option>
                  <Option value="senior-level">Senior Level (5+ years)</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>
        </div>
      ),
    },
    {
      title: "Budget & Skills",
      icon: <DollarOutlined />,
      content: (
        <div className="space-y-8">
          <div>
            <Title level={4} className="!mb-6 !text-gray-800 border-b pb-2">
              Budget Details
            </Title>
            <Row gutter={[24, 16]}>
              <Col span={8}>
                <Form.Item
                  name="budget_type"
                  label={
                    <Text strong className="text-gray-700">
                      Budget Type
                    </Text>
                  }
                  rules={[
                    { required: true, message: "Please select budget type!" },
                  ]}>
                  <Select
                    size="large"
                    className="rounded-lg"
                    value={formData.budget_type}>
                    <Option value="fixed">Fixed Price</Option>
                    <Option value="hourly">Hourly Rate</Option>
                  </Select>
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  name="budget_min"
                  label={
                    <Text strong className="text-gray-700">
                      Min Budget ($)
                    </Text>
                  }
                  rules={[
                    { required: true, message: "Please enter minimum budget!" },
                  ]}>
                  <InputNumber
                    min={0}
                    size="large"
                    style={{ width: "100%" }}
                    className="rounded-lg"
                    placeholder="0"
                    value={formData.budget_min}
                    formatter={(value) =>
                      `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                    }
                    parser={(value) => value.replace(/\$\s?|(,*)/g, "")}
                  />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item
                  name="budget_max"
                  label={
                    <Text strong className="text-gray-700">
                      Max Budget ($)
                    </Text>
                  }
                  rules={[
                    { required: true, message: "Please enter maximum budget!" },
                  ]}>
                  <InputNumber
                    min={0}
                    size="large"
                    style={{ width: "100%" }}
                    className="rounded-lg"
                    placeholder="1000"
                    value={formData.budget_max}
                    formatter={(value) =>
                      `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                    }
                    parser={(value) => value.replace(/\$\s?|(,*)/g, "")}
                  />
                </Form.Item>
              </Col>
            </Row>
          </div>

          <Divider />

          <div>
            <Title level={4} className="!mb-6 !text-gray-800 border-b pb-2">
              Skills & Languages
            </Title>

            {skillsOptions.length > 0 && (
              <div className="mb-6 p-4 bg-blue-50 rounded-lg">
                <Text strong className="text-gray-700 block mb-3">
                  Suggested Skills for{" "}
                  {formData.job_category || "selected category"}
                </Text>
                <div className="flex flex-wrap gap-2">
                  {skillsOptions.map((skill, index) => (
                    <Tag
                      key={index}
                      color="blue"
                      className="rounded-full px-3 py-1 cursor-pointer hover:bg-blue-100 transition-colors border-0"
                      onClick={() => {
                        const currentSkills = formData.skills || [];
                        if (!currentSkills.includes(skill)) {
                          const updatedSkills = [...currentSkills, skill];
                          setFormData((prev) => ({
                            ...prev,
                            skills: updatedSkills,
                          }));
                          form.setFieldsValue({ skills: updatedSkills });
                        }
                      }}>
                      {skill} +
                    </Tag>
                  ))}
                </div>
              </div>
            )}

            <Row gutter={[24, 16]}>
              <Col span={12}>
                <Form.Item
                  name="skills"
                  label={
                    <Text strong className="text-gray-700">
                      Required Skills
                    </Text>
                  }
                  rules={[
                    {
                      required: true,
                      message: "Please add at least one skill!",
                    },
                  ]}>
                  <Select
                    mode="multiple"
                    size="large"
                    placeholder="Select required skills"
                    className="rounded-lg"
                    value={formData.skills}
                    options={skillsOptions.map((skill) => ({
                      value: skill,
                      label: skill,
                    }))}
                    disabled={skillsOptions.length === 0}
                  />
                </Form.Item>
              </Col>

              <Col span={12}>
                <Form.Item
                  name="languages"
                  label={
                    <Text strong className="text-gray-700">
                      Languages
                    </Text>
                  }>
                  <Select
                    mode="multiple"
                    size="large"
                    placeholder="Select required languages"
                    className="rounded-lg"
                    value={formData.languages}
                    options={languageOptions.map((lang) => ({
                      value: lang,
                      label: lang,
                    }))}
                  />
                </Form.Item>
              </Col>
            </Row>
          </div>
        </div>
      ),
    },
    {
      title: "Description",
      icon: <ToolOutlined />,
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
            ]}>
            <TextArea
              rows={8}
              placeholder="Describe the job responsibilities, requirements, project details, and what makes this opportunity special..."
              className="rounded-lg resize-none"
              value={formData.description}
              showCount
              maxLength={2000}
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
            ]}>
            <Select
              mode="multiple"
              placeholder="Select work preferences"
              size="large"
              className="rounded-lg"
              value={formData.work_preference}>
              <Option value="remote">Remote</Option>
              <Option value="on-site">On-site</Option>
              <Option value="hybrid">Hybrid</Option>
              <Option value="flexible">Flexible Hours</Option>
            </Select>
          </Form.Item>
        </div>
      ),
    },
    {
      title: "Scope of Work (detailed)",
      icon: <ToolOutlined />,
      content: (
        <div className="space-y-6">
          <Form.Item
            name="cahier_charge"
            label={
              <Text strong className="text-gray-700">
                Scope of Work
              </Text>
            }
            rules={[
              { required: true, message: "Please enter the Scope of Work!" },
            ]}>
            <TextArea
              rows={8}
              placeholder="Scope of Work"
              className="rounded-lg resize-none"
              value={formData.cahier_charge}
              showCount
              maxLength={2000}
            />
          </Form.Item>
        </div>
      ),
    },
  ];

  const next = async () => {
    try {
      const values = await form.validateFields();
      setFormData((prev) => ({
        ...prev,
        ...values,
      }));

      setCurrentStep(currentStep + 1);
    } catch (error) {
      console.error("Validation failed:", error);
      message.error("Please fill all required fields before proceeding.");
    }
  };

  const prev = () => {
    setCurrentStep(currentStep - 1);
  };

  const { isError, loading } = useSelector(selectCreateOffer);

  const handleSubmit = async () => {
    const values = await form.validateFields();
    const finalData = {
      ...formData,
      ...values,
    };

    const payload = {
      title: finalData.title,
      description: finalData.description,
      job_category: finalData.job_category,
      job_field: finalData.job_field,
      required_skills: finalData.skills,
      required_languages: finalData.languages,
      experience_level: finalData.experience_level,
      budget_min: finalData.budget_min,
      budget_max: finalData.budget_max,
      hourly_rate: finalData.budget_type === "hourly",
      project_type: finalData.project_type,
      work_preference: finalData.work_preference,
    };

    dispatch(createOfferAsync(payload, handleResponse));
  };
  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState("");
  const [modalMessage, setModalMessage] = useState("");

  const handleResponse = (isError, error) => {
    if (isError) {
      console.log("the error is :", error);
      showModal(
        "error",
        error || "Error occurred. Please check your information."
      );
    } else {
      showModal("success", "Operation completed successfully!");
    }
  };
  const showModal = (type, message) => {
    setModalType(type);
    setModalMessage(message);
    setModalVisible(true);
  };

  const navigate = useNavigate();
  const closeModal = () => {
    setModalVisible(false);
    navigate("/employer/offers");
  };

  const showPreview = async () => {
    try {
      const values = await form.validateFields();
      const previewData = {
        ...formData,
        ...values,
      };
      setPreviewVisible(true);
    } catch (error) {
      console.error("Validation failed:", error);
      message.error("Please complete all required fields before preview.");
    }
  };

  const renderPreview = () => {
    const previewData = {
      ...formData,
      ...form.getFieldsValue(),
    };

    return (
      <div className="space-y-6">
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border">
          <div className="flex items-start justify-between">
            <div>
              <Title level={3} className="!mb-2 !text-gray-800">
                {previewData.title}
              </Title>
              <Space wrap size={[8, 8]}>
                <Tag color="blue" className="rounded-full px-3 py-1 border-0">
                  {previewData.job_category}
                </Tag>
                {previewData.job_field && (
                  <Tag color="cyan" className="rounded-full px-3 py-1 border-0">
                    {previewData.job_field}
                  </Tag>
                )}
                <Tag color="purple" className="rounded-full px-3 py-1 border-0">
                  {previewData.experience_level}
                </Tag>
                <Tag color="orange" className="rounded-full px-3 py-1 border-0">
                  {previewData.project_type}
                </Tag>
              </Space>
            </div>
            <div className="text-right">
              <Text strong className="text-2xl text-green-600 block">
                ${previewData.budget_min} - ${previewData.budget_max}
              </Text>
              <Text type="secondary" className="capitalize">
                {previewData.budget_type} price
              </Text>
            </div>
          </div>
        </div>

        <Row gutter={[16, 16]}>
          <Col span={12}>
            <Card size="small" className="rounded-lg">
              <Text strong className="text-gray-700 block mb-2">
                Work Preference
              </Text>
              <Space wrap>
                {previewData.work_preference?.map((pref, i) => (
                  <Tag
                    key={i}
                    color="orange"
                    className="rounded-full px-3 py-1 border-0">
                    {pref}
                  </Tag>
                ))}
              </Space>
            </Card>
          </Col>
          <Col span={12}>
            <Card size="small" className="rounded-lg">
              <Text strong className="text-gray-700 block mb-2">
                Languages
              </Text>
              <Space wrap>
                {previewData.languages?.map((lang, i) => (
                  <Tag
                    key={i}
                    color="green"
                    className="rounded-full px-3 py-1 border-0">
                    {lang}
                  </Tag>
                ))}
              </Space>
            </Card>
          </Col>
        </Row>

        <Card size="small" className="rounded-lg">
          <Text strong className="text-gray-700 block mb-3">
            Required Skills
          </Text>
          <div className="flex flex-wrap gap-2">
            {previewData.skills?.map((skill, i) => (
              <Tag
                key={i}
                color="blue"
                className="rounded-full px-3 py-1 border-0">
                {skill}
              </Tag>
            ))}
          </div>
        </Card>

        <Card size="small" className="rounded-lg">
          <Text strong className="text-gray-700 block mb-3">
            Job Description
          </Text>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
              {previewData.description}
            </p>
          </div>
        </Card>
      </div>
    );
  };

  return (
    <div className="w-full mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <Title level={2} className="!text-gray-800 !mb-2">
          Create New Job Offer
        </Title>
        <Text className="text-gray-600">
          Follow the steps below to create your perfect job offer
        </Text>
      </div>

      <Card className="rounded-2xl shadow-lg border-0">
        <div className="mb-8">
          <Steps current={currentStep} className="custom-steps">
            {steps.map((step, index) => (
              <Step key={index} title={step.title} icon={step.icon} />
            ))}
          </Steps>
        </div>

        <Form
          form={form}
          layout="vertical"
          onFieldsChange={handleFormChange}
          className="mb-6">
          <div className="min-h-[400px]">{steps[currentStep].content}</div>

          <Divider />

          <div className="flex justify-between">
            <div>
              {currentStep > 0 && (
                <Button
                  onClick={prev}
                  icon={<ArrowLeftOutlined />}
                  size="large"
                  className="rounded-lg px-6">
                  Previous
                </Button>
              )}
            </div>

            <div className="flex gap-3">
              {currentStep < steps.length - 1 && (
                <Button
                  type="primary"
                  onClick={next}
                  icon={<ArrowRightOutlined />}
                  size="large"
                  className="rounded-lg px-6">
                  Next
                </Button>
              )}

              {currentStep === steps.length - 1 && (
                <>
                  <Button
                    onClick={showPreview}
                    icon={<EyeOutlined />}
                    size="large"
                    className="rounded-lg px-6">
                    Preview
                  </Button>
                  <Popconfirm
                    title="Create this job offer?"
                    description="Are you sure you want to publish this job offer?"
                    onConfirm={handleSubmit}
                    okText="Create Offer"
                    cancelText="Cancel">
                    <Button
                      type="primary"
                      loading={loading}
                      icon={<RocketOutlined />}
                      size="large"
                      className="rounded-lg px-6 bg-green-600 hover:bg-green-700 border-green-600">
                      Create Offer
                    </Button>
                  </Popconfirm>
                </>
              )}
            </div>
          </div>
        </Form>
      </Card>

      <Modal
        title="Job Offer Preview"
        open={previewVisible}
        onCancel={() => setPreviewVisible(false)}
        width={700}
        className="rounded-2xl"
        footer={[
          <Button
            key="back"
            onClick={() => setPreviewVisible(false)}
            size="large"
            className="rounded-lg px-6">
            Back to Edit
          </Button>,
          <Popconfirm
            key="submit"
            title="Confirm offer creation?"
            onConfirm={handleSubmit}
            okText="Create Offer"
            cancelText="Cancel">
            <Button
              type="primary"
              loading={loading}
              size="large"
              className="rounded-lg px-6 bg-green-600 hover:bg-green-700 border-green-600">
              Confirm & Create
            </Button>
          </Popconfirm>,
        ]}>
        {renderPreview()}
      </Modal>
      {modalVisible && (
        <ResultModal
          modalVisible={modalVisible}
          modalMessage={modalMessage}
          closeModal={closeModal}
          setModalVisible={setModalVisible}
          modalType={modalType}
        />
      )}
      <style jsx>{`
        .custom-steps .ant-steps-item-process .ant-steps-item-icon {
          background: #10b981;
          border-color: #10b981;
        }
        .custom-steps .ant-steps-item-finish .ant-steps-item-icon {
          background: #10b981;
          border-color: #10b981;
        }
        .custom-steps
          .ant-steps-item-finish
          .ant-steps-item-icon
          > .ant-steps-icon {
          color: white;
        }
      `}</style>
    </div>
  );
};

export default CreateOfferForm;
