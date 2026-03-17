# Task Management System - React Frontend

A modern, beautiful React frontend for the Java 21 Task Management System backend.

## 🚀 Technology Stack

### Frontend
- **React 18** - Modern React with hooks
- **TypeScript 5** - Type-safe development
- **Ant Design 5** - Beautiful UI components
- **Styled Components** - CSS-in-JS styling
- **React Query** - Server state management
- **React Router 6** - Client-side routing
- **Recharts** - Data visualization
- **Axios** - HTTP client

### Backend Integration
- **Java 21** - Latest LTS Java version
- **Spring Boot 3.3.0** - REST API framework
- **Port 5555** - Backend server port
- **H2 Database** - In-memory database
- **Lombok** - Code generation
- **MapStruct** - DTO mapping

## 📁 Project Structure

```
src/main/frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   └── Layout/
│   │       └── Layout.tsx
│   ├── pages/
│   │   ├── Dashboard/
│   │   ├── Users/
│   │   ├── Projects/
│   │   ├── Tasks/
│   │   └── Comments/
│   ├── services/
│   │   └── api.ts
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   ├── index.tsx
│   ├── App.css
│   └── index.css
├── package.json
├── tsconfig.json
├── webpack.config.js
└── README.md
```

## 🛠️ Setup Instructions

### Prerequisites
- **Node.js** (v16 or higher)
- **npm** (v8 or higher)
- **Java 21** - Backend must be running on port 5555

### 1. Install Dependencies

```bash
cd src/main/frontend
npm install
```

### 2. Start the Backend Server

Make sure your Java 21 backend is running on port 5555:

```bash
# From the project root
cd Task-Management-System-Feature-UST
./mvnw spring-boot:run
```

The backend will be available at `http://localhost:5555`

### 3. Start the Frontend Development Server

```bash
cd src/main/frontend
npm start
```

The frontend will be available at `http://localhost:3000`

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the frontend root:

```env
REACT_APP_API_URL=http://localhost:5555/api
```

### Proxy Configuration

The webpack dev server is configured to proxy API requests to the backend:

```javascript
// webpack.config.js
proxy: {
  '/api': {
    target: 'http://localhost:5555',
    changeOrigin: true,
    secure: false,
  },
}
```

## 🎨 Features

### 🏠 Dashboard
- **Statistics Cards** - Total users, projects, tasks, comments
- **Data Visualization** - Pie charts for task status, bar charts for priority
- **Recent Activities** - Timeline of recent system activities
- **Top Projects** - Projects ranked by task count
- **Quick Actions** - Easy access to common operations

### 🎨 UI Features
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Dark/Light Theme** - Beautiful gradient backgrounds
- **Smooth Animations** - Hover effects and transitions
- **Modern Components** - Ant Design with custom styling
- **Loading States** - Proper loading indicators
- **Error Handling** - User-friendly error messages

### 🔗 API Integration
- **Type-Safe API** - Full TypeScript integration
- **Error Handling** - Comprehensive error management
- **Request/Response Logging** - Debug-friendly console logs
- **Connection Status** - Backend connectivity checks

## 📊 API Endpoints

The frontend connects to these backend endpoints:

### Users
- `GET /api/users` - Get all users
- `POST /api/users` - Create user
- `PUT /api/users/{id}` - Update user
- `DELETE /api/users/{id}` - Delete user

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/with-task-count` - Get projects with task counts
- `POST /api/projects` - Create project
- `PUT /api/projects/{id}` - Update project
- `DELETE /api/projects/{id}` - Delete project

### Tasks
- `GET /api/tasks` - Get all tasks
- `GET /api/tasks/project/{id}` - Get tasks by project
- `GET /api/tasks/assignee/{id}` - Get tasks by assignee
- `POST /api/tasks` - Create task
- `PUT /api/tasks/{id}` - Update task
- `DELETE /api/tasks/{id}` - Delete task

### Comments
- `GET /api/comments` - Get all comments
- `GET /api/comments/task/{id}` - Get comments by task
- `GET /api/comments/user/{id}` - Get comments by user
- `POST /api/comments` - Create comment
- `PUT /api/comments/{id}` - Update comment
- `DELETE /api/comments/{id}` - Delete comment

## 🎯 Usage

### 1. Navigate the Application
- Use the sidebar menu to navigate between pages
- Click the logo to return to dashboard
- Use the header buttons for additional actions

### 2. Dashboard Overview
- View real-time statistics
- Monitor task distribution
- Track recent activities
- Access quick actions

### 3. Data Management
- View, create, update, and delete records
- Filter and search functionality
- Pagination for large datasets
- Export capabilities (coming soon)

## 🔍 Development

### Building for Production

```bash
npm run build
```

### Running Tests

```bash
npm test
```

### Code Quality

The project uses:
- **TypeScript** for type safety
- **ESLint** for code linting (can be added)
- **Prettier** for code formatting (can be added)

## 🐛 Troubleshooting

### Common Issues

1. **Backend Connection Failed**
   - Ensure Java 21 backend is running on port 5555
   - Check firewall settings
   - Verify API endpoints are accessible

2. **Module Not Found Errors**
   - Run `npm install` to install dependencies
   - Clear node_modules and reinstall if needed

3. **TypeScript Errors**
   - Check `tsconfig.json` configuration
   - Ensure all imports are correct

4. **Proxy Issues**
   - Verify webpack proxy configuration
   - Check backend CORS settings

### Debug Mode

Enable debug logging by setting:
```env
REACT_APP_DEBUG=true
```

## 🚀 Deployment

### Production Build

1. Build the frontend:
   ```bash
   npm run build
   ```

2. Deploy the `dist` folder to your web server

3. Configure the web server to serve the frontend and proxy API requests to the backend

### Docker Deployment (Coming Soon)

```dockerfile
# Dockerfile for frontend
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
FROM nginx:alpine
COPY --from=0 /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **Ant Design** - Beautiful UI components
- **React Query** - Powerful server state management
- **Spring Boot** - Amazing backend framework
- **Java 21** - Latest Java features

## 📞 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the API endpoints

---

**Built with ❤️ using React, TypeScript, and Java 21**
