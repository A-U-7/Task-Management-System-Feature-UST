// TypeScript types matching the Java 21 backend DTOs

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

export interface UserDto {
  id?: number;
  username: string;
  email: string;
  password?: string;
  firstName: string;
  lastName: string;
  role: UserRole;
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
  status: TaskStatus;
  priority: Priority;
  assigneeId?: number;
  projectId: number;
  dueDate?: string;
  createdAt?: string;
  updatedAt?: string;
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
  path?: string;
  statusCode: number;
}

export interface PaginatedResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  first: boolean;
  last: boolean;
}

// Dashboard statistics
export interface DashboardStats {
  totalUsers: number;
  totalProjects: number;
  totalTasks: number;
  totalComments: number;
  tasksByStatus: Record<TaskStatus, number>;
  tasksByPriority: Record<Priority, number>;
  recentActivities: ActivityItem[];
}

export interface ActivityItem {
  id: number;
  type: 'user' | 'project' | 'task' | 'comment';
  action: 'created' | 'updated' | 'deleted';
  description: string;
  timestamp: string;
}

// Form types
export type CreateUserForm = Omit<UserDto, 'id' | 'createdAt'>;
export type CreateProjectForm = Omit<ProjectDto, 'id' | 'createdAt' | 'updatedAt' | 'taskCount'>;
export type CreateTaskForm = Omit<TaskDto, 'id' | 'createdAt' | 'updatedAt'>;
export type CreateCommentForm = Omit<CommentDto, 'id' | 'createdAt'>;
