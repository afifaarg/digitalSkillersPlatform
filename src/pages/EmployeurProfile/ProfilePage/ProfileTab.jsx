import {
  Card,
  Button,
  Tag,
  Row,
  Col,
  Descriptions,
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
  ApartmentOutlined,
  TeamOutlined,
  CalendarOutlined,
} from "@ant-design/icons";

const ProfileTab = ({ profileData, onEditClick, completeness }) => (
  <div className="p-6">
    <Row gutter={[32, 32]}>
      <Col xs={24} lg={12}>
        <Card
          title={
            <span className="flex items-center">
              <UserOutlined className="text-blue-600 mr-2" />
              Contact Information
            </span>
          }
          className="border-0 shadow-sm h-full"
          extra={
            <Button icon={<EditOutlined />} onClick={onEditClick} type="text">
              Edit
            </Button>
          }
        >
          <Descriptions column={1} size="middle" className="profile-details">
            <Descriptions.Item label="Email">
              <div className="flex items-center">
                <MailOutlined className="text-gray-400 mr-3" />
                {profileData.user_profile?.email || "Not provided"}
              </div>
            </Descriptions.Item>

            <Descriptions.Item label="Phone">
              <div className="flex items-center">
                <PhoneOutlined className="text-gray-400 mr-3" />
                {profileData.phone ||
                  profileData.user_profile?.phone ||
                  "Not provided"}
              </div>
            </Descriptions.Item>

            <Descriptions.Item label="Address">
              <div className="flex items-center">
                <EnvironmentOutlined className="text-gray-400 mr-3" />
                {profileData.address || "Not provided"}
              </div>
            </Descriptions.Item>
          </Descriptions>
        </Card>
      </Col>

      <Col xs={24} lg={12}>
        <Card
          title={
            <span className="flex items-center">
              <BankOutlined className="text-green-600 mr-2" />
              Professional Information
            </span>
          }
          className="border-0 shadow-sm h-full"
          extra={
            <div className="flex items-center">
              <Progress
                type="circle"
                percent={completeness}
                width={40}
                format={(percent) => `${percent}%`}
              />
            </div>
          }
        >
          <Descriptions column={1} size="middle" className="profile-details">
            <Descriptions.Item label="Account Type">
              <Tag color="blue" className="capitalize font-medium">
                {profileData.account_type || "Not set"}
              </Tag>
            </Descriptions.Item>

            <Descriptions.Item label="Company Name">
              <div className="flex items-center">
                <BankOutlined className="text-gray-400 mr-3" />
                {profileData.company_name || "Not provided"}
              </div>
            </Descriptions.Item>

            <Descriptions.Item label="Industry">
              <div className="flex items-center">
                <ApartmentOutlined className="text-gray-400 mr-3" />
                {profileData.industry ? (
                  <Tag color="blue" className="capitalize">
                    {profileData.industry}
                  </Tag>
                ) : (
                  "Not provided"
                )}
              </div>
            </Descriptions.Item>

            <Descriptions.Item label="Company Size">
              <div className="flex items-center">
                <TeamOutlined className="text-gray-400 mr-3" />
                {profileData.company_size || "Not provided"}
              </div>
            </Descriptions.Item>

            <Descriptions.Item label="Member Since">
              <div className="flex items-center">
                <CalendarOutlined className="text-gray-400 mr-3" />
                {new Date(profileData.created_at).toLocaleDateString()}
              </div>
            </Descriptions.Item>

            <Descriptions.Item label="Status">
              <Badge
                status={profileData.is_verified ? "success" : "warning"}
                text={
                  <span
                    className={
                      profileData.is_verified
                        ? "text-green-600"
                        : "text-orange-600"
                    }
                  >
                    {profileData.is_verified
                      ? "Verified Account"
                      : "Pending Verification"}
                  </span>
                }
              />
            </Descriptions.Item>
          </Descriptions>
        </Card>
      </Col>
    </Row>
  </div>
);
export default ProfileTab;
