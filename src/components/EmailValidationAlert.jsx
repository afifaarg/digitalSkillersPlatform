import React, { useState, useEffect } from "react";
import { Alert, Button, Spin } from "antd";
import { ExclamationCircleOutlined, LoadingOutlined } from "@ant-design/icons";
import { axiosInstanceAuth } from "../store/axiosConfig";

const EmailValidationAlert = () => {
  const [loading, setLoading] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [apiMessage, setApiMessage] = useState("");

  useEffect(() => {
    const checkEmailStatus = () => {
      try {
        const token = localStorage.getItem("accessToken");
        const tokenData = JSON.parse(atob(token.split(".")[1]));
        console.log(tokenData);
        if (tokenData?.email_valid === false) {
          setShowAlert(true);
        }
      } catch (error) {
        console.error("Error checking email status:", error);
      }
    };

    checkEmailStatus();
  }, []);

  const handleResendVerification = async () => {
    setLoading(true);
    setApiMessage("");

    try {
      const response = await axiosInstanceAuth.post(
        "/send_email_verification/"
      );

      if (response.status === 200) {
        setApiMessage("✅ Verification email sent successfully!");
        setTimeout(() => setShowAlert(false), 3000);
      }
    } catch (error) {
      setApiMessage(
        error.response?.data?.detail || "❌ Failed to send verification email."
      );
    } finally {
      setLoading(false);
    }
  };

  if (!showAlert) return null;

  return (
    <div className="p-4">
      <Alert
        message={
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <ExclamationCircleOutlined className="text-red-500" />
              <span className="font-bold">Email Verification Required</span>
            </div>

            <p className="text-gray-700">
              Your email address is not verified. Please verify your email to
              continue.
            </p>

            {apiMessage && (
              <div
                className={`text-sm p-2 rounded ${
                  apiMessage.includes("✅")
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}>
                {apiMessage}
              </div>
            )}

            <Button
              type="primary"
              danger
              onClick={handleResendVerification}
              loading={loading}
              className="w-full sm:w-auto"
              size="large">
              {loading ? "Sending..." : "Resend Verification Email"}
            </Button>
          </div>
        }
        type="error"
        showIcon={false}
        className="bg-red-50 border-red-200 rounded-lg"
      />
    </div>
  );
};

export default EmailValidationAlert;
