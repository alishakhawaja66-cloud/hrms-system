import React, { useState, useEffect } from 'react';

function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = () => {
    fetch('http://localhost:5000/api/employees')
      .then(res => res.json())
      .then(data => setEmployees(data));
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      await fetch(`http://localhost:5000/api/employees/${id}`, { method: 'DELETE' });
      fetchEmployees();
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  };

  const handlePrint = () => {
    window.print();
  };

  const departments = ['All', ...new Set(employees.map(e => e.department))];
  const totalSalary = employees.reduce((sum, emp) => sum + Number(emp.salary), 0);

  const filtered = employees.filter(emp => {
    const matchSearch = emp.name.toLowerCase().includes(search.toLowerCase()) ||
      emp.department.toLowerCase().includes(search.toLowerCase());
    const matchDept = departmentFilter === 'All' || emp.department === departmentFilter;
    return matchSearch && matchDept;
  });

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#f0f2f5', minHeight: '100vh' }}>

      {/* Header */}
      <div style={{ backgroundColor: '#1a237e', color: 'white', padding: '15px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ margin: 0, fontSize: '24px' }}>🏢 HRMS System</h1>
        <div>
          <span style={{ marginRight: '20px' }}>Welcome, {user.name || 'Admin'}</span>
          <button onClick={handleLogout} style={{ backgroundColor: '#e53935', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer' }}>Logout</button>
        </div>
      </div>

      {/* Cards */}
      <div style={{ display: 'flex', gap: '20px', padding: '30px', flexWrap: 'wrap' }}>
        <div style={{ backgroundColor: '#4CAF50', color: 'white', padding: '20px', borderRadius: '10px', minWidth: '200px', textAlign: 'center' }}>
          <h3>👥 Total Employees</h3>
          <h1>{employees.length}</h1>
        </div>
        <div style={{ backgroundColor: '#2196F3', color: 'white', padding: '20px', borderRadius: '10px', minWidth: '200px', textAlign: 'center' }}>
          <h3>🏬 Departments</h3>
          <h1>{[...new Set(employees.map(e => e.department))].length}</h1>
        </div>
        <div style={{ backgroundColor: '#FF9800', color: 'white', padding: '20px', borderRadius: '10px', minWidth: '200px', textAlign: 'center' }}>
          <h3>✅ Active Employees</h3>
          <h1>{employees.filter(e => e.status === 'active').length}</h1>
        </div>
        <div style={{ backgroundColor: '#9C27B0', color: 'white', padding: '20px', borderRadius: '10px', minWidth: '200px', textAlign: 'center' }}>
          <h3>💰 Total Salary</h3>
          <h1>Rs. {totalSalary.toLocaleString()}</h1>
        </div>
      </div>

      {/* Buttons Row */}
      <div style={{ margin: '0 30px 20px', display: 'flex', gap: '15px', alignItems: 'center', flexWrap: 'wrap' }}>
        <input
          type="text"
          placeholder="🔍 Search by name or department..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: '12px 20px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '14px', width: '280px' }}
        />
        <select
          value={departmentFilter}
          onChange={(e) => setDepartmentFilter(e.target.value)}
          style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '14px' }}>
          {departments.map(dept => (
            <option key={dept} value={dept}>{dept}</option>
          ))}
        </select>
        <button onClick={() => window.location.href = '/add-employee'} style={{ backgroundColor: '#1a237e', color: 'white', border: 'none', padding: '12px 25px', borderRadius: '8px', fontSize: '16px', cursor: 'pointer', fontWeight: 'bold' }}>
          + Add New Employee
        </button>
        <button onClick={() => window.location.href = '/leave'} style={{ backgroundColor: '#FF9800', color: 'white', border: 'none', padding: '12px 25px', borderRadius: '8px', fontSize: '16px', cursor: 'pointer', fontWeight: 'bold' }}>
          📋 Leave Management
        </button>
        <button onClick={() => window.location.href = '/attendance'} style={{ backgroundColor: '#2196F3', color: 'white', border: 'none', padding: '12px 25px', borderRadius: '8px', fontSize: '16px', cursor: 'pointer', fontWeight: 'bold' }}>
          📅 Attendance
        </button>
        <button onClick={() => window.location.href = '/salary-slip'} style={{ backgroundColor: '#9C27B0', color: 'white', border: 'none', padding: '12px 25px', borderRadius: '8px', fontSize: '16px', cursor: 'pointer', fontWeight: 'bold' }}>
          💰 Salary Slip
        </button>
        <button onClick={handlePrint} style={{ backgroundColor: '#43a047', color: 'white', border: 'none', padding: '12px 25px', borderRadius: '8px', fontSize: '16px', cursor: 'pointer', fontWeight: 'bold' }}>
          🖨️ Print List
        </button>
      </div>

      {/* Employee Table */}
      <div style={{ margin: '0 30px', backgroundColor: 'white', borderRadius: '10px', padding: '20px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        <h2 style={{ color: '#1a237e' }}>Employees List ({filtered.length})</h2>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#1a237e', color: 'white' }}>
              <th style={{ padding: '12px', textAlign: 'left' }}>#</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Name</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Email</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Department</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Designation</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Salary</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Status</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan="8" style={{ textAlign: 'center', padding: '20px', color: '#666' }}>No employees found</td>
              </tr>
            ) : (
              filtered.map((emp, index) => (
                <tr key={emp._id} style={{ backgroundColor: index % 2 === 0 ? '#f5f5f5' : 'white' }}>
                  <td style={{ padding: '12px' }}>{index + 1}</td>
                  <td style={{ padding: '12px', fontWeight: 'bold' }}>{emp.name}</td>
                  <td style={{ padding: '12px' }}>{emp.email}</td>
                  <td style={{ padding: '12px' }}>{emp.department}</td>
                  <td style={{ padding: '12px' }}>{emp.designation}</td>
                  <td style={{ padding: '12px' }}>Rs. {emp.salary}</td>
                  <td style={{ padding: '12px' }}>
                    <span style={{ backgroundColor: emp.status === 'active' ? '#e8f5e9' : '#ffebee', color: emp.status === 'active' ? '#2e7d32' : '#c62828', padding: '4px 10px', borderRadius: '20px' }}>{emp.status}</span>
                  </td>
                  <td style={{ padding: '12px' }}>
                    <button onClick={() => window.location.href = `/edit-employee/${emp._id}`} style={{ backgroundColor: '#1976d2', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '5px', cursor: 'pointer', marginRight: '8px' }}>Edit</button>
                    <button onClick={() => handleDelete(emp._id)} style={{ backgroundColor: '#e53935', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '5px', cursor: 'pointer' }}>Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div style={{ textAlign: 'center', padding: '20px', color: '#999', marginTop: '20px' }}>
        HRMS System © 2024 — All Rights Reserved
      </div>
    </div>
  );
}

export default Dashboard;