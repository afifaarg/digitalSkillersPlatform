import React, { useState } from "react";
import {
  Modal,
  Card,
  Button,
  Typography,
  Alert,
  Spin,
  Steps,
  Divider,
  Space,
  Tag,
  Checkbox,
  Form,
  message,
} from "antd";
import {
  FileTextOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  UserOutlined,
  CalendarOutlined,
  SignatureOutlined,
  LockOutlined,
} from "@ant-design/icons";
import { useDispatch } from "react-redux";
import axios from "axios";
import dayjs from "dayjs";
import { axiosInstance } from "../../../store/axiosConfig";
import useToken from "../../../customHooks/useToken";

const { Title, Text, Paragraph } = Typography;
const { Step } = Steps;

const NDASignatureVerification = ({ contract, onSignSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const dispatch = useDispatch();

  const { getUserRole } = useToken();
  const userRole = getUserRole();
  const isEmployer = userRole.toLowerCase() === "employer";
  const isFreelancer = userRole.toLowerCase() === "freelancer";

  const needsToSign = () => {
    if (!contract) return false;

    if (isFreelancer) {
      return !contract.contract_nda_signed_by_freelancer;
    } else if (isEmployer) {
      return !contract.contract_nda_signed_by_employer;
    }
    return false;
  };

  const isFullySigned = () => {
    return (
      contract?.contract_nda_signed_by_employer &&
      contract?.contract_nda_signed_by_freelancer
    );
  };

  // Check if the other party has signed
  const otherPartyHasSigned = () => {
    if (isFreelancer) {
      return contract?.contract_nda_signed_by_employer;
    } else if (isEmployer) {
      return contract?.contract_nda_signed_by_freelancer;
    }
    return false;
  };

  const handleSignNDA = async () => {
    if (!acceptedTerms) {
      message.error("You must accept the terms and conditions to proceed");
      return;
    }

    setLoading(true);
    try {
      const response = await axiosInstance.post(
        `/work-contracts/${contract.id}/sign-nda/`,
        {
          action: "sign_nda",
          signed_by: userRole,
          signed_at: new Date().toISOString(),
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response.status === 200) {
        message.success("NDA signed successfully!");

        // Check if we need to refresh the contract data
        if (onSignSuccess) {
          window.location.reload();
        }

        // If this was the last signature needed, close the modal after delay
        const nowSignedByMe = true;
        const otherSigned = otherPartyHasSigned();

        if (nowSignedByMe && otherSigned) {
          setTimeout(() => {
            message.info(
              "NDA fully signed by both parties. Contract unlocked!"
            );
          }, 1500);
        }
      }
    } catch (error) {
      console.error("Error signing NDA:", error);
      message.error(
        error.response?.data?.message || "Failed to sign NDA. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const getSignatureStatus = () => {
    const steps = [
      {
        title: "Employer Signature",
        description: "Client must sign the NDA",
        status: contract?.contract_nda_signed_by_employer ? "finish" : "wait",
        icon: contract?.contract_nda_signed_by_employer ? (
          <CheckCircleOutlined />
        ) : (
          <UserOutlined />
        ),
        date: contract?.contract_nda_date_signed_by_employer,
      },
      {
        title: "Freelancer Signature",
        description: "You must sign the NDA",
        status: contract?.contract_nda_signed_by_freelancer ? "finish" : "wait",
        icon: contract?.contract_nda_signed_by_freelancer ? (
          <CheckCircleOutlined />
        ) : (
          <UserOutlined />
        ),
        date: contract?.contract_nda_date_signed_by_freelancer,
      },
      {
        title: "Contract Access",
        description: "Unlock contract details",
        status: isFullySigned() ? "finish" : "wait",
        icon: isFullySigned() ? <CheckCircleOutlined /> : <LockOutlined />,
      },
    ];

    // Highlight current user's step if not signed
    if (!isFullySigned()) {
      if (isFreelancer && !contract?.contract_nda_signed_by_freelancer) {
        steps[1].status = "process";
      } else if (isEmployer && !contract?.contract_nda_signed_by_employer) {
        steps[0].status = "process";
      } else if (!otherPartyHasSigned()) {
        // Waiting for other party
        steps[isFreelancer ? 0 : 1].status = "process";
      }
    }

    return steps;
  };

  const renderNDAContent = () => (
    <Card className="mb-4">
      <Title level={4} className="mb-4">
        <FileTextOutlined className="mr-2" />
        Non-Disclosure Agreement
      </Title>
      <div className="max-h-64 overflow-y-auto mb-6 p-4 border rounded">
        <Paragraph strong>1. Confidential Information</Paragraph>
        <Paragraph>
          All information, materials, and data shared between parties shall be
          considered confidential and shall not be disclosed to any third party
          without prior written consent.
        </Paragraph>

        <Paragraph strong>2. Obligations</Paragraph>
        <Paragraph>
          Both parties agree to use the confidential information solely for the
          purpose of this project and to take all reasonable precautions to
          prevent unauthorized disclosure.
        </Paragraph>

        <Paragraph strong>3. Duration</Paragraph>
        <Paragraph>
          This agreement shall remain in effect for 2 years from the date of
          signing or until the confidential information is no longer considered
          confidential.
        </Paragraph>

        <Paragraph strong>4. Return of Information</Paragraph>
        <Paragraph>
          Upon termination of this agreement, all confidential information shall
          be returned or destroyed at the disclosing party's request.
        </Paragraph>

        <Paragraph strong>5. Governing Law</Paragraph>
        <Paragraph>
          This agreement shall be governed by and construed in accordance with
          the laws of the jurisdiction specified in the main contract.
        </Paragraph>
      </div>

      <Divider />

      <Form form={form} layout="vertical">
        <Form.Item>
          <Checkbox
            checked={acceptedTerms}
            onChange={(e) => setAcceptedTerms(e.target.checked)}
          >
            I have read, understood, and agree to be bound by the terms of this
            Non-Disclosure Agreement. I understand that by signing this
            agreement, I am legally bound to maintain the confidentiality of all
            information disclosed during this project.
          </Checkbox>
        </Form.Item>
      </Form>

      <Space direction="vertical" size="middle" className="w-full mt-4">
        <div className="flex justify-between items-center">
          <div>
            <Text type="secondary">Signing as: </Text>
            <Tag color={isFreelancer ? "blue" : "green"}>
              {isFreelancer ? "Freelancer" : "Employer"}
            </Tag>
          </div>
          <div>
            <Text type="secondary">Date: </Text>
            <Tag icon={<CalendarOutlined />}>
              {dayjs().format("MMM D, YYYY")}
            </Tag>
          </div>
        </div>

        <Button
          type="primary"
          size="large"
          loading={loading}
          onClick={handleSignNDA}
          disabled={!acceptedTerms}
          icon={<SignatureOutlined />}
          block
        >
          Sign NDA Electronically
        </Button>

        <Text type="secondary" className="text-center block">
          By clicking "Sign NDA Electronically", you are creating a legally
          binding digital signature.
        </Text>
      </Space>
    </Card>
  );

  const renderWaitingForOtherParty = () => (
    <Card className="text-center">
      <CheckCircleOutlined style={{ fontSize: "48px", color: "#52c41a" }} />
      <Title level={3} className="mt-4">
        NDA Signed Successfully!
      </Title>
      <Paragraph>
        You have successfully signed the NDA. We're now waiting for the
        {isFreelancer ? " employer" : " freelancer"} to sign.
      </Paragraph>
      <Paragraph type="secondary">
        You'll be able to access the full contract details once both parties
        have signed the NDA.
      </Paragraph>
      <Spin className="mt-4" />
    </Card>
  );

  return (
    <Modal
      title={
        <Space>
          <LockOutlined />
          <span>Non-Disclosure Agreement Required</span>
        </Space>
      }
      open={needsToSign() || !isFullySigned()}
      closable={false}
      maskClosable={false}
      footer={null}
      width={800}
      centered
    >
      <div className="mb-6">
        <Steps
          items={getSignatureStatus()}
          current={isFullySigned() ? 2 : needsToSign() ? 1 : 0}
        />
      </div>

      {needsToSign()
        ? renderNDAContent()
        : !isFullySigned()
        ? renderWaitingForOtherParty()
        : null}

      {!needsToSign() && !isFullySigned() && (
        <Alert
          type="info"
          message="Waiting for signatures"
          description={
            <div>
              <p>
                The contract details will remain locked until both parties have
                signed the NDA.
              </p>
              {otherPartyHasSigned() && (
                <p className="mt-2">
                  <CheckCircleOutlined className="text-green-500 mr-2" />
                  The {isFreelancer ? "employer" : "freelancer"} has already
                  signed.
                </p>
              )}
            </div>
          }
        />
      )}
    </Modal>
  );
};

export default NDASignatureVerification;
