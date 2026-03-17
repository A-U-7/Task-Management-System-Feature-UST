import axios, { AxiosInstance, AxiosResponse } from 'axios';
import { 
  UserDto, 
  ProjectDto, 
  TaskDto, 
  CommentDto, 
  ApiResponse, 
  PaginatedResponse,
  DashboardStats,
  CreateUserForm,
  CreateProjectForm,
  CreateTaskForm,
  CreateCommentForm
} from '@/types';

class ApiService {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5555/api',
      timeout: 15000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor
    this.client.interceptors.request.use(
      (config) => {
        console.log(`🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`);
        if (config.data) {
          console.log('📤 Request Data:', config.data);
        }
        return config;
      },
      (error) => {
        console.error('❌ Request Error:', error);
        return Promise.reject(error);
      }
    );

    // Response interceptor
    this.client.interceptors.response.use(
      (response: AxiosResponse<ApiResponse<any>>) => {
        console.log(`✅ API Response: ${response.config.method?.toUpperCase()} ${response.config.url}`);
        console.log('📥 Response Data:', response.data);
        return response;
      },
      (error) => {
        console.error('❌ API Error:', error.response?.data || error.message);
        
        // Enhanced error handling
        if (error.response?.status === 404) {
          error.message = 'Resource not found';
        } else if (error.response?.status === 500) {
          error.message = 'Server error. Please try again later.';
        } else if (error.code === 'ECONNREFUSED') {
          error.message = 'Cannot connect to backend. Please ensure the server is running on port 5555.';
        }
        
        return Promise.reject(error);
      }
    );
  }

  // Generic API methods
  private async request<T>(method: string, url: string, data?: any): Promise<ApiResponse<T>> {
    try {
      const response = await this.client.request<ApiResponse<T>>({
        method,
        url,
        data,
      });
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || error.message || 'An error occurred');
    }
  }

  // User API
  async getUsers(): Promise<ApiResponse<UserDto[]>> {
    return this.request<UserDto[]>('GET', '/users');
  }

  async getUserById(id: number): Promise<ApiResponse<UserDto>> {
    return this.request<UserDto>('GET', `/users/${id}`);
  }

  async createUser(user: CreateUserForm): Promise<ApiResponse<UserDto>> {
    return this.request<UserDto>('POST', '/users', user);
  }

  async updateUser(id: number, user: CreateUserForm): Promise<ApiResponse<UserDto>> {
    return this.request<UserDto>('PUT', `/users/${id}`, user);
  }

  async deleteUser(id: number): Promise<ApiResponse<void>> {
    return this.request<void>('DELETE', `/users/${id}`);
  }

  async searchUsers(query: string): Promise<ApiResponse<UserDto[]>> {
    return this.request<UserDto[]>('GET', `/users/search?query=${encodeURIComponent(query)}`);
  }

  // Project API
  async getProjects(): Promise<ApiResponse<ProjectDto[]>> {
    return this.request<ProjectDto[]>('GET', '/projects');
  }

  async getProjectById(id: number): Promise<ApiResponse<ProjectDto>> {
    return this.request<ProjectDto>('GET', `/projects/${id}`);
  }

  async createProject(project: CreateProjectForm): Promise<ApiResponse<ProjectDto>> {
    return this.request<ProjectDto>('POST', '/projects', project);
  }

  async updateProject(id: number, project: CreateProjectForm): Promise<ApiResponse<ProjectDto>> {
    return this.request<ProjectDto>('PUT', `/projects/${id}`, project);
  }

  async deleteProject(id: number): Promise<ApiResponse<void>> {
    return this.request<void>('DELETE', `/projects/${id}`);
  }

  async getProjectsWithTaskCount(): Promise<ApiResponse<ProjectDto[]>> {
    return this.request<ProjectDto[]>('GET', '/projects/with-task-count');
  }

  // Task API
  async getTasks(): Promise<ApiResponse<TaskDto[]>> {
    return this.request<TaskDto[]>('GET', '/tasks');
  }

  async getTaskById(id: number): Promise<ApiResponse<TaskDto>> {
    return this.request<TaskDto>('GET', `/tasks/${id}`);
  }

  async createTask(task: CreateTaskForm): Promise<ApiResponse<TaskDto>> {
    return this.request<TaskDto>('POST', '/tasks', task);
  }

  async updateTask(id: number, task: CreateTaskForm): Promise<ApiResponse<TaskDto>> {
    return this.request<TaskDto>('PUT', `/tasks/${id}`, task);
  }

  async deleteTask(id: number): Promise<ApiResponse<void>> {
    return this.request<void>('DELETE', `/tasks/${id}`);
  }

  async getTasksByProject(projectId: number): Promise<ApiResponse<TaskDto[]>> {
    return this.request<TaskDto[]>('GET', `/tasks/project/${projectId}`);
  }

  async getTasksByAssignee(assigneeId: number): Promise<ApiResponse<TaskDto[]>> {
    return this.request<TaskDto[]>('GET', `/tasks/assignee/${assigneeId}`);
  }

  async getTasksByStatus(status: string): Promise<ApiResponse<TaskDto[]>> {
    return this.request<TaskDto[]>('GET', `/tasks/status/${status}`);
  }

  // Comment API
  async getComments(): Promise<ApiResponse<CommentDto[]>> {
    return this.request<CommentDto[]>('GET', '/comments');
  }

  async getCommentById(id: number): Promise<ApiResponse<CommentDto>> {
    return this.request<CommentDto>('GET', `/comments/${id}`);
  }

  async createComment(comment: CreateCommentForm): Promise<ApiResponse<CommentDto>> {
    return this.request<CommentDto>('POST', '/comments', comment);
  }

  async updateComment(id: number, comment: CreateCommentForm): Promise<ApiResponse<CommentDto>> {
    return this.request<CommentDto>('PUT', `/comments/${id}`, comment);
  }

  async deleteComment(id: number): Promise<ApiResponse<void>> {
    return this.request<void>('DELETE', `/comments/${id}`);
  }

  async getCommentsByTask(taskId: number): Promise<ApiResponse<CommentDto[]>> {
    return this.request<CommentDto[]>('GET', `/comments/task/${taskId}`);
  }

  async getCommentsByUser(userId: number): Promise<ApiResponse<CommentDto[]>> {
    return this.request<CommentDto[]>('GET', `/comments/user/${userId}`);
  }

  // Health check
  async healthCheck(): Promise<boolean> {
    try {
      await this.client.get('/health');
      return true;
    } catch {
      return false;
    }
  }
}

// Export singleton instance
export const apiService = new ApiService();
export default apiService;
