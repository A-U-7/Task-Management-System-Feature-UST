import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Table,
  Card,
  Button,
  Space,
  Modal,
  Form,
  Input,
  Select,
  message,
  Popconfirm,
  Typography,
  Tag,
  Progress,
  Row,
  Col,
  Statistic,
  Alert,
  Descriptions,
} from 'antd';
import {
  ProjectOutlined,
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  ReloadOutlined,
  UserOutlined,
} from '@ant-design/icons';
import styled from 'styled-components';
import apiService from '@/services/api';
import { ProjectDto, CreateProjectForm } from '@/types';

const { Title, Text } = Typography;
const { TextArea } = Input;
const { Option } = Select;

const StyledCard = styled(Card)`
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  border: none;
  
  .ant-card-head {
    border-bottom: 1px solid #f0f0f0;
    border-radius: 12px 12px 0 0;
  }
`;

const Projects: React.FC = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingProject, setEditingProject] = useState<ProjectDto | null>(null);
  const [form] = Form.useForm();
  const queryClient = useQueryClient();

  // Fetch projects
  const { data: projectsData, isLoading, error, refetch } = useQuery({
    queryKey: ['projects'],
    queryFn: () => apiService.getProjectsWithTaskCount(),
  });

  // Fetch users for owner selection
  const { data: usersData } = useQuery({
    queryKey: ['users'],
    queryFn: () => apiService.getUsers(),
  });

  // Create project mutation
  const createProjectMutation = useMutation({
    mutationFn: (projectData: CreateProjectForm) => apiService.createProject(projectData),
    onSuccess: () => {
      message.success('Project created successfully!');
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      setIsModalVisible(false);
      form.resetFields();
    },
    onError: (error: any) => {
      message.error(error.message || 'Failed to create project');
    },
  });

  // Update project mutation
  const updateProjectMutation = useMutation({
    mutationFn: ({ id, projectData }: { id: number; projectData: CreateProjectForm }) =>
      apiService.updateProject(id, projectData),
    onSuccess: () => {
      message.success('Project updated successfully!');
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      setIsModalVisible(false);
      setEditingProject(null);
      form.resetFields();
    },
    onError: (error: any) => {
      message.error(error.message || 'Failed to update project');
    },
  });

  // Delete project mutation
  const deleteProjectMutation = useMutation({
    mutationFn: (id: number) => apiService.deleteProject(id),
    onSuccess: () => {
      message.success('Project deleted successfully!');
      queryClient.invalidateQueries({ queryKey: ['projects'] });
    },
    onError: (error: any) => {
      message.error(error.message || 'Failed to delete project');
    },
  });

  const handleCreateProject = () => {
    setEditingProject(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEditProject = (project: ProjectDto) => {
    setEditingProject(project);
    form.setFieldsValue({
      name: project.name,
      description: project.description,
      ownerId: project.ownerId,
    });
    setIsModalVisible(true);
  };

  const handleDeleteProject = (id: number) => {
    deleteProjectMutation.mutate(id);
  };

  const handleSubmit = async (values: CreateProjectForm) => {
    if (editingProject) {
      updateProjectMutation.mutate({ id: editingProject.id!, projectData: values });
    } else {
      createProjectMutation.mutate(values);
    }
  };

  const getProgressColor = (taskCount: number) => {
    if (taskCount === 0) return '#d9d9d9';
    if (taskCount <= 3) return '#52c41a';
    if (taskCount <= 6) return '#faad14';
    return '#ff4d4f';
  };

  const getOwnerName = (ownerId: number) => {
    const owner = usersData?.data?.find(user => user.id === ownerId);
    return owner ? `${owner.firstName} ${owner.lastName}` : 'Unknown';
  };

  const columns = [
    {
      title: 'Project Name',
      dataIndex: 'name',
      key: 'name',
      render: (text: string) => (
        <div>
          <Text strong style={{ fontSize: '16px' }}>{text}</Text>
          <br />
          <ProjectOutlined style={{ color: '#1890ff', marginRight: '4px' }} />
          <Text type="secondary" style={{ fontSize: '12px' }}>Project</Text>
        </div>
      ),
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
      render: (description: string) => (
        <Text ellipsis={{ tooltip: description }} style={{ maxWidth: '200px' }}>
          {description || 'No description'}
        </Text>
      ),
    },
    {
      title: 'Owner',
      dataIndex: 'ownerId',
      key: 'owner',
      render: (ownerId: number) => (
        <Tag color="blue" icon={<UserOutlined />}>
          {getOwnerName(ownerId)}
        </Tag>
      ),
    },
    {
      title: 'Tasks',
      dataIndex: 'taskCount',
      key: 'taskCount',
      render: (taskCount: number = 0) => (
        <div>
          <Progress
            percent={Math.min(taskCount * 10, 100)}
            size="small"
            strokeColor={getProgressColor(taskCount)}
            showInfo={false}
          />
          <Text style={{ fontSize: '12px' }}>{taskCount} tasks</Text>
        </div>
      ),
    },
    {
      title: 'Created At',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date: string) => (
        <Text type="secondary">
          {date ? new Date(date).toLocaleDateString() : 'N/A'}
        </Text>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: any, record: ProjectDto) => (
        <Space>
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => handleEditProject(record)}
            size="small"
          >
            Edit
          </Button>
          <Popconfirm
            title="Are you sure you want to delete this project?"
            description="This will also delete all associated tasks."
            onConfirm={() => handleDeleteProject(record.id!)}
            okText="Yes"
            cancelText="No"
          >
            <Button
              type="link"
              danger
              icon={<DeleteOutlined />}
              size="small"
            >
              Delete
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  if (error) {
    return (
      <Alert
        message="Error loading projects"
        description="Cannot connect to the backend. Please check your connection."
        type="error"
        showIcon
        action={
          <Button size="small" onClick={() => refetch()}>
            Retry
          </Button>
        }
      />
    );
  }

  const totalTasks = projectsData?.data?.reduce((sum, project) => sum + (project.taskCount || 0), 0) || 0;
  const avgTasksPerProject = projectsData?.data?.length ? Math.round(totalTasks / projectsData.data.length) : 0;

  return (
    <div>
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} md={6}>
          <StyledCard>
            <Statistic
              title="Total Projects"
              value={projectsData?.data?.length || 0}
              prefix={<ProjectOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </StyledCard>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <StyledCard>
            <Statistic
              title="Total Tasks"
              value={totalTasks}
              prefix="📋"
              valueStyle={{ color: '#52c41a' }}
            />
          </StyledCard>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <StyledCard>
            <Statistic
              title="Avg Tasks/Project"
              value={avgTasksPerProject}
              prefix="📊"
              valueStyle={{ color: '#faad14' }}
            />
          </StyledCard>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <StyledCard>
            <Statistic
              title="Active Projects"
              value={projectsData?.data?.filter(p => (p.taskCount || 0) > 0).length || 0}
              prefix="🚀"
              valueStyle={{ color: '#722ed1' }}
            />
          </StyledCard>
        </Col>
      </Row>

      <StyledCard
        title="Projects Management"
        extra={
          <Space>
            <Button
              icon={<ReloadOutlined />}
              onClick={() => refetch()}
              loading={isLoading}
            >
              Refresh
            </Button>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={handleCreateProject}
            >
              Add Project
            </Button>
          </Space>
        }
      >
        <Table
          columns={columns}
          dataSource={projectsData?.data || []}
          rowKey="id"
          loading={isLoading}
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) =>
              `${range[0]}-${range[1]} of ${total} projects`,
          }}
        />
      </StyledCard>

      <Modal
        title={editingProject ? 'Edit Project' : 'Create New Project'}
        open={isModalVisible}
        onCancel={() => {
          setIsModalVisible(false);
          setEditingProject(null);
          form.resetFields();
        }}
        footer={null}
        width={600}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
        >
          <Form.Item
            label="Project Name"
            name="name"
            rules={[{ required: true, message: 'Please input project name!' }]}
          >
            <Input placeholder="Enter project name" />
          </Form.Item>

          <Form.Item
            label="Description"
            name="description"
          >
            <TextArea
              rows={4}
              placeholder="Enter project description (optional)"
            />
          </Form.Item>

          <Form.Item
            label="Project Owner"
            name="ownerId"
            rules={[{ required: true, message: 'Please select a project owner!' }]}
          >
            <Select
              placeholder="Select project owner"
              showSearch
              filterOption={(input, option) =>
                String(option?.children || '').toLowerCase().includes(input.toLowerCase())
              }
            >
              {usersData?.data?.map(user => (
                <Option key={user.id} value={user.id!}>
                  <UserOutlined style={{ marginRight: '8px' }} />
                  {user.firstName} {user.lastName} ({user.username})
                </Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
            <Space>
              <Button onClick={() => setIsModalVisible(false)}>
                Cancel
              </Button>
              <Button
                type="primary"
                htmlType="submit"
                loading={createProjectMutation.isPending || updateProjectMutation.isPending}
              >
                {editingProject ? 'Update' : 'Create'}
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Projects;
