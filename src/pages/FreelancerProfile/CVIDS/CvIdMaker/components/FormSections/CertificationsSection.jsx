import React from "react";
import { Card, Form, Input } from "antd";
const { TextArea } = Input;
const CertificationsSection = () => {
  const [form] = Form.useForm();

  return (
    <Card title="Certifications & Awards">
      <Form.Item name="certifications">
        <TextArea rows={3} placeholder="List certifications / awards" />
      </Form.Item>
    </Card>
  );
};

export default React.memo(CertificationsSection);
