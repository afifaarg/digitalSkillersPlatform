import { Card, Row, Col, Statistic } from "antd";
import {
  CalendarOutlined,
  EyeOutlined,
  FileTextOutlined,
  BarChartOutlined,
  UserSwitchOutlined,
  FileDoneOutlined,
} from "@ant-design/icons";

const StatisticsTab = ({ statistics, profileData }) => (
  <div className="p-6">
    <Row gutter={[24, 24]}>
      <Col xs={24} sm={12} lg={8}>
        <Card className="text-center border-0 shadow-sm h-full" hoverable>
          <div className="bg-blue-50 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
            <FileTextOutlined className="text-blue-600 text-2xl" />
          </div>
          <Statistic
            title="Jobs Posted"
            value={statistics.jobsPosted}
            valueStyle={{ color: "#1890ff" }}
            prefix={<FileTextOutlined />}
          />
          <div className="text-gray-500 text-sm mt-2">
            {statistics.activeJobs} currently active
          </div>
        </Card>
      </Col>

      <Col xs={24} sm={12} lg={8}>
        <Card className="text-center border-0 shadow-sm h-full" hoverable>
          <div className="bg-green-50 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
            <UserSwitchOutlined className="text-green-600 text-2xl" />
          </div>
          <Statistic
            title="Freelancers Hired"
            value={statistics.freelancersHired}
            valueStyle={{ color: "#52c41a" }}
            prefix={<UserSwitchOutlined />}
          />
          <div className="text-gray-500 text-sm mt-2">
            Successful collaborations
          </div>
        </Card>
      </Col>

      <Col xs={24} sm={12} lg={8}>
        <Card className="text-center border-0 shadow-sm h-full" hoverable>
          <div className="bg-purple-50 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
            <EyeOutlined className="text-purple-600 text-2xl" />
          </div>
          <Statistic
            title="Profile Views"
            value={statistics.profileViews}
            valueStyle={{ color: "#722ed1" }}
            prefix={<EyeOutlined />}
          />
          <div className="text-gray-500 text-sm mt-2">This month</div>
        </Card>
      </Col>

      <Col xs={24} sm={12} lg={8}>
        <Card className="text-center border-0 shadow-sm h-full" hoverable>
          <div className="bg-orange-50 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
            <FileDoneOutlined className="text-orange-600 text-2xl" />
          </div>
          <Statistic
            title="Total Applications"
            value={statistics.totalApplications}
            valueStyle={{ color: "#fa8c16" }}
            prefix={<FileDoneOutlined />}
          />
          <div className="text-gray-500 text-sm mt-2">Across all job posts</div>
        </Card>
      </Col>

      <Col xs={24} sm={12} lg={8}>
        <Card className="text-center border-0 shadow-sm h-full" hoverable>
          <div className="bg-cyan-50 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
            <BarChartOutlined className="text-cyan-600 text-2xl" />
          </div>
          <Statistic
            title="Response Rate"
            value={statistics.responseRate}
            suffix="%"
            valueStyle={{ color: "#13c2c2" }}
          />
          <div className="text-gray-500 text-sm mt-2">
            Average response time
          </div>
        </Card>
      </Col>

      <Col xs={24} sm={12} lg={8}>
        <Card className="text-center border-0 shadow-sm h-full" hoverable>
          <div className="bg-red-50 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
            <CalendarOutlined className="text-red-600 text-2xl" />
          </div>
          <Statistic
            title="Member Since"
            value={new Date(profileData.created_at).getFullYear()}
            valueStyle={{ color: "#f5222d" }}
            prefix={<CalendarOutlined />}
          />
          <div className="text-gray-500 text-sm mt-2">
            {new Date(profileData.created_at).toLocaleDateString()}
          </div>
        </Card>
      </Col>
    </Row>
  </div>
);
export default StatisticsTab;
