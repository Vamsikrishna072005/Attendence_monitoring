# Student Attendance Monitoring System

A full-stack web application for managing student attendance. Built with React, Node.js/Express, and MongoDB Atlas.

## Features

- 👤 **Teacher Authentication**: Secure login and registration
- 👥 **Student Management**: Add, edit, and manage students
- 📋 **Attendance Tracking**: Mark attendance by date and class
- 📊 **Dashboard**: View statistics and quick actions
- 🔐 **Secure**: JWT-based authentication
- 📱 **Responsive**: Works on desktop and mobile devices

## Tech Stack

### Frontend
- React 18
- Vite (fast build tool)
- Axios (HTTP client)
- React Router v6
- CSS3

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose ODM
- JWT Authentication
- bcryptjs (password hashing)

### Database
- MongoDB Atlas (Cloud)

### Deployment
- Render (for both frontend and backend)

## Project Structure

```
hgfd/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   ├── Student.js
│   │   ├── Attendance.js
│   │   └── Teacher.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── students.js
│   │   └── attendance.js
│   ├── .env
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── api.js
│   │   ├── components/
│   │   │   ├── Navigation.jsx
│   │   │   └── Navigation.css
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Login.css
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Dashboard.css
│   │   │   ├── Students.jsx
│   │   │   ├── Students.css
│   │   │   ├── Attendance.jsx
│   │   │   └── Attendance.css
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   ├── .env.example
│   └── package.json
└── README.md
```

## Installation

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Update MongoDB URI in .env:**
   - Get your MongoDB Atlas connection string
   - Update the `MONGODB_URI` in `.env` file

4. **Start the backend server:**
   ```bash
   npm start
   ```
   Backend runs on: `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create .env file:**
   ```bash
   copy .env.example .env
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```
   Frontend runs on: `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register teacher
- `POST /api/auth/login` - Login teacher

### Students
- `GET /api/students` - Get all students
- `GET /api/students/:id` - Get student by ID
- `POST /api/students` - Create new student
- `PUT /api/students/:id` - Update student
- `DELETE /api/students/:id` - Delete student

### Attendance
- `GET /api/attendance` - Get all attendance records
- `GET /api/attendance/date/:date` - Get attendance by date
- `GET /api/attendance/student/:studentId` - Get student attendance
- `POST /api/attendance` - Mark attendance
- `PUT /api/attendance/:id` - Update attendance
- `DELETE /api/attendance/:id` - Delete attendance record

## MongoDB Atlas Setup

1. **Create MongoDB Atlas Account:**
   - Visit: https://www.mongodb.com/cloud/atlas
   - Sign up for free account

2. **Create Cluster:**
   - Select "Build a Database" → Choose "Free" tier
   - Name your cluster
   - Select region (closest to you)

3. **Create Database User:**
   - Go to Database Access
   - Create username and password
   - Copy credentials for .env file

4. **Get Connection String:**
   - Go to Clusters → Connect
   - Choose "Drivers" method
   - Copy connection string
   - Replace `<username>:<password>` with actual credentials

## Deployment on Render

### Backend Deployment

1. **Push code to GitHub** (if not already done)

2. **Create New Web Service on Render:**
   - Visit: https://render.com
   - Connect GitHub repository
   - Select backend folder
   - Set environment variables from .env

3. **Frontend Deployment:**
   - Create another Web Service for frontend
   - Update API URL to point to deployed backend

## Testing

### Test Data

**Teacher Login:**
- Email: teacher@example.com
- Password: password123

**Test Students:**
1. Name: John Doe, Roll No: 101, Class: A
2. Name: Jane Smith, Roll No: 102, Class: A
3. Name: Mike Johnson, Roll No: 201, Class: B

### Testing Steps

1. **Register a new teacher**
2. **Add students** to the system
3. **Mark attendance** for students
4. **View attendance** records
5. **Check dashboard** statistics

## Features Explained

### Dashboard
- Shows total students
- Today's present/absent count
- Quick navigation to main features

### Student Management
- Add new students with details
- Search students by name, roll no, or email
- Delete student records

### Attendance Marking
- Select date and class
- Mark attendance (Present/Absent/Leave)
- View attendance records by date

## Security Features

- Password hashing with bcryptjs
- JWT token-based authentication
- CORS enabled for security
- Environment variables for sensitive data

## Troubleshooting

### MongoDB Connection Issues
- Verify connection string in .env
- Check network access in MongoDB Atlas
- Ensure IP address is whitelisted

### CORS Errors
- Check frontend API URL matches backend
- Verify CORS middleware in Express

### Port Already in Use
- Change PORT in backend .env
- Change port in frontend vite.config.js

## Future Enhancements

- [ ] Generate attendance reports (PDF/Excel)
- [ ] Email notifications for absent students
- [ ] Parent dashboard to view attendance
- [ ] SMS alerts
- [ ] Advanced analytics and charts
- [ ] Biometric attendance integration
- [ ] Mobile app for teachers

## License

MIT License - Free to use and modify

## Support

For issues or questions, please check the MongoDB Atlas and Render documentation or create an issue in the repository.

## Authors

Created with ❤️ for educational institutions
