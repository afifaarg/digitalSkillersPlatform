// pages/OfferDetails.jsx
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button, Modal, Form, Input, InputNumber, Select, Upload } from "antd";
import { UploadOutlined } from "@ant-design/icons";

const { TextArea } = Input;
const { Option } = Select;

const UpdateOfferModal = ({ offer, editModalVisible, setEditModalVisible }) => {
  const { id } = useParams();
  const [form] = Form.useForm();

  const [editLoading, setEditLoading] = useState(false);
  const [fileList, setFileList] = useState([]);

  const handleEditSubmit = async () => {
    try {
      setEditLoading(true);
      const values = await form.validateFields();
      // const updatedOffer = await updateOffer(id, {
      //   ...values,
      //   attachments: fileList,
      // });W
      setOffer({});
      message.success("Offer updated successfully");
      setEditModalVisible(false);
    } catch (error) {
      message.error("Failed to update offer");
    } finally {
      setEditLoading(false);
    }
  };

  const handleFileChange = ({ fileList: newFileList }) => {
    setFileList(newFileList);
  };

  return (
    <Modal
      title="Edit Offer"
      width={800}
      open={editModalVisible}
      onOk={handleEditSubmit}
      onCancel={() => setEditModalVisible(false)}
      confirmLoading={editLoading}
      okText="Save Changes"
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={{
          title: offer.title,
          description: offer.description,
          scope: offer.scope,
          duration: offer.duration,
          grade: offer.grade,
          budgetType: offer.budgetType,
          budget: offer.budget,
          skills: offer.skills,
        }}
      >
        <Form.Item
          name="title"
          label="Job Title"
          rules={[{ required: true, message: "Please enter a job title" }]}
        >
          <Input placeholder="e.g. Senior Frontend Developer" />
        </Form.Item>

        <Form.Item
          name="description"
          label="Job Description"
          rules={[
            { required: true, message: "Please enter a job description" },
          ]}
        >
          <TextArea rows={6} placeholder="Detailed job description..." />
        </Form.Item>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Form.Item
            name="scope"
            label="Project Scope"
            rules={[{ required: true, message: "Please select project scope" }]}
          >
            <Select>
              <Option value="one-time">One-time Mission</Option>
              <Option value="ongoing">Ongoing Project</Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="duration"
            label="Duration (weeks)"
            rules={[
              { required: true, message: "Please enter project duration" },
            ]}
          >
            <InputNumber min={1} style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item
            name="grade"
            label="Experience Level"
            rules={[
              { required: true, message: "Please select experience level" },
            ]}
          >
            <Select>
              <Option value="junior">Junior</Option>
              <Option value="mid-level">Mid-Level</Option>
              <Option value="senior">Senior</Option>
              <Option value="expert">Expert</Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="budgetType"
            label="Budget Type"
            rules={[{ required: true, message: "Please select budget type" }]}
          >
            <Select>
              <Option value="fixed">Fixed Price</Option>
              <Option value="hourly">Hourly Rate</Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="budget"
            label="Budget Amount"
            rules={[
              { required: true, message: "Please enter budget amount" },
              { type: "number", min: 1, message: "Must be positive" },
            ]}
          >
            <InputNumber
              style={{ width: "100%" }}
              formatter={(value) =>
                `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
              }
              parser={(value) => value.replace(/\$\s?|(,*)/g, "")}
            />
          </Form.Item>
        </div>

        <Form.Item
          name="skills"
          label="Required Skills"
          rules={[
            { required: true, message: "Please select at least one skill" },
          ]}
        >
          <Select
            mode="tags"
            style={{ width: "100%" }}
            placeholder="Add skills (type and press enter)"
          />
        </Form.Item>

        <Form.Item label="Attachments">
          <Upload
            fileList={fileList}
            onChange={handleFileChange}
            beforeUpload={() => false} // Prevent automatic upload
            multiple
          >
            <Button icon={<UploadOutlined />}>Upload Files</Button>
          </Upload>
        </Form.Item>
      </Form>
    </Modal>
  );
};
export default UpdateOfferModal;
