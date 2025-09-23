import { Modal, Form, Input, DatePicker } from "antd";
import TextArea from "antd/es/input/TextArea";
import { useEffect } from "react";

const EducationFormModal = ({ visible, onCancel, onSubmit, initialValues }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (visible) {
      form.setFieldsValue(initialValues);
    }
  }, [visible, initialValues, form]);
  console.log(initialValues);
  return (
    <Modal
      title={
        initialValues?.id ? "Modifier une formation" : "Ajouter une formation"
      }
      open={visible}
      onCancel={onCancel}
      onOk={() => {
        form.validateFields().then((values) => {
          onSubmit(values);
          form.resetFields();
        });
      }}
    >
      <Form form={form} layout="vertical">
        <Form.Item name="degree" label="Diplôme" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item
          name="institution"
          label="Établissement"
          rules={[{ required: true }]}
        >
          <Input />
        </Form.Item>
        <Form.Item name="field_of_study" label="Domaine d'étude">
          <Input />
        </Form.Item>
        <Form.Item name="description" label="Description (Optional)">
          <TextArea
            rows={2}
            placeholder="Additional details about your education"
          />
        </Form.Item>
        <Form.Item name="start_date" label="Date de début">
          <DatePicker />
        </Form.Item>
        <Form.Item name="end_date" label="Date de fin">
          <DatePicker />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default EducationFormModal;
