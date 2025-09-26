import React, { useState } from "react";
import { Col, Row, Form, Input, DatePicker, Select, Modal } from "antd";

import dayjs from "dayjs";

const { Option } = Select;
const CertificationFormModal = ({
  visible,
  onCancel,
  onSubmit,
  initialValues,
}) => {
  const [form] = Form.useForm();
// Certification options (you can move this to a constants file)
const CERTIFICATION_OPTIONS = [
  "AWS Certified Solutions Architect",
  "Google Cloud Professional",
  "Microsoft Certified: Azure Administrator",
  "PMP - Project Management Professional",
  "Certified ScrumMaster",
  "CISSP - Certified Information Systems Security Professional",
  "ITIL Foundation",
  "Salesforce Certified Administrator",
  "Oracle Java Certifications",
  "Cisco CCNA",
  "Other",
];
  React.useEffect(() => {
    if (visible) {
      form.setFieldsValue({
        ...initialValues,
        issue_date: initialValues?.issue_date
          ? dayjs(initialValues.issue_date)
          : null,
      });
    }
  }, [visible, initialValues, form]);

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      onSubmit(values);
      form.resetFields();
    });
  };

  const handleCancel = () => {
    form.resetFields();
    onCancel();
  };

  return (
    <Modal
      title={initialValues?.id ? "Edit Certification" : "Add Certification"}
      open={visible}
      onOk={handleSubmit}
      onCancel={handleCancel}
      okText={initialValues?.id ? "Update" : "Add"}
      cancelText="Cancel">
      <Form form={form} layout="vertical">
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name="name"
              label="Certification Name"
              rules={[
                {
                  required: true,
                  message: "Please select certification!",
                },
              ]}>
              <Select
                placeholder="Select certification"
                showSearch
                optionFilterProp="children"
                filterOption={(input, option) =>
                  option.children.toLowerCase().indexOf(input.toLowerCase()) >=
                  0
                }>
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
              name="issuing_organization"
              label="Issuing Organization"
              rules={[
                {
                  required: true,
                  message: "Please input issuing organization!",
                },
              ]}>
              <Input placeholder="e.g., Google, Microsoft, PMI" />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              name="issue_date"
              label="Issue Date"
              rules={[
                {
                  required: true,
                  message: "Please select issue date!",
                },
              ]}>
              <DatePicker
                picker="month"
                style={{ width: "100%" }}
                placeholder="Select month"
              />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item name="credential_url" label="Credential URL (Optional)">
          <Input placeholder="Link to your certification" />
        </Form.Item>
      </Form>
    </Modal>
  );
};
export default CertificationFormModal;
