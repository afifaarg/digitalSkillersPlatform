import React, { useState, useEffect } from "react";
import {
  Form,
  Input,
  Select,
  Upload,
  Button,
  Card,
  Row,
  Col,
  Divider,
  message,
  AutoComplete,
  Tag,
} from "antd";
import { UploadOutlined, PlusOutlined } from "@ant-design/icons";

const { Option } = Select;
const { TextArea } = Input;

const ProfileStep = ({
  form,
  portfolioFiles,
  setPortfolioFiles,
  initialValues,
  onFormChange,
  formValues,
}) => {
  const [skillsOptions, setSkillsOptions] = useState([]);
  const [loadingSkills, setLoadingSkills] = useState(false);
  const [jobCategories, setJobCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");

  // Fetch job categories from API (mock data for demonstration)
  useEffect(() => {
    // In a real application, you would fetch this from an API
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
    setLoadingSkills(true);
    try {
      // In a real application, you would fetch from an API like:
      // const response = await fetch(`https://api.skills.com/skills?category=${category}`);
      // const data = await response.json();

      // Mock API response based on category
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
        ],
        "Mobile Development": [
          "iOS",
          "Android",
          "React Native",
          "Flutter",
          "Swift",
          "Kotlin",
          "Java",
        ],
        "Graphic Design": [
          "Photoshop",
          "Illustrator",
          "InDesign",
          "Canva",
          "Typography",
          "Logo Design",
          "Branding",
        ],
        "Digital Marketing": [
          "SEO",
          "Google Analytics",
          "Facebook Ads",
          "Google Ads",
          "Content Marketing",
          "Email Marketing",
        ],
        "Content Writing": [
          "Blog Writing",
          "Copywriting",
          "Technical Writing",
          "Proofreading",
          "Editing",
          "Creative Writing",
        ],
        "Video Editing": [
          "Premiere Pro",
          "Final Cut Pro",
          "After Effects",
          "DaVinci Resolve",
          "Color Grading",
          "Motion Graphics",
        ],
        // Add more categories as needed
      };

      // Default skills if category not found
      const skills = mockSkillsData[category] || [
        "Communication",
        "Time Management",
        "Problem Solving",
        "Creativity",
        "Adaptability",
        "Teamwork",
      ];

      setSkillsOptions(skills);
    } catch (error) {
      message.error("Failed to fetch skills");
      console.error("Error fetching skills:", error);
    } finally {
      setLoadingSkills(false);
    }
  };

  const handleCategoryChange = (value) => {
    setSelectedCategory(value);
    fetchSkills(value);
    form.setFieldsValue({ skills: [] }); // Reset skills when category changes
  };

  const portfolioUploadProps = {
    beforeUpload: (file) => {
      const isImage = file.type.match("image.*");
      const isPdf = file.type.match("application/pdf");
      const isVideo = file.type.match("video.*");
      const isAudio = file.type.match("audio.*");

      if (!isImage && !isPdf && !isVideo && !isAudio) {
        message.error(
          "You can only upload images, PDFs, videos, or audio files!"
        );
        return Upload.LIST_IGNORE;
      }

      const isLt10M = file.size / 1024 / 1024 < 10;
      if (!isLt10M) {
        message.error("File must be smaller than 10MB!");
        return Upload.LIST_IGNORE;
      }

      return false; // Return false to manually handle upload
    },
    fileList: portfolioFiles,
    onChange: ({ fileList }) => setPortfolioFiles(fileList),
    multiple: true,
  };

  // Render tag for selected skills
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

  return (
    <Card bordered={false} className="shadow-none">
      <Form
        form={form}
        layout="vertical"
        initialValues={initialValues}
        onFieldsChange={onFormChange}
      >
        <Divider orientation="left">Professional Profile</Divider>

        <Form.Item
          name="jobCategory"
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
          name="profileTitle"
          label="Professional Title"
          rules={[
            {
              required: true,
              message: "Please enter a title for your profile!",
            },
          ]}
        >
          <Input
            placeholder="Ex: Senior Graphic Designer, SEO Specialist, etc."
            size="large"
          />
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
            placeholder={
              selectedCategory
                ? `Select skills for ${selectedCategory}`
                : "Select your job category first"
            }
            size="large"
            tagRender={tagRender}
            loading={loadingSkills}
            disabled={!selectedCategory}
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
          name="experienceLevel"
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
          name="hourlyRate"
          label="Hourly Rate (USD)"
          rules={[
            {
              required: true,
              message: "Please specify your hourly rate!",
            },
            {
              pattern: /^[0-9]+$/,
              message: "Please enter a valid number!",
            },
          ]}
        >
          <Input
            type="number"
            min="5"
            max="200"
            placeholder="e.g. 25"
            size="large"
            addonBefore="$"
          />
        </Form.Item>

        <Form.Item
          name="bio"
          label="Professional Bio"
          rules={[
            {
              required: true,
              message: "Please write a brief bio about yourself!",
            },
            {
              min: 50,
              message: "Bio should be at least 50 characters long!",
            },
          ]}
        >
          <TextArea
            rows={4}
            placeholder="Tell clients about yourself, your skills, and experience..."
            showCount
            maxLength={500}
          />
        </Form.Item>

        <Divider orientation="left">Education & Certification</Divider>

        <Form.Item name="education" label="Education">
          <Select
            mode="tags"
            placeholder="Add your degrees or certifications"
            size="large"
          >
            <Option value="high-school">High School Diploma</Option>
            <Option value="associate">Associate Degree</Option>
            <Option value="bachelor">Bachelor's Degree</Option>
            <Option value="master">Master's Degree</Option>
            <Option value="phd">PhD</Option>
            <Option value="bootcamp">Coding Bootcamp</Option>
          </Select>
        </Form.Item>

        <Form.Item name="certifications" label="Certifications (Optional)">
          <Select
            mode="tags"
            placeholder="Add any professional certifications"
            size="large"
          >
            <Option value="google-ads">Google Ads Certification</Option>
            <Option value="google-analytics">
              Google Analytics Certification
            </Option>
            <Option value="facebook-blueprint">Facebook Blueprint</Option>
            <Option value="hubspot">HubSpot Certification</Option>
            <Option value="aws">AWS Certification</Option>
            <Option value="pmp">PMP Certification</Option>
            <Option value="adobe-certified">Adobe Certified Expert</Option>
          </Select>
        </Form.Item>

        <Divider orientation="left">Portfolio & Work Samples</Divider>

        <Form.Item
          name="portfolio"
          label="Portfolio & Work Samples"
          extra="Upload images, PDFs, videos, or audio files that showcase your work (max 10MB each)"
        >
          <Upload {...portfolioUploadProps}>
            <Button
              icon={<UploadOutlined />}
              size="large"
              block
              className="h-full flex items-center justify-center"
            >
              Upload Work Samples
            </Button>
          </Upload>
        </Form.Item>

        <Form.Item
          name="portfolioLinks"
          label="Portfolio Links (Optional)"
          extra="Add links to your online portfolio, Behance, Dribbble, GitHub, etc."
        >
          <Select
            mode="tags"
            placeholder="Add URLs to your online work"
            size="large"
          />
        </Form.Item>

        <Divider orientation="left">Availability</Divider>

        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name="availability"
              label="Availability"
              rules={[
                {
                  required: true,
                  message: "Please select your availability!",
                },
              ]}
            >
              <Select placeholder="Select availability" size="large">
                <Option value="full-time">Full-Time (40+ hrs/week)</Option>
                <Option value="part-time">Part-Time (20-30 hrs/week)</Option>
                <Option value="less-than-20">Less than 20 hrs/week</Option>
                <Option value="as-needed">As Needed (Project Basis)</Option>
              </Select>
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="timezone"
              label="Timezone"
              rules={[
                {
                  required: true,
                  message: "Please select your timezone!",
                },
              ]}
            >
              <Select placeholder="Select your timezone" size="large">
                <Option value="est">EST (Eastern Time)</Option>
                <Option value="pst">PST (Pacific Time)</Option>
                <Option value="cst">CST (Central Time)</Option>
                <Option value="gmt">GMT (Greenwich Mean Time)</Option>
                <Option value="cet">CET (Central European Time)</Option>
                <Option value="ist">IST (India Standard Time)</Option>
                <Option value="aest">AEST (Australian Eastern Time)</Option>
              </Select>
            </Form.Item>
          </Col>
        </Row>

        <Form.Item
          name="languages"
          label="Languages You Speak"
          rules={[
            {
              required: true,
              message: "Please select at least one language!",
            },
          ]}
        >
          <Select
            mode="multiple"
            placeholder="Select languages you're fluent in"
            size="large"
          >
            <Option value="english">English</Option>
            <Option value="spanish">Spanish</Option>
            <Option value="french">French</Option>
            <Option value="german">German</Option>
            <Option value="mandarin">Mandarin</Option>
            <Option value="hindi">Hindi</Option>
            <Option value="arabic">Arabic</Option>
            <Option value="portuguese">Portuguese</Option>
            <Option value="russian">Russian</Option>
            <Option value="japanese">Japanese</Option>
          </Select>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default ProfileStep;
