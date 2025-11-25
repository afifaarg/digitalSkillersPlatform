import React, { useState } from "react";
import {
  Card,
  Button,
  Modal,
  Form,
  Input,
  Upload,
  message,
  Space,
  Descriptions,
  Tag,
  Divider,
  Alert,
  Rate,
} from "antd";
import {
  UploadOutlined,
  CheckOutlined,
  CloseOutlined,
  DollarOutlined,
  FileDoneOutlined,
  StarFilled,
} from "@ant-design/icons";
import { useDispatch } from "react-redux";
import {
  rateFreelancerAsync,
  updateContractStatusAsync,
} from "../../../store/features/gestionOffres/gestionOffresThunkAction";
import useToken from "../../../customHooks/useToken";
import { detailsContractAsync } from "../../../store/features/gestionProfileFreelancer/profileFreelancerThunkAction";
import { useParams } from "react-router-dom";
import ResultModal from "../../../components/ResultModal";

const { TextArea } = Input;

const DetailsContractSide = ({ contract, handleCreateInvoice }) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [submitWorkVisible, setSubmitWorkVisible] = useState(false);
  const [paymentVisible, setPaymentVisible] = useState(false);
  const [cancelVisible, setCancelVisible] = useState(false);
  const [acceptWorkVisible, setAcceptWorkVisible] = useState(false);
  const { id } = useParams();
  const [submitWorkForm] = Form.useForm();
  const [paymentForm] = Form.useForm();
  const [cancelForm] = Form.useForm();

  const handleStatusUpdate = async (status, additionalData = {}) => {
    const formData = new FormData();
    formData.append("status", status);

    // Add additional data to formData
    Object.keys(additionalData).forEach((key) => {
      if (additionalData[key] !== undefined && additionalData[key] !== null) {
        formData.append(key, additionalData[key]);
      }
    });
    dispatch(updateContractStatusAsync(contract.id, formData, handleResponse));
  };
  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState("");
  const [modalMessage, setModalMessage] = useState("");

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
    setSubmitWorkVisible(false);
    setPaymentVisible(false);
    setCancelVisible(false);
    setAcceptWorkVisible(false);
    setRatingModalVisible(false);

    submitWorkForm.resetFields();
    paymentForm.resetFields();
    cancelForm.resetFields();
    ratingForm.resetFields();
    dispatch(detailsContractAsync(id));
  };
  const handleSubmitWork = (values) => {
    const { proof_of_work } = values;
    handleStatusUpdate("completed", {
      proof_of_work: proof_of_work?.[0]?.originFileObj,
    });
  };

  const handleSubmitPayment = (values) => {
    const { proof_of_payment } = values;
    handleStatusUpdate("terminated", {
      proof_of_payment: proof_of_payment?.[0]?.originFileObj,
    });
  };

  const handleCancelContract = (values) => {
    const { termination_reason } = values;
    handleStatusUpdate("cancelled", { termination_reason });
  };

  const handleAcceptWork = () => {
    handleStatusUpdate("terminated");
  };

  const normFile = (e) => {
    if (Array.isArray(e)) {
      return e;
    }
    return e?.fileList;
  };

  const getStatusColor = (status) => {
    const colors = {
      draft: "default",
      active: "blue",
      under_review: "orange",
      inprogress: "green",
      completed: "cyan",
      terminated: "purple",
      cancelled: "red",
    };
    return colors[status] || "default";
  };

  // Determine which actions to show based on user role and current status
  const { getUserRole } = useToken();
  const userRole = getUserRole();
  const isEmployer = userRole.toLowerCase() === "employer";
  const isFreelancer = userRole.toLowerCase() === "freelancer";

  const canSubmitWork =
    isFreelancer && ["inprogress"].includes(contract.status);
  const canAcceptWork = isEmployer && contract.status === "completed";
  const canSubmitPayment = isEmployer && contract.status === "completed";
  const canCancel =
    (isFreelancer || isEmployer) &&
    !["completed", "terminated", "cancelled"].includes(contract.status);
  const [ratingModalVisible, setRatingModalVisible] = useState(false);
  const handleSubmitRating = (values) => {
    const ratingData = {
      freelancer: contract.freelancer_profile,
      contract: contract.id,
      rating: values.rating,
      review: values.review,
    };

    dispatch(rateFreelancerAsync(ratingData, handleResponse));
  };
  const [ratingForm] = Form.useForm();
  const formatDateTime = (dateString) => {
    const date = new Date(dateString);

    return date.toLocaleString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };
  return (
    <Card
      title="Contract Actions"
      extra={
        <Tag color={getStatusColor(contract.status)}>{contract.status}</Tag>
      }
    >
      <Descriptions column={1} bordered size="small">
        <Descriptions.Item label="Title">{contract.title}</Descriptions.Item>
        <Descriptions.Item label="Payment Type">
          {contract.payment_type}
        </Descriptions.Item>
        <Descriptions.Item label="Total Amount">
          ${contract.total_amount || contract.hourly_rate}
        </Descriptions.Item>
      </Descriptions>

      <Divider />
      {contract.status === "active" && isFreelancer && (
        <Button
          type="primary"
          icon={<FileDoneOutlined />}
          block
          onClick={handleCreateInvoice}
        >
          Create Invoice
        </Button>
      )}
      {contract.status === "terminated" && isEmployer ? (
        <Button
          type="primary"
          icon={<StarFilled />}
          onClick={() => setRatingModalVisible(true)}
          block
        >
          {" "}
          Rate the freelancer
        </Button>
      ) : contract.status === "cancelled" ? (
        <Alert
          type="error"
          showIcon
          message={
            <div>
              <div>
                Contract Cancelled at {formatDateTime(contract.cancelled_at)}
              </div>
              <div style={{ marginTop: "4px" }}>
                <strong>Reason of Cancellation:</strong>{" "}
                {contract.termination_reason}
              </div>
            </div>
          }
        />
      ) : (
        <Space direction="vertical" style={{ width: "100%" }} size="middle">
          {/* Submit Work Button (Freelancer) */}
          {canSubmitWork ? (
            <Button
              type="primary"
              icon={<FileDoneOutlined />}
              onClick={() => setSubmitWorkVisible(true)}
              block
            >
              Submit Work
            </Button>
          ) : (
            contract.status === "inprogress" &&
            isEmployer && (
              <Alert
                message="Waiting for work submission from freelancer."
                type="info"
                showIcon
              />
            )
          )}

          {/* Accept Work Button (Employer) */}
          {canAcceptWork ? (
            <>
              <Button
                type="primary"
                icon={<DollarOutlined />}
                onClick={() => setPaymentVisible(true)}
                block
              >
                Accept Work and Submit Payment Proof
              </Button>
            </>
          ) : (
            contract.status === "completed" &&
            isFreelancer &&(
              <Alert
                message="Waiting for employer to accept the submitted work."
                type="info"
                showIcon
              />
            )
          )}

          {/* Cancel Contract Button (Both) */}
          {canCancel && (
            <Button
              danger
              icon={<CloseOutlined />}
              onClick={() => setCancelVisible(true)}
              block
            >
              Cancel Contract
            </Button>
          )}
        </Space>
      )}

      {/* Rating freelancer modal */}
      <Modal
        title="Rate Freelancer"
        open={ratingModalVisible}
        onCancel={() => {
          setRatingModalVisible(false);
          ratingForm.resetFields();
        }}
        footer={null}
      >
        <Alert
          message="Note: Once submitted, ratings cannot be updated or changed."
          type="warning"
          showIcon
          style={{ marginBottom: 16 }}
        />

        <Form form={ratingForm} layout="vertical" onFinish={handleSubmitRating}>
          <Form.Item
            name="rating"
            label="Rating"
            rules={[{ required: true, message: "Please provide a rating" }]}
          >
            <Rate />
          </Form.Item>

          <Form.Item name="review" label="Review (Optional)">
            <TextArea
              rows={4}
              placeholder="Share your experience working with this freelancer..."
              maxLength={500}
              showCount
            />
          </Form.Item>

          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit" loading={loading}>
                Submit Rating
              </Button>
              <Button
                onClick={() => {
                  setModalVisible(false);
                  form.resetFields();
                }}
                disabled={loading}
              >
                Cancel
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>

      {/* Submit Work Modal */}
      <Modal
        title="Submit Work"
        open={submitWorkVisible}
        onCancel={() => setSubmitWorkVisible(false)}
        footer={null}
      >
        <Form
          form={submitWorkForm}
          layout="vertical"
          onFinish={handleSubmitWork}
        >
          <Form.Item
            name="proof_of_work"
            label="Proof of Work"
            valuePropName="fileList"
            getValueFromEvent={normFile}
            rules={[{ required: true, message: "Please upload proof of work" }]}
          >
            <Upload
              beforeUpload={() => false} // Prevent auto upload
              accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
              maxCount={1}
            >
              <Button icon={<UploadOutlined />}>Click to upload</Button>
            </Upload>
          </Form.Item>

          <Form.Item>
            <Space>
              <Button
                type="primary"
                htmlType="submit"
                loading={loading}
                icon={<FileDoneOutlined />}
              >
                Submit Work
              </Button>
              <Button onClick={() => setSubmitWorkVisible(false)}>
                Cancel
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>

      {/* Submit Payment Modal */}
      <Modal
        title="Submit Payment Proof"
        open={paymentVisible}
        onCancel={() => setPaymentVisible(false)}
        footer={null}
      >
        <Form
          form={paymentForm}
          layout="vertical"
          onFinish={handleSubmitPayment}
        >
          <Form.Item
            name="proof_of_payment"
            label="Proof of Payment"
            valuePropName="fileList"
            getValueFromEvent={normFile}
            rules={[
              { required: true, message: "Please upload proof of payment" },
            ]}
          >
            <Upload
              beforeUpload={() => false}
              accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
              maxCount={1}
            >
              <Button icon={<UploadOutlined />}>Click to upload</Button>
            </Upload>
          </Form.Item>

          <Form.Item>
            <Space>
              <Button
                type="primary"
                htmlType="submit"
                loading={loading}
                icon={<DollarOutlined />}
              >
                Submit Payment
              </Button>
              <Button onClick={() => setPaymentVisible(false)}>Cancel</Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>

      {/* Accept Work Confirmation Modal */}
      <Modal
        title="Accept Work"
        open={acceptWorkVisible}
        onOk={handleAcceptWork}
        onCancel={() => setAcceptWorkVisible(false)}
        confirmLoading={loading}
        okText="Accept Work"
        cancelText="Cancel"
      >
        <p>
          Are you sure you want to accept this work? This will mark the contract
          as terminated.
        </p>
      </Modal>

      {/* Cancel Contract Modal */}
      <Modal
        title="Cancel Contract"
        open={cancelVisible}
        onCancel={() => setCancelVisible(false)}
        footer={null}
      >
        <Form
          form={cancelForm}
          layout="vertical"
          onFinish={handleCancelContract}
        >
          <Form.Item
            name="termination_reason"
            label="Cancellation Reason"
            rules={[
              {
                required: true,
                message: "Please provide a cancellation reason",
              },
            ]}
          >
            <TextArea
              rows={4}
              placeholder="Please explain why you are cancelling this contract..."
            />
          </Form.Item>

          <Form.Item>
            <Space>
              <Button
                danger
                htmlType="submit"
                loading={loading}
                icon={<CloseOutlined />}
              >
                Cancel Contract
              </Button>
              <Button onClick={() => setCancelVisible(false)}>Go Back</Button>
            </Space>
          </Form.Item>
        </Form>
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
    </Card>
  );
};

export default DetailsContractSide;
