import React, { useState } from "react";
import { Steps, Typography, Form, Modal } from "antd";
import {
  UserOutlined,
  SolutionOutlined,
  BookOutlined,
  DollarOutlined,
  GlobalOutlined,
  LockOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
} from "@ant-design/icons";
import PersonalInfoStep from "./components/PersonalInfoStep";
import ProfessionalProfileStep from "./components/ProfessionalProfileStep";
import EducationExperienceStep from "./components/EducationExperienceStep";
import RateAvailabilityStep from "./components/RateAvailabilityStep";
// import ReferencesStep from "./components/ReferencesStep";
import AccountStep from "./components/AccountStep";
import ProgressControls from "./components/ProgressControls";
import { useDispatch, useSelector } from "react-redux";
import { signUpFreelancerAsync } from "../../../store/features/gestionUtilisateurs/gestionUsersThunkAction";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";
import { selectSignUpFreelancer } from "../../../store/features/gestionUtilisateurs/gestionUsersSlice";
const { Step } = Steps;
const { Title, Text } = Typography;

const FreelancerSignup = () => {
  const [current, setCurrent] = useState(0);
  const [formValues, setFormValues] = useState({});
  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState(""); // 'success' or 'error'
  const [modalMessage, setModalMessage] = useState("");
  const [portfolioFiles, setPortfolioFiles] = useState([]);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isError, loading, success } = useSelector(selectSignUpFreelancer);
  const initialValues = {
    // Personal Info
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    location: "",

    // Professional Profile
    jobTitle: "",
    jobCategory: "",
    skills: [],
    summary: "",
    experienceLevel: "",

    // Education & Experience
    education: [],
    certifications: [],
    workExperience: [],

    // Rate & Availability
    hourlyRate: "",
    timezone: "",
    languages: [],

    // References
    references: [],
    portfolioFiles: [],
    portfolioLinks: [],

    // Account
    username: "",
    password: "",
    confirmPassword: "",
    terms: false,
    dataUsage: false,
  };

  const [form] = Form.useForm();

  // Handle form field changes
  const handleFormChange = (changedFields, allFields) => {
    const updatedValues = {};
    allFields.forEach((field) => {
      updatedValues[field.name[0]] = field.value;
    });

    setFormValues((prev) => ({
      ...prev,
      ...updatedValues,
    }));
  };

  const generateUsername = (firstName, lastName) => {
    const cleanFirst = firstName.toLowerCase().replace(/\s+/g, "");
    const cleanLast = lastName.toLowerCase().replace(/\s+/g, "");
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    return `${cleanFirst}.${cleanLast}${randomNum}`;
  };

  const onValuesChange = (changedValues, allValues) => {
    if (changedValues.firstName || changedValues.lastName) {
      if (allValues.firstName && allValues.lastName) {
        form.setFieldsValue({
          username: generateUsername(allValues.firstName, allValues.lastName),
        });
      }
    }
  };

  const next = async () => {
    try {
      await form.validateFields();
      const currentValues = form.getFieldsValue(true);
      setFormValues((prev) => ({
        ...prev,
        ...currentValues,
      }));

      setCurrent(current + 1);
    } catch (error) {
      console.error("Validation failed:", error);
      showModal("error", "Please complete all required fields correctly");
    }
  };

  const prev = () => {
    // Update form values before going back
    const currentValues = form.getFieldsValue(true);
    setFormValues((prev) => ({
      ...prev,
      ...currentValues,
    }));

    setCurrent(current - 1);
  };

  const onFinish = async () => {
    await form.validateFields();
    const finalValues = form.getFieldsValue(true);

    const formattedValues = {
      ...finalValues,
      education: finalValues.education?.map((edu) => ({
        ...edu,
        start_date: edu.start_date
          ? dayjs(edu.start_date).format("YYYY-MM-DD")
          : null,
        end_date: edu.end_date
          ? dayjs(edu.end_date).format("YYYY-MM-DD")
          : null,
      })),
      certifications: finalValues.certifications?.map((cert) => ({
        ...cert,
        issue_date: cert.issue_date
          ? dayjs(cert.issue_date).format("YYYY-MM-DD")
          : null,
      })),
      workExperience: finalValues.workExperience?.map((work) => ({
        ...work,
        start_date: work.start_date
          ? dayjs(work.start_date).format("YYYY-MM-DD")
          : null,
        end_date: work.end_date
          ? dayjs(work.end_date).format("YYYY-MM-DD")
          : null,
      })),
    };

    dispatch(
      signUpFreelancerAsync(
        {
          ...formValues,
          ...formattedValues, // Use formatted values instead of finalValues
          portfolioFiles,
        },
        handleResponseSignUp
      )
    );
  };
  const handleResponseSignUp = (isError) => {
    if (isError) {
      showModal("error", "Registration failed. Please check your information.");
    } else {
      showModal(
        "success",
        "Registration successful! You can now login with your credentials."
      );
    }
  };

  const showModal = (type, message) => {
    setModalType(type);
    setModalMessage(message);
    setModalVisible(true);
  };

  const handleModalOk = () => {
    setModalVisible(false);
    if (modalType === "success") {
      navigate("/login");
    }
  };

  const steps = [
    {
      title: "Personal Info",
      icon: <UserOutlined />,
      content: (
        <PersonalInfoStep
          form={form}
          initialValues={initialValues}
          onFormChange={handleFormChange}
          formValues={formValues}
          onValuesChange={onValuesChange}
        />
      ),
    },
    {
      title: "Professional Profile",
      icon: <SolutionOutlined />,
      content: (
        <ProfessionalProfileStep
          form={form}
          initialValues={initialValues}
          onFormChange={handleFormChange}
          formValues={formValues}
        />
      ),
    },
    {
      title: "Education & Experience",
      icon: <BookOutlined />,
      content: (
        <EducationExperienceStep
          form={form}
          initialValues={initialValues}
          onFormChange={handleFormChange}
          formValues={formValues}
        />
      ),
    },
    {
      title: "Rate & Availability",
      icon: <DollarOutlined />,
      content: (
        <RateAvailabilityStep
          form={form}
          initialValues={initialValues}
          onFormChange={handleFormChange}
          formValues={formValues}
        />
      ),
    },
    // {
    //   title: "References",
    //   icon: <BriefcaseOutlined />,
    //   content: (
    //     <ReferencesStep
    //       form={form}
    //       portfolioFiles={portfolioFiles}
    //       setPortfolioFiles={setPortfolioFiles}
    //       initialValues={initialValues}
    //       onFormChange={handleFormChange}
    //       formValues={formValues}
    //     />
    //   ),
    // },
    {
      title: "Account",
      icon: <LockOutlined />,
      content: (
        <AccountStep
          form={form}
          initialValues={initialValues}
          onFormChange={handleFormChange}
          formValues={formValues}
        />
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-sm p-6">
        <div className="text-center mb-8">
          <Title level={2} className="mb-2">
            Freelancer Registration
          </Title>
          <Text type="secondary">
            Complete your profile to start getting projects
          </Text>
        </div>

        <Steps current={current} className="mb-8">
          {steps.map((item) => (
            <Step key={item.title} title={item.title} icon={item.icon} />
          ))}
        </Steps>

        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          preserve={false}
          initialValues={{ ...initialValues, ...formValues }}
          onFieldsChange={handleFormChange}
          onValuesChange={onValuesChange}
        >
          {steps[current].content}

          <ProgressControls
            current={current}
            steps={steps}
            prev={prev}
            next={next}
            onFinish={onFinish}
            loading={loading}
          />
        </Form>

        <Modal
          visible={modalVisible}
          onOk={handleModalOk}
          onCancel={() => setModalVisible(false)}
          cancelButtonProps={
            modalType === "success" ? { style: { display: "none" } } : {}
          }
          okText={modalType === "success" ? "Go to Login" : "Try Again"}
          closable={false}
          maskClosable={false}
        >
          <div style={{ textAlign: "center", padding: "20px 0" }}>
            {modalType === "success" ? (
              <CheckCircleOutlined
                style={{
                  fontSize: "48px",
                  color: "#52c41a",
                  marginBottom: "16px",
                }}
              />
            ) : (
              <ExclamationCircleOutlined
                style={{
                  fontSize: "48px",
                  color: "#ff4d4f",
                  marginBottom: "16px",
                }}
              />
            )}
            <p>{modalMessage}</p>
          </div>
        </Modal>
      </div>
    </div>
  );
};

export default FreelancerSignup;
