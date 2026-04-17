import React, { useState, useEffect } from 'react';
import { studentAPI, attendanceAPI } from '../api/api';
import './Attendance.css';

function Attendance() {
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedClass, setSelectedClass] = useState('');
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [viewMode, setViewMode] = useState('mark'); // 'mark' or 'view'
  const [attendanceRecords, setAttendanceRecords] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await studentAPI.getAll();
      setStudents(response.data);

      // Extract unique classes
      const uniqueClasses = [...new Set(response.data.map((s) => s.class))];
      setClasses(uniqueClasses);

      if (uniqueClasses.length > 0 && !selectedClass) {
        setSelectedClass(uniqueClasses[0]);
      }
    } catch (error) {
      setMessage('Error fetching data: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAttendanceChange = (studentId, status) => {
    setAttendance({
      ...attendance,
      [studentId]: status,
    });
  };

  const handleSubmit = async () => {
    if (!selectedClass) {
      setMessage('❌ Please select a class');
      return;
    }

    if (Object.keys(attendance).length === 0) {
      setMessage('❌ Please mark attendance for at least one student');
      return;
    }

    try {
      const classStudents = students.filter((s) => s.class === selectedClass);

      for (const student of classStudents) {
        if (attendance[student._id]) {
          await attendanceAPI.mark({
            studentId: student._id,
            date: selectedDate,
            status: attendance[student._id],
            class: selectedClass,
          });
        }
      }

      setMessage('✅ Attendance marked successfully');
      setAttendance({});
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('❌ Error marking attendance: ' + error.message);
    }
  };

  const fetchAttendanceRecords = async () => {
    try {
      const response = await attendanceAPI.getByDate(selectedDate);
      setAttendanceRecords(response.data);
    } catch (error) {
      setMessage('Error fetching records: ' + error.message);
    }
  };

  useEffect(() => {
    if (viewMode === 'view') {
      fetchAttendanceRecords();
    }
  }, [viewMode, selectedDate]);

  const classStudents = students.filter((s) => s.class === selectedClass);

  return (
    <div className="attendance-container">
      <div className="container">
        <h1>📋 Attendance Management</h1>

        {message && (
          <div className={`alert ${message.includes('✅') ? 'alert-success' : 'alert-error'}`}>
            {message}
          </div>
        )}

        <div className="mode-toggle">
          <button
            className={`mode-btn ${viewMode === 'mark' ? 'active' : ''}`}
            onClick={() => setViewMode('mark')}
          >
            ✏️ Mark Attendance
          </button>
          <button
            className={`mode-btn ${viewMode === 'view' ? 'active' : ''}`}
            onClick={() => setViewMode('view')}
          >
            👁️ View Records
          </button>
        </div>

        <div className="controls">
          <div className="form-group">
            <label>Date</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            />
          </div>

          {classes.length > 0 && (
            <div className="form-group">
              <label>Class</label>
              <select value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)}>
                {classes.map((cls) => (
                  <option key={cls} value={cls}>
                    {cls}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {viewMode === 'mark' ? (
          <>
            {loading ? (
              <div className="loading">Loading students...</div>
            ) : classStudents.length > 0 ? (
              <>
                <div className="attendance-grid">
                  {classStudents.map((student) => (
                    <div key={student._id} className="student-attendance-card">
                      <h3>{student.name}</h3>
                      <p className="roll-no">Roll No: {student.rollNo}</p>

                      <div className="attendance-options">
                        <button
                          className={`attendance-btn present ${
                            attendance[student._id] === 'present' ? 'active' : ''
                          }`}
                          onClick={() => handleAttendanceChange(student._id, 'present')}
                        >
                          ✅ Present
                        </button>
                        <button
                          className={`attendance-btn absent ${
                            attendance[student._id] === 'absent' ? 'active' : ''
                          }`}
                          onClick={() => handleAttendanceChange(student._id, 'absent')}
                        >
                          ❌ Absent
                        </button>
                        <button
                          className={`attendance-btn leave ${
                            attendance[student._id] === 'leave' ? 'active' : ''
                          }`}
                          onClick={() => handleAttendanceChange(student._id, 'leave')}
                        >
                          📋 Leave
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="submit-section">
                  <button className="btn btn-success" onClick={handleSubmit}>
                    Save Attendance
                  </button>
                </div>
              </>
            ) : (
              <div className="empty-state">
                <p>No students in this class</p>
              </div>
            )}
          </>
        ) : (
          <>
            {attendanceRecords.length > 0 ? (
              <div className="records-table-container">
                <table>
                  <thead>
                    <tr>
                      <th>Student Name</th>
                      <th>Roll No</th>
                      <th>Class</th>
                      <th>Status</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {attendanceRecords.map((record) => (
                      <tr key={record._id}>
                        <td>{record.studentId.name}</td>
                        <td>{record.studentId.rollNo}</td>
                        <td>{record.class}</td>
                        <td>
                          <span className={`status-badge ${record.status}`}>
                            {record.status === 'present' && '✅'}
                            {record.status === 'absent' && '❌'}
                            {record.status === 'leave' && '📋'}
                            {record.status}
                          </span>
                        </td>
                        <td>{new Date(record.date).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="empty-state">
                <p>No attendance records for the selected date</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default Attendance;
