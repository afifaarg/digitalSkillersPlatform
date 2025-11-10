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
  Empty,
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
import StripePayment from "./Modals/StripePayment";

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

  const mapPlanToDisplayFeatures = (plan) => {
    const features = [];
    if (plan.UnlimitedOffreDeposit) {
      features.push("Unlimited job postings");
    } else if (plan.NbrOffreDeposit > 0) {
      features.push(`${plan.NbrOffreDeposit} job postings included`);
    }

    if (plan.UnlimitedProfileMatched) {
      features.push("Unlimited profile matching");
    } else if (plan.NbrProfileMatched > 0) {
      features.push(`${plan.NbrProfileMatched} matched profiles included`);
    }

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

  const formatPrice = (plan) => {
    if (plan?.priceSurDevis) {
      return "Custom quote";
    }
    return `${parseFloat(plan?.price).toLocaleString("en-US")} ${
      plan?.currency
    }/month`;
  };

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
    if (currentUserPlan && currentUserPlan.id === plan.id) {
      message.info(`You are already subscribed to ${plan.name_plan}`);
      return;
    }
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

        setCurrentUserPlan(selectedPlan);
        updateUserPlanInStorage(selectedPlan);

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
          }}>
          Select a plan tailored to your requirements to maximize your
          experience on our matching platform.
        </p>
      </div>

      {/* Custom Quote Section */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "30px",
          padding: "20px",
          backgroundColor: "#f9f9f9",
          borderRadius: "8px",
        }}>
        <p style={{ fontSize: "18px", marginBottom: "10px" }}>
          Want a custom quote?{" "}
          <a
            onClick={() => setCustomQuoteModalVisible(true)}
            style={{ color: primaryColor, cursor: "pointer" }}>
            Contact our sales team
          </a>
        </p>
      </div>

      {/* Pricing Cards */}
      <div>
        <Spin spinning={loading}>
          {isError ? (
            <p className="text-center text-red-500">
              Error loading pricing plans. Please try again.
            </p>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {subscriptionPlans?.map((plan) => {
                const isCurrent = currentPlanInfo?.id === plan.id;
                const isCustomQuote = plan.priceSurDevis;
                const features = mapPlanToDisplayFeatures(plan);

                return (
                  <Card
                    key={plan.id}
                    hoverable
                    className={`relative rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 ${
                      isCurrent ? "bg-gray-100" : "bg-white"
                    }`}>
                    {isCurrent && (
                      <Tag
                        color="green"
                        className="absolute top-3 left-3 text-sm font-semibold px-3 py-1 rounded-lg">
                        Current
                      </Tag>
                    )}

                    <div className="text-center mb-6">
                      <div className="mb-4">{getPlanIcon(plan)}</div>
                      <h2 className="text-2xl font-bold text-gray-800">
                        {plan.name_plan}
                      </h2>
                      <p className="text-gray-500 mt-2 text-sm">
                        {isCustomQuote
                          ? "Tailored to your needs"
                          : "Everything you need to hire effectively"}
                      </p>
                      <div className="text-3xl font-extrabold text-gray-800 mt-4">
                        {formatPrice(plan)}
                      </div>
                    </div>

                    <ul className="space-y-3 mb-8">
                      {features.map((feature, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-gray-700 text-sm">
                          <CheckOutlined className="text-blue-600 mt-1" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Button
                      type={isCurrent ? "default" : "primary"}
                      size="large"
                      block
                      style={{
                        backgroundColor: isCurrent ? "#e5e7eb" : primaryColor,
                        borderColor: isCurrent ? "#e5e7eb" : primaryColor,
                        color: isCurrent ? "#000" : "white",
                        height: "45px",
                        borderRadius: "10px",
                      }}
                      onClick={() =>
                        isCustomQuote
                          ? setCustomQuoteModalVisible(true)
                          : handleChoosePlan(plan)
                      }>
                      {isCurrent
                        ? "Current Plan"
                        : isCustomQuote
                        ? "Request a Quote"
                        : "Choose Plan"}
                    </Button>
                  </Card>
                );
              })}
            </div>
          )}
        </Spin>
      </div>

      {/* Payment Modal */}
      <Modal
        title={`Purchase ${selectedPlan?.name_plan}`}
        open={!!selectedPlan}
        onCancel={() => setSelectedPlan(null)}
        footer={null}
        width={600}>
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
                }}>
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
                  }}>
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
                  }}>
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
                disabled={!proofFile}>
                Submit Bank Transfer Proof
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Stripe Payment Modal */}
      {
        <StripePayment
          selectedPlan={selectedPlan}
          stripeModalVisible={stripeModalVisible}
          setStripeModalVisible={setStripeModalVisible}
        />
      }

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
            style={{ backgroundColor: "#25D366", color: "white" }}>
            Contact Sales on WhatsApp
          </Button>,
        ]}>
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
