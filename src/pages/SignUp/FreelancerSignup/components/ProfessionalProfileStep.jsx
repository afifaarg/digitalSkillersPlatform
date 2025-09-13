import React, { useState, useEffect } from "react";
import { Form, Input, Select, Card, Divider, AutoComplete, Tag } from "antd";

const { Option } = Select;
const { TextArea } = Input;

const ProfessionalProfileStep = ({
  form,
  initialValues,
  onFormChange,
  formValues,
}) => {
  const [skillsOptions, setSkillsOptions] = useState([]);
  const [jobTitles, setJobTitles] = useState([]);
  const [jobCategories, setJobCategories] = useState([]);

  // Fetch job categories and titles from API (mock data for demonstration)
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

    const titles = [
      "Frontend Developer",
      "Backend Developer",
      "Full Stack Developer",
      "UI/UX Designer",
      "Graphic Designer",
      "Motion Graphics Designer",
      "Digital Marketing Specialist",
      "SEO Expert",
      "Social Media Manager",
      "Content Writer",
      "Copywriter",
      "Technical Writer",
      "Video Editor",
      "Photographer",
      "Audio Engineer",
      "Data Analyst",
      "Virtual Assistant",
      "Project Manager",
    ];

    setJobCategories(categories);
    setJobTitles(titles);
  }, []);

  // Fetch skills based on selected category
  const fetchSkills = async (category) => {
    try {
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
      console.error("Error fetching skills:", error);
    }
  };

  const handleCategoryChange = (value) => {
    fetchSkills(value);
  };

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
          name="jobTitle"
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
              option.value.toUpperCase().indexOf(inputValue.toUpperCase()) !==
              -1
            }
            size="large"
          />
        </Form.Item>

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
          name="summary"
          label="Professional Summary"
          rules={[
            {
              required: true,
              message: "Please write a professional summary!",
            },
            {
              min: 50,
              message: "Summary should be at least 50 characters long!",
            },
          ]}
        >
          <TextArea
            rows={4}
            placeholder="Briefly describe your professional background and expertise..."
            showCount
            maxLength={500}
          />
        </Form.Item>
      </Form>
    </Card>
  );
};

export default ProfessionalProfileStep;
