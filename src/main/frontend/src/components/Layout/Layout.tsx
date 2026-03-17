import React, { useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  Layout as AntLayout,
  Menu,
  Avatar,
  Dropdown,
  Typography,
  Space,
  Badge,
  Button,
  Tooltip,
  theme,
} from 'antd';
import {
  DashboardOutlined,
  UserOutlined,
  ProjectOutlined,
  CheckSquareOutlined,
  MessageOutlined,
  SettingOutlined,
  LogoutOutlined,
  BellOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  GithubOutlined,
  ApiOutlined,
} from '@ant-design/icons';
import styled from 'styled-components';

const { Header, Sider, Content } = AntLayout;
const { Title, Text } = Typography;

const StyledHeader = styled(Header)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  background: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
`;

const Logo = styled.div<{ collapsed: boolean }>`
  height: 32px;
  margin: 16px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: ${props => props.collapsed ? '16px' : '18px'};
  transition: all 0.3s ease;
  cursor: pointer;
  
  &:hover {
    transform: scale(1.05);
    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
  }
`;

const StyledContent = styled(Content)`
  margin: 24px;
  padding: 24px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  min-height: calc(100vh - 112px);
  overflow: auto;
`;

const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const HeaderRight = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const StyledMenu = styled(Menu)`
  border-right: none;
  
  .ant-menu-item {
    margin: 4px 8px;
    border-radius: 6px;
    
    &:hover {
      background: rgba(24, 144, 255, 0.1);
    }
    
    &.ant-menu-item-selected {
      background: rgba(24, 144, 255, 0.15);
      
      &::after {
        display: none;
      }
    }
  }
  
  .ant-menu-item-icon {
    font-size: 16px;
  }
`;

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

const userMenuItems = [
  {
    key: 'settings',
    icon: <SettingOutlined />,
    label: 'Settings',
  },
  {
    key: 'github',
    icon: <GithubOutlined />,
    label: 'GitHub',
  },
  {
    type: 'divider' as const,
  },
  {
    key: 'logout',
    icon: <LogoutOutlined />,
    label: 'Logout',
    danger: true,
  },
];

const Layout: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const {
    token: { colorBgContainer },
  } = theme.useToken();

  const handleMenuClick = ({ key }: { key: string }) => {
    navigate(key);
  };

  const handleUserMenuClick = ({ key }: { key: string }) => {
    switch (key) {
      case 'settings':
        // Navigate to settings
        break;
      case 'github':
        window.open('https://github.com/techie-amit/task-management-system', '_blank');
        break;
      case 'logout':
        // Handle logout
        break;
      default:
        break;
    }
  };

  const handleLogoClick = () => {
    navigate('/dashboard');
  };

  return (
    <AntLayout style={{ minHeight: '100vh' }}>
      <Sider 
        trigger={null} 
        collapsible 
        collapsed={collapsed}
        style={{
          background: '#001529',
          position: 'fixed',
          left: 0,
          top: 0,
          bottom: 0,
          zIndex: 99,
        }}
      >
        <Logo collapsed={collapsed} onClick={handleLogoClick}>
          {collapsed ? 'TM' : 'TaskMaster'}
        </Logo>
        <StyledMenu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={handleMenuClick}
        />
      </Sider>
      
      <AntLayout style={{ marginLeft: collapsed ? 80 : 200, transition: 'all 0.2s' }}>
        <StyledHeader>
          <HeaderLeft>
            <Button
              type="text"
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed(!collapsed)}
              style={{
                fontSize: '16px',
                width: 64,
                height: 64,
              }}
            />
            <div>
              <Title level={4} style={{ margin: 0, color: '#262626' }}>
                Task Management System
              </Title>
              <Text type="secondary" style={{ fontSize: '12px' }}>
                Java 21 + React Frontend
              </Text>
            </div>
          </HeaderLeft>
          
          <HeaderRight>
            <Space size="middle">
              <Tooltip title="API Documentation">
                <Button 
                  type="text" 
                  icon={<ApiOutlined />} 
                  onClick={() => window.open('http://localhost:5555/swagger-ui.html', '_blank')}
                />
              </Tooltip>
              
              <Tooltip title="Notifications">
                <Badge count={5} size="small">
                  <Button type="text" icon={<BellOutlined />} />
                </Badge>
              </Tooltip>
              
              <Dropdown
                menu={{
                  items: userMenuItems,
                  onClick: handleUserMenuClick,
                }}
                placement="bottomRight"
                arrow
              >
                <UserInfo style={{ cursor: 'pointer' }}>
                  <Avatar 
                    size="small" 
                    icon={<UserOutlined />} 
                    style={{ backgroundColor: '#1890ff' }}
                  />
                  <span style={{ color: '#262626' }}>Admin User</span>
                </UserInfo>
              </Dropdown>
            </Space>
          </HeaderRight>
        </StyledHeader>
        
        <StyledContent>
          <div className="fade-in">
            <Outlet />
          </div>
        </StyledContent>
      </AntLayout>
    </AntLayout>
  );
};

export default Layout;
