import React, { useEffect, useState } from "react";
import {
  Card,
  Button,
  Divider,
  Tag,
  Modal,
  message,
  Row,
  Col,
  Spin,
  Form,
  Input,
  Alert,
} from "antd";
import {
  CheckOutlined,
  CrownOutlined,
  RocketOutlined,
  StarOutlined,
  WhatsAppOutlined,
  CreditCardOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { selectListeSubscriptionPlans } from "../../../store/features/gestionUtilisateurs/gestionUsersSlice";
import {
  getListeSubscriptionPlansAsync,
  subscribeToPlanAsync,
} from "../../../store/features/gestionUtilisateurs/gestionUsersThunkAction";

const PricingPage = () => {
  const primaryColor = "#004792";
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [currentUserPlan, setCurrentUserPlan] = useState(null);
  const [proofFile, setProofFile] = useState(null);
  const [customQuoteModalVisible, setCustomQuoteModalVisible] = useState(false);
  const [stripeModalVisible, setStripeModalVisible] = useState(false);
  const [paymentProcessing, setPaymentProcessing] = useState(false);
  const [paymentResult, setPaymentResult] = useState(null);
  const [paymentForm] = Form.useForm();

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    loading,
    isError,
    data: subscriptionPlans,
  } = useSelector(selectListeSubscriptionPlans);

  useEffect(() => {
    dispatch(getListeSubscriptionPlansAsync());
    getCurrentUserPlanFromToken();
  }, []);

  // Function to get current user plan from token
  const getCurrentUserPlanFromToken = () => {
    try {
      const token =
        localStorage.getItem("authToken") ||
        sessionStorage.getItem("authToken");

      if (token) {
        const payload = JSON.parse(atob(token.split(".")[1]));
        const userPlan = payload.subscriptionPlan || payload.plan || null;

        if (userPlan) {
          setCurrentUserPlan(userPlan);
        }
      }
    } catch (error) {
      console.error("Error decoding token:", error);
      try {
        const userProfile = localStorage.getItem("userProfile");
        if (userProfile) {
          const profile = JSON.parse(userProfile);
          setCurrentUserPlan(profile.subscriptionPlan || null);
        }
      } catch (fallbackError) {
        console.error("Error getting user profile:", fallbackError);
      }
    }
  };

  // Map API plan to display features
  const mapPlanToDisplayFeatures = (plan) => {
    const features = [];

    // Job posting features
    if (plan.UnlimitedOffreDeposit) {
      features.push("Unlimited job postings");
    } else if (plan.NbrOffreDeposit > 0) {
      features.push(`${plan.NbrOffreDeposit} job postings included`);
    }

    // Profile matching features
    if (plan.UnlimitedProfileMatched) {
      features.push("Unlimited profile matching");
    } else if (plan.NbrProfileMatched > 0) {
      features.push(`${plan.NbrProfileMatched} matched profiles included`);
    }

    // Freelance database features
    if (plan.UnlimitedFreelanceDatabase) {
      features.push("Full access to freelance database");
    } else if (plan.NbrFreelanceDatabase > 0) {
      features.push(`Access to ${plan.NbrFreelanceDatabase} freelances`);
    }

    // Applicant features
    if (plan.UnlimitedPostulant) {
      features.push("Unlimited applicants");
    } else if (plan.NbrPostulant > 0) {
      features.push(`${plan.NbrPostulant} applicants included`);
    }

    // Additional features
    if (plan.assistanceRH) {
      features.push("Dedicated HR assistance");
    }

    // Duration
    features.push(`Duration: ${plan.duration_days} days`);

    return features;
  };

  // Get plan icon based on plan name or properties
  const getPlanIcon = (plan) => {
    const planName = plan.name_plan.toLowerCase();

    if (planName.includes("essentiel") || planName.includes("basic")) {
      return <StarOutlined style={{ fontSize: "24px", color: primaryColor }} />;
    } else if (planName.includes("pro") || planName.includes("advanced")) {
      return (
        <RocketOutlined style={{ fontSize: "24px", color: primaryColor }} />
      );
    } else if (planName.includes("elite") || planName.includes("premium")) {
      return (
        <CrownOutlined style={{ fontSize: "24px", color: primaryColor }} />
      );
    } else {
      return <StarOutlined style={{ fontSize: "24px", color: primaryColor }} />;
    }
  };

  // Format price display
  const formatPrice = (plan) => {
    if (plan?.priceSurDevis) {
      return "Custom quote";
    }
    return `${parseFloat(plan?.price).toLocaleString("en-US")} ${
      plan?.currency
    }/month`;
  };

  // Get plan description
  const getPlanDescription = (plan) => {
    const unlimitedFeatures = [];

    if (plan.UnlimitedOffreDeposit)
      unlimitedFeatures.push("unlimited job postings");
    if (plan.UnlimitedProfileMatched)
      unlimitedFeatures.push("unlimited matching");
    if (plan.UnlimitedFreelanceDatabase)
      unlimitedFeatures.push("full freelance database");
    if (plan.UnlimitedPostulant) unlimitedFeatures.push("unlimited applicants");

    if (unlimitedFeatures.length > 0) {
      return `Complete package with ${unlimitedFeatures.join(", ")}`;
    }

    return "Plan tailored to your recruitment needs";
  };

  const handleChoosePlan = (plan) => {
    // Check if user is already on this plan
    if (currentUserPlan && currentUserPlan.id === plan.id) {
      message.info(`You are already subscribed to ${plan.name_plan}`);
      return;
    }

    // Check if user is trying to downgrade
    if (currentUserPlan && isDowngrade(currentUserPlan, plan)) {
      Modal.confirm({
        title: "Plan Change Confirmation",
        content: `You are currently on ${currentUserPlan.name_plan}. Are you sure you want to switch to ${plan.name_plan}? This action may reduce some features.`,
        okText: "Confirm",
        cancelText: "Cancel",
        onOk: () => setSelectedPlan(plan),
      });
    } else {
      setSelectedPlan(plan);
    }
  };

  // Helper function to check if it's a downgrade
  const isDowngrade = (currentPlan, newPlan) => {
    return parseFloat(newPlan.price) < parseFloat(currentPlan.price);
  };

  const handlePaymentProofUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const validTypes = [
        "image/jpeg",
        "image/png",
        "image/jpg",
        "application/pdf",
      ];
      const maxSize = 5 * 1024 * 1024;

      if (!validTypes.includes(file.type)) {
        message.error("Please upload an image file (JPEG, PNG, JPG) or PDF");
        return;
      }

      if (file.size > maxSize) {
        message.error("File is too large. Maximum size: 5MB");
        return;
      }

      setProofFile(file);
      message.success("Proof file uploaded successfully");
    }
  };

  const handleStripePayment = () => {
    setStripeModalVisible(true);
    setPaymentResult(null);
  };

  const handleSubmitStripePayment = async (values) => {
    setPaymentProcessing(true);

    try {
      // Calculate start and end dates
      const startDate = new Date().toISOString();
      const endDate = new Date();
      endDate.setDate(endDate.getDate() + selectedPlan.duration_days);

      const subscriptionPayload = {
        employer: null, // Will be set from token/user context in the backend
        plan: selectedPlan.id,
        start_date: startDate,
        end_date: endDate.toISOString(),
        is_active: false, // Will be activated after successful payment
        // payment_method: "stripe",
        // card_last4: values.cardNumber.slice(-4),
      };

      // Dispatch subscription action
      const result = dispatch(subscribeToPlanAsync(subscriptionPayload));

      setPaymentProcessing(false);

      if (result && result.meta && result.meta.requestStatus === "fulfilled") {
        setPaymentResult({
          type: "success",
          title: "Payment Successful!",
          message: `You have successfully subscribed to ${selectedPlan.name_plan}. Your subscription will be activated shortly.`,
        });

        // Update user plan in local state
        setCurrentUserPlan(selectedPlan);
        updateUserPlanInStorage(selectedPlan);

        // Close modals after delay
        setTimeout(() => {
          setStripeModalVisible(false);
          setSelectedPlan(null);
          message.success(
            `Congratulations! You are now subscribed to ${selectedPlan.name_plan}`
          );
          navigate("/employer/dashboard");
        }, 3000);
      } else {
        throw new Error("Subscription failed");
      }
    } catch (error) {
      setPaymentProcessing(false);
      setPaymentResult({
        type: "error",
        title: "Payment Failed",
        message:
          "There was an error processing your payment. Please try again or contact support.",
      });
      console.error("Payment submission error:", error);
    }
  };

  const handleSubmitPayment = async () => {
    if (!proofFile) {
      message.warning("Please upload payment proof");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("paymentProof", proofFile);
      formData.append("planId", selectedPlan.id);
      formData.append("planName", selectedPlan.name_plan);
      formData.append("amount", selectedPlan.price);

      message.success("Your payment is being verified");

      // Update user plan in local state
      setCurrentUserPlan(selectedPlan);
      updateUserPlanInStorage(selectedPlan);

      setSelectedPlan(null);
      setProofFile(null);

      setTimeout(() => {
        message.success(
          `Congratulations! You are now subscribed to ${selectedPlan.name_plan}`
        );
        navigate("/employer/dashboard");
      }, 2000);
    } catch (error) {
      message.error("Error submitting payment");
      console.error("Payment submission error:", error);
    }
  };

  const updateUserPlanInStorage = (newPlan) => {
    try {
      const userProfile = localStorage.getItem("userProfile");
      if (userProfile) {
        const profile = JSON.parse(userProfile);
        profile.subscriptionPlan = newPlan;
        localStorage.setItem("userProfile", JSON.stringify(profile));
      }
    } catch (error) {
      console.error("Error updating user plan in storage:", error);
    }
  };

  const handleWhatsAppRedirect = () => {
    const phoneNumber = "213123456789";
    const messageText = `Hello, I'm interested in the ${selectedPlan?.name_plan} on your platform. Can you help me with the purchase process?`;
    window.open(
      `https://wa.me/${phoneNumber}?text=${encodeURIComponent(messageText)}`,
      "_blank"
    );
    setSelectedPlan(null);
  };

  const handleCustomQuoteWhatsApp = () => {
    const phoneNumber = "213123456789";
    const messageText = `Hello, I'm interested in a custom quote for your platform. Can you help me?`;
    window.open(
      `https://wa.me/${phoneNumber}?text=${encodeURIComponent(messageText)}`,
      "_blank"
    );
    setCustomQuoteModalVisible(false);
  };

  // Function to get current plan display info
  const getCurrentPlanInfo = () => {
    if (!currentUserPlan) return null;

    return (
      subscriptionPlans?.find((plan) => plan.id === currentUserPlan.id) ||
      currentUserPlan
    );
  };

  const currentPlanInfo = getCurrentPlanInfo();

  return (
    <div className="w-11/12 mx-auto p-6">
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <h1 style={{ fontSize: "36px", fontWeight: "600", color: "#333" }}>
          Choose the Plan That Fits Your Needs
        </h1>
        <p
          style={{
            fontSize: "18px",
            color: "#666",
            maxWidth: "700px",
            margin: "0 auto",
          }}
        >
          Select a plan tailored to your requirements to maximize your
          experience on our matching platform.
        </p>

        {/* Current Plan Display */}
        {currentPlanInfo && (
          <div
            style={{
              marginTop: "20px",
              padding: "15px",
              backgroundColor: "#f0f8ff",
              border: `2px solid ${primaryColor}`,
              borderRadius: "8px",
              display: "inline-block",
            }}
          >
            <h3 style={{ color: primaryColor, margin: 0 }}>
              Your current plan: <strong>{currentPlanInfo.name_plan}</strong>
            </h3>
            {currentPlanInfo.price && !currentPlanInfo.priceSurDevis && (
              <p style={{ margin: "5px 0 0 0", color: "#666" }}>
                {formatPrice(currentPlanInfo)}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Custom Quote Section */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "30px",
          padding: "20px",
          backgroundColor: "#f9f9f9",
          borderRadius: "8px",
        }}
      >
        <p style={{ fontSize: "18px", marginBottom: "10px" }}>
          Want a custom quote?{" "}
          <a
            onClick={() => setCustomQuoteModalVisible(true)}
            style={{ color: primaryColor, cursor: "pointer" }}
          >
            Contact our sales team
          </a>
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="flex items-center justify-center gap-6 flex-wrap">
        <Spin spinning={loading}>
          {isError ? (
            <p style={{ color: "red", textAlign: "center" }}>
              An error occurred while loading pricing plans. Please try again
              later.
            </p>
          ) : (
            subscriptionPlans &&
            subscriptionPlans.length > 0 &&
            subscriptionPlans.map((plan) => {
              const isCurrentPlan =
                currentPlanInfo && currentPlanInfo.id === plan.id;
              const displayFeatures = mapPlanToDisplayFeatures(plan);
              const isCustomQuote = plan.priceSurDevis;

              return (
                <Card hoverable>
                  {isCurrentPlan && (
                    <Tag
                      color="#52c41a"
                      style={{
                        position: "absolute",
                        top: "10px",
                        left: "-30px",
                        transform: "rotate(-45deg)",
                        width: "120px",
                        textAlign: "center",
                        fontWeight: "bold",
                      }}
                    >
                      Current
                    </Tag>
                  )}

                  {plan.featured && !isCurrentPlan && (
                    <Tag
                      color={primaryColor}
                      style={{
                        position: "absolute",
                        top: "10px",
                        right: "-30px",
                        transform: "rotate(45deg)",
                        width: "120px",
                        textAlign: "center",
                        fontWeight: "bold",
                      }}
                    >
                      Recommended
                    </Tag>
                  )}

                  <div style={{ textAlign: "center", marginBottom: "20px" }}>
                    <div style={{ marginBottom: "10px" }}>
                      {getPlanIcon(plan)}
                    </div>
                    <h2
                      style={{
                        fontSize: "24px",
                        fontWeight: "600",
                        color: primaryColor,
                      }}
                    >
                      {plan.name_plan}
                    </h2>
                    <p style={{ color: "#666", marginBottom: "5px" }}>
                      {getPlanDescription(plan)}
                    </p>
                  </div>

                  <div style={{ textAlign: "center", marginBottom: "20px" }}>
                    <div
                      style={{
                        fontSize: "28px",
                        fontWeight: "700",
                        color: "#333",
                      }}
                    >
                      {isCustomQuote ? "Custom Quote" : formatPrice(plan)}
                    </div>
                    {!isCustomQuote && plan.duration_days && (
                      <div
                        style={{
                          fontSize: "16px",
                          color: "#666",
                          marginTop: "5px",
                        }}
                      >
                        Duration: {plan.duration_days} days
                      </div>
                    )}
                  </div>

                  <Divider />

                  <div style={{ flex: 1, marginBottom: "20px" }}>
                    <ul style={{ paddingLeft: "20px" }}>
                      {displayFeatures.map((feature, index) => (
                        <li
                          key={index}
                          style={{
                            marginBottom: "10px",
                            listStyleType: "none",
                            display: "flex",
                            alignItems: "flex-start",
                          }}
                        >
                          <CheckOutlined
                            style={{
                              color: primaryColor,
                              marginRight: "8px",
                              marginTop: "4px",
                            }}
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div style={{ marginTop: "auto" }}>
                    <Button
                      type={isCurrentPlan ? "default" : "primary"}
                      size="large"
                      block
                      style={{
                        backgroundColor: isCurrentPlan
                          ? "#f0f0f0"
                          : primaryColor,
                        borderColor: isCurrentPlan ? "#d9d9d9" : primaryColor,
                        color: isCurrentPlan ? "#000" : "white",
                        height: "45px",
                        fontSize: "16px",
                        fontWeight: "500",
                      }}
                      onClick={() =>
                        isCustomQuote
                          ? setCustomQuoteModalVisible(true)
                          : handleChoosePlan(plan)
                      }
                    >
                      {isCurrentPlan
                        ? "Current Plan"
                        : isCustomQuote
                        ? "Request a Quote"
                        : "Choose This Plan"}
                    </Button>
                  </div>
                </Card>
              );
            })
          )}
        </Spin>
      </div>

      {/* Payment Modal */}
      <Modal
        title={`Purchase ${selectedPlan?.name_plan}`}
        open={!!selectedPlan}
        onCancel={() => setSelectedPlan(null)}
        footer={null}
        width={600}
      >
        {selectedPlan && (
          <div>
            {currentUserPlan && (
              <div
                style={{
                  marginBottom: "16px",
                  padding: "12px",
                  backgroundColor: "#fff7e6",
                  border: "1px solid #ffd591",
                  borderRadius: "6px",
                }}
              >
                <strong>Plan Change:</strong> You are switching from{" "}
                <strong>{currentUserPlan.name_plan}</strong> to{" "}
                <strong>{selectedPlan.name_plan}</strong>
              </div>
            )}

            <div style={{ marginBottom: "24px" }}>
              <h4 style={{ marginBottom: "12px", color: primaryColor }}>
                Choose Payment Method
              </h4>
              <p>Select how you would like to pay for your subscription:</p>

              <div style={{ display: "flex", gap: "16px", marginTop: "16px" }}>
                <Button
                  type="primary"
                  icon={<CreditCardOutlined />}
                  size="large"
                  onClick={handleStripePayment}
                  style={{
                    flex: 1,
                    backgroundColor: "#635bff",
                    borderColor: "#635bff",
                  }}
                >
                  Pay with Stripe
                </Button>

                <Button
                  icon={<WhatsAppOutlined />}
                  size="large"
                  onClick={handleWhatsAppRedirect}
                  style={{
                    flex: 1,
                    backgroundColor: "#25D366",
                    color: "white",
                    borderColor: "#25D366",
                  }}
                >
                  Contact Support
                </Button>
              </div>
            </div>

            <Divider>Or</Divider>

            <div>
              <h4 style={{ marginBottom: "12px", color: primaryColor }}>
                Bank Transfer
              </h4>
              <div style={{ marginBottom: "8px" }}>
                <strong>Amount:</strong> {formatPrice(selectedPlan)}
              </div>
              <div style={{ marginBottom: "8px" }}>
                <strong>Duration:</strong> {selectedPlan.duration_days} days
              </div>
              <div style={{ marginBottom: "8px" }}>
                <strong>Account Holder:</strong> YOUR COMPANY NAME
              </div>
              <div style={{ marginBottom: "8px" }}>
                <strong>RIB:</strong> XXXX XXXX XXXX XXXX
              </div>
              <div style={{ marginBottom: "16px" }}>
                <strong>Bank:</strong> YOUR BANK
              </div>

              <div>
                <h5 style={{ marginBottom: "12px", color: primaryColor }}>
                  Upload Payment Proof
                </h5>
                <input
                  type="file"
                  accept="image/*,.pdf"
                  onChange={handlePaymentProofUpload}
                  style={{ display: "block", marginBottom: "8px" }}
                />
                {proofFile && (
                  <p style={{ color: "#666", fontSize: "14px" }}>
                    Selected file: {proofFile.name}
                  </p>
                )}
                <p style={{ fontSize: "12px", color: "#999" }}>
                  Accepted formats: JPEG, PNG, PDF (max. 5MB)
                </p>
              </div>

              <Button
                type="default"
                onClick={handleSubmitPayment}
                style={{ marginTop: "16px", width: "100%" }}
                disabled={!proofFile}
              >
                Submit Bank Transfer Proof
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Stripe Payment Modal */}
      <Modal
        title={
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <CreditCardOutlined />
            <span>Secure Payment - {selectedPlan?.name_plan}</span>
          </div>
        }
        open={stripeModalVisible}
        onCancel={() => !paymentProcessing && setStripeModalVisible(false)}
        footer={null}
        width={500}
        closable={!paymentProcessing}
      >
        {paymentResult ? (
          <div style={{ textAlign: "center", padding: "20px" }}>
            <Alert
              message={paymentResult.title}
              description={paymentResult.message}
              type={paymentResult.type}
              showIcon
              style={{ marginBottom: "20px" }}
            />
            {paymentResult.type === "success" && (
              <div style={{ marginTop: "16px" }}>
                <Spin size="large" />
                <p style={{ marginTop: "8px", color: "#666" }}>
                  Redirecting to dashboard...
                </p>
              </div>
            )}
          </div>
        ) : (
          <Form
            form={paymentForm}
            layout="vertical"
            onFinish={handleSubmitStripePayment}
          >
            <div
              style={{
                marginBottom: "16px",
                padding: "12px",
                backgroundColor: "#f5f5f5",
                borderRadius: "6px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "8px",
                }}
              >
                <span>Plan:</span>
                <strong>{selectedPlan?.name_plan}</strong>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "8px",
                }}
              >
                <span>Amount:</span>
                <strong>{formatPrice(selectedPlan)}</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Duration:</span>
                <strong>{selectedPlan?.duration_days} days</strong>
              </div>
            </div>

            <Form.Item
              label="Card Number"
              name="cardNumber"
              rules={[
                { required: true, message: "Please enter your card number" },
                {
                  pattern: /^[0-9]{16}$/,
                  message: "Please enter a valid 16-digit card number",
                },
              ]}
            >
              <Input
                placeholder="1234 5678 9012 3456"
                maxLength={16}
                addonBefore={<CreditCardOutlined />}
              />
            </Form.Item>

            <div style={{ display: "flex", gap: "16px" }}>
              <Form.Item
                label="Expiry Date"
                name="expiryDate"
                rules={[
                  { required: true, message: "Please enter expiry date" },
                  {
                    pattern: /^(0[1-9]|1[0-2])\/([0-9]{2})$/,
                    message: "Format: MM/YY",
                  },
                ]}
                style={{ flex: 1 }}
              >
                <Input placeholder="MM/YY" maxLength={5} />
              </Form.Item>

              <Form.Item
                label="CVV"
                name="cvv"
                rules={[
                  { required: true, message: "Please enter CVV" },
                  { pattern: /^[0-9]{3,4}$/, message: "3 or 4 digits" },
                ]}
                style={{ flex: 1 }}
              >
                <Input placeholder="123" maxLength={4} />
              </Form.Item>
            </div>

            <Form.Item
              label="Cardholder Name"
              name="cardholderName"
              rules={[
                { required: true, message: "Please enter cardholder name" },
              ]}
            >
              <Input placeholder="John Doe" />
            </Form.Item>

            <div style={{ marginTop: "24px" }}>
              <Button
                type="primary"
                htmlType="submit"
                loading={paymentProcessing}
                disabled={paymentProcessing}
                style={{ width: "100%", height: "45px", fontSize: "16px" }}
              >
                {paymentProcessing
                  ? "Processing Payment..."
                  : `Pay ${formatPrice(selectedPlan)}`}
              </Button>

              <div style={{ textAlign: "center", marginTop: "12px" }}>
                <img
                  src="/api/placeholder/200/40"
                  alt="Secure Payment"
                  style={{ height: "24px", opacity: 0.7 }}
                />
                <p
                  style={{ fontSize: "12px", color: "#999", marginTop: "8px" }}
                >
                  Your payment is secure and encrypted
                </p>
              </div>
            </div>
          </Form>
        )}
      </Modal>

      {/* Custom Quote Modal */}
      <Modal
        title="Custom Quote"
        open={customQuoteModalVisible}
        onCancel={() => setCustomQuoteModalVisible(false)}
        footer={[
          <Button key="back" onClick={() => setCustomQuoteModalVisible(false)}>
            Cancel
          </Button>,
          <Button
            key="whatsapp"
            type="primary"
            icon={<WhatsAppOutlined />}
            onClick={handleCustomQuoteWhatsApp}
            style={{ backgroundColor: "#25D366", color: "white" }}
          >
            Contact Sales on WhatsApp
          </Button>,
        ]}
      >
        <div style={{ marginBottom: "16px" }}>
          <p>
            You will be redirected to WhatsApp to discuss your specific needs
            with our sales team.
          </p>
          <p>
            Our team will prepare a custom quote according to your requirements.
          </p>
        </div>
      </Modal>
    </div>
  );
};

export default PricingPage;
