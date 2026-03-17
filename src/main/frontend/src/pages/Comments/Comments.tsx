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
  Row,
  Col,
  Statistic,
  Alert,
  Avatar,
  Tooltip,
} from 'antd';
import {
  MessageOutlined,
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  ReloadOutlined,
  UserOutlined,
  CheckSquareOutlined,
} from '@ant-design/icons';
import styled from 'styled-components';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import apiService from '@/services/api';
import { CommentDto, CreateCommentForm } from '@/types';

dayjs.extend(relativeTime);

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

const Comments: React.FC = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingComment, setEditingComment] = useState<CommentDto | null>(null);
  const [form] = Form.useForm();
  const queryClient = useQueryClient();

  // Fetch comments
  const { data: commentsData, isLoading, error, refetch } = useQuery({
    queryKey: ['comments'],
    queryFn: () => apiService.getComments(),
  });

  // Fetch tasks for task selection
  const { data: tasksData } = useQuery({
    queryKey: ['tasks'],
    queryFn: () => apiService.getTasks(),
  });

  // Fetch users for user selection
  const { data: usersData } = useQuery({
    queryKey: ['users'],
    queryFn: () => apiService.getUsers(),
  });

  // Create comment mutation
  const createCommentMutation = useMutation({
    mutationFn: (commentData: CreateCommentForm) => apiService.createComment(commentData),
    onSuccess: () => {
      message.success('Comment created successfully!');
      queryClient.invalidateQueries({ queryKey: ['comments'] });
      setIsModalVisible(false);
      form.resetFields();
    },
    onError: (error: any) => {
      message.error(error.message || 'Failed to create comment');
    },
  });

  // Update comment mutation
  const updateCommentMutation = useMutation({
    mutationFn: ({ id, commentData }: { id: number; commentData: CreateCommentForm }) =>
      apiService.updateComment(id, commentData),
    onSuccess: () => {
      message.success('Comment updated successfully!');
      queryClient.invalidateQueries({ queryKey: ['comments'] });
      setIsModalVisible(false);
      setEditingComment(null);
      form.resetFields();
    },
    onError: (error: any) => {
      message.error(error.message || 'Failed to update comment');
    },
  });

  // Delete comment mutation
  const deleteCommentMutation = useMutation({
    mutationFn: (id: number) => apiService.deleteComment(id),
    onSuccess: () => {
      message.success('Comment deleted successfully!');
      queryClient.invalidateQueries({ queryKey: ['comments'] });
    },
    onError: (error: any) => {
      message.error(error.message || 'Failed to delete comment');
    },
  });

  const handleCreateComment = () => {
    setEditingComment(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEditComment = (comment: CommentDto) => {
    setEditingComment(comment);
    form.setFieldsValue({
      content: comment.content,
      taskId: comment.taskId,
      userId: comment.userId,
    });
    setIsModalVisible(true);
  };

  const handleDeleteComment = (id: number) => {
    deleteCommentMutation.mutate(id);
  };

  const handleSubmit = async (values: CreateCommentForm) => {
    if (editingComment) {
      updateCommentMutation.mutate({ id: editingComment.id!, commentData: values });
    } else {
      createCommentMutation.mutate(values);
    }
  };

  const getTaskTitle = (taskId: number) => {
    const task = tasksData?.data?.find(t => t.id === taskId);
    return task?.title || 'Unknown Task';
  };

  const getUserName = (userId: number) => {
    const user = usersData?.data?.find(u => u.id === userId);
    return user ? `${user.firstName} ${user.lastName}` : 'Unknown User';
  };

  const getUserAvatar = (userId: number) => {
    const user = usersData?.data?.find(u => u.id === userId);
    return user ? `${user.firstName.charAt(0)}${user.lastName.charAt(0)}` : '?';
  };

  const truncateContent = (content: string, maxLength: number = 100) => {
    if (content.length <= maxLength) return content;
    return content.substring(0, maxLength) + '...';
  };

  const columns = [
    {
      title: 'Comment',
      dataIndex: 'content',
      key: 'content',
      render: (content: string, record: CommentDto) => (
        <div>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
            <Avatar 
              size="small" 
              style={{ backgroundColor: '#1890ff', flexShrink: 0 }}
            >
              {getUserAvatar(record.userId)}
            </Avatar>
            <div style={{ flex: 1 }}>
              <div style={{ marginBottom: '4px' }}>
                <Text strong>{getUserName(record.userId)}</Text>
                <Text type="secondary" style={{ marginLeft: '8px', fontSize: '12px' }}>
                  {dayjs(record.createdAt).fromNow()}
                </Text>
              </div>
              <Text>{truncateContent(content)}</Text>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'Task',
      dataIndex: 'taskId',
      key: 'task',
      render: (taskId: number) => (
        <Tag color="blue" icon={<CheckSquareOutlined />}>
          {getTaskTitle(taskId)}
        </Tag>
      ),
    },
    {
      title: 'Author',
      dataIndex: 'userId',
      key: 'author',
      render: (userId: number) => {
        const user = usersData?.data?.find(u => u.id === userId);
        return (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Avatar 
              size="small" 
              style={{ backgroundColor: '#52c41a' }}
            >
              {getUserAvatar(userId)}
            </Avatar>
            <span>{getUserName(userId)}</span>
          </div>
        );
      },
    },
    {
      title: 'Created At',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date: string) => (
        <Tooltip title={dayjs(date).format('YYYY-MM-DD HH:mm:ss')}>
          <Text type="secondary">
            {dayjs(date).fromNow()}
          </Text>
        </Tooltip>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: any, record: CommentDto) => (
        <Space>
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => handleEditComment(record)}
            size="small"
          >
            Edit
          </Button>
          <Popconfirm
            title="Are you sure you want to delete this comment?"
            onConfirm={() => handleDeleteComment(record.id!)}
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
        message="Error loading comments"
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

  const recentComments = commentsData?.data?.filter(c => 
    dayjs(c.createdAt).isAfter(dayjs().subtract(7, 'day'))
  ).length || 0;

  const todayComments = commentsData?.data?.filter(c => 
    dayjs(c.createdAt).isSame(dayjs(), 'day')
  ).length || 0;

  return (
    <div>
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} md={6}>
          <StyledCard>
            <Statistic
              title="Total Comments"
              value={commentsData?.data?.length || 0}
              prefix={<MessageOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </StyledCard>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <StyledCard>
            <Statistic
              title="Today's Comments"
              value={todayComments}
              prefix="📅"
              valueStyle={{ color: '#52c41a' }}
            />
          </StyledCard>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <StyledCard>
            <Statistic
              title="This Week"
              value={recentComments}
              prefix="📊"
              valueStyle={{ color: '#faad14' }}
            />
          </StyledCard>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <StyledCard>
            <Statistic
              title="Active Tasks"
              value={tasksData?.data?.filter(t => t.status !== 'DONE').length || 0}
              prefix="🎯"
              valueStyle={{ color: '#722ed1' }}
            />
          </StyledCard>
        </Col>
      </Row>

      <StyledCard
        title="Comments Management"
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
              onClick={handleCreateComment}
            >
              Add Comment
            </Button>
          </Space>
        }
      >
        <Table
          columns={columns}
          dataSource={commentsData?.data || []}
          rowKey="id"
          loading={isLoading}
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) =>
              `${range[0]}-${range[1]} of ${total} comments`,
          }}
        />
      </StyledCard>

      <Modal
        title={editingComment ? 'Edit Comment' : 'Create New Comment'}
        open={isModalVisible}
        onCancel={() => {
          setIsModalVisible(false);
          setEditingComment(null);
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
            label="Comment Content"
            name="content"
            rules={[{ required: true, message: 'Please input comment content!' }]}
          >
            <TextArea
              rows={4}
              placeholder="Enter your comment..."
              showCount
              maxLength={1000}
            />
          </Form.Item>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="Task"
                name="taskId"
                rules={[{ required: true, message: 'Please select a task!' }]}
              >
                <Select
                  placeholder="Select task"
                  showSearch
                  filterOption={(input, option) =>
                    String(option?.children || '').toLowerCase().includes(input.toLowerCase())
                  }
                >
                  {tasksData?.data?.map(task => (
                    <Option key={task.id} value={task.id!}>
                      <CheckSquareOutlined style={{ marginRight: '8px' }} />
                      {task.title}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="Author"
                name="userId"
                rules={[{ required: true, message: 'Please select an author!' }]}
              >
                <Select
                  placeholder="Select author"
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

          <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
            <Space>
              <Button onClick={() => setIsModalVisible(false)}>
                Cancel
              </Button>
              <Button
                type="primary"
                htmlType="submit"
                loading={createCommentMutation.isPending || updateCommentMutation.isPending}
              >
                {editingComment ? 'Update' : 'Create'}
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Comments;
