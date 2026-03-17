import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ConfigProvider, Layout, Menu, Button, Typography, Space } from 'antd';
import {
  DashboardOutlined,
  UserOutlined,
  ProjectOutlined,
  CheckSquareOutlined,
  MessageOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
} from '@ant-design/icons';

const { Header, Sider, Content } = Layout;
const { Title } = Typography;

// Simple test component
const TestDashboard = () => (
  <div style={{ padding: '24px' }}>
    <Title level={2}>Dashboard</Title>
    <p>Test content - Dashboard is working!</p>
  </div>
);

const queryClient = new QueryClient();

const menuItems = [
  { key: '/dashboard', icon: <DashboardOutlined />, label: 'Dashboard' },
  { key: '/users', icon: <UserOutlined />, label: 'Users' },
  { key: '/projects', icon: <ProjectOutlined />, label: 'Projects' },
  { key: '/tasks', icon: <CheckSquareOutlined />, label: 'Tasks' },
  { key: '/comments', icon: <MessageOutlined />, label: 'Comments' },
];

const App: React.FC = () => {
  const [collapsed, setCollapsed] = React.useState(false);

  return (
    <QueryClientProvider client={queryClient}>
      <ConfigProvider>
        <Router>
          <Layout style={{ minHeight: '100vh' }}>
            <Sider trigger={null} collapsible collapsed={collapsed} width={240}>
              <div style={{ 
                height: '64px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                color: '#fff',
                fontWeight: 'bold',
                fontSize: collapsed ? '18px' : '20px',
                borderBottom: '1px solid rgba(255,255,255,0.1)'
              }}>
                {collapsed ? 'TM' : 'TaskMaster'}
              </div>
              <Menu
                theme="dark"
                mode="inline"
                defaultSelectedKeys={['/dashboard']}
                items={menuItems}
              />
            </Sider>
            
            <Layout>
              <Header style={{ 
                padding: '0 16px', 
                background: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <Button
                    type="text"
                    icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                    onClick={() => setCollapsed(!collapsed)}
                    style={{ fontSize: '16px', width: 64, height: 64 }}
                  />
                  <Title level={4} style={{ margin: 0, marginLeft: 16 }}>
                    Task Management System
                  </Title>
                </div>
              </Header>
              
              <Content style={{ margin: '24px', padding: '24px', background: '#fff' }}>
                <Routes>
                  <Route path="/" element={<TestDashboard />} />
                  <Route path="/dashboard" element={<TestDashboard />} />
                </Routes>
              </Content>
            </Layout>
          </Layout>
        </Router>
      </ConfigProvider>
    </QueryClientProvider>
  );
};

export default App;
