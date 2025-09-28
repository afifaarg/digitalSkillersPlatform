// pages/OfferDetails.jsx
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import {
  Button,
  Modal,
  Form,
  Input,
  InputNumber,
  Select,
  Upload,
  Row,
  Col,
  Tag,
  message,
  Typography,
} from "antd";
import { UploadOutlined, PlusOutlined, CloseOutlined } from "@ant-design/icons";
import { updateProfileFreelancerAsync } from "../../../../../store/features/gestionUtilisateurs/gestionUsersThunkAction";
import { updateOfferAsync } from "../../../../../store/features/gestionOffres/gestionOffresThunkAction";
import { selectUpdateOffer } from "../../../../../store/features/gestionOffres/gestionOffresSlice";
import { useDispatch, useSelector } from "react-redux";

const { TextArea } = Input;
const { Option } = Select;
const { Text } = Typography;
const UpdateOfferModal = ({ offer, editModalVisible, setEditModalVisible }) => {
  const { id } = useParams();
  const [form] = Form.useForm();
  const { isError, loading: editLoading } = useSelector(selectUpdateOffer);
  const [fileList, setFileList] = useState([]);
  const [skills, setSkills] = useState([]);
  const [languages, setLanguages] = useState([]);
  const [newSkill, setNewSkill] = useState("");
  const [newLanguage, setNewLanguage] = useState("");
  const dispatch = useDispatch();
  useEffect(() => {
    if (offer) {
      form.setFieldsValue({
        title: offer.title,
        description: offer.description,
        job_category: offer.job_category,
        experience_level: offer.experience_level,
        budget_min: parseFloat(offer.budget_min),
        budget_max: parseFloat(offer.budget_max),
        hourly_rate: offer.hourly_rate,
        project_type: offer.project_type,
        work_preference: offer.work_preference || [],
      });

      setSkills(offer.required_skills || []);
      setLanguages(offer.required_languages || []);
    }
  }, [offer, form]);

  const handleEditSubmit = async () => {
    const values = await form.validateFields();
    const updatedOffer = {
      id: id,
      ...values,
      required_skills: skills,
      required_languages: languages,
      budget_min: values.budget_min.toString(),
      budget_max: values.budget_max.toString(),
      attachments: fileList,
    };
    dispatch(updateOfferAsync(updatedOffer, handleResponse));
  };

  const handleResponse = (isError) => {
    if (isError) {
      alert("Offer updated successfully");
      dispatch(getOffersDetailsAsync(id));
    } else {
      alert("Failed to update offer");
    }
  };

  const handleFileChange = ({ fileList: newFileList }) => {
    setFileList(newFileList);
  };

  const addSkill = () => {
    if (newSkill && !skills.includes(newSkill)) {
      setSkills([...skills, newSkill]);
      setNewSkill("");
    }
  };

  const removeSkill = (skillToRemove) => {
    setSkills(skills.filter((skill) => skill !== skillToRemove));
  };

  const addLanguage = () => {
    if (newLanguage && !languages.includes(newLanguage)) {
      setLanguages([...languages, newLanguage]);
      setNewLanguage("");
    }
  };

  const removeLanguage = (languageToRemove) => {
    setLanguages(languages.filter((language) => language !== languageToRemove));
  };

  const handleSkillKeyPress = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addSkill();
    }
  };

  const handleLanguageKeyPress = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addLanguage();
    }
  };

  return (
    <Modal
      title="Edit Job Offer"
      width={900}
      open={editModalVisible}
      onOk={handleEditSubmit}
      onCancel={() => setEditModalVisible(false)}
      confirmLoading={editLoading}
      okText="Update Offer"
      cancelText="Cancel">
      <Form form={form} layout="vertical" className="mt-4">
        {/* Job Title */}
        <Form.Item
          name="title"
          label="Job Title"
          rules={[{ required: true, message: "Please enter a job title" }]}>
          <Input placeholder="e.g. Full Stack Web Developer" size="large" />
        </Form.Item>

        {/* Job Category */}
        <Form.Item
          name="job_category"
          label="Job Category"
          rules={[{ required: true, message: "Please select a job category" }]}>
          <Select size="large" placeholder="Select job category">
            <Option value="Web Development">Web Development</Option>
            <Option value="Mobile Development">Mobile Development</Option>
            <Option value="UI/UX Design">UI/UX Design</Option>
            <Option value="DevOps">DevOps</Option>
            <Option value="Data Science">Data Science</Option>
            <Option value="Machine Learning">Machine Learning</Option>
            <Option value="Cybersecurity">Cybersecurity</Option>
            <Option value="Cloud Computing">Cloud Computing</Option>
          </Select>
        </Form.Item>

        {/* Job Description */}
        <Form.Item
          name="description"
          label="Job Description"
          rules={[
            { required: true, message: "Please enter a job description" },
          ]}>
          <TextArea
            rows={5}
            placeholder="Describe the job responsibilities, requirements, and what you're looking for in a candidate..."
            showCount
            maxLength={1000}
          />
        </Form.Item>

        {/* Skills Section */}
        <Form.Item label="Required Skills">
          <div className="mb-3">
            <div className="flex gap-2 mb-2">
              <Input
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                onKeyPress={handleSkillKeyPress}
                placeholder="Add a skill (press Enter to add)"
                size="middle"
              />
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={addSkill}
                disabled={!newSkill}>
                Add
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <Tag
                  key={index}
                  closable
                  onClose={() => removeSkill(skill)}
                  className="py-1 px-3 text-sm"
                  color="blue">
                  {skill}
                </Tag>
              ))}
              {skills.length === 0 && (
                <Text type="secondary">No skills added yet</Text>
              )}
            </div>
          </div>
        </Form.Item>

        {/* Languages Section */}
        <Form.Item label="Required Languages">
          <div className="mb-3">
            <div className="flex gap-2 mb-2">
              <Input
                value={newLanguage}
                onChange={(e) => setNewLanguage(e.target.value)}
                onKeyPress={handleLanguageKeyPress}
                placeholder="Add a language (press Enter to add)"
                size="middle"
              />
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={addLanguage}
                disabled={!newLanguage}>
                Add
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {languages.map((language, index) => (
                <Tag
                  key={index}
                  closable
                  onClose={() => removeLanguage(language)}
                  className="py-1 px-3 text-sm"
                  color="green">
                  {language}
                </Tag>
              ))}
              {languages.length === 0 && (
                <Text type="secondary">No languages required</Text>
              )}
            </div>
          </div>
        </Form.Item>

        <Row gutter={16}>
          {/* Experience Level */}
          <Col span={12}>
            <Form.Item
              name="experience_level"
              label="Experience Level"
              rules={[
                { required: true, message: "Please select experience level" },
              ]}>
              <Select size="large" placeholder="Select experience level">
                <Option value="entry-level">Entry Level</Option>
                <Option value="intermediate">Intermediate</Option>
                <Option value="expert">Expert</Option>
              </Select>
            </Form.Item>
          </Col>

          {/* Project Type */}
          <Col span={12}>
            <Form.Item
              name="project_type"
              label="Project Type"
              rules={[
                { required: true, message: "Please select project type" },
              ]}>
              <Select size="large" placeholder="Select project type">
                <Option value="short-term">Short Term</Option>
                <Option value="long-term">Long Term</Option>
                <Option value="one-time">One-time Mission</Option>
              </Select>
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          {/* Budget Type */}
          <Col span={12}>
            <Form.Item
              name="hourly_rate"
              label="Budget Type"
              rules={[
                { required: true, message: "Please select budget type" },
              ]}>
              <Select size="large" placeholder="Select budget type">
                <Option value={true}>Hourly Rate</Option>
                <Option value={false}>Fixed Price</Option>
              </Select>
            </Form.Item>
          </Col>

          {/* Work Preference */}
          <Col span={12}>
            <Form.Item name="work_preference" label="Work Preference">
              <Select
                mode="multiple"
                size="large"
                placeholder="Select work preferences"
                allowClear>
                <Option value="remote">Remote</Option>
                <Option value="onsite">On-site</Option>
                <Option value="hybrid">Hybrid</Option>
              </Select>
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          {/* Minimum Budget */}
          <Col span={12}>
            <Form.Item
              name="budget_min"
              label="Minimum Budget ($)"
              rules={[
                { required: true, message: "Please enter minimum budget" },
                { type: "number", min: 1, message: "Must be at least $1" },
              ]}>
              <InputNumber
                style={{ width: "100%" }}
                size="large"
                min={1}
                step={5}
                formatter={(value) =>
                  `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                }
                parser={(value) => value.replace(/\$\s?|(,*)/g, "")}
                placeholder="Minimum budget"
              />
            </Form.Item>
          </Col>

          {/* Maximum Budget */}
          <Col span={12}>
            <Form.Item
              name="budget_max"
              label="Maximum Budget ($)"
              rules={[
                { required: true, message: "Please enter maximum budget" },
                { type: "number", min: 1, message: "Must be at least $1" },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    const minBudget = getFieldValue("budget_min");
                    if (!value || !minBudget || value >= minBudget) {
                      return Promise.resolve();
                    }
                    return Promise.reject(
                      new Error(
                        "Maximum budget must be greater than minimum budget"
                      )
                    );
                  },
                }),
              ]}>
              <InputNumber
                style={{ width: "100%" }}
                size="large"
                min={1}
                step={5}
                formatter={(value) =>
                  `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                }
                parser={(value) => value.replace(/\$\s?|(,*)/g, "")}
                placeholder="Maximum budget"
              />
            </Form.Item>
          </Col>
        </Row>

        {/* Attachments */}
        <Form.Item label="Attachments">
          <Upload
            fileList={fileList}
            onChange={handleFileChange}
            beforeUpload={() => false} // Prevent automatic upload
            multiple
            listType="text">
            <Button icon={<UploadOutlined />} size="large">
              Upload Files
            </Button>
          </Upload>
          <div className="text-sm text-gray-500 mt-1">
            Upload any additional documents (PDF, DOC, images)
          </div>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default UpdateOfferModal;
