import React, { useState, useEffect } from "react";
import {
  Card,
  Table,
  Button,
  Tag,
  Progress,
  List,
  Divider,
  Badge,
  Row,
  Col,
  Modal,
  Form,
  Select,
  Tabs,
  Empty,
  Space,
  Typography,
  Statistic,
  Tooltip,
  message,
} from "antd";
import {
  CrownOutlined,
  StarOutlined,
  RocketOutlined,
  HistoryOutlined,
  CheckCircleOutlined,
  ArrowUpOutlined,
  DollarOutlined,
  CalendarOutlined,
  FileTextOutlined,
  CreditCardOutlined,
  BankOutlined,
} from "@ant-design/icons";
import PricingPage from "../PricingPage";
import HistoryPaiement from "./HistoryPaiement";

const { Title, Text } = Typography;
const { Option } = Select;
const { TabPane } = Tabs;

const SubscriptionPlans = () => {
  const [currentPlan, setCurrentPlan] = useState(null);
  const [planHistory, setPlanHistory] = useState([]);
  const [availablePlans, setAvailablePlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [upgradeModalVisible, setUpgradeModalVisible] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [activeTab, setActiveTab] = useState("current");

  // Get subscription data from token
  useEffect(() => {
    const fetchSubscriptionData = async () => {
      try {
        setLoading(true);

        // Get current user from token
        const currentUser = JSON.parse(
          atob(localStorage.getItem("accessToken").split(".")[1])
        );

        if (currentUser?.active_subscription && currentUser?.subscription) {
          const subscription = currentUser.subscription;

          // Map the token subscription data to the component's format
          const mappedCurrentPlan = {
            id: 1,
            name: `${
              subscription.plan.charAt(0).toUpperCase() +
              subscription.plan.slice(1)
            } Plan`,
            type: subscription.plan.toLowerCase(),
            price: getPlanPrice(subscription.plan), // You'll need to implement this function
            currency: "USD",
            duration: "monthly",
            features: Object.entries(subscription.features).map(
              ([key, value]) => `${key}: ${value === true ? "Included" : value}`
            ),
            startDate: new Date().toISOString().split("T")[0], // Current date as start
            endDate: new Date(
              Date.now() + subscription.duration_days * 24 * 60 * 60 * 1000
            )
              .toISOString()
              .split("T")[0],
            status: "active",
            usage: {
              jobPosts: {
                used: 0,
                total: getFeatureLimit(subscription.features, "jobPosts"),
              },
              featuredListings: {
                used: 0,
                total: getFeatureLimit(
                  subscription.features,
                  "featuredListings"
                ),
              },
              candidateContacts: {
                used: 0,
                total: getFeatureLimit(
                  subscription.features,
                  "candidateContacts"
                ),
              },
            },
          };

          setCurrentPlan(mappedCurrentPlan);
        }

        // You might want to keep the mock data for available plans and history
        // or fetch them from your API
        setAvailablePlans([
          {
            id: 1,
            name: "Starter Plan",
            type: "starter",
            price: 29,
            duration: "monthly",
            icon: <RocketOutlined />,
            color: "#1890ff",
            features: [
              "5 job posts per month",
              "Basic analytics",
              "Email support",
              "Standard listing",
            ],
            bestFor: "Small businesses getting started",
          },
          {
            id: 2,
            name: "Professional Plan",
            type: "professional",
            price: 99,
            duration: "monthly",
            icon: <CrownOutlined />,
            color: "#faad14",
            features: [
              "Unlimited job posts",
              "Advanced analytics",
              "Priority support",
              "Featured listings",
              "Candidate matching",
            ],
            bestFor: "Growing businesses and agencies",
            popular: true,
          },
          {
            id: 3,
            name: "Enterprise Plan",
            type: "enterprise",
            price: 199,
            duration: "monthly",
            icon: <BankOutlined />,
            color: "#722ed1",
            features: [
              "Unlimited everything",
              "Dedicated account manager",
              "Custom branding",
              "API access",
              "White-label solutions",
            ],
            bestFor: "Large organizations",
          },
        ]);

        // For plan history, you might want to fetch from your API
        setPlanHistory([]); // Initialize empty, fetch from API if needed

        setLoading(false);
      } catch (error) {
        console.error("Error fetching subscription data:", error);
        setLoading(false);
      }
    };

    fetchSubscriptionData();
  }, []);

  // Helper function to get plan price based on plan name
  const getPlanPrice = (planName) => {
    const priceMap = {
      testplan: 0,
      starter: 29,
      professional: 99,
      enterprise: 199,
    };
    return priceMap[planName.toLowerCase()] || 0;
  };

  // Helper function to get feature limits
  const getFeatureLimit = (features, featureType) => {
    // Map your feature names to the usage types
    const featureMap = {
      jobPosts: features["Offre Deposit"] === "Unlimited" ? 999 : 5,
      featuredListings: 5,
      candidateContacts:
        features["Freelance Database"] === "Unlimited" ? 999 : 10,
    };
    return featureMap[featureType] || 0;
  };

  const getPlanColor = (type) => {
    const colors = {
      testplan: "blue",
      starter: "blue",
      basic: "green",
      professional: "gold",
      enterprise: "purple",
    };
    return colors[type] || "default";
  };

  const handleUpgradeClick = (plan) => {
    setSelectedPlan(plan);
    setUpgradeModalVisible(true);
  };

  const handleUpgradeConfirm = (values) => {
    setLoading(true);
    // Here you would make an API call to update the subscription
    setTimeout(() => {
      message.success(`Successfully upgraded to ${selectedPlan.name}!`);
      setUpgradeModalVisible(false);
      setSelectedPlan(null);
      setLoading(false);
      setActiveTab("current");

      // Refresh the page or update the current plan
      window.location.reload(); // Or update state with new subscription data
    }, 1500);
  };

  const calculateDaysRemaining = (endDate) => {
    const end = new Date(endDate);
    const now = new Date();
    const diffTime = end - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  };

  const CurrentPlanCard = () => (
    <Card className="border-0 shadow-sm">
      <div className="text-center mb-6">
        <Badge.Ribbon text="Current Plan" color="blue" className="text-xs">
          <div className="pt-6">
            <div className="flex justify-center mb-4">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center"
                style={{
                  backgroundColor: `${getPlanColor(currentPlan.type)}20`,
                }}
              >
                <CrownOutlined
                  style={{
                    fontSize: "24px",
                    color: getPlanColor(currentPlan.type),
                  }}
                />
              </div>
            </div>
            <Title level={3} className="mb-2">
              {currentPlan.name}
            </Title>
            <div className="text-3xl font-bold text-gray-800 mb-1">
              ${currentPlan.price}
              {currentPlan.price > 0 && (
                <span className="text-lg text-gray-500">/month</span>
              )}
            </div>
            <Text type="secondary">
              {calculateDaysRemaining(currentPlan.endDate)} days remaining
            </Text>
          </div>
        </Badge.Ribbon>
      </div>

      <Divider />

      <Space direction="vertical" size="middle" className="w-full">
        <div>
          <Text strong>Plan Features</Text>
          <List
            dataSource={currentPlan.features}
            renderItem={(item) => (
              <List.Item className="border-0 px-0">
                <CheckCircleOutlined className="text-green-500 mr-3" />
                <Text>{item}</Text>
              </List.Item>
            )}
            size="small"
          />
        </div>

        {currentPlan.price > 0 && (
          <div>
            <Text strong>Usage Statistics</Text>
            <div className="space-y-3 mt-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <Text>Job Posts</Text>
                  <Text>
                    {currentPlan.usage.jobPosts.used}
                    {currentPlan.usage.jobPosts.total === 999
                      ? ""
                      : `/${currentPlan.usage.jobPosts.total}`}
                  </Text>
                </div>
                <Progress
                  percent={
                    currentPlan.usage.jobPosts.total === 999
                      ? 0
                      : Math.round(
                          (currentPlan.usage.jobPosts.used /
                            currentPlan.usage.jobPosts.total) *
                            100
                        )
                  }
                  size="small"
                  showInfo={false}
                />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1">
                  <Text>Featured Listings</Text>
                  <Text>
                    {currentPlan.usage.featuredListings.used}/
                    {currentPlan.usage.featuredListings.total}
                  </Text>
                </div>
                <Progress
                  percent={Math.round(
                    (currentPlan.usage.featuredListings.used /
                      currentPlan.usage.featuredListings.total) *
                      100
                  )}
                  size="small"
                  showInfo={false}
                />
              </div>
            </div>
          </div>
        )}

        <div className="bg-blue-50 p-3 rounded-lg">
          <div className="flex justify-between items-center">
            <div>
              <Text strong className="text-blue-800">
                Ready for more?
              </Text>
              <div className="text-blue-600 text-sm">
                Upgrade to unlock advanced features
              </div>
            </div>
            <Button
              type="primary"
              size="small"
              onClick={() => setActiveTab("available")}
            >
              View Plans
            </Button>
          </div>
        </div>
      </Space>
    </Card>
  );

  const AvailablePlansTab = () => (
    <div className="space-y-6">
      <Row gutter={[24, 24]}>
        <PricingPage />
      </Row>
    </div>
  );

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <Text type="secondary">Loading subscription information...</Text>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Card className="border-0 shadow-sm">
        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          tabPosition="top"
          type="line"
          size="large"
          items={[
            {
              key: "current",
              label: (
                <Space>
                  <CrownOutlined />
                  Current Plan
                </Space>
              ),
              children: currentPlan ? (
                <CurrentPlanCard />
              ) : (
                <div className="text-center py-8">
                  <Title level={4} className="text-gray-500">
                    No active subscription
                  </Title>
                  <Button
                    type="primary"
                    onClick={() => setActiveTab("available")}
                    className="mt-2"
                  >
                    Choose a Plan
                  </Button>
                </div>
              ),
            },
            {
              key: "available",
              label: (
                <Space>
                  <StarOutlined />
                  Available Plans
                </Space>
              ),
              children: <AvailablePlansTab />,
            },
            {
              key: "history",
              label: (
                <Space>
                  <HistoryOutlined />
                  History
                </Space>
              ),
              children: <HistoryPaiement />,
            },
          ]}
        />
      </Card>

      {/* Upgrade Modal */}
      <Modal
        title={
          <Space>
            <ArrowUpOutlined className="text-blue-500" />
            Upgrade Subscription
          </Space>
        }
        open={upgradeModalVisible}
        onCancel={() => {
          setUpgradeModalVisible(false);
          setSelectedPlan(null);
        }}
        footer={null}
        width={480}
      >
        {selectedPlan && (
          <Form
            layout="vertical"
            onFinish={handleUpgradeConfirm}
            className="mt-4"
          >
            <div className="text-center mb-6">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3"
                style={{ backgroundColor: `${selectedPlan.color}20` }}
              >
                {React.cloneElement(selectedPlan.icon, {
                  style: { fontSize: "24px", color: selectedPlan.color },
                })}
              </div>
              <Title level={3}>{selectedPlan.name}</Title>
              <Text type="secondary">{selectedPlan.bestFor}</Text>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg mb-4">
              <div className="flex justify-between items-center">
                <div>
                  <Text strong>Monthly Price</Text>
                  <div className="text-2xl font-bold text-gray-800">
                    ${selectedPlan.price}
                  </div>
                </div>
                {selectedPlan.popular && (
                  <Badge count="Popular" showIcon color="gold" />
                )}
              </div>
            </div>

            <Form.Item
              name="billingCycle"
              label="Billing Cycle"
              initialValue="monthly"
            >
              <Select size="large">
                <Option value="monthly">
                  Monthly billing (${selectedPlan.price}/month)
                </Option>
                <Option value="yearly">
                  Yearly billing (${selectedPlan.price * 12 * 0.8}/year) - Save
                  20%
                </Option>
              </Select>
            </Form.Item>

            <Form.Item
              name="paymentMethod"
              label="Payment Method"
              rules={[
                { required: true, message: "Please select payment method" },
              ]}
              initialValue="credit_card"
            >
              <Select size="large">
                <Option value="credit_card">
                  <Space>
                    <CreditCardOutlined />
                    Credit Card
                  </Space>
                </Option>
                <Option value="paypal">PayPal</Option>
                <Option value="bank_transfer">Bank Transfer</Option>
              </Select>
            </Form.Item>

            <Divider />

            <div className="bg-blue-50 p-3 rounded-lg mb-4">
              <div className="flex justify-between text-sm">
                <Text>Plan price:</Text>
                <Text>${selectedPlan.price}</Text>
              </div>
              <div className="flex justify-between font-semibold">
                <Text>Total due now:</Text>
                <Text>${selectedPlan.price}</Text>
              </div>
            </div>

            <Space direction="vertical" className="w-full">
              <Button
                type="primary"
                htmlType="submit"
                loading={loading}
                size="large"
                className="w-full"
                style={{
                  background: selectedPlan.color,
                  borderColor: selectedPlan.color,
                }}
              >
                Confirm Upgrade - ${selectedPlan.price}
              </Button>
              <Button
                onClick={() => {
                  setUpgradeModalVisible(false);
                  setSelectedPlan(null);
                }}
                className="w-full"
              >
                Cancel
              </Button>
            </Space>
          </Form>
        )}
      </Modal>
    </div>
  );
};

export default SubscriptionPlans;
