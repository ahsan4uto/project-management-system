# 📋 Project Management & Task Tracking System

A full-stack web application for managing projects and tasks within a software development team.

## 🚀 Features

- ✅ User Authentication (Login/Register)
- ✅ Role-Based Access Control (Admin, Project Manager, Developer)
- ✅ Project Management (CRUD operations)
- ✅ Task Management with status tracking
- ✅ Multi-user task assignment
- ✅ Real-time Dashboard with statistics
- ✅ Responsive UI

## 🛠️ Tech Stack

**Frontend:**
- React.js
- Axios
- CSS3

**Backend:**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Bcrypt

**Database:**
- MongoDB (Docker)

## 📁 Project Structure
```
project-management-system/
├── backend/          # Node.js + Express API
├── frontend/         # React application
└── docker-compose.yml # MongoDB container
```

## 🔧 Installation & Setup

### Prerequisites
- Node.js 20+ 
- Docker & Docker Compose
- Git

### 1. Clone Repository
```bash
git clone https://github.com/YOUR-USERNAME/project-management-system.git
cd project-management-system
```

### 2. Setup Backend
```bash
cd backend
npm install
```

Create `.env` file:
```
PORT=5000
MONGODB_URI=mongodb://admin:admin123@localhost:27017/project-management?authSource=admin
JWT_SECRET=your_secret_key_here
```

### 3. Setup Frontend
```bash
cd ../frontend
npm install
```

### 4. Start MongoDB (Docker)
```bash
cd ..
docker-compose up -d
```

### 5. Run Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### 6. Access Application
Open browser: http://localhost:5173

## 👤 Test Credentials

| Role             | Email              | Password  |
|------------------|-------------------|-----------|
| Admin            | admin@test.com    | admin123  |
| Project Manager  | pm@test.com       | pm123     |
| Developer        | dev@test.com      | dev123    |

## 📸 Screenshots

(Add screenshots here)

## 🔐 User Roles & Permissions

**Admin:**
- Full access to all features
- Can create/edit/delete projects
- Can manage all tasks

**Project Manager:**
- Can create/edit/delete projects
- Can manage all tasks

**Developer:**
- Read-only access to projects
- Can create/edit/delete tasks

## 🌟 Key Features Explained

### Dashboard
- Real-time statistics
- Project count
- Task status tracking

### Project Management
- Create projects with team members
- Track project status
- Assign multiple team members

### Task Management
- Create tasks with priorities
- Status tracking (To Do, In Progress, Completed)
- Assign to multiple users
- Color-coded status badges

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/users` - Get all users

### Projects
- `GET /api/projects` - Get all projects
- `POST /api/projects` - Create project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Tasks
- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

## 🐛 Troubleshooting

**MongoDB Connection Error:**
```bash
docker-compose down
docker-compose up -d
```

**Port Already in Use:**
```bash
# Check what's using the port
sudo lsof -i :5000
# Kill the process
sudo kill -9 <PID>
```

## 🚀 Future Enhancements

- [ ] File attachments for tasks
- [ ] Comments/Discussion on tasks
- [ ] Email notifications
- [ ] Real-time updates with Socket.io
- [ ] Export reports to PDF
- [ ] Mobile responsive design

## 👨‍💻 Author

Your Name - [Your Email]

## 📄 License

This project is open source and available under the MIT License.
