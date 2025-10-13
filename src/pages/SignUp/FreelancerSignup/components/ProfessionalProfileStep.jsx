import React, { useState, useEffect } from "react";
import { Form, Input, Select, Card, Divider, AutoComplete, Tag } from "antd";
import { WomanOutlined, CrownOutlined } from "@ant-design/icons";

const { Option } = Select;
const { TextArea } = Input;

const ProfessionalProfileStep = ({
  form,
  initialValues,
  onFormChange,
  formValues,
  isFemaleTheme = false, // Add this prop with default value
}) => {
  const [skillsOptions, setSkillsOptions] = useState([]);
  const [jobTitles, setJobTitles] = useState([]);
  const [jobCategories, setJobCategories] = useState([]);

  // Theme configuration for female theme
  const themeConfig = {
    primaryColor: isFemaleTheme ? '#e91e63' : '#1890ff',
    borderColor: isFemaleTheme ? '#e91e63' : '#d9d9d9',
    iconColor: isFemaleTheme ? '#e91e63' : '#bfbfbf',
    cardHeaderColor: isFemaleTheme ? '#fdf2f8' : '#fafafa',
    textColor: isFemaleTheme ? '#831843' : '#000000',
    tagColor: isFemaleTheme ? '#ec4899' : '#1890ff',
  };

  // Enhanced job categories with female-focused options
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
      // Female-focused additions
      ...(isFemaleTheme ? [
        "Women's Health Consulting",
        "Feminine Wellness",
        "Beauty & Cosmetics",
        "Fashion Design",
        "Interior Design",
        "Event Planning",
        "Life Coaching",
        "Childcare Services",
        "Wellness Coaching"
      ] : [])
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
      // Female-focused additions
      ...(isFemaleTheme ? [
        "Women's Health Consultant",
        "Beauty Specialist",
        "Fashion Stylist",
        "Wellness Coach",
        "Life Coach",
        "Event Planner",
        "Childcare Provider",
        "Interior Designer"
      ] : [])
    ];

    setJobCategories(categories);
    setJobTitles(titles);
  }, [isFemaleTheme]);

  // Fetch skills based on selected category with female-focused additions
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
        // Female-focused categories
        "Women's Health Consulting": [
          "Women's Wellness",
          "Health Education",
          "Nutrition Counseling",
          "Fitness Training",
          "Mental Health Support",
          "Holistic Health",
          "Reproductive Health"
        ],
        "Beauty & Cosmetics": [
          "Skincare",
          "Makeup Artistry",
          "Hair Styling",
          "Beauty Consulting",
          "Cosmetic Products",
          "Spa Services",
          "Personal Grooming"
        ],
        "Fashion Design": [
          "Fashion Styling",
          "Textile Design",
          "Pattern Making",
          "Fashion Illustration",
          "Trend Analysis",
          "Wardrobe Consulting"
        ],
        "Wellness Coaching": [
          "Life Coaching",
          "Mindfulness",
          "Stress Management",
          "Work-Life Balance",
          "Personal Development",
          "Goal Setting"
        ]
      };

      // Default skills if category not found
      const defaultSkills = [
        "Communication",
        "Time Management",
        "Problem Solving",
        "Creativity",
        "Adaptability",
        "Teamwork",
        ...(isFemaleTheme ? [
          "Empathy",
          "Multitasking",
          "Leadership",
          "Mentoring"
        ] : [])
      ];

      const skills = mockSkillsData[category] || defaultSkills;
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
        color={themeConfig.tagColor}
        onMouseDown={onPreventMouseDown}
        closable={closable}
        onClose={onClose}
        style={{ 
          marginRight: 3,
          borderColor: themeConfig.primaryColor
        }}
      >
        {label}
      </Tag>
    );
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
      className="shadow-none"
      headStyle={isFemaleTheme ? { 
        backgroundColor: themeConfig.cardHeaderColor,
        borderBottom: `1px solid ${themeConfig.primaryColor}20`
      } : {}}
    >
      <Form
        form={form}
        layout="vertical"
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
              <CrownOutlined style={{ marginRight: 8, color: themeConfig.primaryColor }} />
              HER Professional Profile
            </span>
          ) : (
            "Professional Profile"
          )}
        </Divider>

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
            placeholder={isFemaleTheme ? "e.g. Women's Health Consultant, UX Designer" : "e.g. Frontend Developer, Graphic Designer"}
            filterOption={(inputValue, option) =>
              option.value.toUpperCase().indexOf(inputValue.toUpperCase()) !== -1
            }
            size="large"
            style={inputStyle}
            onFocus={handleInputFocus}
            onBlur={handleInputBlur}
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
            style={inputStyle}
            dropdownStyle={isFemaleTheme ? {
              border: `1px solid ${themeConfig.primaryColor}`
            } : {}}
          >
            {jobCategories.map((category) => (
              <Option key={category} value={category}>
                {isFemaleTheme && (category.includes("Women") || category.includes("Wellness") || category.includes("Beauty")) ? (
                  <span style={{ color: themeConfig.primaryColor }}>
                    <WomanOutlined style={{ marginRight: 8 }} />
                    {category}
                  </span>
                ) : (
                  category
                )}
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
            style={inputStyle}
            dropdownStyle={isFemaleTheme ? {
              border: `1px solid ${themeConfig.primaryColor}`
            } : {}}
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
          <Select 
            placeholder="Select your experience level" 
            size="large"
            style={inputStyle}
            dropdownStyle={isFemaleTheme ? {
              border: `1px solid ${themeConfig.primaryColor}`
            } : {}}
          >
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
            placeholder={
              isFemaleTheme 
                ? "Share your professional journey and expertise. What makes your feminine perspective unique in your field..."
                : "Briefly describe your professional background and expertise..."
            }
            showCount
            maxLength={500}
            style={inputStyle}
            onFocus={handleInputFocus}
            onBlur={handleInputBlur}
          />
        </Form.Item>
      </Form>

      {/* Female-themed motivational section */}
      {isFemaleTheme && (
        <div style={{ 
          marginTop: 16,
          padding: 16,
          backgroundColor: '#fdf2f8',
          border: `1px solid ${themeConfig.primaryColor}20`,
          borderRadius: 8,
          borderLeft: `4px solid ${themeConfig.primaryColor}`
        }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
            <CrownOutlined style={{ color: themeConfig.primaryColor, marginRight: 8 }} />
            <strong style={{ color: themeConfig.textColor }}>
              HER Professional Advantage
            </strong>
          </div>
          <p style={{ 
            margin: 0, 
            color: themeConfig.textColor,
            fontSize: '14px',
            lineHeight: '1.5'
          }}>
            Highlight your unique perspective and skills. Women bring valuable diversity 
            to every field - don't hesitate to showcase what makes your approach special!
          </p>
        </div>
      )}
    </Card>
  );
};

export default ProfessionalProfileStep;