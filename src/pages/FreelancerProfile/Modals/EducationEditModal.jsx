import React from "react";
import { Modal, Form, Input, Button, Row, Col, DatePicker } from "antd";
import { BookOutlined, CalendarOutlined } from "@ant-design/icons";
import moment from "moment";

const { TextArea } = Input;

const EducationEditModal = ({
  visible,
  onCancel,
  onSave,
  initialData,
  loading,
}) => {
  const [form] = Form.useForm();

  React.useEffect(() => {
    if (initialData) {
      form.setFieldsValue({
        ...initialData,
        period: [
          initialData.start_date ? moment(initialData.start_date) : null,
          initialData.end_date ? moment(initialData.end_date) : null,
        ],
      });
    } else {
      form.resetFields();
    }
  }, [initialData, form]);

  const onFinish = (values) => {
    const educationData = {
      ...values,
      start_date: values.period[0].format("YYYY-MM-DD"),
      end_date: values.period[1].format("YYYY-MM-DD"),
    };
    onSave(educationData);
  };

  return (
    <Modal
      title={initialData ? "Modifier la formation" : "Ajouter une formation"}
      open={visible}
      onCancel={onCancel}
      footer={null}
      width={600}>
      <Form form={form} layout="vertical" onFinish={onFinish}>
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name="degree"
              label="Diplôme"
              rules={[{ required: true }]}>
              <Input prefix={<BookOutlined />} />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="institution"
              label="Établissement"
              rules={[{ required: true }]}>
              <Input />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item name="field_of_study" label="Domaine d'étude">
          <Input />
        </Form.Item>

        <Form.Item name="period" label="Période" rules={[{ required: true }]}>
          <DatePicker.RangePicker style={{ width: "100%" }} />
        </Form.Item>

        <Form.Item name="description" label="Description">
          <TextArea rows={3} />
        </Form.Item>

        <div style={{ textAlign: "right" }}>
          <Button onClick={onCancel} style={{ marginRight: 8 }}>
            Annuler
          </Button>
          <Button type="primary" htmlType="submit" loading={loading}>
            {initialData ? "Mettre à jour" : "Ajouter"}
          </Button>
        </div>
      </Form>
    </Modal>
  );
};

export default EducationEditModal;
