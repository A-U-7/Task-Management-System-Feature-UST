import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, Row, Col, Statistic, Typography, Spin, Alert, Button, Space } from 'antd';
import {
  UserOutlined,
  ProjectOutlined,
  CheckSquareOutlined,
  MessageOutlined,
  ReloadOutlined,
  DatabaseOutlined,
  ApiOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined
} from '@ant-design/icons';
import styled from 'styled-components';
import apiService from '@/services/api';

const { Title, Text } = Typography;

// Styled Components
const StyledDashboard = styled.div`
  min-height: 100vh;
  background: #f0f2f5;
  padding: 24px;
`;

const StatCard = styled(Card)`
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  border: none;
  margin-bottom: 24px;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(0,0,0,0.15);
  }
  
  .ant-statistic-title {
    font-weight: 600;
    color: #8c8c8c;
  }
  
  .ant-statistic-content {
    font-weight: 700;
  }
`;

const HeaderCard = styled(Card)`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  border-radius: 12px;
  margin-bottom: 32px;
  color: #fff;
  
  .ant-card-head {
    border-bottom: 1px solid rgba(255,255,255,0.2);
  }
  
  .ant-card-head-title {
    color: #fff;
    font-weight: 600;
  }
  
  .ant-card-body {
    padding: 32px;
  }
`;

const StatusCard = styled(Card)`
  border-radius: 8px;
  margin-bottom: 16px;
  border-left: 4px solid ${props => props.color || '#1890ff'};
`;

const Dashboard: React.FC = () => {
  // Fetch data from backend
  const { data: usersData, isLoading: usersLoading, error: usersError } = useQuery({
    queryKey: ['users'],
    queryFn: () => apiService.getUsers(),
  });

  const { data: projectsData, isLoading: projectsLoading, error: projectsError } = useQuery({
    queryKey: ['projects'],
    queryFn: () => apiService.getProjects(),
  });

  const { data: tasksData, isLoading: tasksLoading, error: tasksError } = useQuery({
    queryKey: ['tasks'],
    queryFn: () => apiService.getTasks(),
  });

  const { data: commentsData, isLoading: commentsLoading, error: commentsError } = useQuery({
    queryKey: ['comments'],
    queryFn: () => apiService.getComments(),
  });

  // Calculate statistics
  const totalUsers = usersData?.data?.length || 0;
  const totalProjects = projectsData?.data?.length || 0;
  const totalTasks = tasksData?.data?.length || 0;
  const totalComments = commentsData?.data?.length || 0;

  const adminUsers = usersData?.data?.filter(u => u.role === 'ADMIN')?.length || 0;
  const completedTasks = tasksData?.data?.filter(t => t.status === 'DONE')?.length || 0;
  const activeProjects = projectsData?.data?.length || 0;

  // Check if backend is connected
  const hasErrors = usersError || projectsError || tasksError || commentsError;
  const isLoading = usersLoading || projectsLoading || tasksLoading || commentsLoading;

  if (hasErrors) {
    return (
      <StyledDashboard>
        <Alert
          message="Backend Connection Error"
          description="Cannot connect to the Java backend. Please ensure the backend is running on port 5555."
          type="error"
          showIcon
          action={
            <Button size="small" onClick={() => window.location.reload()}>
              Retry
            </Button>
          }
        />
      </StyledDashboard>
    );
  }

  return (
    <StyledDashboard>
      <HeaderCard>
        <div style={{ textAlign: 'center' }}>
          <Title level={2} style={{ color: '#fff', marginBottom: 8 }}>
            🎯 Task Management System Dashboard
          </Title>
          <Text style={{ color: 'rgba(255,255,255,0.8)', fontSize: '16px' }}>
            Real-time statistics from Java 21 backend
          </Text>
        </div>
      </HeaderCard>

      <Row gutter={[24, 24]}>
        <Col xs={24} sm={12} md={6}>
          <StatCard>
            <Statistic
              title="Total Users"
              value={totalUsers}
              prefix={<UserOutlined style={{ color: '#667eea' }} />}
              valueStyle={{ color: '#667eea' }}
            />
          </StatCard>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <StatCard>
            <Statistic
              title="Total Projects"
              value={totalProjects}
              prefix={<ProjectOutlined style={{ color: '#52c41a' }} />}
              valueStyle={{ color: '#52c41a' }}
            />
          </StatCard>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <StatCard>
            <Statistic
              title="Total Tasks"
              value={totalTasks}
              prefix={<CheckSquareOutlined style={{ color: '#faad14' }} />}
              valueStyle={{ color: '#faad14' }}
            />
          </StatCard>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <StatCard>
            <Statistic
              title="Total Comments"
              value={totalComments}
              prefix={<MessageOutlined style={{ color: '#722ed1' }} />}
              valueStyle={{ color: '#722ed1' }}
            />
          </StatCard>
        </Col>
      </Row>

      <Row gutter={[24, 24]} style={{ marginTop: 32 }}>
        <Col xs={24} md={8}>
          <StatusCard color="#52c41a">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <Text strong style={{ fontSize: 14, color: '#52c41a' }}>Admin Users</Text>
                <div style={{ fontSize: 24, fontWeight: 'bold', color: '#52c41a', marginTop: 8 }}>
                  {adminUsers}
                </div>
              </div>
              <UserOutlined style={{ fontSize: 32, color: '#52c41a' }} />
            </div>
          </StatusCard>
        </Col>
        <Col xs={24} md={8}>
          <StatusCard color="#faad14">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <Text strong style={{ fontSize: 14, color: '#faad14' }}>Completed Tasks</Text>
                <div style={{ fontSize: 24, fontWeight: 'bold', color: '#faad14', marginTop: 8 }}>
                  {completedTasks}
                </div>
              </div>
              <CheckCircleOutlined style={{ fontSize: 32, color: '#faad14' }} />
            </div>
          </StatusCard>
        </Col>
        <Col xs={24} md={8}>
          <StatusCard color="#667eea">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <Text strong style={{ fontSize: 14, color: '#667eea' }}>Active Projects</Text>
                <div style={{ fontSize: 24, fontWeight: 'bold', color: '#667eea', marginTop: 8 }}>
                  {activeProjects}
                </div>
              </div>
              <ProjectOutlined style={{ fontSize: 32, color: '#667eea' }} />
            </div>
          </StatusCard>
        </Col>
      </Row>

      <Row gutter={[24, 24]} style={{ marginTop: 32 }}>
        <Col xs={24} md={12}>
          <Card title="🔗 Backend Connection" style={{ textAlign: 'center' }}>
            <Space direction="vertical" size="large">
              <div>
                <DatabaseOutlined style={{ fontSize: 32, color: '#52c41a' }} />
                <div style={{ marginTop: 8 }}>
                  <Text strong>Java 21 Backend</Text>
                  <br />
                  <Text type="success">Connected: http://localhost:5555</Text>
                </div>
              </div>
              <div>
                <ApiOutlined style={{ fontSize: 32, color: '#667eea' }} />
                <div style={{ marginTop: 8 }}>
                  <Text strong>React Frontend</Text>
                  <br />
                  <Text type="secondary">Port: 3000</Text>
                </div>
              </div>
            </Space>
          </Card>
        </Col>
        <Col xs={24} md={12}>
          <Card title="🚀 System Status" style={{ textAlign: 'center' }}>
            <Space direction="vertical" size="large">
              <div>
                {isLoading ? (
                  <Spin size="large" />
                ) : (
                  <CheckCircleOutlined style={{ fontSize: 32, color: '#52c41a' }} />
                )}
                <div style={{ marginTop: 8 }}>
                  <Text strong>System Status</Text>
                  <br />
                  <Text type={isLoading ? 'warning' : 'success'}>
                    {isLoading ? 'Loading Data...' : 'All Systems Operational'}
                  </Text>
                </div>
              </div>
            </Space>
          </Card>
        </Col>
      </Row>

      <Row style={{ marginTop: 32, textAlign: 'center' }}>
        <Col span={24}>
          <Button 
            type="primary" 
            size="large"
            icon={<ReloadOutlined />}
            onClick={() => window.location.reload()}
            loading={isLoading}
          >
            Refresh Dashboard Data
          </Button>
        </Col>
      </Row>
    </StyledDashboard>
  );
};

export default Dashboard;
