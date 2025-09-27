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

  // Mock data - Replace with actual API calls
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setCurrentPlan({
        id: 1,
        name: "Professional Plan",
        type: "professional",
        price: 99,
        currency: "USD",
        duration: "monthly",
        features: [
          "Unlimited job posts",
          "Featured listings",
          "Advanced analytics",
          "Priority support",
          "Candidate matching",
        ],
        startDate: "2024-01-15",
        endDate: "2024-02-15",
        status: "active",
        usage: {
          jobPosts: { used: 3, total: 999 },
          featuredListings: { used: 1, total: 5 },
          candidateContacts: { used: 15, total: 50 },
        },
      });

      setPlanHistory([
        {
          id: 1,
          name: "Starter Plan",
          type: "starter",
          price: 29,
          duration: "monthly",
          status: "completed",
          period: "Dec 2023 - Jan 2024",
          startDate: "2023-12-01",
          endDate: "2024-01-01",
        },
        {
          id: 2,
          name: "Basic Plan",
          type: "basic",
          price: 49,
          duration: "monthly",
          status: "completed",
          period: "Nov 2023 - Dec 2023",
          startDate: "2023-11-01",
          endDate: "2023-12-01",
        },
      ]);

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

      setLoading(false);
    }, 1000);
  }, []);

  const getPlanColor = (type) => {
    const colors = {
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
    setTimeout(() => {
      message.success(`Successfully upgraded to ${selectedPlan.name}!`);
      setUpgradeModalVisible(false);
      setSelectedPlan(null);
      setLoading(false);
      setActiveTab("current");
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
              <span className="text-lg text-gray-500">/month</span>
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

  const PlanHistoryTab = () => (
    <Card className="border-0">
      {planHistory.length > 0 ? (
        <Table
          dataSource={planHistory}
          pagination={false}
          columns={[
            {
              title: "Plan",
              dataIndex: "name",
              key: "name",
              render: (text, record) => (
                <Space>
                  <Tag color={getPlanColor(record.type)}>{text}</Tag>
                </Space>
              ),
            },
            {
              title: "Price",
              dataIndex: "price",
              key: "price",
              render: (price) => <Text strong>${price}/month</Text>,
            },
            {
              title: "Period",
              dataIndex: "period",
              key: "period",
            },
            {
              title: "Status",
              dataIndex: "status",
              key: "status",
              render: (status) => (
                <Badge
                  status={status === "active" ? "success" : "default"}
                  text={<Text className="capitalize">{status}</Text>}
                />
              ),
            },
          ]}
          rowKey="id"
          size="middle"
        />
      ) : (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description="No subscription history found"
        />
      )}
    </Card>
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
              children: <PlanHistoryTab />,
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
                <Badge count="Popular" showIcon color="gold" />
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
