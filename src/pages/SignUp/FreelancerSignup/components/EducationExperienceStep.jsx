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
                          { required: true, message: "Please input degree!" },
                        ]}
                      >
                        <Input placeholder="e.g. Bachelor of Science" />
                      </Form.Item>
                    </Col>
                  </Row>

                  <Row gutter={16}>
                    <Col span={12}>
                      <Form.Item
                        {...restField}
                        name={[name, "field"]}
                        label="Field of Study"
                      >
                        <Input placeholder="e.g. Computer Science" />
                      </Form.Item>
                    </Col>
                    <Col span={12}>
                      <Form.Item
                        {...restField}
                        name={[name, "year"]}
                        label="Year of Completion"
                      >
                        <Input placeholder="e.g. 2020" />
                      </Form.Item>
                    </Col>
                  </Row>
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

        <Form.Item name="certifications" label="Professional Certifications">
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
            <Option value="salesforce">Salesforce Certification</Option>
            <Option value="microsoft">Microsoft Certification</Option>
          </Select>
        </Form.Item>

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

                  <Form.Item
                    {...restField}
                    name={[name, "company"]}
                    label="Company Name"
                    rules={[
                      { required: true, message: "Please input company name!" },
                    ]}
                  >
                    <Input placeholder="Company name" />
                  </Form.Item>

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

                  <Row gutter={16}>
                    <Col span={12}>
                      <Form.Item
                        {...restField}
                        name={[name, "startDate"]}
                        label="Start Date"
                      >
                        <DatePicker picker="month" style={{ width: "100%" }} />
                      </Form.Item>
                    </Col>
                    <Col span={12}>
                      <Form.Item
                        {...restField}
                        name={[name, "endDate"]}
                        label="End Date"
                      >
                        <DatePicker picker="month" style={{ width: "100%" }} />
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
