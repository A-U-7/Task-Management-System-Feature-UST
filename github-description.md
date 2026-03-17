# Task Management System - Full Stack Application

## 📋 Overview
A comprehensive task management system built with Java 21 Spring Boot backend and React TypeScript frontend. Features real-time data synchronization, CRUD operations for users, projects, tasks, and comments with a modern responsive UI.

## 🏗️ Architecture
- **Backend**: Java 21 + Spring Boot 3.x + H2 Database
- **Frontend**: React 18 + TypeScript + Ant Design + React Query
- **Build Tools**: Maven (Backend) + Webpack (Frontend)
- **Real-time Sync**: Auto-refresh every 5 seconds

## ✨ Key Features
- 🔐 User Management (CRUD operations)
- 📁 Project Management with ownership
- 📝 Task Management with status & priority
- 💬 Comment System for collaboration
- 🔄 Real-time data synchronization
- 📊 Dashboard with statistics
- 🎨 Modern responsive UI
- 🔍 Search and filtering capabilities

## 🚀 Quick Start

### Prerequisites
- Java 21+
- Node.js 16+
- Maven 3.6+

### Run Application
```bash
# Start Backend (Port 5555)
mvn spring-boot:run

# Start Frontend (Port 3000)
cd src/main/frontend
npm start
```

### Access Points
- 🌐 Frontend: http://localhost:3000
- 🔧 Backend API: http://localhost:5555/api
- 🗄️ H2 Console: http://localhost:5555/h2-console

## 📡 API Endpoints
- `/api/users` - User management
- `/api/projects` - Project management  
- `/api/tasks` - Task management
- `/api/comments` - Comment management

## 🛠️ Technologies Used
**Backend:**
- Java 21
- Spring Boot 3.x
- Spring Data JPA
- H2 Database
- Maven

**Frontend:**
- React 18
- TypeScript
- Ant Design
- React Query (TanStack Query)
- Webpack
- Axios

## 📱 Features in Detail
- **Dashboard**: Real-time statistics and activity monitoring
- **User Management**: Role-based user system (USER, MANAGER, ADMIN)
- **Project Management**: Create, assign, and track projects
- **Task Management**: Status tracking (TODO, IN_PROGRESS, DONE, CANCELLED)
- **Priority Levels**: LOW, MEDIUM, HIGH, URGENT
- **Comment System**: Threaded discussions on tasks
- **Auto-refresh**: 5-second interval data synchronization

## 🔧 Development Tools
- Postman collection included for API testing
- Comprehensive documentation
- TypeScript for type safety
- Hot reload for rapid development
- Proxy configuration for seamless frontend-backend communication

## 📊 Database Schema
- Users (id, username, email, role, etc.)
- Projects (id, name, description, owner, etc.)
- Tasks (id, title, status, priority, assignee, etc.)
- Comments (id, content, author, task, etc.)

## 🎯 Project Structure
```
src/
├── main/
│   ├── java/com/techie_amit/     # Backend code
│   ├── resources/                 # Configuration
│   └── frontend/                 # Frontend code
└── test/                         # Tests
```

## 📝 Documentation
- Backend-Frontend Integration Guide
- API Documentation
- Setup Instructions
- Command Reference
- JPA Mapping Documentation

## 🔮 Future Enhancements
- [ ] Authentication & Authorization
- [ ] PostgreSQL/MySQL support
- [ ] File attachments
- [ ] Email notifications
- [ ] Advanced reporting
- [ ] Mobile app support

## 🤝 Contributing
1. Fork the repository
2. Create feature branch
3. Commit your changes
4. Push to branch
5. Create Pull Request

## 📄 License
This project is licensed under the MIT License.

---

**Built with ❤️ using Java 21 and React 18**
