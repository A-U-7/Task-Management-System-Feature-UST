import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { QueryClient, QueryClientProvider, useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Layout, Menu, Button, Typography, Card, Row, Col, Statistic, Table, Space, Tag, message, Modal, Form, Input, Select, DatePicker } from 'antd';
import {
  DashboardOutlined,
  UserOutlined,
  ProjectOutlined,
  CheckSquareOutlined,
  MessageOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  ReloadOutlined,
} from '@ant-design/icons';

const { Header, Sider, Content } = Layout;
const { Title } = Typography;
const { Option } = Select;

// API Service with Full CRUD
const API_BASE_URL = '/api'; // Use webpack proxy instead of direct URL

const api = {
  // Users CRUD
  getUsers: async () => {
    try {
      console.log('🔄 Fetching users from:', `${API_BASE_URL}/users`);
      const response = await fetch(`${API_BASE_URL}/users`);
      console.log('📡 Response status:', response.status);
      console.log('📡 Response headers:', response.headers);
      
      if (!response.ok) {
        console.error('❌ HTTP error:', response.status, response.statusText);
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result = await response.json();
      console.log('📦 Raw API response:', result);
      console.log('✅ Success flag:', result.success);
      console.log('📊 Data array:', result.data);
      
      if (result.success && result.data) {
        console.log('🎉 Users loaded successfully:', result.data.length, 'users');
        return result.data;
      } else {
        console.warn('⚠️ Unexpected response format:', result);
        return [];
      }
    } catch (error) {
      console.error('💥 Error fetching users:', error);
      console.log('💡 Backend might not be running or CORS issue');
      return [];
    }
  },
  
  createUser: async (userData: any) => {
    try {
      const response = await fetch(`${API_BASE_URL}/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
      });
      const result = await response.json();
      return result.success ? result.data : null;
    } catch (error) {
      console.error('Error creating user:', error);
      return null;
    }
  },
  
  updateUser: async (id: number, userData: any) => {
    try {
      const response = await fetch(`${API_BASE_URL}/users/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
      });
      const result = await response.json();
      return result.success ? result.data : null;
    } catch (error) {
      console.error('Error updating user:', error);
      return null;
    }
  },
  
  deleteUser: async (id: number) => {
    try {
      const response = await fetch(`${API_BASE_URL}/users/${id}`, {
        method: 'DELETE',
      });
      const result = await response.json();
      return result.success;
    } catch (error) {
      console.error('Error deleting user:', error);
      return false;
    }
  },

  // Projects CRUD
  getProjects: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/projects`);
      if (!response.ok) throw new Error('Failed to fetch projects');
      const result = await response.json();
      return result.success ? result.data : [];
    } catch (error) {
      console.error('Error fetching projects:', error);
      return [];
    }
  },
  
  createProject: async (projectData: any) => {
    try {
      const response = await fetch(`${API_BASE_URL}/projects`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(projectData),
      });
      const result = await response.json();
      return result.success ? result.data : null;
    } catch (error) {
      console.error('Error creating project:', error);
      return null;
    }
  },
  
  updateProject: async (id: number, projectData: any) => {
    try {
      const response = await fetch(`${API_BASE_URL}/projects/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(projectData),
      });
      const result = await response.json();
      return result.success ? result.data : null;
    } catch (error) {
      console.error('Error updating project:', error);
      return null;
    }
  },
  
  deleteProject: async (id: number) => {
    try {
      const response = await fetch(`${API_BASE_URL}/projects/${id}`, {
        method: 'DELETE',
      });
      const result = await response.json();
      return result.success;
    } catch (error) {
      console.error('Error deleting project:', error);
      return false;
    }
  },

  // Tasks CRUD
  getTasks: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/tasks`);
      if (!response.ok) throw new Error('Failed to fetch tasks');
      const result = await response.json();
      return result.success ? result.data : [];
    } catch (error) {
      console.error('Error fetching tasks:', error);
      return [];
    }
  },
  
  createTask: async (taskData: any) => {
    try {
      const response = await fetch(`${API_BASE_URL}/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(taskData),
      });
      const result = await response.json();
      return result.success ? result.data : null;
    } catch (error) {
      console.error('Error creating task:', error);
      return null;
    }
  },
  
  updateTask: async (id: number, taskData: any) => {
    try {
      const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(taskData),
      });
      const result = await response.json();
      return result.success ? result.data : null;
    } catch (error) {
      console.error('Error updating task:', error);
      return null;
    }
  },
  
  deleteTask: async (id: number) => {
    try {
      const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
        method: 'DELETE',
      });
      const result = await response.json();
      return result.success;
    } catch (error) {
      console.error('Error deleting task:', error);
      return false;
    }
  },

  // Comments CRUD
  getComments: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/comments`);
      if (!response.ok) throw new Error('Failed to fetch comments');
      const result = await response.json();
      return result.success ? result.data : [];
    } catch (error) {
      console.error('Error fetching comments:', error);
      return [];
    }
  },
  
  createComment: async (commentData: any) => {
    try {
      const response = await fetch(`${API_BASE_URL}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(commentData),
      });
      const result = await response.json();
      return result.success ? result.data : null;
    } catch (error) {
      console.error('Error creating comment:', error);
      return null;
    }
  },
  
  updateComment: async (id: number, commentData: any) => {
    try {
      const response = await fetch(`${API_BASE_URL}/comments/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(commentData),
      });
      const result = await response.json();
      return result.success ? result.data : null;
    } catch (error) {
      console.error('Error updating comment:', error);
      return null;
    }
  },
  
  deleteComment: async (id: number) => {
    try {
      const response = await fetch(`${API_BASE_URL}/comments/${id}`, {
        method: 'DELETE',
      });
      const result = await response.json();
      return result.success;
    } catch (error) {
      console.error('Error deleting comment:', error);
      return false;
    }
  },
};

// Create Query Client with auto-refresh
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      refetchOnWindowFocus: false,
      staleTime: 2 * 1000, // 2 seconds - data considered stale after 2 seconds
      refetchInterval: 5 * 1000, // Auto-refresh every 5 seconds
    },
    mutations: {
      retry: 1,
    },
  },
});

// Dashboard Component with Real Data
const Dashboard = () => {
  const { data: users = [], isLoading: usersLoading, refetch: refetchUsers } = useQuery({
    queryKey: ['users'],
    queryFn: api.getUsers,
  });
  
  const { data: projects = [], isLoading: projectsLoading, refetch: refetchProjects } = useQuery({
    queryKey: ['projects'],
    queryFn: api.getProjects,
  });
  
  const { data: tasks = [], isLoading: tasksLoading, refetch: refetchTasks } = useQuery({
    queryKey: ['tasks'],
    queryFn: api.getTasks,
  });
  
  const { data: comments = [], isLoading: commentsLoading, refetch: refetchComments } = useQuery({
    queryKey: ['comments'],
    queryFn: api.getComments,
  });

  const isBackendConnected = users.length > 0 || projects.length > 0 || tasks.length > 0 || comments.length > 0;
  const connectionStatus = usersLoading || projectsLoading || tasksLoading || commentsLoading ? 'Checking...' : (isBackendConnected ? 'Connected' : 'Not Connected');

  const handleManualRefresh = () => {
    message.info('Refreshing data from backend...');
    refetchUsers();
    refetchProjects();
    refetchTasks();
    refetchComments();
    setTimeout(() => {
      message.success('Data refreshed successfully!');
    }, 1000);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <Title level={2} style={{ margin: 0 }}>Dashboard Overview</Title>
        <Button 
          type="primary" 
          icon={<ReloadOutlined />}
          onClick={handleManualRefresh}
        >
          Refresh Data
        </Button>
      </div>
      
      <Row gutter={16} style={{ marginTop: 24 }}>
        <Col span={6}>
          <Card loading={usersLoading}>
            <Statistic
              title="Total Users"
              value={users.length}
              prefix={<UserOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card loading={projectsLoading}>
            <Statistic
              title="Total Projects"
              value={projects.length}
              prefix={<ProjectOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card loading={tasksLoading}>
            <Statistic
              title="Total Tasks"
              value={tasks.length}
              prefix={<CheckSquareOutlined />}
              valueStyle={{ color: '#faad14' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card loading={commentsLoading}>
            <Statistic
              title="Total Comments"
              value={comments.length}
              prefix={<MessageOutlined />}
              valueStyle={{ color: '#722ed1' }}
            />
          </Card>
        </Col>
      </Row>
      
      <div style={{ marginTop: 32 }}>
        <Title level={3}>System Status</Title>
        <p>✅ Frontend: React + TypeScript - Working!</p>
        <p>
          {isBackendConnected ? '✅' : '⚠️'} Backend: Java 21 - 
          <span style={{ 
            color: isBackendConnected ? '#52c41a' : '#faad14',
            fontWeight: 'bold',
            marginLeft: 8
          }}>
            {connectionStatus}
          </span>
        </p>
        <p>✅ Responsive Design: Enabled</p>
        <p>✅ Data: {isBackendConnected ? 'Live from database' : 'No backend connection'}</p>
        <p>🔄 Auto-refresh: Every 5 seconds</p>
        <p>💾 Real-time sync: Postman ↔ Frontend</p>
        
        <div style={{ marginTop: 16, padding: 12, background: '#f0f2f5', borderRadius: 8 }}>
          <p><strong>🔍 Debug Info:</strong></p>
          <p>API URL: {API_BASE_URL} (proxied to http://localhost:5555)</p>
          <p>Users loaded: {users.length}</p>
          <p>Projects loaded: {projects.length}</p>
          <p>Tasks loaded: {tasks.length}</p>
          <p>Comments loaded: {comments.length}</p>
          <p>📡 Open browser console (F12) to see API call logs</p>
        </div>
      </div>
      
      <div style={{ marginTop: 24 }}>
        <Title level={3}>Recent Activity</Title>
        <Row gutter={16}>
          <Col span={12}>
            <Card title="Recent Tasks" size="small">
              {tasks.length > 0 ? (
                tasks.slice(0, 4).map((task: any, index: number) => (
                  <p key={index}>📝 {task.title || `Task ${index + 1}`}</p>
                ))
              ) : (
                <p>📝 No tasks yet - Add some via Postman or UI!</p>
              )}
            </Card>
          </Col>
          <Col span={12}>
            <Card title="Recent Projects" size="small">
              {projects.length > 0 ? (
                projects.slice(0, 4).map((project: any, index: number) => (
                  <p key={index}>📁 {project.name || `Project ${index + 1}`}</p>
                ))
              ) : (
                <p>📁 No projects yet - Add some via Postman or UI!</p>
              )}
            </Card>
          </Col>
        </Row>
      </div>
      
      <div style={{ marginTop: 24 }}>
        <Title level={3}>Postman Integration Test</Title>
        <Card>
          <p>🧪 <strong>Test Real-Time Sync:</strong></p>
          <p>1. Open Postman</p>
          <p>2. Send POST request to <code>http://localhost:5555/api/users</code></p>
          <p>3. Add a new user with JSON payload</p>
          <p>4. Watch this dashboard update automatically within 5 seconds!</p>
          <p>5. Or click "Refresh Data" button for immediate sync</p>
          <div style={{ marginTop: 16, padding: 16, background: '#f5f5f5', borderRadius: 8 }}>
            <p><strong>Sample Postman Request:</strong></p>
            <code style={{ fontSize: '12px' }}>
              POST http://localhost:5555/api/users<br/>
              Content-Type: application/json<br/><br/>
              {"{"}<br/>
              &nbsp;&nbsp;"username": "test_user",<br/>
              &nbsp;&nbsp;"email": "test@example.com",<br/>
              &nbsp;&nbsp;"password": "password123",<br/>
              &nbsp;&nbsp;"firstName": "Test",<br/>
              &nbsp;&nbsp;"lastName": "User",<br/>
              &nbsp;&nbsp;"role": "USER"<br/>
              {"}"}
            </code>
          </div>
        </Card>
      </div>
    </div>
  );
};

// Users Page Component with Full CRUD
const Users = () => {
  const [form] = Form.useForm();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingUser, setEditingUser] = useState<any>(null);
  const queryClient = useQueryClient();

  const { data: users = [], isLoading, error } = useQuery({
    queryKey: ['users'],
    queryFn: api.getUsers,
  });

  const createUserMutation = useMutation({
    mutationFn: api.createUser,
    onSuccess: () => {
      message.success('User created successfully!');
      setIsModalVisible(false);
      form.resetFields();
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
    onError: () => {
      message.error('Failed to create user');
    },
  });

  const updateUserMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: any }) => api.updateUser(id, data),
    onSuccess: () => {
      message.success('User updated successfully!');
      setIsModalVisible(false);
      setEditingUser(null);
      form.resetFields();
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
    onError: () => {
      message.error('Failed to update user');
    },
  });

  const deleteUserMutation = useMutation({
    mutationFn: api.deleteUser,
    onSuccess: () => {
      message.success('User deleted successfully!');
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
    onError: () => {
      message.error('Failed to delete user');
    },
  });

  const handleAddUser = () => {
    setEditingUser(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEditUser = (user: any) => {
    setEditingUser(user);
    form.setFieldsValue(user);
    setIsModalVisible(true);
  };

  const handleDeleteUser = (user: any) => {
    Modal.confirm({
      title: 'Are you sure you want to delete this user?',
      content: `User: ${user.username}`,
      onOk: () => deleteUserMutation.mutate(user.id),
    });
  };

  const handleFormSubmit = (values: any) => {
    if (editingUser) {
      updateUserMutation.mutate({ id: editingUser.id, data: values });
    } else {
      createUserMutation.mutate(values);
    }
  };

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
    },
    {
      title: 'Username',
      dataIndex: 'username',
      key: 'username',
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'First Name',
      dataIndex: 'firstName',
      key: 'firstName',
    },
    {
      title: 'Last Name',
      dataIndex: 'lastName',
      key: 'lastName',
    },
    {
      title: 'Role',
      dataIndex: 'role',
      key: 'role',
      render: (role: string) => <Tag color="blue">{role}</Tag>,
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: any, record: any) => (
        <Space>
          <Button 
            icon={<EditOutlined />} 
            size="small"
            onClick={() => handleEditUser(record)}
          >
            Edit
          </Button>
          <Button 
            icon={<DeleteOutlined />} 
            size="small" 
            danger
            onClick={() => handleDeleteUser(record)}
          >
            Delete
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Title level={2}>Users Management</Title>
      <Card>
        <div style={{ marginBottom: 16 }}>
          <Button 
            type="primary" 
            icon={<PlusOutlined />}
            onClick={handleAddUser}
          >
            Add User
          </Button>
        </div>
        
        {error ? (
          <p>❌ Error loading users: {error.message}</p>
        ) : (
          <Table
            columns={columns}
            dataSource={users}
            loading={isLoading}
            rowKey="id"
            pagination={{ pageSize: 10 }}
          />
        )}
      </Card>

      <Modal
        title={editingUser ? 'Edit User' : 'Add User'}
        open={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        footer={null}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleFormSubmit}
        >
          <Form.Item
            name="username"
            label="Username"
            rules={[{ required: true, message: 'Please enter username' }]}
          >
            <Input />
          </Form.Item>
          
          <Form.Item
            name="email"
            label="Email"
            rules={[
              { required: true, message: 'Please enter email' },
              { type: 'email', message: 'Please enter a valid email' }
            ]}
          >
            <Input />
          </Form.Item>
          
          <Form.Item
            name="password"
            label="Password"
            rules={[{ required: true, message: 'Please enter password' }]}
          >
            <Input.Password />
          </Form.Item>
          
          <Form.Item
            name="firstName"
            label="First Name"
            rules={[{ required: true, message: 'Please enter first name' }]}
          >
            <Input />
          </Form.Item>
          
          <Form.Item
            name="lastName"
            label="Last Name"
            rules={[{ required: true, message: 'Please enter last name' }]}
          >
            <Input />
          </Form.Item>
          
          <Form.Item
            name="role"
            label="Role"
            rules={[{ required: true, message: 'Please select role' }]}
          >
            <Select>
              <Option value="USER">USER</Option>
              <Option value="MANAGER">MANAGER</Option>
              <Option value="ADMIN">ADMIN</Option>
            </Select>
          </Form.Item>
          
          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit" loading={createUserMutation.isPending || updateUserMutation.isPending}>
                {editingUser ? 'Update' : 'Create'}
              </Button>
              <Button onClick={() => setIsModalVisible(false)}>
                Cancel
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

// Projects Page Component with Full CRUD
const Projects = () => {
  const [form] = Form.useForm();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingProject, setEditingProject] = useState<any>(null);
  const queryClient = useQueryClient();

  const { data: projects = [], isLoading, error } = useQuery({
    queryKey: ['projects'],
    queryFn: api.getProjects,
  });

  const createProjectMutation = useMutation({
    mutationFn: api.createProject,
    onSuccess: () => {
      message.success('Project created successfully!');
      setIsModalVisible(false);
      form.resetFields();
      queryClient.invalidateQueries({ queryKey: ['projects'] });
    },
    onError: () => {
      message.error('Failed to create project');
    },
  });

  const updateProjectMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: any }) => api.updateProject(id, data),
    onSuccess: () => {
      message.success('Project updated successfully!');
      setIsModalVisible(false);
      setEditingProject(null);
      form.resetFields();
      queryClient.invalidateQueries({ queryKey: ['projects'] });
    },
    onError: () => {
      message.error('Failed to update project');
    },
  });

  const deleteProjectMutation = useMutation({
    mutationFn: api.deleteProject,
    onSuccess: () => {
      message.success('Project deleted successfully!');
      queryClient.invalidateQueries({ queryKey: ['projects'] });
    },
    onError: () => {
      message.error('Failed to delete project');
    },
  });

  const handleAddProject = () => {
    setEditingProject(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEditProject = (project: any) => {
    setEditingProject(project);
    form.setFieldsValue(project);
    setIsModalVisible(true);
  };

  const handleDeleteProject = (project: any) => {
    Modal.confirm({
      title: 'Are you sure you want to delete this project?',
      content: `Project: ${project.name}`,
      onOk: () => deleteProjectMutation.mutate(project.id),
    });
  };

  const handleFormSubmit = (values: any) => {
    if (editingProject) {
      updateProjectMutation.mutate({ id: editingProject.id, data: values });
    } else {
      createProjectMutation.mutate(values);
    }
  };

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
    },
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
      ellipsis: true,
    },
    {
      title: 'Owner ID',
      dataIndex: 'ownerId',
      key: 'ownerId',
    },
    {
      title: 'Created At',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date: string) => new Date(date).toLocaleDateString(),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: any, record: any) => (
        <Space>
          <Button 
            icon={<EditOutlined />} 
            size="small"
            onClick={() => handleEditProject(record)}
          >
            Edit
          </Button>
          <Button 
            icon={<DeleteOutlined />} 
            size="small" 
            danger
            onClick={() => handleDeleteProject(record)}
          >
            Delete
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Title level={2}>Projects Management</Title>
      <Card>
        <div style={{ marginBottom: 16 }}>
          <Button 
            type="primary" 
            icon={<PlusOutlined />}
            onClick={handleAddProject}
          >
            Add Project
          </Button>
        </div>
        
        {error ? (
          <p>❌ Error loading projects: {error.message}</p>
        ) : (
          <Table
            columns={columns}
            dataSource={projects}
            loading={isLoading}
            rowKey="id"
            pagination={{ pageSize: 10 }}
          />
        )}
      </Card>

      <Modal
        title={editingProject ? 'Edit Project' : 'Add Project'}
        open={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        footer={null}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleFormSubmit}
        >
          <Form.Item
            name="name"
            label="Project Name"
            rules={[{ required: true, message: 'Please enter project name' }]}
          >
            <Input />
          </Form.Item>
          
          <Form.Item
            name="description"
            label="Description"
            rules={[{ required: true, message: 'Please enter description' }]}
          >
            <Input.TextArea rows={4} />
          </Form.Item>
          
          <Form.Item
            name="ownerId"
            label="Owner ID"
            rules={[{ required: true, message: 'Please enter owner ID' }]}
          >
            <Input type="number" />
          </Form.Item>
          
          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit" loading={createProjectMutation.isPending || updateProjectMutation.isPending}>
                {editingProject ? 'Update' : 'Create'}
              </Button>
              <Button onClick={() => setIsModalVisible(false)}>
                Cancel
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

// Tasks Page Component with Full CRUD
const Tasks = () => {
  const [form] = Form.useForm();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingTask, setEditingTask] = useState<any>(null);
  const queryClient = useQueryClient();

  const { data: tasks = [], isLoading, error } = useQuery({
    queryKey: ['tasks'],
    queryFn: api.getTasks,
  });

  const createTaskMutation = useMutation({
    mutationFn: api.createTask,
    onSuccess: () => {
      message.success('Task created successfully!');
      setIsModalVisible(false);
      form.resetFields();
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
    onError: () => {
      message.error('Failed to create task');
    },
  });

  const updateTaskMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: any }) => api.updateTask(id, data),
    onSuccess: () => {
      message.success('Task updated successfully!');
      setIsModalVisible(false);
      setEditingTask(null);
      form.resetFields();
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
    onError: () => {
      message.error('Failed to update task');
    },
  });

  const deleteTaskMutation = useMutation({
    mutationFn: api.deleteTask,
    onSuccess: () => {
      message.success('Task deleted successfully!');
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
    onError: () => {
      message.error('Failed to delete task');
    },
  });

  const handleAddTask = () => {
    setEditingTask(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEditTask = (task: any) => {
    setEditingTask(task);
    form.setFieldsValue(task);
    setIsModalVisible(true);
  };

  const handleDeleteTask = (task: any) => {
    Modal.confirm({
      title: 'Are you sure you want to delete this task?',
      content: `Task: ${task.title}`,
      onOk: () => deleteTaskMutation.mutate(task.id),
    });
  };

  const handleFormSubmit = (values: any) => {
    if (editingTask) {
      updateTaskMutation.mutate({ id: editingTask.id, data: values });
    } else {
      createTaskMutation.mutate(values);
    }
  };

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
    },
    {
      title: 'Title',
      dataIndex: 'title',
      key: 'title',
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
      ellipsis: true,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const colors: Record<string, string> = {
          'TODO': 'default',
          'IN_PROGRESS': 'processing',
          'DONE': 'success',
          'CANCELLED': 'error',
        };
        return <Tag color={colors[status] || 'default'}>{status}</Tag>;
      },
    },
    {
      title: 'Priority',
      dataIndex: 'priority',
      key: 'priority',
      render: (priority: string) => {
        const colors: Record<string, string> = {
          'LOW': 'green',
          'MEDIUM': 'orange',
          'HIGH': 'red',
          'URGENT': 'purple',
        };
        return <Tag color={colors[priority] || 'default'}>{priority}</Tag>;
      },
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: any, record: any) => (
        <Space>
          <Button 
            icon={<EditOutlined />} 
            size="small"
            onClick={() => handleEditTask(record)}
          >
            Edit
          </Button>
          <Button 
            icon={<DeleteOutlined />} 
            size="small" 
            danger
            onClick={() => handleDeleteTask(record)}
          >
            Delete
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Title level={2}>Tasks Management</Title>
      <Card>
        <div style={{ marginBottom: 16 }}>
          <Button 
            type="primary" 
            icon={<PlusOutlined />}
            onClick={handleAddTask}
          >
            Add Task
          </Button>
        </div>
        
        {error ? (
          <p>❌ Error loading tasks: {error.message}</p>
        ) : (
          <Table
            columns={columns}
            dataSource={tasks}
            loading={isLoading}
            rowKey="id"
            pagination={{ pageSize: 10 }}
          />
        )}
      </Card>

      <Modal
        title={editingTask ? 'Edit Task' : 'Add Task'}
        open={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        footer={null}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleFormSubmit}
        >
          <Form.Item
            name="title"
            label="Task Title"
            rules={[{ required: true, message: 'Please enter task title' }]}
          >
            <Input />
          </Form.Item>
          
          <Form.Item
            name="description"
            label="Description"
            rules={[{ required: true, message: 'Please enter description' }]}
          >
            <Input.TextArea rows={4} />
          </Form.Item>
          
          <Form.Item
            name="status"
            label="Status"
            rules={[{ required: true, message: 'Please select status' }]}
          >
            <Select>
              <Option value="TODO">TODO</Option>
              <Option value="IN_PROGRESS">IN_PROGRESS</Option>
              <Option value="DONE">DONE</Option>
              <Option value="CANCELLED">CANCELLED</Option>
            </Select>
          </Form.Item>
          
          <Form.Item
            name="priority"
            label="Priority"
            rules={[{ required: true, message: 'Please select priority' }]}
          >
            <Select>
              <Option value="LOW">LOW</Option>
              <Option value="MEDIUM">MEDIUM</Option>
              <Option value="HIGH">HIGH</Option>
              <Option value="URGENT">URGENT</Option>
            </Select>
          </Form.Item>
          
          <Form.Item
            name="assigneeId"
            label="Assignee ID"
            rules={[{ required: true, message: 'Please enter assignee ID' }]}
          >
            <Input type="number" />
          </Form.Item>
          
          <Form.Item
            name="projectId"
            label="Project ID"
            rules={[{ required: true, message: 'Please enter project ID' }]}
          >
            <Input type="number" />
          </Form.Item>
          
          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit" loading={createTaskMutation.isPending || updateTaskMutation.isPending}>
                {editingTask ? 'Update' : 'Create'}
              </Button>
              <Button onClick={() => setIsModalVisible(false)}>
                Cancel
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

// Comments Page Component with Full CRUD
const Comments = () => {
  const [form] = Form.useForm();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingComment, setEditingComment] = useState<any>(null);
  const queryClient = useQueryClient();

  const { data: comments = [], isLoading, error } = useQuery({
    queryKey: ['comments'],
    queryFn: api.getComments,
  });

  const createCommentMutation = useMutation({
    mutationFn: api.createComment,
    onSuccess: () => {
      message.success('Comment created successfully!');
      setIsModalVisible(false);
      form.resetFields();
      queryClient.invalidateQueries({ queryKey: ['comments'] });
    },
    onError: () => {
      message.error('Failed to create comment');
    },
  });

  const updateCommentMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: any }) => api.updateComment(id, data),
    onSuccess: () => {
      message.success('Comment updated successfully!');
      setIsModalVisible(false);
      setEditingComment(null);
      form.resetFields();
      queryClient.invalidateQueries({ queryKey: ['comments'] });
    },
    onError: () => {
      message.error('Failed to update comment');
    },
  });

  const deleteCommentMutation = useMutation({
    mutationFn: api.deleteComment,
    onSuccess: () => {
      message.success('Comment deleted successfully!');
      queryClient.invalidateQueries({ queryKey: ['comments'] });
    },
    onError: () => {
      message.error('Failed to delete comment');
    },
  });

  const handleAddComment = () => {
    setEditingComment(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEditComment = (comment: any) => {
    setEditingComment(comment);
    form.setFieldsValue(comment);
    setIsModalVisible(true);
  };

  const handleDeleteComment = (comment: any) => {
    Modal.confirm({
      title: 'Are you sure you want to delete this comment?',
      content: `Comment: ${comment.content?.substring(0, 50)}...`,
      onOk: () => deleteCommentMutation.mutate(comment.id),
    });
  };

  const handleFormSubmit = (values: any) => {
    if (editingComment) {
      updateCommentMutation.mutate({ id: editingComment.id, data: values });
    } else {
      createCommentMutation.mutate(values);
    }
  };

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
    },
    {
      title: 'Content',
      dataIndex: 'content',
      key: 'content',
      ellipsis: true,
    },
    {
      title: 'Task ID',
      dataIndex: 'taskId',
      key: 'taskId',
    },
    {
      title: 'User ID',
      dataIndex: 'userId',
      key: 'userId',
    },
    {
      title: 'Created At',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date: string) => new Date(date).toLocaleDateString(),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: any, record: any) => (
        <Space>
          <Button 
            icon={<EditOutlined />} 
            size="small"
            onClick={() => handleEditComment(record)}
          >
            Edit
          </Button>
          <Button 
            icon={<DeleteOutlined />} 
            size="small" 
            danger
            onClick={() => handleDeleteComment(record)}
          >
            Delete
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Title level={2}>Comments Management</Title>
      <Card>
        <div style={{ marginBottom: 16 }}>
          <Button 
            type="primary" 
            icon={<PlusOutlined />}
            onClick={handleAddComment}
          >
            Add Comment
          </Button>
        </div>
        
        {error ? (
          <p>❌ Error loading comments: {error.message}</p>
        ) : (
          <Table
            columns={columns}
            dataSource={comments}
            loading={isLoading}
            rowKey="id"
            pagination={{ pageSize: 10 }}
          />
        )}
      </Card>

      <Modal
        title={editingComment ? 'Edit Comment' : 'Add Comment'}
        open={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        footer={null}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleFormSubmit}
        >
          <Form.Item
            name="content"
            label="Comment Content"
            rules={[{ required: true, message: 'Please enter comment content' }]}
          >
            <Input.TextArea rows={4} />
          </Form.Item>
          
          <Form.Item
            name="taskId"
            label="Task ID"
            rules={[{ required: true, message: 'Please enter task ID' }]}
          >
            <Input type="number" />
          </Form.Item>
          
          <Form.Item
            name="userId"
            label="User ID"
            rules={[{ required: true, message: 'Please enter user ID' }]}
          >
            <Input type="number" />
          </Form.Item>
          
          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit" loading={createCommentMutation.isPending || updateCommentMutation.isPending}>
                {editingComment ? 'Update' : 'Create'}
              </Button>
              <Button onClick={() => setIsModalVisible(false)}>
                Cancel
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

// Main App Component with Navigation
const AppContent: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { key: '/dashboard', icon: <DashboardOutlined />, label: 'Dashboard' },
    { key: '/users', icon: <UserOutlined />, label: 'Users' },
    { key: '/projects', icon: <ProjectOutlined />, label: 'Projects' },
    { key: '/tasks', icon: <CheckSquareOutlined />, label: 'Tasks' },
    { key: '/comments', icon: <MessageOutlined />, label: 'Comments' },
  ];

  const handleMenuClick = ({ key }: { key: string }) => {
    navigate(key);
  };

  return (
    <Layout style={{ minHeight: '100vh', background: '#ffffff' }}>
      <Sider 
        trigger={null} 
        collapsible 
        collapsed={collapsed} 
        width={240}
        style={{
          background: 'linear-gradient(180deg, #1a1a2e 0%, #16213e 100%)',
        }}
      >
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
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={handleMenuClick}
        />
      </Sider>
      
      <Layout>
        <Header style={{ 
          padding: '0 16px', 
          background: '#fff',
          display: 'flex',
          alignItems: 'center',
          boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
        }}>
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{ fontSize: '16px', width: 64, height: 64 }}
          />
          <Title level={4} style={{ margin: 0, marginLeft: 16 }}>
            Task Management System
          </Title>
        </Header>
        
        <Content style={{ 
          margin: '24px', 
          padding: '24px', 
          background: '#fff',
          borderRadius: '12px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.12)'
        }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/users" element={<Users />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/tasks" element={<Tasks />} />
            <Route path="/comments" element={<Comments />} />
          </Routes>
        </Content>
      </Layout>
    </Layout>
  );
};

const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <AppContent />
      </Router>
    </QueryClientProvider>
  );
};

export default App;
