// components/Offers/CreateOfferForm.jsx
import { useState, useEffect } from "react";
import {
  Form,
  Input,
  Button,
  Select,
  InputNumber,
  Steps,
  Card,
  Typography,
  Popconfirm,
  message,
  Modal,
  Tag,
  Divider,
} from "antd";
import {
  ArrowLeftOutlined,
  ArrowRightOutlined,
  CheckCircleOutlined,
  FileTextOutlined,
  DollarOutlined,
  ToolOutlined,
} from "@ant-design/icons";
import FileUpload from "../../../../components/FileUpload";
import SkillsInput from "../../../../components/SkillsInput";

const { TextArea } = Input;
const { Option } = Select;
const { Step } = Steps;
const { Title, Text } = Typography;

const CreateOfferForm = ({ onFinish }) => {
  const [form] = Form.useForm();
  const [fileList, setFileList] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [confirmLoading, setConfirmLoading] = useState(false);
  const [formValues, setFormValues] = useState(null);

  const onFileChange = ({ fileList: newFileList }) => {
    setFileList(newFileList);
  };

  const handleSubmit = async () => {
    try {
      setConfirmLoading(true);
      const values = await form.validateFields();
      setFormValues(values);

      const formData = new FormData();

      // Append all form values
      Object.keys(values).forEach((key) => {
        if (Array.isArray(values[key])) {
          values[key].forEach((item) => formData.append(key, item));
        } else {
          formData.append(key, values[key]);
        }
      });

      // Append files
      fileList.forEach((file) => {
        formData.append("attachments", file.originFileObj);
      });

      await onFinish(formData);
      message.success({
        content: "Job offer created successfully!",
        icon: <CheckCircleOutlined className="text-green-500" />,
        className: "custom-success-message",
      });
      setPreviewVisible(false);
    } catch (error) {
      console.error("Validation failed:", error);
    } finally {
      setConfirmLoading(false);
    }
  };

  const next = async () => {
    const fields = steps[currentStep].fields;
    try {
      await form.validateFields(fields);
      setCurrentStep(currentStep + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      console.log("Validation failed:", err);
    }
  };

  const prev = () => {
    setCurrentStep(currentStep - 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const showPreview = async () => {
    try {
      const values = await form.validateFields();
      setFormValues(values);
      setPreviewVisible(true);
    } catch (error) {
      console.error("Validation failed:", error);
    }
  };

  const steps = [
    {
      title: "Basic Info",
      icon: <FileTextOutlined />,
      fields: ["title", "scope", "duration", "grade"],
      content: (
        <Card className="border-0 shadow-sm hover:shadow-md transition-all duration-300 rounded-xl">
          <div className="p-6">
            <Title level={4} className="mb-6 font-semibold text-gray-800">
              Job Details
            </Title>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="col-span-2">
                <Form.Item
                  name="title"
                  label={
                    <span className="text-gray-700 font-medium">Job Title</span>
                  }
                  rules={[
                    { required: true, message: "Please input the job title!" },
                  ]}>
                  <Input
                    size="large"
                    placeholder="e.g. Senior React Developer"
                    className="rounded-lg border-gray-300 hover:border-blue-400 focus:border-blue-500"
                  />
                </Form.Item>
              </div>

              <Form.Item
                name="scope"
                label={
                  <span className="text-gray-700 font-medium">
                    Scope of Work
                  </span>
                }
                rules={[
                  { required: true, message: "Please select the scope!" },
                ]}>
                <Select
                  size="large"
                  placeholder="Select scope"
                  className="rounded-lg border-gray-300 hover:border-blue-400">
                  <Option value="one-time">One-time Mission</Option>
                  <Option value="ongoing">Ongoing Project</Option>
                </Select>
              </Form.Item>

              <Form.Item
                name="duration"
                label={
                  <span className="text-gray-700 font-medium">
                    Duration (weeks)
                  </span>
                }
                rules={[
                  { required: true, message: "Please input the duration!" },
                ]}>
                <InputNumber
                  min={1}
                  size="large"
                  style={{ width: "100%" }}
                  className="rounded-lg border-gray-300 hover:border-blue-400 w-full"
                />
              </Form.Item>

              <Form.Item
                name="grade"
                label={
                  <span className="text-gray-700 font-medium">
                    Experience Level
                  </span>
                }
                rules={[
                  {
                    required: true,
                    message: "Please select experience level!",
                  },
                ]}>
                <Select
                  size="large"
                  placeholder="Select level"
                  className="rounded-lg border-gray-300 hover:border-blue-400">
                  <Option value="junior">Junior</Option>
                  <Option value="mid">Mid-level</Option>
                  <Option value="senior">Senior</Option>
                  <Option value="expert">Expert</Option>
                </Select>
              </Form.Item>
            </div>
          </div>
        </Card>
      ),
    },
    {
      title: "Budget & Skills",
      icon: <DollarOutlined />,
      fields: ["budget", "budgetType", "skills"],
      content: (
        <div className="space-y-6">
          <Card className="border-0 shadow-sm hover:shadow-md transition-all duration-300 rounded-xl">
            <div className="p-6">
              <Title level={4} className="mb-6 font-semibold text-gray-800">
                Budget Information
              </Title>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Form.Item
                  name="budget"
                  label={
                    <span className="text-gray-700 font-medium">
                      Budget ($)
                    </span>
                  }
                  rules={[
                    { required: true, message: "Please input the budget!" },
                  ]}>
                  <InputNumber
                    min={0}
                    size="large"
                    formatter={(value) =>
                      `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                    }
                    parser={(value) => value.replace(/\$\s?|(,*)/g, "")}
                    className="rounded-lg border-gray-300 hover:border-blue-400 w-full"
                  />
                </Form.Item>

                <Form.Item
                  name="budgetType"
                  label={
                    <span className="text-gray-700 font-medium">
                      Budget Type
                    </span>
                  }
                  rules={[
                    { required: true, message: "Please select budget type!" },
                  ]}>
                  <Select
                    size="large"
                    placeholder="Select type"
                    className="rounded-lg border-gray-300 hover:border-blue-400">
                    <Option value="fixed">Fixed Price</Option>
                    <Option value="hourly">Hourly Rate</Option>
                  </Select>
                </Form.Item>
              </div>
            </div>
          </Card>

          <Card className="border-0 shadow-sm hover:shadow-md transition-all duration-300 rounded-xl">
            <div className="p-6">
              <Title level={4} className="mb-6 font-semibold text-gray-800">
                Required Skills
              </Title>
              <Form.Item
                name="skills"
                label={
                  <span className="text-gray-700 font-medium">
                    Add skills needed for this position
                  </span>
                }
                rules={[
                  { required: true, message: "Please add at least one skill!" },
                ]}>
                <SkillsInput />
              </Form.Item>
            </div>
          </Card>
        </div>
      ),
    },
    {
      title: "Details",
      icon: <ToolOutlined />,
      fields: ["description", "attachments"],
      content: (
        <div className="space-y-6">
          <Card className="border-0 shadow-sm hover:shadow-md transition-all duration-300 rounded-xl">
            <div className="p-6">
              <Title level={4} className="mb-6 font-semibold text-gray-800">
                Job Description
              </Title>
              <Form.Item
                name="description"
                label={
                  <span className="text-gray-700 font-medium">
                    Detailed description of the position
                  </span>
                }
                rules={[
                  {
                    required: true,
                    message: "Please input the job description!",
                  },
                ]}>
                <TextArea
                  rows={6}
                  size="large"
                  placeholder="Describe the job responsibilities, requirements, and any other important details..."
                  className="rounded-lg border-gray-300 hover:border-blue-400"
                />
              </Form.Item>
            </div>
          </Card>

          <Card className="border-0 shadow-sm hover:shadow-md transition-all duration-300 rounded-xl">
            <div className="p-6">
              <Title level={4} className="mb-6 font-semibold text-gray-800">
                Supporting Documents
              </Title>
              <Form.Item
                label={
                  <span className="text-gray-700 font-medium">
                    Upload any relevant files (JD, portfolio examples, etc.)
                  </span>
                }>
                <FileUpload fileList={fileList} onChange={onFileChange} />
              </Form.Item>
            </div>
          </Card>
        </div>
      ),
    },
  ];

  const renderPreview = () => {
    if (!formValues) return null;

    return (
      <div className="space-y-6">
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <Title level={3} className="text-gray-800 font-semibold mb-2">
            {formValues.title}
          </Title>
          <div className="flex flex-wrap gap-2 mb-4">
            <Tag color="blue" className="text-sm py-1 px-3 rounded-full">
              {formValues.scope === "one-time"
                ? "One-time Mission"
                : "Ongoing Project"}
            </Tag>
            <Tag color="cyan" className="text-sm py-1 px-3 rounded-full">
              {formValues.duration} weeks
            </Tag>
            <Tag color="purple" className="text-sm py-1 px-3 rounded-full">
              {formValues.grade}
            </Tag>
          </div>

          <Divider className="my-4" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <Text strong className="block text-gray-600">
                Budget
              </Text>
              <Text className="text-lg font-semibold">
                ${formValues.budget} (
                {formValues.budgetType === "fixed"
                  ? "Fixed Price"
                  : "Hourly Rate"}
                )
              </Text>
            </div>
            <div>
              <Text strong className="block text-gray-600">
                Required Skills
              </Text>
              <div className="flex flex-wrap gap-2 mt-1">
                {formValues.skills?.map((skill, index) => (
                  <Tag
                    key={index}
                    color="geekblue"
                    className="rounded-full py-1 px-3">
                    {skill}
                  </Tag>
                ))}
              </div>
            </div>
          </div>

          <Divider className="my-4" />

          <div>
            <Text strong className="block text-gray-600 mb-2">
              Job Description
            </Text>
            <Text className="whitespace-pre-line">
              {formValues.description}
            </Text>
          </div>

          {fileList.length > 0 && (
            <>
              <Divider className="my-4" />
              <div>
                <Text strong className="block text-gray-600 mb-2">
                  Attachments
                </Text>
                <div className="space-y-2">
                  {fileList.map((file, index) => (
                    <div
                      key={index}
                      className="flex items-center text-blue-600">
                      <FileTextOutlined className="mr-2" />
                      <Text>{file.name}</Text>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className=" mx-auto px-4 py-8">
      <Form form={form} layout="vertical" className="create-offer-form">
        <div className="steps-content mb-8 md:mb-12">
          <Steps
            current={currentStep}
            direction="right"
            className="mb-8 md:mb-12 px-4"
            responsive={true}>
            {steps.map((step) => (
              <Step
                key={step.title}
                title={
                  <span className="hidden md:inline text-sm font-medium">
                    {step.title}
                  </span>
                }
                icon={<span className="text-blue-500">{step.icon}</span>}
              />
            ))}
          </Steps>
          {steps[currentStep].content}
        </div>

        <div className="flex justify-between mt-8 px-4">
          <div>
            {currentStep > 0 && (
              <Button
                size="large"
                icon={<ArrowLeftOutlined />}
                onClick={prev}
                className="flex items-center border-gray-300 text-gray-700 hover:text-gray-900">
                Previous
              </Button>
            )}
          </div>

          <div className="space-x-4">
            {currentStep < steps.length - 1 ? (
              <Button
                type="primary"
                size="large"
                onClick={next}
                className="flex items-center bg-blue-600 hover:bg-blue-700 border-0"
                icon={<ArrowRightOutlined />}>
                Next Step
              </Button>
            ) : (
              <>
                <Button
                  size="large"
                  onClick={showPreview}
                  className="border-gray-300 text-gray-700 hover:text-gray-900">
                  Preview Offer
                </Button>
                <Popconfirm
                  title="Are you sure you want to create this job offer?"
                  onConfirm={handleSubmit}
                  okText="Yes, Create Offer"
                  cancelText="Cancel"
                  okButtonProps={{
                    loading: confirmLoading,
                    className: "bg-blue-600 hover:bg-blue-700 border-0",
                  }}>
                  <Button
                    type="primary"
                    size="large"
                    className="bg-green-600 hover:bg-green-700 border-0">
                    Create Job Offer
                  </Button>
                </Popconfirm>
              </>
            )}
          </div>
        </div>
      </Form>

      <Modal
        title="Job Offer Preview"
        visible={previewVisible}
        onCancel={() => setPreviewVisible(false)}
        width={800}
        footer={[
          <Button key="back" onClick={() => setPreviewVisible(false)}>
            Back to Edit
          </Button>,
          <Popconfirm
            key="submit"
            title="Are you sure you want to create this job offer?"
            onConfirm={handleSubmit}
            okText="Yes, Create Offer"
            cancelText="Cancel"
            okButtonProps={{
              loading: confirmLoading,
              className: "bg-blue-600 hover:bg-blue-700 border-0",
            }}>
            <Button
              type="primary"
              className="bg-green-600 hover:bg-green-700 border-0">
              Confirm and Create
            </Button>
          </Popconfirm>,
        ]}>
        {renderPreview()}
      </Modal>
    </div>
  );
};

export default CreateOfferForm;
