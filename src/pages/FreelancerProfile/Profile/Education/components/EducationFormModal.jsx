import { Modal, Form, Input, DatePicker, Row, Col, Select } from "antd";
import TextArea from "antd/es/input/TextArea";
import { useEffect } from "react";
import moment from "moment"; // Import moment for date handling

const { Option } = Select; // Destructure Option from Select

const EducationFormModal = ({ visible, onCancel, onSubmit, initialValues }) => {
  const [form] = Form.useForm();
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

  useEffect(() => {
    if (visible) {
      // Convert string dates to moment objects for DatePicker
      const formattedValues = initialValues
        ? {
            ...initialValues,
            start_date: initialValues.start_date
              ? moment(initialValues.start_date)
              : null,
            end_date: initialValues.end_date
              ? moment(initialValues.end_date)
              : null,
          }
        : {};

      form.setFieldsValue(formattedValues);
    }
  }, [visible, initialValues, form]);

  const handleOk = () => {
    form.validateFields().then((values) => {
      // Convert moment objects back to string format for submission
      const formattedValues = {
        ...values,
        start_date: values.start_date
          ? values.start_date.format("YYYY-MM-DD")
          : null,
        end_date: values.end_date ? values.end_date.format("YYYY-MM-DD") : null,
      };
      onSubmit(formattedValues);
      form.resetFields();
    });
  };

  return (
    <Modal
      title={
        initialValues?.id ? "Modifier une formation" : "Ajouter une formation"
      }
      open={visible}
      onCancel={onCancel}
      onOk={handleOk}>
      <Form form={form} layout="vertical">
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name={"institution"}
              label="Institution"
              rules={[
                {
                  required: true,
                  message: "Please input institution name!",
                },
              ]}>
              <Input placeholder="University or School name" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name={"degree"}
              label="Degree/Certificate"
              rules={[{ required: true, message: "Please select degree!" }]}>
              <Select
                placeholder="Select degree"
                showSearch
                optionFilterProp="children"
                filterOption={(input, option) =>
                  option.children.toLowerCase().indexOf(input.toLowerCase()) >=
                  0
                }>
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
            <Form.Item name={"field_of_study"} label="Field of Study">
              <Select
                placeholder="Select field of study"
                showSearch
                optionFilterProp="children"
                filterOption={(input, option) =>
                  option.children.toLowerCase().indexOf(input.toLowerCase()) >=
                  0
                }>
                {FIELD_OF_STUDY_OPTIONS.map((field) => (
                  <Option key={field} value={field}>
                    {field}
                  </Option>
                ))}
              </Select>
            </Form.Item>
          </Col>
          <Col span={6}>
            <Form.Item name={"start_date"} label="Starting Date">
              <DatePicker style={{ width: "100%" }} placeholder="Select Year" />
            </Form.Item>
          </Col>
          <Col span={6}>
            <Form.Item name={"end_date"} label="Ending Date">
              <DatePicker style={{ width: "100%" }} placeholder="Select Year" />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item name={"description"} label="Description (Optional)">
          <TextArea
            rows={2}
            placeholder="Additional details about your education"
          />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default EducationFormModal;
