// components/Offers/CreateOfferForm.jsx
import { useState } from "react";
import {
  Form,
  Input,
  Button,
  Select,
  InputNumber,
  Divider,
  Steps,
  Card,
  Space,
  Typography,
} from "antd";
import { ArrowLeftOutlined, ArrowRightOutlined } from "@ant-design/icons";
import FileUpload from "../../../../components/FileUpload";
import SkillsInput from "../../../../components/SkillsInput";

const { TextArea } = Input;
const { Option } = Select;
const { Step } = Steps;
const { Title } = Typography;

const CreateOfferForm = ({ onFinish }) => {
  const [form] = Form.useForm();
  const [fileList, setFileList] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);

  const onFileChange = ({ fileList: newFileList }) => {
    setFileList(newFileList);
  };

  const handleSubmit = (values) => {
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

    onFinish(formData);
  };

  const next = () => {
    const fields = steps[currentStep].fields;
    form
      .validateFields(fields)
      .then(() => {
        setCurrentStep(currentStep + 1);
        window.scrollTo({ top: 0, behavior: "smooth" });
      })
      .catch((err) => {
        console.log("Validation failed:", err);
      });
  };

  const prev = () => {
    setCurrentStep(currentStep - 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const steps = [
    {
      title: "Basic Info",
      fields: ["title", "scope", "duration", "grade"],
      content: (
        <Card className="shadow-sm hover:shadow-md transition-shadow">
          <Title level={4} className="mb-6">
            Job Details
          </Title>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="col-span-2">
              <Form.Item
                name="title"
                label="Job Title"
                rules={[
                  { required: true, message: "Please input the job title!" },
                ]}
              >
                <Input
                  size="large"
                  placeholder="e.g. Senior React Developer"
                  className="rounded-lg"
                />
              </Form.Item>
            </div>

            <Form.Item
              name="scope"
              label="Scope of Work"
              rules={[{ required: true, message: "Please select the scope!" }]}
            >
              <Select
                size="large"
                placeholder="Select scope"
                className="rounded-lg"
              >
                <Option value="one-time">One-time Mission</Option>
                <Option value="ongoing">Ongoing Project</Option>
              </Select>
            </Form.Item>

            <Form.Item
              name="duration"
              label="Duration (weeks)"
              rules={[
                { required: true, message: "Please input the duration!" },
              ]}
            >
              <InputNumber
                min={1}
                size="large"
                style={{ width: "100%" }}
                className="rounded-lg w-full"
              />
            </Form.Item>

            <Form.Item
              name="grade"
              label="Experience Level"
              rules={[
                { required: true, message: "Please select experience level!" },
              ]}
            >
              <Select
                size="large"
                placeholder="Select level"
                className="rounded-lg"
              >
                <Option value="junior">Junior</Option>
                <Option value="mid">Mid-level</Option>
                <Option value="senior">Senior</Option>
                <Option value="expert">Expert</Option>
              </Select>
            </Form.Item>
          </div>
        </Card>
      ),
    },
    {
      title: "Budget & Skills",
      fields: ["budget", "budgetType", "skills"],
      content: (
        <Space direction="vertical" size="large" className="w-full">
          <Card className="shadow-sm hover:shadow-md transition-shadow">
            <Title level={4} className="mb-6">
              Budget Information
            </Title>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Form.Item
                name="budget"
                label="Budget ($)"
                rules={[
                  { required: true, message: "Please input the budget!" },
                ]}
              >
                <InputNumber
                  min={0}
                  size="large"
                  formatter={(value) =>
                    `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                  }
                  parser={(value) => value.replace(/\$\s?|(,*)/g, "")}
                  className="rounded-lg w-full"
                />
              </Form.Item>

              <Form.Item
                name="budgetType"
                label="Budget Type"
                rules={[
                  { required: true, message: "Please select budget type!" },
                ]}
              >
                <Select
                  size="large"
                  placeholder="Select type"
                  className="rounded-lg"
                >
                  <Option value="fixed">Fixed Price</Option>
                  <Option value="hourly">Hourly Rate</Option>
                </Select>
              </Form.Item>
            </div>
          </Card>

          <Card className="shadow-sm hover:shadow-md transition-shadow">
            <Title level={4} className="mb-6">
              Required Skills
            </Title>
            <Form.Item
              name="skills"
              label="Add skills needed for this position"
              rules={[
                { required: true, message: "Please add at least one skill!" },
              ]}
            >
              <SkillsInput />
            </Form.Item>
          </Card>
        </Space>
      ),
    },
    {
      title: "Details",
      fields: ["description", "attachments"],
      content: (
        <Space direction="vertical" size="large" className="w-full">
          <Card className="shadow-sm hover:shadow-md transition-shadow">
            <Title level={4} className="mb-6">
              Job Description
            </Title>
            <Form.Item
              name="description"
              label="Detailed description of the position"
              rules={[
                {
                  required: true,
                  message: "Please input the job description!",
                },
              ]}
            >
              <TextArea
                rows={6}
                size="large"
                placeholder="Describe the job responsibilities, requirements, and any other important details..."
                className="rounded-lg"
              />
            </Form.Item>
          </Card>

          <Card className="shadow-sm hover:shadow-md transition-shadow">
            <Title level={4} className="mb-6">
              Supporting Documents
            </Title>
            <Form.Item label="Upload any relevant files (JD, portfolio examples, etc.)">
              <FileUpload fileList={fileList} onChange={onFileChange} />
            </Form.Item>
          </Card>
        </Space>
      ),
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        className="create-offer-form"
      >
        <Steps current={currentStep} className="mb-12 px-4" responsive={false}>
          {steps.map((step) => (
            <Step
              key={step.title}
              title={<span className="text-sm md:text-base">{step.title}</span>}
            />
          ))}
        </Steps>

        <div className="steps-content mb-12">{steps[currentStep].content}</div>

        <div className="flex justify-between mt-8 px-4">
          <div>
            {currentStep > 0 && (
              <Button
                size="large"
                icon={<ArrowLeftOutlined />}
                onClick={prev}
                className="flex items-center"
              >
                Previous
              </Button>
            )}
          </div>

          <div>
            {currentStep < steps.length - 1 && (
              <Button
                type="primary"
                size="large"
                onClick={next}
                className="flex items-center"
                icon={<ArrowRightOutlined />}
              >
                Next Step
              </Button>
            )}
            {currentStep === steps.length - 1 && (
              <Button
                type="primary"
                htmlType="submit"
                size="large"
                className="bg-blue-600 hover:bg-blue-700"
              >
                Create Job Offer
              </Button>
            )}
          </div>
        </div>
      </Form>
    </div>
  );
};

export default CreateOfferForm;
