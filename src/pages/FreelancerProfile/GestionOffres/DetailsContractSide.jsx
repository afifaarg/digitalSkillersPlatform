import React, { useEffect, useState } from "react";
import {
  Card,
  Avatar,
  Button,
  Divider,
  Alert,
  Modal,
  Select,
  Input,
  message,
} from "antd";
import {
  DollarOutlined,
  FileTextOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  UserOutlined,
  CloseCircleFilled,
  CalendarOutlined,
  FileDoneOutlined,
  PauseCircleOutlined,
  CheckCircleFilled,
  ExclamationCircleOutlined,
} from "@ant-design/icons";
import { useNavigate, useParams } from "react-router-dom";
import dayjs from "dayjs";
import useToken from "../../../customHooks/useToken";

const { TextArea } = Input;
const { Option } = Select;

const DetailsContractSide = ({ contract, handleCreateInvoice }) => {
  const [isCancelModalVisible, setIsCancelModalVisible] = useState(false);
  const [cancelReasons, setCancelReasons] = useState([]);
  const [additionalNotes, setAdditionalNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { getUserRole } = useToken();
  const userRole = getUserRole();
  const isFreelancer = userRole.toLowerCase() === "freelancer";
  const isEmployer = userRole.toLowerCase() === "employer";
  // Predefined cancellation reasons
  const cancellationReasons = [
    "Client/Freelanceer is unresponsive",
    "Project scope changed significantly",
    "Budget issues",
    "Timeline not feasible",
    "Technical requirements unclear",
    "Found a better opportunity",
    "Personal reasons",
    "Client expectations unrealistic",
    "Communication problems",
    "Other (please specify in notes)",
  ];

  const showCancelModal = () => {
    setIsCancelModalVisible(true);
  };

  const handleCancelModalClose = () => {
    setIsCancelModalVisible(false);
    setCancelReasons([]);
    setAdditionalNotes("");
  };

  const handleCancelContract = async () => {
    if (cancelReasons.length === 0) {
      message.warning("Please select at least one reason for cancellation.");
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call to cancel contract
      console.log("Cancellation details:", {
        contractId: contract.id,
        reasons: cancelReasons,
        additionalNotes: additionalNotes,
        timestamp: new Date().toISOString(),
      });

      // TODO: Replace with actual API call
      // await cancelContractAPI(contract.id, cancelReasons, additionalNotes);

      message.success("Contract cancellation request submitted successfully.");

      // Show warning if user has multiple cancellations
      if (Math.random() > 0.7) {
        // Simulate condition for frequent cancellations
        Modal.warning({
          title: "Frequent Cancellation Notice",
          content: (
            <div>
              <p>We noticed you have cancelled multiple contracts recently.</p>
              <p>
                Frequent cancellations may affect your reputation on
                DigitalSkillers.
              </p>
              <p>
                Please ensure you carefully review contracts before accepting
                them.
              </p>
            </div>
          ),
        });
      }

      handleCancelModalClose();
    } catch (error) {
      message.error("Failed to cancel contract. Please try again.");
      console.error("Cancellation error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full lg:w-80 flex flex-col gap-4">
      {/* Client Information */}
      <Card className="shadow-sm">
        <div className="flex items-center mb-4">
          <Avatar size={48} icon={<UserOutlined />} />
          <div className="ml-3">
            <h4 className="font-semibold text-gray-900">
              {contract.employer_username}
            </h4>
            <p className="text-gray-600 text-sm">Client</p>
          </div>
        </div>

        <div className="space-y-3 text-sm">
          <div className="flex items-center text-gray-600">
            <CalendarOutlined className="mr-2" />
            <span>
              Started{" "}
              {contract.start_date
                ? dayjs(contract.start_date).format("MMM D, YYYY")
                : "Not started"}
            </span>
          </div>
          <div className="flex items-center text-gray-600">
            <FileDoneOutlined className="mr-2" />
            <span>Status: {contract.status_display}</span>
          </div>
        </div>

        <Divider className="my-4" />

        <h4 className="font-semibold mb-3 text-gray-900">Contract Details</h4>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between py-1 border-b">
            <span className="text-gray-600">Type:</span>
            <span className="font-medium">{contract.payment_type_display}</span>
          </div>
          {contract.hourly_rate && (
            <div className="flex justify-between py-1 border-b">
              <span className="text-gray-600">Rate:</span>
              <span className="font-medium">${contract.hourly_rate}/hr</span>
            </div>
          )}
          {contract.estimated_hours && (
            <div className="flex justify-between py-1 border-b">
              <span className="text-gray-600">Est. Hours:</span>
              <span className="font-medium">{contract.estimated_hours}</span>
            </div>
          )}
        </div>
      </Card>

      {/* Actions */}
      <Card title="Actions" className="shadow-sm">
        {contract.status === "under_review" && (
          <Alert
            message="Contract Under Review"
            description="Waiting for client to review and accept the contract."
            type="info"
            showIcon
            icon={<ClockCircleOutlined />}
          />
        )}

        {contract.status === "active" && (
          <div className="flex flex-col space-y-3">
            {isFreelancer && (
              <Button
                icon={<DollarOutlined />}
                onClick={handleCreateInvoice}
                block
              >
                Create Invoice
              </Button>
            )}

            <Button
              icon={<CloseCircleFilled />}
              onClick={showCancelModal}
              block
              danger
            >
              Cancel Contract
            </Button>
          </div>
        )}

        {contract.status === "inprogress" && (
          <div className="flex flex-col space-y-3">
            {/* <Button
              icon={<DollarOutlined />}
              onClick={handleCreateInvoice}
              type="primary"
              block
            >
              Create Invoice
            </Button> */}
            {isFreelancer && (
              <Button icon={<FileTextOutlined />} type="dashed" block>
                Submit Work
              </Button>
            )}
            {isEmployer && (
              <>
                <Button
                  icon={<CheckCircleOutlined />}
                  block
                  className="bg-green-500 text-white border-green-500 hover:bg-green-600 hover:border-green-600"
                >
                  Mark as Complete
                </Button>
              </>
            )}
            <Button
              icon={<PauseCircleOutlined />}
              onClick={showCancelModal}
              block
              danger
            >
              Cancel Contract
            </Button>
          </div>
        )}

        {contract.status === "completed" && (
          <Alert
            message="Contract Completed"
            description="All work has been delivered and approved."
            type="success"
            showIcon
            icon={<CheckCircleFilled />}
          />
        )}

        {(contract.status === "rejected" ||
          contract.status === "terminated") && (
          <Alert
            message={
              contract.status === "rejected"
                ? "Contract Rejected"
                : "Contract Terminated"
            }
            description={
              contract.status === "rejected"
                ? "This contract offer was rejected by the client."
                : "This contract has been terminated."
            }
            type="error"
            showIcon
          />
        )}
      </Card>

      {/* Cancel Contract Modal */}
      <Modal
        title={
          <div className="flex items-center">
            <ExclamationCircleOutlined className="text-red-500 mr-2" />
            <span>Cancel Contract</span>
          </div>
        }
        open={isCancelModalVisible}
        onCancel={handleCancelModalClose}
        footer={[
          <Button key="back" onClick={handleCancelModalClose}>
            Go Back
          </Button>,
          <Button
            key="submit"
            type="primary"
            danger
            loading={isSubmitting}
            onClick={handleCancelContract}
            disabled={cancelReasons.length === 0}
          >
            Confirm Cancellation
          </Button>,
        ]}
        width={600}
      >
        <div className="space-y-4">
          <Alert
            message="Important Notice"
            description="Frequent contract cancellations may affect your reputation on DigitalSkillers and could lead to account review. Please provide genuine reasons for cancellation."
            type="warning"
            showIcon
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Why are you cancelling this contract? (Select all that apply) *
            </label>
            <Select
              mode="multiple"
              placeholder="Select reasons for cancellation"
              value={cancelReasons}
              onChange={setCancelReasons}
              style={{ width: "100%" }}
              size="large"
            >
              {cancellationReasons.map((reason, index) => (
                <Option key={index} value={reason}>
                  {reason}
                </Option>
              ))}
            </Select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Additional Notes (Optional)
            </label>
            <TextArea
              rows={4}
              placeholder="Please provide any additional details about why you're cancelling this contract..."
              value={additionalNotes}
              onChange={(e) => setAdditionalNotes(e.target.value)}
              maxLength={500}
              showCount
            />
          </div>

          <div className="bg-gray-50 p-3 rounded border">
            <h4 className="font-semibold text-sm mb-2">
              Before cancelling, consider:
            </h4>
            <ul className="text-xs text-gray-600 list-disc pl-4 space-y-1">
              <li>Discussing issues with the client first</li>
              <li>Requesting contract modification instead of cancellation</li>
              <li>The impact on your completion rate and reputation</li>
              <li>Potential penalties for frequent cancellations</li>
            </ul>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default DetailsContractSide;
