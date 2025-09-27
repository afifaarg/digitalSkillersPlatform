import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Card,
  Button,
  Modal,
  Form,
  Input,
  Select,
  Spin,
  Tag,
  Row,
  Col,
  Divider,
  Radio,
  Avatar,
  message,
  Tabs,
  Progress,
  Badge,
} from "antd";
import {
  EditOutlined,
  UserOutlined,
  MailOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
  BankOutlined,
  SafetyCertificateOutlined,
  CheckCircleOutlined,
  BarChartOutlined,
} from "@ant-design/icons";

import {
  selectEmployeurProfile,
  selectUpdateEmployeurProfile,
} from "../../../store/features/gestionUtilisateurs/gestionUsersSlice";
import {
  profileEmployeurAsync,
  updateProfileEmployeurAsync,
} from "../../../store/features/gestionUtilisateurs/gestionUsersThunkAction";
import useToken from "../../../customHooks/useToken";
import ProfileTab from "./ProfileTab";
import StatisticsTab from "./StatisticsTab";

const { Option } = Select;
const { TabPane } = Tabs;

const EmployerProfile = () => {
  const dispatch = useDispatch();
  const { getIdUser } = useToken();
  const {
    data: profileData,
    loading,
    isError: error,
  } = useSelector(selectEmployeurProfile);
  const { loading: updateLoading, isError: updateError } = useSelector(
    selectUpdateEmployeurProfile
  );

  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [activeTab, setActiveTab] = useState("statistics");
  const [form] = Form.useForm();

  const [statistics, setStatistics] = useState({
    jobsPosted: 12,
    activeJobs: 3,
    totalApplications: 47,
    freelancersHired: 8,
    profileViews: 256,
    responseRate: 78,
  });

  useEffect(() => {
    const userId = getIdUser();
    if (userId) {
      dispatch(profileEmployeurAsync(userId));
    }
  }, [dispatch, getIdUser()]);

  useEffect(() => {
    if (profileData && isEditModalVisible) {
      const formValues = {
        contactPerson: profileData.contact_person || "",
        phone: profileData.phone || profileData.user_profile?.phone || "",
        address: profileData.address || "",
        accountType: profileData.account_type || "company",
        commerceRegisterNumber: profileData.registre_commerce || "",
        companyName: profileData.company_name || "",
        industry: profileData.industry || "",
        companySize: profileData.company_size || "",
        email: profileData.user_profile?.email || "",
        firstName: profileData.user_profile?.first_name || "",
        lastName: profileData.user_profile?.last_name || "",
      };
      form.setFieldsValue(formValues);
    }
  }, [profileData, isEditModalVisible, form]);

  const handleEditClick = () => {
    setIsEditModalVisible(true);
  };

  const handleModalCancel = () => {
    setIsEditModalVisible(false);
    form.resetFields();
  };

  const handleSave = (values) => {
    const payload = {
      id: profileData.id,
      contact_person: values.contactPerson,
      phone: values.phone,
      address: values.address,
      account_type: values.accountType,
      registre_commerce: values.commerceRegisterNumber,
      company_name: values.companyName,
      industry: values.industry,
      company_size: values.companySize,
      user_profile: {
        id: profileData.user_profile?.id,
        first_name: values.firstName,
        last_name: values.lastName,
        email: values.email,
      },
    };

    dispatch(updateProfileEmployeurAsync(payload, handleResponse));
  };

  const handleResponse = (isError, errorMsg) => {
    if (isError) {
      alert("Failed to update profile. Please try again.");
    } else {
      alert("Profile updated successfully!");
      setIsEditModalVisible(false);
    }
  };
  const industryOptions = [
    "Technology",
    "Finance",
    "Healthcare",
    "Education",
    "Retail",
    "Construction",
    "Manufacturing",
    "Hospitality",
    "Other",
  ];

  const companySizeOptions = ["1-10", "11-50", "51-200", "201-500", "501+"];

  const getAccountTypeDisplay = (type) => {
    const types = {
      company: "Company",
      startup: "Startup",
      individual: "Individual",
    };
    return types[type] || "Not set";
  };

  const calculateProfileCompleteness = () => {
    if (!profileData) return 0;

    const fields = [
      profileData.user_profile?.email,
      profileData.phone || profileData.user_profile?.phone,
      profileData.address,
      profileData.industry,
      profileData.account_type,
      profileData.company_name,
    ];

    const filledFields = fields.filter(
      (field) => field && field.trim() !== ""
    ).length;
    return Math.round((filledFields / fields.length) * 100);
  };

  const profileCompleteness = calculateProfileCompleteness();

  if (loading && !profileData) {
    return (
      <div className="flex justify-center items-center h-96">
        <Spin size="large" tip="Loading your dashboard..." />
      </div>
    );
  }

  if (!profileData) {
    return (
      <div className="flex justify-center items-center h-96">
        <div className="text-center">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <p className="text-red-500 text-xl">Failed to load profile data</p>
          <Button
            type="primary"
            onClick={() => window.location.reload()}
            className="mt-4"
          >
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-700 rounded-2xl p-6 md:p-8 text-white shadow-xl mb-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
          <div className="flex items-center mb-4 md:mb-0">
            <Avatar
              size={80}
              icon={<UserOutlined />}
              className="bg-white text-blue-600 mr-4 shadow-lg"
              style={{ fontSize: "32px" }}
            />
            <div>
              <h1 className="text-2xl md:text-3xl font-bold mb-1">
                {profileData.company_name || "Employer Dashboard"}
              </h1>
              <p className="text-blue-100 opacity-90">
                {profileData.user_profile?.email}
              </p>
              <div className="flex flex-wrap gap-2 mt-2">
                <Tag
                  color="white"
                  className="text-blue-600 font-semibold border-0"
                >
                  {getAccountTypeDisplay(profileData.account_type)}
                </Tag>
                <Badge
                  status={profileData.is_verified ? "success" : "warning"}
                  text={
                    <span className="text-white">
                      {profileData.is_verified
                        ? "Verified"
                        : "Pending Verification"}
                    </span>
                  }
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col items-end">
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 mb-3 min-w-[200px]">
              <div className="text-sm opacity-90 mb-1">
                Profile Completeness
              </div>
              <Progress
                percent={profileCompleteness}
                strokeColor="#fff"
                size="small"
                showInfo
                className="m-0"
              />
            </div>
            <Button
              type="primary"
              icon={<EditOutlined />}
              onClick={handleEditClick}
              size="large"
              className="bg-white text-blue-600 hover:bg-gray-100 border-0 font-semibold shadow-lg"
            >
              Edit Profile
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content with Tabs */}
      <Card
        className="shadow-lg border-0 rounded-2xl overflow-hidden"
        bodyStyle={{ padding: 0 }}
      >
        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          tabPosition="top"
          type="card"
          className="profile-tabs"
        >
          {/* Statistics Tab */}
          <TabPane
            tab={
              <span className="flex items-center">
                <BarChartOutlined className="mr-2" />
                Statistics
              </span>
            }
            key="statistics"
          >
            <StatisticsTab statistics={statistics} profileData={profileData} />
          </TabPane>

          {/* Profile Tab */}
          <TabPane
            tab={
              <span className="flex items-center">
                <UserOutlined className="mr-2" />
                Profile
              </span>
            }
            key="profile"
          >
            <ProfileTab
              profileData={profileData}
              onEditClick={handleEditClick}
              completeness={profileCompleteness}
            />
          </TabPane>
        </Tabs>
      </Card>

      {/* Edit Profile Modal */}
      <Modal
        title={
          <div className="flex items-center text-xl">
            <EditOutlined className="text-blue-600 mr-3" />
            Edit Employer Profile
          </div>
        }
        open={isEditModalVisible}
        onCancel={handleModalCancel}
        footer={null}
        width={700}
        className="edit-profile-modal"
        styles={{
          body: { padding: "24px", maxHeight: "70vh", overflowY: "auto" },
        }}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSave}
          className="mt-2"
        >
          <div className="bg-blue-50 p-4 rounded-lg mb-6">
            <div className="flex items-center">
              <SafetyCertificateOutlined className="text-blue-600 text-lg mr-2" />
              <span className="text-blue-800 font-medium">
                Complete your profile to increase visibility and trust
              </span>
            </div>
            <Progress
              percent={profileCompleteness}
              size="small"
              className="mt-2"
            />
          </div>

          <Row gutter={16}>
            <Col span={24}>
              <Form.Item
                name="accountType"
                label="Account Type"
                rules={[
                  { required: true, message: "Please select account type" },
                ]}
              >
                <Radio.Group buttonStyle="solid" className="w-full">
                  <Radio.Button value="company" className="w-1/3 text-center">
                    Company
                  </Radio.Button>
                  <Radio.Button value="startup" className="w-1/3 text-center">
                    Startup
                  </Radio.Button>
                  <Radio.Button
                    value="individual"
                    className="w-1/3 text-center"
                  >
                    Individual
                  </Radio.Button>
                </Radio.Group>
              </Form.Item>
            </Col>
          </Row>

          <Divider orientation="left">Basic Information</Divider>

          <Form.Item noStyle shouldUpdate>
            {({ getFieldValue }) => {
              const accountType = getFieldValue("accountType");

              return (
                <>
                  {accountType === "individual" ? (
                    <Row gutter={16}>
                      <Col span={12}>
                        <Form.Item
                          name="firstName"
                          label="First Name"
                          rules={[
                            {
                              required: true,
                              message: "Please enter first name",
                            },
                          ]}
                        >
                          <Input
                            prefix={<UserOutlined className="text-gray-400" />}
                            placeholder="First name"
                            size="large"
                          />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item
                          name="lastName"
                          label="Last Name"
                          rules={[
                            {
                              required: true,
                              message: "Please enter last name",
                            },
                          ]}
                        >
                          <Input
                            prefix={<UserOutlined className="text-gray-400" />}
                            placeholder="Last name"
                            size="large"
                          />
                        </Form.Item>
                      </Col>
                    </Row>
                  ) : (
                    <Row gutter={16}>
                      <Col span={12}>
                        <Form.Item
                          name="companyName"
                          label="Company Name"
                          rules={[
                            {
                              required: true,
                              message: "Please enter company name",
                            },
                          ]}
                        >
                          <Input
                            prefix={<BankOutlined className="text-gray-400" />}
                            placeholder="Company name"
                            size="large"
                          />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item
                          name="commerceRegisterNumber"
                          label="Commerce Register Number"
                        >
                          <Input placeholder="RC number" size="large" />
                        </Form.Item>
                      </Col>
                    </Row>
                  )}

                  {accountType !== "individual" && (
                    <Row gutter={16}>
                      <Col span={12}>
                        <Form.Item name="contactPerson" label="Contact Person">
                          <Input
                            prefix={<UserOutlined className="text-gray-400" />}
                            placeholder="Contact person"
                            size="large"
                          />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item name="companySize" label="Company Size">
                          <Select
                            placeholder="Select company size"
                            size="large"
                          >
                            {companySizeOptions.map((size) => (
                              <Option key={size} value={size}>
                                {size} employees
                              </Option>
                            ))}
                          </Select>
                        </Form.Item>
                      </Col>
                    </Row>
                  )}
                </>
              );
            }}
          </Form.Item>

          <Row gutter={16}>
            <Col span={24}>
              <Form.Item
                name="industry"
                label="Industry Sector"
                rules={[{ required: true, message: "Please select industry" }]}
              >
                <Select placeholder="Select your industry" size="large">
                  {industryOptions.map((industry) => (
                    <Option key={industry} value={industry.toLowerCase()}>
                      {industry}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Divider orientation="left">Contact Information</Divider>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="email"
                label="Email Address"
                rules={[
                  { required: true, message: "Please enter email" },
                  { type: "email", message: "Please enter valid email" },
                ]}
              >
                <Input
                  prefix={<MailOutlined className="text-gray-400" />}
                  placeholder="Email address"
                  size="large"
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="phone" label="Phone Number">
                <Input
                  prefix={<PhoneOutlined className="text-gray-400" />}
                  placeholder="Phone number"
                  size="large"
                />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={24}>
              <Form.Item name="address" label="Full Address">
                <Input
                  prefix={<EnvironmentOutlined className="text-gray-400" />}
                  placeholder="Full address"
                  size="large"
                />
              </Form.Item>
            </Col>
          </Row>

          <div className="flex justify-end space-x-3 pt-6 mt-6 border-t">
            <Button
              onClick={handleModalCancel}
              disabled={updateLoading}
              size="large"
            >
              Cancel
            </Button>
            <Button
              type="primary"
              htmlType="submit"
              loading={updateLoading}
              size="large"
              className="bg-blue-600 hover:bg-blue-700 border-0 font-semibold px-6"
              icon={<CheckCircleOutlined />}
            >
              Update Profile
            </Button>
          </div>
        </Form>
      </Modal>
    </div>
  );
};

export default EmployerProfile;
