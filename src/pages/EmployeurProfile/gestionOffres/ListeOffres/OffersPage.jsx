// pages/Offers.jsx
import { useState } from 'react';
import { Button, Row, Col, Input, Select, Space, Table } from 'antd';
import { PlusOutlined, SearchOutlined } from '@ant-design/icons';


import { Space, Tag, message, Popconfirm } from 'antd';
import { EditOutlined, DeleteOutlined, TeamOutlined } from '@ant-design/icons';
import MainLayout from '../../../../layout/EmployerLayout/MainLayout';

// Mock data for offers
const mockOfferData = [
  {
    id: '1',
    title: 'Senior React Developer',
    company: 'Tech Corp Inc.',
    location: 'Remote',
    salary: '$120,000 - $150,000',
    status: 'active',
    applications: 15,
    createdAt: '2023-05-15',
    skills: ['React', 'TypeScript', 'Redux', 'Node.js']
  },
  {
    id: '2',
    title: 'UX/UI Designer',
    company: 'Creative Solutions',
    location: 'New York, NY',
    salary: '$90,000 - $110,000',
    status: 'active',
    applications: 8,
    createdAt: '2023-06-01',
    skills: ['Figma', 'Adobe XD', 'User Research']
  },
  {
    id: '3',
    title: 'Backend Engineer (Node.js)',
    company: 'Data Systems LLC',
    location: 'San Francisco, CA',
    salary: '$130,000 - $160,000',
    status: 'draft',
    applications: 0,
    createdAt: '2023-06-10',
    skills: ['Node.js', 'Express', 'MongoDB', 'AWS']
  }
];
const { Search } = Input;
const { Option } = Select;

const OffersPage = () => {
  const [filters, setFilters] = useState({
    search: '',
    status: 'all',
    type: 'all'
  });
const columns = [
    {
      title: 'Job Title',
      dataIndex: 'title',
      key: 'title',
      render: (text, record) => (
        <div>
          <strong>{text}</strong>
          <div className="text-sm text-gray-500">{record.company}</div>
        </div>
      )
    },
    {
      title: 'Location',
      dataIndex: 'location',
      key: 'location',
    },
    {
      title: 'Salary',
      dataIndex: 'salary',
      key: 'salary',
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag color={status === 'active' ? 'green' : 'orange'}>
          {status.toUpperCase()}
        </Tag>
      )
    },
    {
      title: 'Applications',
      dataIndex: 'applications',
      key: 'applications',
      render: (count) => (
        <Tag color={count > 0 ? 'blue' : 'default'}>
          {count} {count === 1 ? 'application' : 'applications'}
        </Tag>
      )
    },
    {
      title: 'Skills',
      dataIndex: 'skills',
      key: 'skills',
      render: (skills) => (
        <div className="flex flex-wrap gap-1">
          {skills.map(skill => (
            <Tag key={skill}>{skill}</Tag>
          ))}
        </div>
      )
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Space size="middle">
          <Button 
            icon={<EditOutlined />} 
            onClick={() => handleEdit(record.id)}
          >
            Edit
          </Button>
          <Button 
            type="primary" 
            icon={<TeamOutlined />} 
            onClick={() => handleMatchProfiles(record.id)}
          >
            Match Profiles
          </Button>
          <Popconfirm
            title="Delete this offer?"
            onConfirm={() => handleDelete(record.id)}
            okText="Yes"
            cancelText="No"
          >
            <Button 
              danger 
              icon={<DeleteOutlined />} 
              loading={loading}
            >
              Delete
            </Button>
          </Popconfirm>
        </Space>
      )
    }
  ];
  return (
    <MainLayout>
      <div className="offers-page">
        <Row justify="space-between" align="middle" className="mb-6">
          <Col>
            <h1 className="text-2xl font-semibold">My Job Offers</h1>
          </Col>
          <Col>
            <Button 
              type="primary" 
              icon={<PlusOutlined />}
              href="/offers/create"
            >
              New Offer
            </Button>
          </Col>
        </Row>
        
        <Space className="mb-6 w-full" direction="vertical">
          <Row gutter={16}>
            <Col span={12}>
              <Search
                placeholder="Search offers..."
                prefix={<SearchOutlined />}
                onSearch={value => setFilters({...filters, search: value})}
                allowClear
              />
            </Col>
            <Col span={6}>
              <Select
                defaultValue="all"
                style={{ width: '100%' }}
                onChange={value => setFilters({...filters, status: value})}
              >
                <Option value="all">All Statuses</Option>
                <Option value="active">Active</Option>
                <Option value="draft">Draft</Option>
                <Option value="closed">Closed</Option>
              </Select>
            </Col>
            <Col span={6}>
              <Select
                defaultValue="all"
                style={{ width: '100%' }}
                onChange={value => setFilters({...filters, type: value})}
              >
                <Option value="all">All Types</Option>
                <Option value="one-time">One-time Mission</Option>
                <Option value="ongoing">Ongoing Project</Option>
              </Select>
            </Col>
          </Row>
        </Space>
        
         <Table
          columns={columns} 
          dataSource={offers} 
          rowKey="id"
          pagination={{ pageSize: 5 }}
          bordered
        />
      </div>
    </MainLayout>
  );
};

export default OffersPage;