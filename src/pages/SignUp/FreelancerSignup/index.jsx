import React, { useState, useEffect } from "react";
import { Steps, Typography, Form, Modal } from "antd";
import {
  UserOutlined,
  SolutionOutlined,
  BookOutlined,
  DollarOutlined,
  LockOutlined,
} from "@ant-design/icons";
import PersonalInfoStep from "./components/PersonalInfoStep";
import ProfessionalProfileStep from "./components/ProfessionalProfileStep";
import EducationExperienceStep from "./components/EducationExperienceStep";
import RateAvailabilityStep from "./components/RateAvailabilityStep";
import AccountStep from "./components/AccountStep";
import ProgressControls from "./components/ProgressControls";
import { useDispatch, useSelector } from "react-redux";
import { signUpFreelancerAsync } from "../../../store/features/gestionUtilisateurs/gestionUsersThunkAction";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";
import { selectSignUpFreelancer } from "../../../store/features/gestionUtilisateurs/gestionUsersSlice";
import ResultModal from "../../../components/ResultModal";

const { Step } = Steps;
const { Title, Text } = Typography;

const FreelancerSignup = () => {
  const [current, setCurrent] = useState(0);
  const [formValues, setFormValues] = useState({});
  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState("");
  const [modalMessage, setModalMessage] = useState("");
  const [portfolioFiles, setPortfolioFiles] = useState([]);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isError, loading, success } = useSelector(selectSignUpFreelancer);

  const initialValues = {
    // Personal Info
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    location: "",
    gender: "",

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

  const handleResponseSignUp = (isError, error) => {
    if (isError) {
      const errorData = error.response?.data;
      const errorMessage = errorData
        ? `Registration failed: ${
            errorData.email?.[0] ||
            errorData.phone?.[0] ||
            errorData.username?.[0] ||
            errorData.detail ||
            errorData.message ||
            Object.values(errorData)[0]?.[0] ||
            "Invalid data"
          }`
        : `Registration failed: ${
            error.message || "Please check your information."
          }`;

      showModal("error", errorMessage);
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
  const closeModal = () => {
    setModalVisible(false);
    if (modalType === "success") navigate("/login");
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
    <div className="min-h-screen py-12 px-4 bg-gray-50">
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-sm p-6">
        <div className="text-center mb-8">
          <Title level={2} className="mb-2 text-blue-600">
            Freelancer Registration
          </Title>
          <Text type="secondary">
            Complete your profile to start getting projects
          </Text>
        </div>

        <Steps current={current} className="mb-8" labelPlacement="vertical">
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
        {modalVisible && (
          <ResultModal
            modalVisible={modalVisible}
            modalMessage={modalMessage}
            closeModal={closeModal}
            setModalVisible={setModalVisible}
            modalType={modalType}
          />
        )}
      </div>
    </div>
  );
};

export default FreelancerSignup;
