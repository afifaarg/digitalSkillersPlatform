import React from "react";
import {
  Form,
  Input,
  Select,
  Card,
  Divider,
  Button,
  Row,
  Col,
  DatePicker,
} from "antd";
import { PlusOutlined, DeleteOutlined, WomanOutlined, BookOutlined, TrophyOutlined, BankOutlined } from "@ant-design/icons";

const { Option } = Select;
const { TextArea } = Input;

const DEGREE_OPTIONS = [
  "High School Diploma",
  "Associate Degree",
  "Bachelor's Degree",
  "Master's Degree",
  "Doctorate (PhD)",
  "Professional Certificate",
  "Diploma",
  "Other",
];

const FIELD_OF_STUDY_OPTIONS = [
  "Computer Science",
  "Information Technology",
  "Business Administration",
  "Marketing",
  "Digital Marketing",
  "Graphic Design",
  "Web Development",
  "Data Science",
  "Artificial Intelligence",
  "Finance",
  "Accounting",
  "Engineering",
  "Mathematics",
  "Statistics",
  "Psychology",
  "Communications",
  "Journalism",
  "Education",
  "Healthcare",
  "Nursing",
  "Social Work",
  "Gender Studies",
  "Women's Health",
  "Child Development",
  "Nutrition",
  "Fashion Design",
  "Interior Design",
  "Event Management",
  "Other",
];

const CERTIFICATION_OPTIONS = [
  "Google Ads Certification",
  "Google Analytics Certification",
  "Facebook Blueprint",
  "HubSpot Certification",
  "AWS Certification",
  "PMP Certification",
  "Adobe Certified Expert",
  "Salesforce Certification",
  "Microsoft Certification",
  "Scrum Master Certification",
  "Content Marketing Certification",
  "SEO Certification",
  "Google Cloud Certification",
  "Cisco Certification",
  "CompTIA Certification",
  "Women in Tech Certification",
  "Diversity & Inclusion Certification",
  "Leadership Development for Women",
  "Women's Health Specialist",
  "Childcare Certification",
  "Wellness Coaching Certification",
  "Beauty Specialist Certification",
];

const EducationExperienceStep = ({
  form,
  initialValues,
  onFormChange,
  formValues,
  isFemaleTheme = false, // Add this prop with default value
}) => {
  // Theme configuration for female theme
  const themeConfig = {
    primaryColor: isFemaleTheme ? '#e91e63' : '#1890ff',
    borderColor: isFemaleTheme ? '#e91e63' : '#d9d9d9',
    iconColor: isFemaleTheme ? '#e91e63' : '#bfbfbf',
    cardHeaderColor: isFemaleTheme ? '#fdf2f8' : '#fafafa',
    textColor: isFemaleTheme ? '#831843' : '#000000',
    dashedBorderColor: isFemaleTheme ? '#f9a8d4' : '#d9d9d9',
    buttonColor: isFemaleTheme ? '#ec4899' : '#1890ff',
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

  const sectionStyle = isFemaleTheme ? {
    border: `1px dashed ${themeConfig.dashedBorderColor}`,
    borderRadius: 8,
    marginBottom: 16,
    padding: 16,
    backgroundColor: '#fdf2f8',
    position: "relative",
  } : {
    position: "relative",
    marginBottom: 16,
    padding: 16,
    border: "1px dashed #d9d9d9",
    borderRadius: 6,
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
        {/* Education Section */}
        <Divider 
          orientation="left"
          style={isFemaleTheme ? { 
            color: themeConfig.primaryColor,
            borderColor: themeConfig.primaryColor
          } : {}}
        >
          {isFemaleTheme ? (
            <span>
              <BookOutlined style={{ marginRight: 8, color: themeConfig.primaryColor }} />
              HER Education
            </span>
          ) : (
            "Education"
          )}
        </Divider>

        <Form.List name="education">
          {(fields, { add, remove }) => (
            <>
              {fields.map(({ key, name, ...restField }) => (
                <div key={key} style={sectionStyle}>
                  <Button
                    type="text"
                    icon={<DeleteOutlined />}
                    onClick={() => remove(name)}
                    style={{ 
                      position: "absolute", 
                      right: 8, 
                      top: 8,
                      color: isFemaleTheme ? themeConfig.primaryColor : undefined 
                    }}
                  />

                  <Row gutter={16}>
                    <Col span={12}>
                      <Form.Item
                        {...restField}
                        name={[name, "institution"]}
                        label="Institution"
                        rules={[
                          {
                            required: true,
                            message: "Please input institution name!",
                          },
                        ]}
                      >
                        <Input 
                          placeholder={isFemaleTheme ? "University, College, or Training Program" : "University or School name"} 
                          style={inputStyle}
                          onFocus={handleInputFocus}
                          onBlur={handleInputBlur}
                        />
                      </Form.Item>
                    </Col>
                    <Col span={12}>
                      <Form.Item
                        {...restField}
                        name={[name, "degree"]}
                        label="Degree/Certificate"
                        rules={[
                          { required: true, message: "Please select degree!" },
                        ]}
                      >
                        <Select
                          placeholder="Select degree"
                          showSearch
                          optionFilterProp="children"
                          filterOption={(input, option) =>
                            option.children
                              .toLowerCase()
                              .indexOf(input.toLowerCase()) >= 0
                          }
                          style={inputStyle}
                          dropdownStyle={isFemaleTheme ? {
                            border: `1px solid ${themeConfig.primaryColor}`
                          } : {}}
                        >
                          {DEGREE_OPTIONS.map((degree) => (
                            <Option key={degree} value={degree}>
                              {degree}
                            </Option>
                          ))}
                        </Select>
                      </Form.Item>
                    </Col>
                  </Row>

                  <Row gutter={16}>
                    <Col span={12}>
                      <Form.Item
                        {...restField}
                        name={[name, "field_of_study"]}
                        label="Field of Study"
                      >
                        <Select
                          placeholder="Select field of study"
                          showSearch
                          optionFilterProp="children"
                          filterOption={(input, option) =>
                            option.children
                              .toLowerCase()
                              .indexOf(input.toLowerCase()) >= 0
                          }
                          style={inputStyle}
                          dropdownStyle={isFemaleTheme ? {
                            border: `1px solid ${themeConfig.primaryColor}`
                          } : {}}
                        >
                          {FIELD_OF_STUDY_OPTIONS.map((field) => (
                            <Option key={field} value={field}>
                              {isFemaleTheme && (field.includes("Women") || field === "Gender Studies" || field === "Nursing" || field === "Social Work") ? (
                                <span style={{ color: themeConfig.primaryColor }}>
                                  <WomanOutlined style={{ marginRight: 8 }} />
                                  {field}
                                </span>
                              ) : (
                                field
                              )}
                            </Option>
                          ))}
                        </Select>
                      </Form.Item>
                    </Col>
                    <Col span={6}>
                      <Form.Item
                        {...restField}
                        name={[name, "start_date"]}
                        label="Starting Date"
                      >
                        <DatePicker
                          picker="Year"
                          style={{ 
                            width: "100%",
                            ...inputStyle 
                          }}
                          placeholder="Select Year"
                        />
                      </Form.Item>
                    </Col>
                    <Col span={6}>
                      <Form.Item
                        {...restField}
                        name={[name, "end_date"]}
                        label="Ending Date"
                      >
                        <DatePicker
                          picker="Year"
                          style={{ 
                            width: "100%",
                            ...inputStyle 
                          }}
                          placeholder="Select Year"
                        />
                      </Form.Item>
                    </Col>
                  </Row>

                  <Form.Item
                    {...restField}
                    name={[name, "description"]}
                    label="Description (Optional)"
                  >
                    <TextArea
                      rows={2}
                      placeholder={
                        isFemaleTheme 
                          ? "Share any honors, special projects, or leadership roles during your education..."
                          : "Additional details about your education"
                      }
                      style={inputStyle}
                      onFocus={handleInputFocus}
                      onBlur={handleInputBlur}
                    />
                  </Form.Item>
                </div>
              ))}

              <Form.Item>
                <Button
                  type="dashed"
                  onClick={() => add()}
                  block
                  icon={<PlusOutlined />}
                  style={isFemaleTheme ? {
                    borderColor: themeConfig.primaryColor,
                    color: themeConfig.primaryColor
                  } : {}}
                >
                  {isFemaleTheme ? "Add Education Achievement" : "Add Education"}
                </Button>
              </Form.Item>
            </>
          )}
        </Form.List>

        {/* Certifications Section */}
        <Divider 
          orientation="left"
          style={isFemaleTheme ? { 
            color: themeConfig.primaryColor,
            borderColor: themeConfig.primaryColor
          } : {}}
        >
          {isFemaleTheme ? (
            <span>
              <TrophyOutlined style={{ marginRight: 8, color: themeConfig.primaryColor }} />
              HER Certifications
            </span>
          ) : (
            "Certifications"
          )}
        </Divider>

        <Form.List name="certifications">
          {(fields, { add, remove }) => (
            <>
              {fields.map(({ key, name, ...restField }) => (
                <div key={key} style={sectionStyle}>
                  <Button
                    type="text"
                    icon={<DeleteOutlined />}
                    onClick={() => remove(name)}
                    style={{ 
                      position: "absolute", 
                      right: 8, 
                      top: 8,
                      color: isFemaleTheme ? themeConfig.primaryColor : undefined 
                    }}
                  />

                  <Row gutter={16}>
                    <Col span={12}>
                      <Form.Item
                        {...restField}
                        name={[name, "name"]}
                        label="Certification Name"
                        rules={[
                          {
                            required: true,
                            message: "Please select certification!",
                          },
                        ]}
                      >
                        <Select
                          placeholder="Select certification"
                          showSearch
                          optionFilterProp="children"
                          filterOption={(input, option) =>
                            option.children
                              .toLowerCase()
                              .indexOf(input.toLowerCase()) >= 0
                          }
                          style={inputStyle}
                          dropdownStyle={isFemaleTheme ? {
                            border: `1px solid ${themeConfig.primaryColor}`
                          } : {}}
                        >
                          {CERTIFICATION_OPTIONS.map((cert) => (
                            <Option key={cert} value={cert}>
                              {isFemaleTheme && (cert.includes("Women") || cert.includes("Diversity") || cert.includes("Leadership") || cert.includes("Wellness")) ? (
                                <span style={{ color: themeConfig.primaryColor }}>
                                  <WomanOutlined style={{ marginRight: 8 }} />
                                  {cert}
                                </span>
                              ) : (
                                cert
                              )}
                            </Option>
                          ))}
                        </Select>
                      </Form.Item>
                    </Col>
                    <Col span={12}>
                      <Form.Item
                        {...restField}
                        name={[name, "issuing_organization"]}
                        label="Issuing Organization"
                      >
                        <Input 
                          placeholder={isFemaleTheme ? "e.g., Google, Professional Association, Women in Tech" : "e.g., Google, Microsoft, PMI"} 
                          style={inputStyle}
                          onFocus={handleInputFocus}
                          onBlur={handleInputBlur}
                        />
                      </Form.Item>
                    </Col>
                  </Row>

                  <Row gutter={16}>
                    <Col span={8}>
                      <Form.Item
                        {...restField}
                        name={[name, "issue_date"]}
                        label="Issue Date"
                      >
                        <DatePicker
                          picker="month"
                          style={{ 
                            width: "100%",
                            ...inputStyle 
                          }}
                          placeholder="Select month"
                        />
                      </Form.Item>
                    </Col>
                  </Row>

                  <Form.Item
                    {...restField}
                    name={[name, "credential_url"]}
                    label="Credential URL (Optional)"
                  >
                    <Input 
                      placeholder="Link to your certification" 
                      style={inputStyle}
                      onFocus={handleInputFocus}
                      onBlur={handleInputBlur}
                    />
                  </Form.Item>
                </div>
              ))}

              <Form.Item>
                <Button
                  type="dashed"
                  onClick={() => add()}
                  block
                  icon={<PlusOutlined />}
                  style={isFemaleTheme ? {
                    borderColor: themeConfig.primaryColor,
                    color: themeConfig.primaryColor
                  } : {}}
                >
                  {isFemaleTheme ? "Add Professional Certification" : "Add Certification"}
                </Button>
              </Form.Item>
            </>
          )}
        </Form.List>

        {/* Work Experience Section */}
        <Divider 
          orientation="left"
          style={isFemaleTheme ? { 
            color: themeConfig.primaryColor,
            borderColor: themeConfig.primaryColor
          } : {}}
        >
          {isFemaleTheme ? (
            <span>
              <BankOutlined style={{ marginRight: 8, color: themeConfig.primaryColor }} />
              HER Work Experience
            </span>
          ) : (
            "Work Experience"
          )}
        </Divider>

        <Form.List name="workExperience">
          {(fields, { add, remove }) => (
            <>
              {fields.map(({ key, name, ...restField }) => (
                <div key={key} style={sectionStyle}>
                  <Button
                    type="text"
                    icon={<DeleteOutlined />}
                    onClick={() => remove(name)}
                    style={{ 
                      position: "absolute", 
                      right: 8, 
                      top: 8,
                      color: isFemaleTheme ? themeConfig.primaryColor : undefined 
                    }}
                  />

                  <Row gutter={16}>
                    <Col span={12}>
                      <Form.Item
                        {...restField}
                        name={[name, "company"]}
                        label="Company Name"
                        rules={[
                          {
                            required: true,
                            message: "Please input company name!",
                          },
                        ]}
                      >
                        <Input 
                          placeholder="Company name" 
                          style={inputStyle}
                          onFocus={handleInputFocus}
                          onBlur={handleInputBlur}
                        />
                      </Form.Item>
                    </Col>
                    <Col span={12}>
                      <Form.Item
                        {...restField}
                        name={[name, "position"]}
                        label="Position"
                        rules={[
                          { required: true, message: "Please input position!" },
                        ]}
                      >
                        <Input 
                          placeholder={isFemaleTheme ? "Your role and responsibilities" : "Your role in the company"} 
                          style={inputStyle}
                          onFocus={handleInputFocus}
                          onBlur={handleInputBlur}
                        />
                      </Form.Item>
                    </Col>
                  </Row>

                  <Row gutter={16}>
                    <Col span={8}>
                      <Form.Item
                        {...restField}
                        name={[name, "start_date"]}
                        label="Start Date"
                      >
                        <DatePicker
                          picker="month"
                          style={{ 
                            width: "100%",
                            ...inputStyle 
                          }}
                          placeholder="Select month"
                        />
                      </Form.Item>
                    </Col>
                    <Col span={8}>
                      <Form.Item
                        {...restField}
                        name={[name, "end_date"]}
                        label="End Date"
                      >
                        <DatePicker
                          picker="month"
                          style={{ 
                            width: "100%",
                            ...inputStyle 
                          }}
                          placeholder="Select month"
                          disabled={form.getFieldValue([
                            "workExperience",
                            name,
                            "current",
                          ])}
                        />
                      </Form.Item>
                    </Col>
                    <Col span={8}>
                      <Form.Item
                        {...restField}
                        name={[name, "current"]}
                        label="Current Job"
                        valuePropName="checked"
                      >
                        <div style={{ paddingTop: "8px" }}>
                          <input
                            type="checkbox"
                            onChange={(e) => {
                              if (e.target.checked) {
                                form.setFieldsValue({
                                  workExperience: {
                                    ...form.getFieldValue("workExperience"),
                                    [name]: {
                                      ...form.getFieldValue([
                                        "workExperience",
                                        name,
                                      ]),
                                      end_date: null,
                                    },
                                  },
                                });
                              }
                            }}
                            style={isFemaleTheme ? {
                              accentColor: themeConfig.primaryColor
                            } : {}}
                          />{" "}
                          {isFemaleTheme ? "I currently work here" : "Current Position"}
                        </div>
                      </Form.Item>
                    </Col>
                  </Row>

                  <Form.Item
                    {...restField}
                    name={[name, "description"]}
                    label="Description"
                  >
                    <TextArea
                      rows={3}
                      placeholder={
                        isFemaleTheme
                          ? "Describe your responsibilities, achievements, and any leadership roles. Highlight projects where you made a significant impact..."
                          : "Describe your responsibilities and achievements"
                      }
                      style={inputStyle}
                      onFocus={handleInputFocus}
                      onBlur={handleInputBlur}
                    />
                  </Form.Item>
                </div>
              ))}

              <Form.Item>
                <Button
                  type="dashed"
                  onClick={() => add()}
                  block
                  icon={<PlusOutlined />}
                  style={isFemaleTheme ? {
                    borderColor: themeConfig.primaryColor,
                    color: themeConfig.primaryColor
                  } : {}}
                >
                  {isFemaleTheme ? "Add Professional Experience" : "Add Work Experience"}
                </Button>
              </Form.Item>
            </>
          )}
        </Form.List>
      </Form>

      {/* Female-themed motivational section */}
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
            <TrophyOutlined style={{ color: themeConfig.primaryColor, marginRight: 8 }} />
            <strong style={{ color: themeConfig.textColor }}>
              HER Achievement Spotlight
            </strong>
          </div>
          <p style={{ 
            margin: 0, 
            color: themeConfig.textColor,
            fontSize: '14px',
            lineHeight: '1.5'
          }}>
            Don't be modest! This is your space to shine. Highlight your educational achievements, 
            certifications, and professional experience. Women often underestimate their accomplishments - 
            this is the time to showcase everything you've achieved!
          </p>
        </div>
      )}
    </Card>
  );
};

export default EducationExperienceStep;