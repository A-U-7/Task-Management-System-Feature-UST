import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ConfigProvider, Layout as AntLayout, Menu, Button, Card, Row, Col, Statistic, Typography, Space } from 'antd';
import {
  DashboardOutlined,
  UserOutlined,
  ProjectOutlined,
  CheckSquareOutlined,
  MessageOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  ReloadOutlined
} from '@ant-design/icons';
import styled from 'styled-components';

const { Header, Sider, Content } = AntLayout;
const { Title, Text } = Typography;

// Styled Components
const StyledLayout = styled(AntLayout)`
  min-height: 100vh;
  background: #f0f2f5;
`;

const StyledSider = styled(Sider)`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  box-shadow: 2px 0 8px rgba(0,0,0,0.15);
`;

const StyledHeader = styled(Header)`
  background: #fff;
  padding: 0 24px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const StyledContent = styled(Content)`
  margin: 24px;
  padding: 24px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  min-height: calc(100vh - 112px);
`;

const StyledMenu = styled(Menu)`
  background: transparent;
  border: none;
  
  .ant-menu-item {
    color: #fff;
    margin: 8px 0;
    border-radius: 6px;
    
    &:hover {
      background: rgba(255,255,255,0.1);
      color: #fff;
    }
    
    &.ant-menu-item-selected {
      background: rgba(255,255,255,0.2);
      color: #fff;
      
      &::after {
        display: none;
      }
    }
  }
`;

const Logo = styled.div<{ collapsed: boolean }>`
  height: 32px;
  margin: 16px;
  background: rgba(255,255,255,0.2);
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-weight: bold;
  font-size: ${props => props.collapsed ? '14px' : '16px'};
  transition: all 0.3s;
  cursor: pointer;
  
  &:hover {
    background: rgba(255,255,255,0.3);
  }
`;

// Import Components
import Dashboard from './pages/Dashboard/Dashboard';
import Users from './pages/Users/Users';
import Projects from './pages/Projects/Projects';
import Tasks from './pages/Tasks/Tasks';
import Comments from './pages/Comments/Comments';

// Create Query Client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000,
    },
    mutations: {
      retry: 1,
    },
  },
});

// Menu Items
const menuItems = [
  {
    key: '/dashboard',
    icon: <DashboardOutlined />,
    label: 'Dashboard',
  },
  {
    key: '/users',
    icon: <UserOutlined />,
    label: 'Users',
  },
  {
    key: '/projects',
    icon: <ProjectOutlined />,
    label: 'Projects',
  },
  {
    key: '/tasks',
    icon: <CheckSquareOutlined />,
    label: 'Tasks',
  },
  {
    key: '/comments',
    icon: <MessageOutlined />,
    label: 'Comments',
  },
];

const App: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <QueryClientProvider client={queryClient}>
      <ConfigProvider
        theme={{
          token: {
            colorPrimary: '#667eea',
            borderRadius: 8,
            fontSize: 14,
          },
        }}
      >
        <Router>
          <StyledLayout>
            <StyledSider
              trigger={null}
              collapsible
              collapsed={collapsed}
              width={240}
              style={{
                position: 'fixed',
                left: 0,
                top: 0,
                bottom: 0,
                zIndex: 100,
              }}
            >
              <Logo collapsed={collapsed} onClick={() => setCollapsed(!collapsed)}>
                {collapsed ? 'TM' : 'TaskMaster'}
              </Logo>
              <StyledMenu
                mode="inline"
                selectedKeys={[window.location.pathname]}
                items={menuItems}
                onClick={({ key }) => {
                  window.location.href = key;
                }}
              />
            </StyledSider>
            
            <StyledLayout style={{ marginLeft: collapsed ? 80 : 240, transition: 'all 0.2s' }}>
              <StyledHeader>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <Button
                    type="text"
                    icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                    onClick={() => setCollapsed(!collapsed)}
                    style={{ fontSize: '16px', width: 64, height: 64 }}
                  />
                  <div style={{ marginLeft: 16 }}>
                    <Title level={4} style={{ margin: 0, color: '#262626' }}>
                      Task Management System
                    </Title>
                    <Text type="secondary" style={{ fontSize: '12px' }}>
                      Java 21 + React Frontend
                    </Text>
                  </div>
                </div>
                
                <Space>
                  <Button icon={<ReloadOutlined />} onClick={() => window.location.reload()}>
                    Refresh
                  </Button>
                </Space>
              </StyledHeader>
              
              <StyledContent>
                <Routes>
                  <Route path="/" element={<Navigate to="/dashboard" replace />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/users" element={<Users />} />
                  <Route path="/projects" element={<Projects />} />
                  <Route path="/tasks" element={<Tasks />} />
                  <Route path="/comments" element={<Comments />} />
                  <Route path="*" element={<Navigate to="/dashboard" replace />} />
                </Routes>
              </StyledContent>
            </StyledLayout>
          </StyledLayout>
        </Router>
      </ConfigProvider>
    </QueryClientProvider>
  );
};

export default App;
