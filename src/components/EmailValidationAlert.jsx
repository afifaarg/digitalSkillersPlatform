import React, { useState, useEffect } from "react";
import { Alert, Button } from "antd";
import { ExclamationCircleOutlined } from "@ant-design/icons";
import { axiosInstanceAuth } from "../store/axiosConfig";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logoutAsync } from "../store/features/gestionUtilisateurs/gestionUsersThunkAction";

const EmailValidationAlert = () => {
  const [loading, setLoading] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    const refreshToken = localStorage.getItem("refreshToken");

    dispatch(
      logoutAsync(refreshToken, () => {
        localStorage.clear();
        navigate("/login");
      })
    );
  };

  useEffect(() => {
    try {
      const token = localStorage.getItem("accessToken");
      if (!token) return;

      const tokenData = JSON.parse(atob(token.split(".")[1]));
      if (tokenData?.email_valid === false) {
        setShowAlert(true);
      }
    } catch (error) {
      console.error("Email status check failed:", error);
    }
  }, []);

  const handleResendVerification = async () => {
    setLoading(true);

    try {
      const response = await axiosInstanceAuth.post(
        "/send_email_verification/"
      );

      if (response.status === 200) {
        // ✅ backend success → logout user
        handleLogout();
      }
    } catch (error) {
      console.error(
        error.response?.data || "Failed to send verification email"
      );
    } finally {
      setLoading(false);
    }
  };

  if (!showAlert) return null;

  return (
    <Alert
      banner
      type="error"
      showIcon={false}
      className="rounded-none"
      message={
        <div className="flex items-center justify-between gap-4 w-full">
          <div className="flex items-center gap-2 text-sm">
            <ExclamationCircleOutlined className="text-red-500" />
            <span>Email not verified. Please verify to continue.</span>
          </div>

          <Button
            danger
            size="small"
            loading={loading}
            onClick={handleResendVerification}
          >
            Resend
          </Button>
        </div>
      }
    />
  );
};

export default EmailValidationAlert;
