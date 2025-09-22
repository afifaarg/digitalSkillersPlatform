import React from "react";
import {
  Modal,
  Form,
  Input,
  Select,
  Button,
  Row,
  Col,
  Tabs,
  Divider,
} from "antd";
import {
  MailOutlined,
  UserOutlined,
  EnvironmentOutlined,
  DollarOutlined,
} from "@ant-design/icons";

const { TabPane } = Tabs;
const { TextArea } = Input;
const { Option } = Select;

const ProfileEditModal = ({
  visible,
  onCancel,
  onSave,
  initialData,
  loading,
}) => {
  const [form] = Form.useForm();

  const onFinish = (values) => {
    onSave(values);
  };

  return (
    <Modal
      title="Modifier le profil"
      open={visible}
      onCancel={onCancel}
      footer={null}
      width={700}>
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        initialValues={initialData}>
        <Tabs defaultActiveKey="personal">
          <TabPane tab="Informations personnelles" key="personal">
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item name="username" label="Nom d'utilisateur">
                  <Input prefix={<UserOutlined />} />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item name="email" label="Email">
                  <Input prefix={<MailOutlined />} />
                </Form.Item>
              </Col>
            </Row>

            <Form.Item name="location" label="Localisation">
              <Input prefix={<EnvironmentOutlined />} />
            </Form.Item>

            <Form.Item name="job_title" label="Titre professionnel">
              <Input />
            </Form.Item>
          </TabPane>

          <TabPane tab="Compétences" key="skills">
            <Form.Item name="skills" label="Compétences">
              <Select mode="tags" placeholder="Ajoutez vos compétences">
                {initialData?.skills?.map((skill) => (
                  <Option key={skill}>{skill}</Option>
                ))}
              </Select>
            </Form.Item>

            <Form.Item name="hourly_rate" label="Taux horaire ($)">
              <Input type="number" prefix={<DollarOutlined />} />
            </Form.Item>

            <Form.Item name="summary" label="Description">
              <TextArea rows={4} placeholder="Décrivez votre expertise..." />
            </Form.Item>
          </TabPane>
        </Tabs>

        <Divider />
        <div style={{ textAlign: "right" }}>
          <Button onClick={onCancel} style={{ marginRight: 8 }}>
            Annuler
          </Button>
          <Button type="primary" htmlType="submit" loading={loading}>
            Enregistrer
          </Button>
        </div>
      </Form>
    </Modal>
  );
};

export default ProfileEditModal;
