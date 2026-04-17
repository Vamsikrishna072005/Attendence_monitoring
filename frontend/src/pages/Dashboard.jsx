import React, { useState, useEffect } from 'react';
import { studentAPI, attendanceAPI } from '../api/api';
import './Dashboard.css';

function Dashboard({ user }) {
  const [stats, setStats] = useState({
    totalStudents: 0,
    presentToday: 0,
    absentToday: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const studentsResponse = await studentAPI.getAll();
      const attendanceResponse = await attendanceAPI.getAll();

      const today = new Date().toDateString();
      const todayRecords = attendanceResponse.data.filter(
        (record) => new Date(record.date).toDateString() === today
      );

      const presentCount = todayRecords.filter((r) => r.status === 'present').length;
      const absentCount = todayRecords.filter((r) => r.status === 'absent').length;

      setStats({
        totalStudents: studentsResponse.data.length,
        presentToday: presentCount,
        absentToday: absentCount,
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-container">
      <div className="container">
        <h1>Welcome, {user?.name}!</h1>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-content">
              <h3>Total Students</h3>
              <p className="stat-number">{stats.totalStudents}</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-content">
              <h3>Present Today</h3>
              <p className="stat-number present">{stats.presentToday}</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">❌</div>
            <div className="stat-content">
              <h3>Absent Today</h3>
              <p className="stat-number absent">{stats.absentToday}</p>
            </div>
          </div>
        </div>

        <div className="quick-actions">
          <h2>Quick Actions</h2>
          <div className="action-buttons">
            <a href="/students" className="action-btn">
              📝 Manage Students
            </a>
            <a href="/attendance" className="action-btn">
              📋 Mark Attendance
            </a>
          </div>
        </div>

        <div className="info-section">
          <h2>System Information</h2>
          <div className="info-content">
            <p>
              <strong>Application:</strong> Student Attendance Monitoring System
            </p>
            <p>
              <strong>Version:</strong> 1.0.0
            </p>
            <p>
              <strong>Database:</strong> MongoDB Atlas
            </p>
            <p>
              <strong>Current User:</strong> {user?.name} ({user?.email})
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
