# 🔗 Frontend-Backend Connection Guide

---

## 🚀 **Task Management System - Java 21 + React 18**

<div style="background: #000; color: #00ff88; padding: 20px; border-radius: 10px; font-family: monospace;">

### **🌐 Connection Overview**

```
🟨 Frontend: http://localhost:3000 (React 18 + TypeScript)
     ⬇️
🟦 Backend: http://localhost:5555/api (Java 21 + Spring Boot)
```

---

## 📋 **Step-by-Step Connection Process**

### **Step 1️⃣: Backend Setup - Java 21 Spring Boot**

Ensure your Java backend is running and properly configured:

#### **Backend Configuration:**
```java
@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api")
public class UserController {
    
    @GetMapping("/users")
    public ApiResponse<List<UserDto>> getAllUsers() {
        // Your implementation
        return new ApiResponse<>("All users retrieved successfully", userService.getAllUsers());
    }
    
    @PostMapping("/users")
    public ApiResponse<UserDto> createUser(@RequestBody CreateUserForm userForm) {
        // Create user logic
        return new ApiResponse<>("User created successfully", userService.createUser(userForm));
    }
}
```

#### **Start Backend:**
```bash
./mvnw spring-boot:run
```
✅ **Backend runs on:** `http://localhost:5555`

---

### **Step 2️⃣: Frontend API Service Configuration**

Create the API service layer to connect React with Java backend:

#### **File:** `src/services/api.ts`
```typescript
import axios, { AxiosInstance } from 'axios';

class ApiService {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: 'http://localhost:5555/api', // 🔥 Backend URL
      timeout: 15000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor for logging
    this.client.interceptors.request.use(
      (config) => {
        console.log(`🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`);
        return config;
      }
    );

    // Response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => {
        console.log(`✅ API Response: ${response.config.method?.toUpperCase()} ${response.config.url}`);
        return response;
      },
      (error) => {
        console.error('❌ API Error:', error.response?.data || error.message);
        return Promise.reject(error);
      }
    );
  }

  // Users API methods
  async getUsers(): Promise<ApiResponse<UserDto[]>> {
    return this.client.get('/users').then(res => res.data);
  }

  async createUser(user: CreateUserForm): Promise<ApiResponse<UserDto>> {
    return this.client.post('/users', user).then(res => res.data);
  }

  async updateUser(id: number, user: CreateUserForm): Promise<ApiResponse<UserDto>> {
    return this.client.put(`/users/${id}`, user).then(res => res.data);
  }

  async deleteUser(id: number): Promise<ApiResponse<void>> {
    return this.client.delete(`/users/${id}`).then(res => res.data);
  }

  // Similar methods for Projects, Tasks, Comments...
}

export const apiService = new ApiService();
```

---

### **Step 3️⃣: TypeScript Types - Matching Java DTOs**

Create TypeScript interfaces that match your Java DTOs exactly:

#### **File:** `src/types/index.ts`
```typescript
// Must match Java DTOs exactly
export interface UserDto {
  id?: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole; // ADMIN | MANAGER | USER
  createdAt?: string;
}

export interface ProjectDto {
  id?: number;
  name: string;
  description?: string;
  ownerId: number;
  createdAt?: string;
  updatedAt?: string;
  taskCount?: number; // For projects with task count endpoint
}

export interface TaskDto {
  id?: number;
  title: string;
  description?: string;
  status: TaskStatus; // TODO | IN_PROGRESS | DONE | CANCELLED
  priority: Priority; // LOW | MEDIUM | HIGH | URGENT
  assigneeId?: number;
  projectId: number;
  dueDate?: string;
}

export interface CommentDto {
  id?: number;
  content: string;
  taskId: number;
  userId: number;
  createdAt?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  timestamp: string;
  statusCode: number;
}

// Enums matching Java enums
export enum UserRole {
  ADMIN = 'ADMIN',
  MANAGER = 'MANAGER',
  USER = 'USER'
}

export enum TaskStatus {
  TODO = 'TODO',
  IN_PROGRESS = 'IN_PROGRESS',
  DONE = 'DONE',
  CANCELLED = 'CANCELLED'
}

export enum Priority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  URGENT = 'URGENT'
}
```

---

### **Step 4️⃣: React Query Integration**

Set up React Query for data fetching and caching:

#### **File:** `src/App.tsx`
```typescript
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Create React Query client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
    mutations: {
      retry: 1,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Routes>
          <Route path="/users" element={<Users />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/comments" element={<Comments />} />
        </Routes>
      </Router>
    </QueryClientProvider>
  );
}
```

---

### **Step 5️⃣: Component Implementation - Users Example**

Implement React components with full CRUD operations:

#### **File:** `src/pages/Users/Users.tsx`
```typescript
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Table, Button, Modal, Form, message, Card, Space, Popconfirm, Tag, Statistic, Row, Col } from 'antd';
import { UserOutlined, PlusOutlined, EditOutlined, DeleteOutlined, ReloadOutlined } from '@ant-design/icons';
import apiService from '@/services/api';
import { UserDto, CreateUserForm, UserRole } from '@/types';

const Users: React.FC = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingUser, setEditingUser] = useState<UserDto | null>(null);
  const [form] = Form.useForm();
  const queryClient = useQueryClient();

  // 🔥 Fetch users from backend
  const { data: usersData, isLoading, error, refetch } = useQuery({
    queryKey: ['users'],
    queryFn: () => apiService.getUsers(),
  });

  // 🔥 Create user mutation
  const createUserMutation = useMutation({
    mutationFn: (userData: CreateUserForm) => apiService.createUser(userData),
    onSuccess: () => {
      message.success('User created successfully!');
      queryClient.invalidateQueries({ queryKey: ['users'] }); // Refresh data
      setIsModalVisible(false);
      form.resetFields();
    },
    onError: (error: any) => {
      message.error(error.message || 'Failed to create user');
    },
  });

  // 🔥 Update user mutation
  const updateUserMutation = useMutation({
    mutationFn: ({ id, userData }: { id: number; userData: CreateUserForm }) =>
      apiService.updateUser(id, userData),
    onSuccess: () => {
      message.success('User updated successfully!');
      queryClient.invalidateQueries({ queryKey: ['users'] });
      setIsModalVisible(false);
      setEditingUser(null);
      form.resetFields();
    },
    onError: (error: any) => {
      message.error(error.message || 'Failed to update user');
    },
  });

  // 🔥 Delete user mutation
  const deleteUserMutation = useMutation({
    mutationFn: (id: number) => apiService.deleteUser(id),
    onSuccess: () => {
      message.success('User deleted successfully!');
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
    onError: (error: any) => {
      message.error(error.message || 'Failed to delete user');
    },
  });

  const handleSubmit = async (values: CreateUserForm) => {
    if (editingUser) {
      updateUserMutation.mutate({ id: editingUser.id!, userData: values });
    } else {
      createUserMutation.mutate(values);
    }
  };

  const getRoleColor = (role: UserRole) => {
    switch (role) {
      case UserRole.ADMIN: return 'red';
      case UserRole.MANAGER: return 'blue';
      case UserRole.USER: return 'green';
      default: return 'default';
    }
  };

  const columns = [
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
      title: 'Name',
      key: 'name',
      render: (_: any, record: UserDto) => `${record.firstName} ${record.lastName}`,
    },
    {
      title: 'Role',
      dataIndex: 'role',
      key: 'role',
      render: (role: UserRole) => (
        <Tag color={getRoleColor(role)}>{role}</Tag>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: any, record: UserDto) => (
        <Space>
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => handleEditUser(record)}
          >
            Edit
          </Button>
          <Popconfirm
            title="Are you sure you want to delete this user?"
            onConfirm={() => deleteUserMutation.mutate(record.id!)}
          >
            <Button
              type="link"
              danger
              icon={<DeleteOutlined />}
            >
              Delete
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  if (error) {
    return <Card title="Error">Cannot connect to backend. Please check your connection.</Card>;
  }

  const totalUsers = usersData?.data?.length || 0;
  const adminUsers = usersData?.data?.filter(u => u.role === UserRole.ADMIN).length || 0;
  const managerUsers = usersData?.data?.filter(u => u.role === UserRole.MANAGER).length || 0;
  const regularUsers = usersData?.data?.filter(u => u.role === UserRole.USER).length || 0;

  return (
    <div>
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={6}>
          <Card>
            <Statistic title="Total Users" value={totalUsers} prefix={<UserOutlined />} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="Admins" value={adminUsers} valueStyle={{ color: '#ff4d4f' }} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="Managers" value={managerUsers} valueStyle={{ color: '#1890ff' }} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="Regular Users" value={regularUsers} valueStyle={{ color: '#52c41a' }} />
          </Card>
        </Col>
      </Row>

      <Card
        title="Users Management"
        extra={
          <Space>
            <Button icon={<ReloadOutlined />} onClick={() => refetch()} loading={isLoading}>
              Refresh
            </Button>
            <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsModalVisible(true)}>
              Add User
            </Button>
          </Space>
        }
      >
        <Table
          columns={columns}
          dataSource={usersData?.data || []}
          rowKey="id"
          loading={isLoading}
        />
      </Card>

      <Modal
        title={editingUser ? 'Edit User' : 'Create User'}
        open={isModalVisible}
        onCancel={() => {
          setIsModalVisible(false);
          setEditingUser(null);
          form.resetFields();
        }}
        footer={null}
      >
        <Form form={form} onFinish={handleSubmit} layout="vertical">
          <Form.Item name="username" rules={[{ required: true, message: 'Please input username!' }]}>
            <Input placeholder="Username" />
          </Form.Item>
          <Form.Item name="email" rules={[{ required: true, message: 'Please input email!' }]}>
            <Input placeholder="Email" />
          </Form.Item>
          <Form.Item name="firstName" rules={[{ required: true, message: 'Please input first name!' }]}>
            <Input placeholder="First Name" />
          </Form.Item>
          <Form.Item name="lastName" rules={[{ required: true, message: 'Please input last name!' }]}>
            <Input placeholder="Last Name" />
          </Form.Item>
          <Form.Item name="role" rules={[{ required: true, message: 'Please select role!' }]}>
            <Select placeholder="Select Role">
              <Select.Option value={UserRole.ADMIN}>Admin</Select.Option>
              <Select.Option value={UserRole.MANAGER}>Manager</Select.Option>
              <Select.Option value={UserRole.USER}>User</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
            <Space>
              <Button onClick={() => setIsModalVisible(false)}>Cancel</Button>
              <Button
                type="primary"
                htmlType="submit"
                loading={createUserMutation.isPending || updateUserMutation.isPending}
              >
                {editingUser ? 'Update' : 'Create'}
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Users;
```

---

### **Step 6️⃣: Webpack Proxy Configuration**

Configure webpack to proxy API requests to backend during development:

#### **File:** `webpack.config.js`
```javascript
module.exports = {
  // ... other config
  devServer: {
    port: 3000,
    hot: true,
    open: true,
    proxy: {
      '/api': {
        target: 'http://localhost:5555', // 🔥 Backend URL
        changeOrigin: true,
        secure: false,
        logLevel: 'debug',
      },
    },
  },
};
```

✅ **This allows frontend to call `/api/users` which gets proxied to `http://localhost:5555/api/users`**

---

### **Step 7️⃣: CORS Configuration in Java Backend**

Ensure your Java backend allows requests from frontend:

#### **File:** `src/main/java/.../config/WebConfig.java`
```java
@Configuration
@EnableWebMvc
public class WebConfig implements WebMvcConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins("http://localhost:3000") // 🔥 Frontend URL
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                .allowedHeaders("*")
                .allowCredentials(true);
    }
}
```

#### **Or using @CrossOrigin annotations:**
```java
@CrossOrigin(origins = "http://localhost:3000", maxAge = 3600)
@RestController
@RequestMapping("/api")
public class UserController {
    // Controller methods
}
```

---

### **Step 8️⃣: Testing the Connection**

Verify everything is working correctly:

#### **Start Both Servers:**
```bash
# Backend (Terminal 1)
./mvnw spring-boot:run

# Frontend (Terminal 2)
npm start
```

#### **Test API Endpoints:**
- **Users:** `http://localhost:5555/api/users`
- **Projects:** `http://localhost:5555/api/projects`
- **Tasks:** `http://localhost:5555/api/tasks`
- **Comments:** `http://localhost:5555/api/comments`

#### **Test Frontend:**
`http://localhost:3000`

✅ **You should see the full Task Management System UI**

---

## 🎯 **Complete Connection Flow**

```
🟨 React Frontend (Port 3000)
1. User interacts with UI
2. React Query calls API service
3. Axios sends HTTP request
4. Webpack proxies to backend

⬇️ HTTP Request ⬇️

🟦 Java Backend (Port 5555)
1. Spring Boot receives request
2. Controller processes business logic
3. Service layer handles data
4. Repository interacts with database
5. Response sent back as JSON

⬆️ JSON Response ⬆️

🟨 React Frontend Updates
1. React Query receives response
2. Cache is updated
3. Component re-renders
4. UI shows new data
5. User sees updated information
```

---

## 🔧 **Key Configuration Files**

### **Essential Files for Connection:**
- `src/services/api.ts` - API service layer
- `src/types/index.ts` - TypeScript interfaces
- `webpack.config.js` - Development proxy
- `src/App.tsx` - React Query setup
- `Java WebConfig.java` - CORS configuration

---

## ✅ **Success Checklist**

### **Your frontend-backend connection is working when:**
- ✅ Backend starts on port 5555 without errors
- ✅ Frontend starts on port 3000 without errors
- ✅ Browser console shows no JavaScript errors
- ✅ Network tab shows successful API requests
- ✅ UI displays data from backend
- ✅ CRUD operations work in UI
- ✅ Data persists in database

---

## 🚨 **If you're still getting errors:**

1. Check browser console (F12) for specific error messages
2. Verify both servers are running on correct ports
3. Ensure CORS is properly configured in Java
4. Check that API endpoints match controller mappings
5. Verify TypeScript types match Java DTOs exactly
6. Check webpack proxy configuration

---

## 🎉 **Connection Complete!**

Your React frontend is now fully connected to your Java 21 backend!  
Enjoy your Task Management System with real-time data synchronization.

---

<div style="background: #111; color: #00ccff; padding: 15px; border-radius: 8px; margin-top: 20px; text-align: center; font-weight: bold;">
🌟 **Frontend URL:** http://localhost:3000  
🌟 **Backend URL:** http://localhost:5555/api  
🌟 **Status:** CONNECTED & READY! 🚀
</div>

</div>
