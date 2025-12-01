import React, { useState, useEffect } from "react";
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
  WomanOutlined,
} from "@ant-design/icons";
import PersonalInfoStep from "./components/PersonalInfoStep";
import ProfessionalProfileStep from "./components/ProfessionalProfileStep";
import EducationExperienceStep from "./components/EducationExperienceStep";
import RateAvailabilityStep from "./components/RateAvailabilityStep";
import AccountStep from "./components/AccountStep";
import ProgressControls from "./components/ProgressControls";
import { useDispatch, useSelector } from "react-redux";
import { signUpFreelancerAsync } from "../../../store/features/gestionUtilisateurs/gestionUsersThunkAction";
import { useNavigate, useLocation } from "react-router-dom";
import dayjs from "dayjs";
import { selectSignUpFreelancer } from "../../../store/features/gestionUtilisateurs/gestionUsersSlice";

const { Step } = Steps;
const { Title, Text } = Typography;

const FreelancerSignup = () => {
  const [current, setCurrent] = useState(0);
  const [formValues, setFormValues] = useState({});
  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState("");
  const [modalMessage, setModalMessage] = useState("");
  const [portfolioFiles, setPortfolioFiles] = useState([]);
  const [isFemaleTheme, setIsFemaleTheme] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { isError, loading, success } = useSelector(selectSignUpFreelancer);

  // Check for gender parameter on component mount
  useEffect(() => {
    const gender = location.state?.gender;
    if (gender === "female") {
      setIsFemaleTheme(true);
      // You can also pre-fill gender in the form if you have that field
      form.setFieldsValue({ gender: "female" });
    }
  }, [location]);

  const initialValues = {
    // Personal Info
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    location: "",
    gender: "", // Add gender field if not already present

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

  // Theme configuration based on gender
  const themeConfig = {
    primaryColor: isFemaleTheme ? "#e91e63" : "#1890ff", // Pink for female, Blue default
    backgroundColor: isFemaleTheme ? "#fdf2f8" : "#f0f2f5", // Light pink for female
    textColor: isFemaleTheme ? "#831843" : "#000000", // Dark pink for female
    titlePrefix: isFemaleTheme ? "HER " : "",
  };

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

  const generateUsername = (first_name, last_name) => {
    const cleanFirst = first_name.toLowerCase().replace(/\s+/g, "");
    const cleanLast = last_name.toLowerCase().replace(/\s+/g, "");
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    return `${cleanFirst}.${cleanLast}${randomNum}`;
  };

  const onValuesChange = (changedValues, allValues) => {
    if (changedValues.first_name || changedValues.last_name) {
      if (allValues.first_name && allValues.last_name) {
        form.setFieldsValue({
          username: generateUsername(allValues.first_name, allValues.last_name),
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
      // Include gender information
      gender: isFemaleTheme ? "female" : finalValues.gender,
    };

    dispatch(
      signUpFreelancerAsync(
        {
          ...formValues,
          ...formattedValues,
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
      const successMessage = isFemaleTheme
        ? "HER Skills registration successful! Welcome to our community of talented women."
        : "Registration successful! You can now login with your credentials.";

      showModal("success", successMessage);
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
      icon: isFemaleTheme ? <WomanOutlined /> : <UserOutlined />,
      content: (
        <PersonalInfoStep
          form={form}
          initialValues={initialValues}
          onFormChange={handleFormChange}
          formValues={formValues}
          onValuesChange={onValuesChange}
          isFemaleTheme={isFemaleTheme}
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
          isFemaleTheme={isFemaleTheme}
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
          isFemaleTheme={isFemaleTheme}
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
          isFemaleTheme={isFemaleTheme}
        />
      ),
    },
    {
      title: "Account",
      icon: <LockOutlined />,
      content: (
        <AccountStep
          form={form}
          initialValues={initialValues}
          onFormChange={handleFormChange}
          formValues={formValues}
          isFemaleTheme={isFemaleTheme}
        />
      ),
    },
  ];

  return (
    <div
      className="min-h-screen py-12 px-4"
      style={{ backgroundColor: themeConfig.backgroundColor }}>
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-sm p-6">
        <div className="text-center mb-8">
          <Title
            level={2}
            className="mb-2"
            style={{ color: themeConfig.primaryColor }}>
            {themeConfig.titlePrefix}Freelancer Registration
          </Title>
          <Text type="secondary">
            {isFemaleTheme
              ? "Join our community of talented women professionals"
              : "Complete your profile to start getting projects"}
          </Text>
          {isFemaleTheme && (
            <div className="mt-2">
              <WomanOutlined
                style={{ color: themeConfig.primaryColor, fontSize: "24px" }}
              />
            </div>
          )}
        </div>

        <Steps current={current} className="mb-8" labelPlacement="vertical">
          {steps.map((item) => (
            <Step
              key={item.title}
              title={item.title}
              icon={item.icon}
              className={isFemaleTheme ? "custom-pink-steps" : ""}
            />
          ))}
        </Steps>

        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          preserve={false}
          initialValues={{ ...initialValues, ...formValues }}
          onFieldsChange={handleFormChange}
          onValuesChange={onValuesChange}>
          {steps[current].content}

          <ProgressControls
            current={current}
            steps={steps}
            prev={prev}
            next={next}
            onFinish={onFinish}
            loading={loading}
            isFemaleTheme={isFemaleTheme}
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
          okButtonProps={
            isFemaleTheme
              ? {
                  style: {
                    backgroundColor: themeConfig.primaryColor,
                    borderColor: themeConfig.primaryColor,
                  },
                }
              : {}
          }>
          <div style={{ textAlign: "center", padding: "20px 0" }}>
            {modalType === "success" ? (
              <CheckCircleOutlined
                style={{
                  fontSize: "48px",
                  color: isFemaleTheme ? themeConfig.primaryColor : "#52c41a",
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
