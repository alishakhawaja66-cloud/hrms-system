import React, { useState, useEffect } from 'react';

function Attendance() {
  const [attendanceList, setAttendanceList] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('http://localhost:5000/api/employees')
      .then(res => res.json())
      .then(data => {
        setEmployees(data);
        const initial = data.map(emp => ({
          employeeId: emp._id,
          employeeName: emp.name,
          department: emp.department,
          status: 'Present',
          date: selectedDate
        }));
        setAttendanceList(initial);
      });
  }, []);

  const handleStatusChange = (id, status) => {
    setAttendanceList(attendanceList.map(a =>
      a.employeeId === id ? { ...a, status } : a
    ));
  };

  const handleSubmit = () => {
    setMessage('Attendance saved successfully!');
    setTimeout(() => setMessage(''), 3000);
  };

  const present = attendanceList.filter(a => a.status === 'Present').length;
  const absent = attendanceList.filter(a => a.status === 'Absent').length;
  const late = attendanceList.filter(a => a.status === 'Late').length;

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#f0f2f5', minHeight: '100vh' }}>

      {/* Header */}
      <div style={{ backgroundColor: '#1a237e', color: 'white', padding: '15px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ margin: 0, fontSize: '24px' }}>🏢 HRMS System</h1>
        <button onClick={() => window.location.href = '/dashboard'} style={{ backgroundColor: '#43a047', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer' }}>
          Back to Dashboard
        </button>
      </div>

      {/* Cards */}
      <div style={{ display: 'flex', gap: '20px', padding: '30px', flexWrap: 'wrap' }}>
        <div style={{ backgroundColor: '#4CAF50', color: 'white', padding: '20px', borderRadius: '10px', minWidth: '180px', textAlign: 'center' }}>
          <h3>✅ Present</h3>
          <h1>{present}</h1>
        </div>
        <div style={{ backgroundColor: '#e53935', color: 'white', padding: '20px', borderRadius: '10px', minWidth: '180px', textAlign: 'center' }}>
          <h3>❌ Absent</h3>
          <h1>{absent}</h1>
        </div>
        <div style={{ backgroundColor: '#FF9800', color: 'white', padding: '20px', borderRadius: '10px', minWidth: '180px', textAlign: 'center' }}>
          <h3>⏰ Late</h3>
          <h1>{late}</h1>
        </div>
        <div style={{ backgroundColor: '#2196F3', color: 'white', padding: '20px', borderRadius: '10px', minWidth: '180px', textAlign: 'center' }}>
          <h3>👥 Total</h3>
          <h1>{employees.length}</h1>
        </div>
      </div>

      {/* Date + Save */}
      <div style={{ margin: '0 30px 20px', display: 'flex', gap: '15px', alignItems: 'center' }}>
        <input type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)}
          style={{ padding: '10px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '14px' }} />
        <button onClick={handleSubmit} style={{ backgroundColor: '#1a237e', color: 'white', border: 'none', padding: '12px 25px', borderRadius: '8px', fontSize: '16px', cursor: 'pointer', fontWeight: 'bold' }}>
          💾 Save Attendance
        </button>
        {message && <span style={{ color: '#2e7d32', fontWeight: 'bold' }}>{message}</span>}
      </div>

      {/* Attendance Table */}
      <div style={{ margin: '0 30px 30px', backgroundColor: 'white', borderRadius: '10px', padding: '20px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        <h2 style={{ color: '#1a237e' }}>📋 Mark Attendance — {selectedDate}</h2>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#1a237e', color: 'white' }}>
              <th style={{ padding: '12px', textAlign: 'left' }}>#</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Name</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Department</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {attendanceList.length === 0 ? (
              <tr>
                <td colSpan="4" style={{ textAlign: 'center', padding: '20px', color: '#666' }}>No employees found</td>
              </tr>
            ) : (
              attendanceList.map((emp, index) => (
                <tr key={emp.employeeId} style={{ backgroundColor: index % 2 === 0 ? '#f5f5f5' : 'white' }}>
                  <td style={{ padding: '12px' }}>{index + 1}</td>
                  <td style={{ padding: '12px', fontWeight: 'bold' }}>{emp.employeeName}</td>
                  <td style={{ padding: '12px' }}>{emp.department}</td>
                  <td style={{ padding: '12px' }}>
                    <select value={emp.status} onChange={(e) => handleStatusChange(emp.employeeId, e.target.value)}
                      style={{ padding: '8px', borderRadius: '5px', border: '1px solid #ddd', fontSize: '14px',
                        backgroundColor: emp.status === 'Present' ? '#e8f5e9' : emp.status === 'Absent' ? '#ffebee' : '#fff3e0',
                        color: emp.status === 'Present' ? '#2e7d32' : emp.status === 'Absent' ? '#c62828' : '#e65100'
                      }}>
                      <option value="Present">✅ Present</option>
                      <option value="Absent">❌ Absent</option>
                      <option value="Late">⏰ Late</option>
                    </select>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div style={{ textAlign: 'center', padding: '20px', color: '#999' }}>
        HRMS System © 2024 — All Rights Reserved
      </div>
    </div>
  );
}

export default Attendance;