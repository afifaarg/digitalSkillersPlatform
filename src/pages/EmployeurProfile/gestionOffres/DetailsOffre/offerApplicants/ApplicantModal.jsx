import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Avatar,
  Progress,
  Typography,
  Modal,
  Tag,
  Space,
  Button,
  Popconfirm,
  Input,
  Spin,
  Alert,
} from "antd";
import {
  MailOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
  GlobalOutlined,
  DollarOutlined,
  StarOutlined,
  ExclamationCircleOutlined,
} from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { profileFreelancerAsync } from "../../../../../store/features/gestionUtilisateurs/gestionUsersThunkAction";
import { selectFreelancerProfile } from "../../../../../store/features/gestionUtilisateurs/gestionUsersSlice";

import {
  acceptJobApplicationAsync,
  refuseJobApplicationAsync,
} from "../../../../../store/features/gestionOffres/gestionOffresThunkAction";
import ResultModal from "../../../../../components/ResultModal";
import { selectAcceptJobApplication } from "../../../../../store/features/gestionOffres/gestionOffresSlice";

const { TextArea } = Input;
const { Text, Title } = Typography;

const ApplicantModal = ({ profile, visible, onClose }) => {
  if (!profile) return null;

  const dispatch = useDispatch();
  const profileMatched = profile?.status == "accepted";
  const {
    data,
    loading: profileLoading,
    isError: profileError,
  } = useSelector(selectFreelancerProfile);

  // Use the accept job application state
  const {
    loading: acceptLoading,
    isError: acceptError,
    error: acceptErrorMessage,
  } = useSelector(selectAcceptJobApplication);

  const [rejectModalVisible, setRejectModalVisible] = useState(false);
  const [rejectReason, setRejectReason] = useState("");
  const { id } = useParams();

  const suggestedReasons = [
    "Skills don't match our requirements",
    "Budget expectations don't align",
    "Experience level doesn't meet our needs",
    "Timeline/availability doesn't work",
    "Found another candidate",
    "Project requirements have changed",
  ];

  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState("");
  const [modalMessage, setModalMessage] = useState("");

  useEffect(() => {
    dispatch(profileFreelancerAsync(profile?.freelancer));
  }, [profile, dispatch]);

  const formatDate = (dateString) => {
    if (!dateString) return "Present";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
    });
  };

  const handleReasonSelect = (reason) => {
    setRejectReason(reason);
  };

  const handleResponse = (isError, error) => {
    if (isError) {
      showModal(
        "error",
        error || "Error occurred. Please check your information."
      );
    } else {
      showModal("success", "Operation completed successfully!");
    }
  };

  const showModal = (type, message) => {
    setModalType(type);
    setModalMessage(message);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    onClose();
    if (modalType === "success") {
      dispatch(getListOfferApplicationsAsync({ Offer: id }));
    }
  };

  const handleAccept = () => {
    dispatch(acceptJobApplicationAsync(profile.id, handleResponse));
  };

  const handleReject = () => {
    if (!rejectReason.trim()) {
      showModal("error", "Please provide a rejection reason");
      return;
    }

    dispatch(
      refuseJobApplicationAsync(
        {
          id: profile.id,
          offer_id: id,
          employer_notes: rejectReason,
        },
        handleResponse
      )
    );

    setRejectModalVisible(false);
    setRejectReason("");
  };

  // Combined loading state
  const isLoading = profileLoading || acceptLoading;

  return (
    <>
      <Modal
        title={
          <h3 className="text-xl font-semibold text-gray-800">
            {data?.user_profile?.username ||
              data?.user_profile?.first_name ||
              "Freelancer"}
            's Profile
          </h3>
        }
        open={visible}
        onCancel={onClose}
        footer={
          profileMatched ? (
            <Tag color="green">
              This profile has been matched! You can check the contract in your
              contracts space
            </Tag>
          ) : (
            <Space>
              {/* Accept & Contact with Popconfirm */}
              <Popconfirm
                title="Accept & Contact Freelancer"
                description={
                  <div>
                    <p>Are you sure you want to accept this freelancer?</p>
                    <p>
                      <strong>This will:</strong>
                    </p>
                    <ul>
                      <li>Create a work contract</li>
                      <li>Move to proposal stage</li>
                      <li>Notify the freelancer</li>
                    </ul>
                  </div>
                }
                icon={
                  <ExclamationCircleOutlined style={{ color: "#52c41a" }} />
                }
                onConfirm={handleAccept}
                okText="Yes, Accept"
                cancelText="Cancel"
                okType="primary"
                okButtonProps={{
                  type: "primary",
                  ghost: true,
                  loading: isLoading,
                }}
              >
                <Button type="primary" color="#52c41a" loading={isLoading}>
                  Accept & Contact
                </Button>
              </Popconfirm>

              {/* Reject Button */}
              <Button
                color="danger"
                onClick={() => setRejectModalVisible(true)}
                variant="dashed"
                loading={isLoading}
              >
                Refuse
              </Button>

              {/* Rejection Modal */}
              <Modal
                title="Reject Freelancer"
                open={rejectModalVisible}
                onOk={handleReject}
                onCancel={() => {
                  setRejectModalVisible(false);
                  setRejectReason("");
                }}
                okText="Confirm Rejection"
                cancelText="Cancel"
                okButtonProps={{
                  danger: true,
                  loading: isLoading,
                }}
                width={600}
              >
                <div style={{ marginBottom: 16 }}>
                  <p>
                    <strong>Please provide a reason for rejection:</strong>
                  </p>

                  {/* Suggested Reasons */}
                  <div style={{ marginBottom: 16 }}>
                    <p
                      style={{
                        marginBottom: 8,
                        fontSize: "12px",
                        color: "#666",
                      }}
                    >
                      Suggested reasons (click to select):
                    </p>
                    <Space wrap>
                      {suggestedReasons.map((reason, index) => (
                        <Button
                          key={index}
                          size="small"
                          type={rejectReason === reason ? "primary" : "default"}
                          onClick={() => handleReasonSelect(reason)}
                          style={{ fontSize: "12px" }}
                        >
                          {reason}
                        </Button>
                      ))}
                    </Space>
                  </div>

                  {/* Custom Reason Input */}
                  <TextArea
                    rows={4}
                    placeholder="Or write your custom rejection reason..."
                    value={rejectReason}
                    onChange={(e) => setRejectReason(e.target.value)}
                    maxLength={500}
                    showCount
                  />
                </div>

                <div
                  style={{
                    padding: "12px",
                    backgroundColor: "#fff2f0",
                    border: "1px solid #ffccc7",
                    borderRadius: "6px",
                  }}
                >
                  <ExclamationCircleOutlined
                    style={{ color: "#ff4d4f", marginRight: 8 }}
                  />
                  <span style={{ fontSize: "12px", color: "#666" }}>
                    This action cannot be undone. The freelancer will be
                    notified of your decision.
                  </span>
                </div>
              </Modal>
            </Space>
          )
        }
        width={800}
        centered
        className="rounded-lg"
      >
        <div className="p-4">
          {isLoading && (
            <div className="flex justify-center mb-4">
              <Spin size="large" />
            </div>
          )}

          {/* Header Section */}
          <div className="flex flex-col sm:flex-row gap-6 items-center mb-6">
            <div className="relative">
              <Avatar
                size={120}
                src={data?.user_profile?.avatar}
                className="border-2 border-blue-100"
              >
                {!data?.user_profile?.avatar &&
                  (data?.user_profile?.first_name?.charAt(0) ||
                    data?.user_profile?.username?.charAt(0) ||
                    "F")}
              </Avatar>
              <div className="absolute -bottom-3 -right-3 bg-white p-1 rounded-full shadow-md">
                <Progress
                  type="circle"
                  width={60}
                  percent={profile.match_score || 0}
                  strokeColor={{
                    "0%": "#ff4d4f",
                    "100%": "#52c41a",
                  }}
                  format={(percent) => `${percent}%`}
                />
              </div>
            </div>

            <div className="flex-1">
              <h4 className="text-2xl font-medium text-gray-900 mb-1">
                {data?.user_profile?.first_name && data?.user_profile?.last_name
                  ? `${data?.user_profile.first_name} ${data?.user_profile.last_name}`
                  : data?.user_profile?.username || "Freelancer"}
              </h4>
              <p className="text-lg text-gray-500 mb-3">{data?.job_title}</p>

              <div className="space-y-1 text-gray-700">
                <div className="flex items-center gap-2">
                  <MailOutlined className="text-gray-400" />
                  <span>{data?.user_profile?.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <PhoneOutlined className="text-gray-400" />
                  <span>{data?.user_profile?.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <EnvironmentOutlined className="text-gray-400" />
                  <span>{data?.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <DollarOutlined className="text-gray-400" />
                  <span>${data?.hourly_rate}/hour</span>
                </div>
                <div className="flex items-center gap-2">
                  <StarOutlined className="text-gray-400" />
                  <span>{data?.experience_level}</span>
                </div>
                <div className="flex items-center gap-2">
                  <GlobalOutlined className="text-gray-400" />
                  <span>Timezone: {data?.timezone?.toUpperCase()}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 my-4"></div>

          {/* Main Content - Same as before */}
          <div className="space-y-6">
            {/* Summary Section */}
            <div>
              <h5 className="text-lg font-medium text-gray-800 mb-2">
                Summary
              </h5>
              <p className="text-gray-700">{data?.summary}</p>
            </div>

            {/* Professional Details */}
            <div>
              <h5 className="text-lg font-medium text-gray-800 mb-3">
                Professional Details
              </h5>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex gap-2">
                  <span className="font-medium text-gray-700">
                    Job Category:
                  </span>
                  <span>{data?.job_category}</span>
                </div>
                <div className="flex gap-2">
                  <span className="font-medium text-gray-700">
                    Experience Level:
                  </span>
                  <span className="capitalize">{data?.experience_level}</span>
                </div>
                <div className="flex gap-2">
                  <span className="font-medium text-gray-700">
                    Hourly Rate:
                  </span>
                  <span>${data?.hourly_rate}</span>
                </div>
                <div className="flex gap-2">
                  <span className="font-medium text-gray-700">
                    Work Preference:
                  </span>
                  <span className="capitalize">
                    {data?.work_preference?.join(", ")}
                  </span>
                </div>
                <div className="flex gap-2">
                  <span className="font-medium text-gray-700">
                    Preferred Projects:
                  </span>
                  <span className="capitalize">
                    {data?.preferred_projects?.join(", ")}
                  </span>
                </div>
              </div>
            </div>

            {/* Languages */}
            <div>
              <h5 className="text-lg font-medium text-gray-800 mb-3">
                Languages
              </h5>
              <div className="flex flex-wrap gap-2">
                {data?.languages?.map((language, index) => (
                  <Tag key={index} color="blue" className="capitalize">
                    {language}
                  </Tag>
                ))}
              </div>
            </div>

            {/* Skills */}
            <div>
              <h5 className="text-lg font-medium text-gray-800 mb-3">Skills</h5>
              <div className="flex flex-wrap gap-2">
                {data?.skills?.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <h5 className="text-lg font-medium text-gray-800 mb-3">
                Education
              </h5>
              <div className="space-y-4">
                {data?.educations?.map((edu, index) => (
                  <div key={index} className="border-l-4 border-green-200 pl-4">
                    <h6 className="font-medium text-gray-900">
                      {edu.degree} in {edu.field_of_study}
                    </h6>
                    <p className="text-gray-700">{edu.institution}</p>
                    <p className="text-sm text-gray-500">
                      {formatDate(edu.start_date)} - {formatDate(edu.end_date)}
                    </p>
                    {edu.description && (
                      <p className="text-gray-600 mt-1">{edu.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Work Experience */}
            <div>
              <h5 className="text-lg font-medium text-gray-800 mb-3">
                Work Experience
              </h5>
              <div className="space-y-4">
                {data?.work_experiences?.map((exp, index) => (
                  <div
                    key={index}
                    className="border-l-4 border-purple-200 pl-4"
                  >
                    <h6 className="font-medium text-gray-900">
                      {exp.position}
                    </h6>
                    <p className="text-gray-700">{exp.company}</p>
                    <p className="text-sm text-gray-500">
                      {formatDate(exp.start_date)} - {formatDate(exp.end_date)}
                    </p>
                    {exp.description && (
                      <p className="text-gray-600 mt-1">{exp.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            {data?.certifications && data?.certifications.length > 0 && (
              <div>
                <h5 className="text-lg font-medium text-gray-800 mb-3">
                  Certifications
                </h5>
                <div className="space-y-4">
                  {data?.certifications?.map((cert, index) => (
                    <div
                      key={index}
                      className="border-l-4 border-orange-200 pl-4"
                    >
                      <h6 className="font-medium text-gray-900">{cert.name}</h6>
                      <p className="text-gray-700">
                        {cert.issuing_organization}
                      </p>
                      <p className="text-sm text-gray-500">
                        Issued: {formatDate(cert.issue_date)}
                      </p>
                      {cert.credential_url && (
                        <a
                          href={cert.credential_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:text-blue-800 text-sm"
                        >
                          View Credential
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Portfolio Links */}
            {data?.portfolio_links && data?.portfolio_links.length > 0 && (
              <div>
                <h5 className="text-lg font-medium text-gray-800 mb-3">
                  Portfolio
                </h5>
                <div className="flex flex-wrap gap-2">
                  {data?.portfolio_links?.map((link, index) => (
                    <a
                      key={index}
                      href={link.url || link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200"
                    >
                      {link.name || link}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </Modal>

      {modalVisible && (
        <ResultModal
          modalVisible={modalVisible}
          modalMessage={modalMessage}
          closeModal={closeModal}
          setModalVisible={setModalVisible}
          modalType={modalType}
        />
      )}
    </>
  );
};

export default ApplicantModal;
