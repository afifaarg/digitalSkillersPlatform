import { Row, Col, Checkbox, Form, Input, Modal, DatePicker } from "antd";
import TextArea from "antd/es/input/TextArea";
import React, { useEffect, useState } from "react";
import dayjs from "dayjs";
const ExperienceFormModal = ({
  visible,
  onCancel,
  onSubmit,
  initialValues,
}) => {
  const [form] = Form.useForm();
  const [isCurrentJob, setIsCurrentJob] = useState(
    initialValues?.current || false
  );

  useEffect(() => {
    if (visible) {
      form.setFieldsValue({
        ...initialValues,
        start_date: initialValues?.start_date
          ? dayjs(initialValues.start_date)
          : null,
        end_date: initialValues?.end_date
          ? dayjs(initialValues.end_date)
          : null,
        current: initialValues?.current || false,
      });
      setIsCurrentJob(initialValues?.current || false);
    }
  }, [visible, initialValues, form]);

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      const formattedValues = {
        ...values,
        start_date: values.start_date,
        end_date: isCurrentJob ? null : values.end_date,
        current: isCurrentJob,
      };
      onSubmit(formattedValues);
      form.resetFields();
    });
  };

  const handleCancel = () => {
    form.resetFields();
    onCancel();
  };

  return (
    <Modal
      title={initialValues?.id ? "Edit Experience" : "Add Experience"}
      open={visible}
      onOk={handleSubmit}
      onCancel={handleCancel}
      okText={initialValues?.id ? "Update" : "Add"}
      cancelText="Cancel">
      <Form form={form} layout="vertical">
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name="company"
              label="Company Name"
              rules={[
                {
                  required: true,
                  message: "Please input company name!",
                },
              ]}>
              <Input placeholder="Company name" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="position"
              label="Position"
              rules={[{ required: true, message: "Please input position!" }]}>
              <Input placeholder="Your role in the company" />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              name="start_date"
              label="Start Date"
              rules={[
                { required: true, message: "Please select start date!" },
              ]}>
              <DatePicker
                picker="month"
                style={{ width: "100%" }}
                placeholder="Select month"
              />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              name="end_date"
              label="End Date"
              rules={[
                {
                  required: !isCurrentJob,
                  message: "Please select end date!",
                },
              ]}>
              <DatePicker
                picker="month"
                style={{ width: "100%" }}
                placeholder="Select month"
                disabled={isCurrentJob}
              />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              name="current"
              label="Current Job"
              valuePropName="checked">
              <Checkbox
                onChange={(e) => {
                  setIsCurrentJob(e.target.checked);
                  if (e.target.checked) {
                    form.setFieldsValue({ end_date: null });
                  }
                }}>
                Current Position
              </Checkbox>
            </Form.Item>
          </Col>
        </Row>

        <Form.Item name="description" label="Description">
          <TextArea
            rows={3}
            placeholder="Describe your responsibilities and achievements"
          />
        </Form.Item>
      </Form>
    </Modal>
  );
};
export default ExperienceFormModal;
