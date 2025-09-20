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
import { PlusOutlined, DeleteOutlined } from "@ant-design/icons";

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
];

const EducationExperienceStep = ({
  form,
  initialValues,
  onFormChange,
  formValues,
}) => {
  return (
    <Card bordered={false} className="shadow-none">
      <Form
        form={form}
        layout="vertical"
        initialValues={initialValues}
        onFieldsChange={onFormChange}
      >
        <Divider orientation="left">Education</Divider>

        <Form.List name="education">
          {(fields, { add, remove }) => (
            <>
              {fields.map(({ key, name, ...restField }) => (
                <div
                  key={key}
                  style={{
                    position: "relative",
                    marginBottom: 16,
                    padding: 16,
                    border: "1px dashed #d9d9d9",
                    borderRadius: 6,
                  }}
                >
                  <Button
                    type="text"
                    icon={<DeleteOutlined />}
                    onClick={() => remove(name)}
                    style={{ position: "absolute", right: 8, top: 8 }}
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
                        <Input placeholder="University or School name" />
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
                        >
                          {FIELD_OF_STUDY_OPTIONS.map((field) => (
                            <Option key={field} value={field}>
                              {field}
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
                          style={{ width: "100%" }}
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
                          style={{ width: "100%" }}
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
                      placeholder="Additional details about your education"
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
                >
                  Add Education
                </Button>
              </Form.Item>
            </>
          )}
        </Form.List>

        <Divider orientation="left">Certifications</Divider>

        <Form.List name="certifications">
          {(fields, { add, remove }) => (
            <>
              {fields.map(({ key, name, ...restField }) => (
                <div
                  key={key}
                  style={{
                    position: "relative",
                    marginBottom: 16,
                    padding: 16,
                    border: "1px dashed #d9d9d9",
                    borderRadius: 6,
                  }}
                >
                  <Button
                    type="text"
                    icon={<DeleteOutlined />}
                    onClick={() => remove(name)}
                    style={{ position: "absolute", right: 8, top: 8 }}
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
                        >
                          {CERTIFICATION_OPTIONS.map((cert) => (
                            <Option key={cert} value={cert}>
                              {cert}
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
                        <Input placeholder="e.g., Google, Microsoft, PMI" />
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
                          style={{ width: "100%" }}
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
                    <Input placeholder="Link to your certification" />
                  </Form.Item>
                </div>
              ))}

              <Form.Item>
                <Button
                  type="dashed"
                  onClick={() => add()}
                  block
                  icon={<PlusOutlined />}
                >
                  Add Certification
                </Button>
              </Form.Item>
            </>
          )}
        </Form.List>

        <Divider orientation="left">Work Experience</Divider>

        <Form.List name="workExperience">
          {(fields, { add, remove }) => (
            <>
              {fields.map(({ key, name, ...restField }) => (
                <div
                  key={key}
                  style={{
                    position: "relative",
                    marginBottom: 16,
                    padding: 16,
                    border: "1px dashed #d9d9d9",
                    borderRadius: 6,
                  }}
                >
                  <Button
                    type="text"
                    icon={<DeleteOutlined />}
                    onClick={() => remove(name)}
                    style={{ position: "absolute", right: 8, top: 8 }}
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
                        <Input placeholder="Company name" />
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
                        <Input placeholder="Your role in the company" />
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
                          style={{ width: "100%" }}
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
                          style={{ width: "100%" }}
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
                          />{" "}
                          Current Position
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
                      placeholder="Describe your responsibilities and achievements"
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
                >
                  Add Work Experience
                </Button>
              </Form.Item>
            </>
          )}
        </Form.List>
      </Form>
    </Card>
  );
};

export default EducationExperienceStep;
