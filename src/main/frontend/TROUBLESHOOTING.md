# Frontend Setup & Troubleshooting Guide

## 🚀 Quick Start

### 1. Install Dependencies
```bash
cd src/main/frontend
npm install
```

### 2. Start Backend (Port 5555)
```bash
# From project root
cd Task-Management-System-Feature-UST
./mvnw spring-boot:run
```

### 3. Start Frontend (Port 3000)
```bash
cd src/main/frontend
npm start
```

## 🔧 Common Issues & Solutions

### Issue 1: Module Not Found Errors
**Problem:** `Cannot find module 'react'` or similar errors

**Solution:**
```bash
# Clear cache and reinstall
cd src/main/frontend
rm -rf node_modules package-lock.json
npm install
```

### Issue 2: TypeScript Path Aliases Not Working
**Problem:** `Cannot find module '@/services/api'`

**Solution:** The webpack alias is configured. If still not working:
1. Restart the dev server
2. Check `tsconfig.json` paths configuration
3. Ensure `webpack.config.js` has the alias setup

### Issue 3: Backend Connection Failed
**Problem:** Frontend shows "Cannot connect to backend"

**Solution:**
1. Ensure Java 21 backend is running on port 5555
2. Check if backend is accessible: `http://localhost:5555/api/users`
3. Verify proxy configuration in `webpack.config.js`

### Issue 4: Port Already in Use
**Problem:** `Port 3000 is already in use`

**Solution:**
```bash
# Kill process on port 3000 (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Or use different port
npm start -- --port 3001
```

### Issue 5: React Query Devtools Error
**Problem:** Import error for ReactQueryDevtools

**Solution:** This has been fixed in the latest version. Devtools are optional.

## 📦 Dependencies Check

Make sure these key dependencies are installed:
- react: ^18.2.0
- react-dom: ^18.2.0
- @tanstack/react-query: ^5.0.0
- antd: ^5.12.0
- @ant-design/icons: ^5.2.0
- axios: ^1.3.0
- typescript: ^5.2.0

## 🌐 Network Configuration

### Proxy Setup
The frontend proxies all `/api` requests to `http://localhost:5555`

### CORS Configuration
Backend should allow requests from `http://localhost:3000`

## 🐛 Debug Mode

Enable debug logging:
```bash
# Set environment variable
set DEBUG=*
npm start
```

## 📱 Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🔄 Development Workflow

1. Start backend first (port 5555)
2. Start frontend (port 3000)
3. Open browser to `http://localhost:3000`
4. Check browser console for any errors

## 📞 Still Having Issues?

1. Check browser console (F12)
2. Check terminal output
3. Verify backend is running
4. Clear browser cache
5. Reinstall dependencies

## ✅ Success Indicators

- Frontend loads at `http://localhost:3000`
- Dashboard shows statistics from backend
- No console errors
- API requests visible in Network tab
