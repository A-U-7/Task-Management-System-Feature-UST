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
  DatePicker,
  message,
  Popconfirm,
  Typography,
  Tag,
  Row,
  Col,
  Statistic,
  Alert,
  Badge,
} from 'antd';
import {
  CheckSquareOutlined,
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  ReloadOutlined,
  CalendarOutlined,
  UserOutlined,
  ProjectOutlined,
} from '@ant-design/icons';
import styled from 'styled-components';
import dayjs from 'dayjs';
import apiService from '@/services/api';
import { TaskDto, TaskStatus, Priority, CreateTaskForm } from '@/types';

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

const Tasks: React.FC = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingTask, setEditingTask] = useState<TaskDto | null>(null);
  const [form] = Form.useForm();
  const queryClient = useQueryClient();

  // Fetch tasks
  const { data: tasksData, isLoading, error, refetch } = useQuery({
    queryKey: ['tasks'],
    queryFn: () => apiService.getTasks(),
  });

  // Fetch projects for project selection
  const { data: projectsData } = useQuery({
    queryKey: ['projects'],
    queryFn: () => apiService.getProjects(),
  });

  // Fetch users for assignee selection
  const { data: usersData } = useQuery({
    queryKey: ['users'],
    queryFn: () => apiService.getUsers(),
  });

  // Create task mutation
  const createTaskMutation = useMutation({
    mutationFn: (taskData: CreateTaskForm) => apiService.createTask(taskData),
    onSuccess: () => {
      message.success('Task created successfully!');
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      setIsModalVisible(false);
      form.resetFields();
    },
    onError: (error: any) => {
      message.error(error.message || 'Failed to create task');
    },
  });

  // Update task mutation
  const updateTaskMutation = useMutation({
    mutationFn: ({ id, taskData }: { id: number; taskData: CreateTaskForm }) =>
      apiService.updateTask(id, taskData),
    onSuccess: () => {
      message.success('Task updated successfully!');
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      setIsModalVisible(false);
      setEditingTask(null);
      form.resetFields();
    },
    onError: (error: any) => {
      message.error(error.message || 'Failed to update task');
    },
  });

  // Delete task mutation
  const deleteTaskMutation = useMutation({
    mutationFn: (id: number) => apiService.deleteTask(id),
    onSuccess: () => {
      message.success('Task deleted successfully!');
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
    onError: (error: any) => {
      message.error(error.message || 'Failed to delete task');
    },
  });

  const handleCreateTask = () => {
    setEditingTask(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEditTask = (task: TaskDto) => {
    setEditingTask(task);
    form.setFieldsValue({
      title: task.title,
      description: task.description,
      status: task.status,
      priority: task.priority,
      assigneeId: task.assigneeId,
      projectId: task.projectId,
      dueDate: task.dueDate ? dayjs(task.dueDate) : null,
    });
    setIsModalVisible(true);
  };

  const handleDeleteTask = (id: number) => {
    deleteTaskMutation.mutate(id);
  };

  const handleSubmit = async (values: any) => {
    const taskData: CreateTaskForm = {
      ...values,
      dueDate: values.dueDate ? values.dueDate.toISOString() : undefined,
    };

    if (editingTask) {
      updateTaskMutation.mutate({ id: editingTask.id!, taskData });
    } else {
      createTaskMutation.mutate(taskData);
    }
  };

  const getStatusColor = (status: TaskStatus) => {
    switch (status) {
      case TaskStatus.TODO:
        return 'default';
      case TaskStatus.IN_PROGRESS:
        return 'processing';
      case TaskStatus.DONE:
        return 'success';
      case TaskStatus.CANCELLED:
        return 'error';
      default:
        return 'default';
    }
  };

  const getPriorityColor = (priority: Priority) => {
    switch (priority) {
      case Priority.LOW:
        return 'green';
      case Priority.MEDIUM:
        return 'orange';
      case Priority.HIGH:
        return 'red';
      case Priority.URGENT:
        return 'purple';
      default:
        return 'default';
    }
  };

  const getStatusIcon = (status: TaskStatus) => {
    switch (status) {
      case TaskStatus.TODO:
        return '📝';
      case TaskStatus.IN_PROGRESS:
        return '🔄';
      case TaskStatus.DONE:
        return '✅';
      case TaskStatus.CANCELLED:
        return '❌';
      default:
        return '📝';
    }
  };

  const getPriorityIcon = (priority: Priority) => {
    switch (priority) {
      case Priority.LOW:
        return '🟢';
      case Priority.MEDIUM:
        return '🟡';
      case Priority.HIGH:
        return '🔴';
      case Priority.URGENT:
        return '🟣';
      default:
        return '⚪';
    }
  };

  const getProjectName = (projectId: number) => {
    const project = projectsData?.data?.find(p => p.id === projectId);
    return project?.name || 'Unknown';
  };

  const getAssigneeName = (assigneeId: number) => {
    const assignee = usersData?.data?.find(u => u.id === assigneeId);
    return assignee ? `${assignee.firstName} ${assignee.lastName}` : 'Unassigned';
  };

  const columns = [
    {
      title: 'Task Title',
      dataIndex: 'title',
      key: 'title',
      render: (text: string) => (
        <div>
          <Text strong style={{ fontSize: '16px' }}>{text}</Text>
          <br />
          <CheckSquareOutlined style={{ color: '#1890ff', marginRight: '4px' }} />
          <Text type="secondary" style={{ fontSize: '12px' }}>Task</Text>
        </div>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: TaskStatus) => (
        <Badge status={getStatusColor(status) as any} text={
          <span>
            {getStatusIcon(status)} {status.replace('_', ' ')}
          </span>
        } />
      ),
    },
    {
      title: 'Priority',
      dataIndex: 'priority',
      key: 'priority',
      render: (priority: Priority) => (
        <Tag color={getPriorityColor(priority)}>
          {getPriorityIcon(priority)} {priority}
        </Tag>
      ),
    },
    {
      title: 'Project',
      dataIndex: 'projectId',
      key: 'project',
      render: (projectId: number) => (
        <Tag color="blue" icon={<ProjectOutlined />}>
          {getProjectName(projectId)}
        </Tag>
      ),
    },
    {
      title: 'Assignee',
      dataIndex: 'assigneeId',
      key: 'assignee',
      render: (assigneeId: number) => (
        <Tag color="green" icon={<UserOutlined />}>
          {getAssigneeName(assigneeId)}
        </Tag>
      ),
    },
    {
      title: 'Due Date',
      dataIndex: 'dueDate',
      key: 'dueDate',
      render: (dueDate: string) => {
        if (!dueDate) return <Text type="secondary">No due date</Text>;
        
        const date = dayjs(dueDate);
        const isOverdue = date.isBefore(dayjs(), 'day');
        
        return (
          <span style={{ color: isOverdue ? '#ff4d4f' : 'inherit' }}>
            <CalendarOutlined style={{ marginRight: '4px' }} />
            {date.format('MMM DD, YYYY')}
            {isOverdue && <Text type="danger"> (Overdue)</Text>}
          </span>
        );
      },
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: any, record: TaskDto) => (
        <Space>
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => handleEditTask(record)}
            size="small"
          >
            Edit
          </Button>
          <Popconfirm
            title="Are you sure you want to delete this task?"
            onConfirm={() => handleDeleteTask(record.id!)}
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
        message="Error loading tasks"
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

  const todoTasks = tasksData?.data?.filter(t => t.status === TaskStatus.TODO).length || 0;
  const inProgressTasks = tasksData?.data?.filter(t => t.status === TaskStatus.IN_PROGRESS).length || 0;
  const doneTasks = tasksData?.data?.filter(t => t.status === TaskStatus.DONE).length || 0;
  const overdueTasks = tasksData?.data?.filter(t => 
    t.dueDate && dayjs(t.dueDate).isBefore(dayjs(), 'day') && t.status !== TaskStatus.DONE
  ).length || 0;

  return (
    <div>
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} md={6}>
          <StyledCard>
            <Statistic
              title="Total Tasks"
              value={tasksData?.data?.length || 0}
              prefix={<CheckSquareOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </StyledCard>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <StyledCard>
            <Statistic
              title="To Do"
              value={todoTasks}
              prefix="📝"
              valueStyle={{ color: '#d9d9d9' }}
            />
          </StyledCard>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <StyledCard>
            <Statistic
              title="In Progress"
              value={inProgressTasks}
              prefix="🔄"
              valueStyle={{ color: '#1890ff' }}
            />
          </StyledCard>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <StyledCard>
            <Statistic
              title="Overdue"
              value={overdueTasks}
              prefix="⚠️"
              valueStyle={{ color: '#ff4d4f' }}
            />
          </StyledCard>
        </Col>
      </Row>

      <StyledCard
        title="Tasks Management"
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
              onClick={handleCreateTask}
            >
              Add Task
            </Button>
          </Space>
        }
      >
        <Table
          columns={columns}
          dataSource={tasksData?.data || []}
          rowKey="id"
          loading={isLoading}
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) =>
              `${range[0]}-${range[1]} of ${total} tasks`,
          }}
        />
      </StyledCard>

      <Modal
        title={editingTask ? 'Edit Task' : 'Create New Task'}
        open={isModalVisible}
        onCancel={() => {
          setIsModalVisible(false);
          setEditingTask(null);
          form.resetFields();
        }}
        footer={null}
        width={700}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
        >
          <Form.Item
            label="Task Title"
            name="title"
            rules={[{ required: true, message: 'Please input task title!' }]}
          >
            <Input placeholder="Enter task title" />
          </Form.Item>

          <Form.Item
            label="Description"
            name="description"
          >
            <TextArea
              rows={3}
              placeholder="Enter task description (optional)"
            />
          </Form.Item>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="Status"
                name="status"
                rules={[{ required: true, message: 'Please select status!' }]}
              >
                <Select placeholder="Select status">
                  <Option value={TaskStatus.TODO}>📝 To Do</Option>
                  <Option value={TaskStatus.IN_PROGRESS}>🔄 In Progress</Option>
                  <Option value={TaskStatus.DONE}>✅ Done</Option>
                  <Option value={TaskStatus.CANCELLED}>❌ Cancelled</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="Priority"
                name="priority"
                rules={[{ required: true, message: 'Please select priority!' }]}
              >
                <Select placeholder="Select priority">
                  <Option value={Priority.LOW}>🟢 Low</Option>
                  <Option value={Priority.MEDIUM}>🟡 Medium</Option>
                  <Option value={Priority.HIGH}>🔴 High</Option>
                  <Option value={Priority.URGENT}>🟣 Urgent</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="Project"
                name="projectId"
                rules={[{ required: true, message: 'Please select a project!' }]}
              >
                <Select
                  placeholder="Select project"
                  showSearch
                  filterOption={(input, option) =>
                    String(option?.children || '').toLowerCase().includes(input.toLowerCase())
                  }
                >
                  {projectsData?.data?.map(project => (
                    <Option key={project.id} value={project.id!}>
                      <ProjectOutlined style={{ marginRight: '8px' }} />
                      {project.name}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="Assignee"
                name="assigneeId"
              >
                <Select
                  placeholder="Select assignee (optional)"
                  allowClear
                  showSearch
                  filterOption={(input, option) =>
                    String(option?.children || '').toLowerCase().includes(input.toLowerCase())
                  }
                >
                  {usersData?.data?.map(user => (
                    <Option key={user.id} value={user.id!}>
                      <UserOutlined style={{ marginRight: '8px' }} />
                      {user.firstName} {user.lastName}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            label="Due Date"
            name="dueDate"
          >
            <DatePicker
              style={{ width: '100%' }}
              placeholder="Select due date (optional)"
            />
          </Form.Item>

          <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
            <Space>
              <Button onClick={() => setIsModalVisible(false)}>
                Cancel
              </Button>
              <Button
                type="primary"
                htmlType="submit"
                loading={createTaskMutation.isPending || updateTaskMutation.isPending}
              >
                {editingTask ? 'Update' : 'Create'}
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Tasks;
