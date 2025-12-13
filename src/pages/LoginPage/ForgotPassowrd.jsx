import { useState } from "react";
import { MailOutlined } from "@ant-design/icons";
import { Button, Form, Input, Modal, message, Spin } from "antd";
import { axiosInstanceAuth } from "../../store/axiosConfig";

const ForgotPassowrd = () => {
  const [forgotPasswordModalVisible, setForgotPasswordModalVisible] =
    useState(false);
  const [loading, setLoading] = useState(false); // Loading state
  const [forgotPasswordForm] = Form.useForm();

  const handleForgotPassword = () => {
    setForgotPasswordModalVisible(true);
  };

  const handleForgotPasswordSubmit = async (values) => {
    setLoading(true); // Start loading
    try {
      const response = await axiosInstanceAuth.post("/request_password/", {
        email: values.email,
      });

      // Show success message
      message.success("Password reset link has been sent to your email!");

      // Close modal and reset form
      setForgotPasswordModalVisible(false);
      forgotPasswordForm.resetFields();
    } catch (error) {
      console.error(error);

      // Handle errors
      if (error.response?.data?.detail) {
        message.error(error.response.data.detail);
      } else {
        message.error("Failed to send password reset link.");
      }
    } finally {
      setLoading(false); // Stop loading
    }
  };

  const handleCancelForgotPassword = () => {
    setForgotPasswordModalVisible(false);
    forgotPasswordForm.resetFields();
  };

  return (
    <>
      <button
        type="button"
        onClick={handleForgotPassword}
        className="text-primary hover:underline text-sm font-medium cursor-pointer"
      >
        Forgot password?
      </button>

      {forgotPasswordModalVisible && (
        <Modal
          title="Password Reset"
          open={forgotPasswordModalVisible}
          onCancel={handleCancelForgotPassword}
          footer={null}
        >
          <Form
            form={forgotPasswordForm}
            layout="vertical"
            onFinish={handleForgotPasswordSubmit}
          >
            <p className="mb-4">
              Please enter your email address. We will send you a link to reset
              your password.
            </p>

            <Form.Item
              name="email"
              label="Email Address"
              rules={[
                {
                  required: true,
                  message: "Please enter your email address!",
                },
                {
                  type: "email",
                  message: "Please enter a valid email!",
                },
              ]}
            >
              <Input
                prefix={<MailOutlined className="text-gray-400" />}
                placeholder="your@email.com"
                size="large"
                disabled={loading} // Disable input while loading
              />
            </Form.Item>

            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                size="large"
                block
                disabled={loading} // Disable button while loading
              >
                {loading ? <Spin /> : "Send Reset Link"}
              </Button>
            </Form.Item>
          </Form>
        </Modal>
      )}
    </>
  );
};

export default ForgotPassowrd;
