// pages/Dashboard.jsx
import { Row, Col, Card, Statistic, Progress, Space } from 'antd';
import { 
  FileDoneOutlined, 
  TeamOutlined, 
  DollarOutlined,
  ClockCircleOutlined
} from '@ant-design/icons';
import MainLayout from '../components/Layout/MainLayout';
import RecentOffers from '../components/Dashboard/RecentOffers';
import ActivityTimeline from '../components/Dashboard/ActivityTimeline';

const Dashboard = () => {
  const stats = [
    {
      title: 'Active Offers',
      value: 12,
      icon: <FileDoneOutlined />,
      color: '#1890ff',
      progress: 80
    },
    {
      title: 'Candidates',
      value: 156,
      icon: <TeamOutlined />,
      color: '#52c41a',
      progress: 65
    },
    {
      title: 'Total Budget',
      value: '$48,500',
      icon: <DollarOutlined />,
      color: '#faad14',
      progress: 45
    },
    {
      title: 'Avg. Time to Hire',
      value: '14 days',
      icon: <ClockCircleOutlined />,
      color: '#722ed1',
      progress: 30
    }
  ];

  return (
    <MainLayout>
      <div className="dashboard-page">
        <h1 className="text-2xl font-semibold mb-6">Dashboard Overview</h1>
        
        {/* Stats Cards */}
        <Row gutter={[16, 16]} className="mb-6">
          {stats.map((stat, index) => (
            <Col xs={24} sm={12} md={6} key={index}>
              <Card>
                <Space size="large" className="w-full">
                  <div className="flex items-center justify-center p-3 rounded-lg" 
                    style={{ backgroundColor: `${stat.color}20`, color: stat.color }}>
                    {stat.icon}
                  </div>
                  <div className="flex-1">
                    <Statistic 
                      title={stat.title} 
                      value={stat.value} 
                      className="mb-1"
                    />
                    <Progress 
                      percent={stat.progress} 
                      showInfo={false} 
                      strokeColor={stat.color}
                    />
                  </div>
                </Space>
              </Card>
            </Col>
          ))}
        </Row>
        
       
      </div>
    </MainLayout>
  );
};

export default Dashboard;