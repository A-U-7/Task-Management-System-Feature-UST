import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import {
  Row,
  Col,
  Card,
  Statistic,
  Typography,
  Spin,
  Alert,
  Progress,
  Tag,
  List,
  Avatar,
  Button,
  Space,
} from 'antd';
import {
  UserOutlined,
  ProjectOutlined,
  CheckSquareOutlined,
  MessageOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
  ClockCircleOutlined,
  TeamOutlined,
  FolderOutlined,
} from '@ant-design/icons';
import styled from 'styled-components';
import apiService from '@/services/api';
import { TaskStatus, Priority } from '@/types';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

dayjs.extend(relativeTime);

const { Title, Text } = Typography;

const StyledCard = styled(Card)`
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  border: none;
  height: 100%;
  
  .ant-card-head {
    border-bottom: 1px solid #f0f0f0;
    border-radius: 12px 12px 0 0;
    font-weight: 600;
  }
  
  .ant-statistic-title {
    color: #8c8c8c;
    font-size: 14px;
  }
  
  .ant-statistic-content {
    font-size: 32px;
    font-weight: 600;
  }
`;

const StatIconWrapper = styled.div<{ color: string }>`
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: ${props => props.color}20;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${props => props.color};
  font-size: 24px;
  margin-bottom: 16px;
`;

const Dashboard: React.FC = () => {
  // Fetch data for dashboard
  const { data: users, isLoading: usersLoading, error: usersError } = useQuery({
    queryKey: ['users'],
    queryFn: () => apiService.getUsers(),
  });

  const { data: projects, isLoading: projectsLoading, error: projectsError } = useQuery({
    queryKey: ['projects'],
    queryFn: () => apiService.getProjects(),
  });

  const { data: tasks, isLoading: tasksLoading, error: tasksError } = useQuery({
    queryKey: ['tasks'],
    queryFn: () => apiService.getTasks(),
  });

  const { data: comments, isLoading: commentsLoading, error: commentsError } = useQuery({
    queryKey: ['comments'],
    queryFn: () => apiService.getComments(),
  });

  // Calculate statistics
  const stats = {
    totalUsers: users?.data?.length || 0,
    totalProjects: projects?.data?.length || 0,
    totalTasks: tasks?.data?.length || 0,
    totalComments: comments?.data?.length || 0,
  };

  // Calculate task breakdown
  const taskStats = {
    todo: tasks?.data?.filter(t => t.status === TaskStatus.TODO).length || 0,
    inProgress: tasks?.data?.filter(t => t.status === TaskStatus.IN_PROGRESS).length || 0,
    done: tasks?.data?.filter(t => t.status === TaskStatus.DONE).length || 0,
    cancelled: tasks?.data?.filter(t => t.status === TaskStatus.CANCELLED).length || 0,
  };

  // Get recent items
  const recentTasks = tasks?.data?.slice(0, 5) || [];
  const recentComments = comments?.data?.slice(0, 5) || [];

  // Check for any errors
  const hasError = usersError || projectsError || tasksError || commentsError;
  const isLoading = usersLoading || projectsLoading || tasksLoading || commentsLoading;

  if (hasError) {
    return (
      <Alert
        message="Connection Error"
        description="Cannot connect to the backend. Please make sure the Java 21 backend is running on port 5555."
        type="error"
        showIcon
        style={{ margin: '20px 0' }}
        action={
          <Button type="primary" onClick={() => window.location.reload()}>
            Retry
          </Button>
        }
      />
    );
  }

  if (isLoading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '400px' }}>
        <Spin size="large" tip="Loading dashboard data..." />
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <Title level={2} style={{ marginBottom: 8 }}>Dashboard Overview</Title>
        <Text type="secondary">Welcome to Task Management System Dashboard</Text>
      </div>

      {/* Statistics Cards */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} lg={6}>
          <StyledCard>
            <StatIconWrapper color="#1890ff">
              <TeamOutlined />
            </StatIconWrapper>
            <Statistic
              title="Total Users"
              value={stats.totalUsers}
              valueStyle={{ color: '#1890ff' }}
            />
            <Text type="secondary" style={{ fontSize: '12px' }}>
              <ArrowUpOutlined style={{ color: '#52c41a' }} /> 12% from last month
            </Text>
          </StyledCard>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StyledCard>
            <StatIconWrapper color="#52c41a">
              <FolderOutlined />
            </StatIconWrapper>
            <Statistic
              title="Total Projects"
              value={stats.totalProjects}
              valueStyle={{ color: '#52c41a' }}
            />
            <Text type="secondary" style={{ fontSize: '12px' }}>
              <ArrowUpOutlined style={{ color: '#52c41a' }} /> 8% from last month
            </Text>
          </StyledCard>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StyledCard>
            <StatIconWrapper color="#faad14">
              <CheckSquareOutlined />
            </StatIconWrapper>
            <Statistic
              title="Total Tasks"
              value={stats.totalTasks}
              valueStyle={{ color: '#faad14' }}
            />
            <Text type="secondary" style={{ fontSize: '12px' }}>
              <ArrowDownOutlined style={{ color: '#ff4d4f' }} /> 3% from last month
            </Text>
          </StyledCard>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <StyledCard>
            <StatIconWrapper color="#722ed1">
              <MessageOutlined />
            </StatIconWrapper>
            <Statistic
              title="Total Comments"
              value={stats.totalComments}
              valueStyle={{ color: '#722ed1' }}
            />
            <Text type="secondary" style={{ fontSize: '12px' }}>
              <ArrowUpOutlined style={{ color: '#52c41a' }} /> 24% from last month
            </Text>
          </StyledCard>
        </Col>
      </Row>

      {/* Task Status Breakdown */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} lg={12}>
          <StyledCard title="Task Status Breakdown">
            <Space direction="vertical" style={{ width: '100%' }} size="middle">
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <Text><Tag color="default">To Do</Tag></Text>
                  <Text strong>{taskStats.todo} ({Math.round((taskStats.todo / stats.totalTasks) * 100 || 0)}%)</Text>
                </div>
                <Progress percent={Math.round((taskStats.todo / stats.totalTasks) * 100 || 0)} strokeColor="#d9d9d9" size="small" />
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <Text><Tag color="processing">In Progress</Tag></Text>
                  <Text strong>{taskStats.inProgress} ({Math.round((taskStats.inProgress / stats.totalTasks) * 100 || 0)}%)</Text>
                </div>
                <Progress percent={Math.round((taskStats.inProgress / stats.totalTasks) * 100 || 0)} strokeColor="#1890ff" size="small" />
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <Text><Tag color="success">Done</Tag></Text>
                  <Text strong>{taskStats.done} ({Math.round((taskStats.done / stats.totalTasks) * 100 || 0)}%)</Text>
                </div>
                <Progress percent={Math.round((taskStats.done / stats.totalTasks) * 100 || 0)} strokeColor="#52c41a" size="small" />
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <Text><Tag color="error">Cancelled</Tag></Text>
                  <Text strong>{taskStats.cancelled} ({Math.round((taskStats.cancelled / stats.totalTasks) * 100 || 0)}%)</Text>
                </div>
                <Progress percent={Math.round((taskStats.cancelled / stats.totalTasks) * 100 || 0)} strokeColor="#ff4d4f" size="small" />
              </div>
            </Space>
          </StyledCard>
        </Col>
        <Col xs={24} lg={12}>
          <StyledCard title="Recent Tasks" extra={<Link to="/tasks"><Button type="link">View All</Button></Link>}>
            <List
              dataSource={recentTasks}
              renderItem={item => (
                <List.Item>
                  <List.Item.Meta
                    avatar={<Avatar style={{ backgroundColor: '#1890ff' }} icon={<CheckSquareOutlined />} />}
                    title={<Text strong>{item.title}</Text>}
                    description={
                      <Space size="small">
                        <Tag color={item.status === TaskStatus.DONE ? 'success' : item.status === TaskStatus.IN_PROGRESS ? 'processing' : 'default'}>
                          {item.status}
                        </Tag>
                      </Space>
                    }
                  />
                  <Text type="secondary" style={{ fontSize: '12px' }}>
                    <ClockCircleOutlined /> {item.createdAt ? dayjs(item.createdAt).fromNow() : 'N/A'}
                  </Text>
                </List.Item>
              )}
            />
          </StyledCard>
        </Col>
      </Row>

      {/* System Status & Quick Actions */}
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <StyledCard title="System Status" bordered={false}>
            <Space direction="vertical" style={{ width: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#52c41a' }} />
                <Text>Backend Connection: <Text strong style={{ color: '#52c41a' }}>Active</Text></Text>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#52c41a' }} />
                <Text>Database: <Text strong style={{ color: '#52c41a' }}>Connected</Text></Text>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#1890ff' }} />
                <Text>Java Version: <Text strong>21</Text></Text>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#1890ff' }} />
                <Text>Spring Boot: <Text strong>3.3.0</Text></Text>
              </div>
            </Space>
          </StyledCard>
        </Col>
        <Col xs={24} lg={12}>
          <StyledCard title="Quick Actions" bordered={false}>
            <Space direction="vertical" style={{ width: '100%' }} size="middle">
              <Link to="/tasks">
                <Button type="primary" icon={<CheckSquareOutlined />} block>
                  Manage Tasks
                </Button>
              </Link>
              <Link to="/projects">
                <Button icon={<ProjectOutlined />} block>
                  View Projects
                </Button>
              </Link>
              <Link to="/users">
                <Button icon={<UserOutlined />} block>
                  Manage Users
                </Button>
              </Link>
            </Space>
          </StyledCard>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
