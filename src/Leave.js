import React, { useState, useEffect } from 'react';

function Leave() {
  const [leaves, setLeaves] = useState([]);
  const [formData, setFormData] = useState({
    employeeName: '',
    leaveType: 'Sick Leave',
    startDate: '',
    endDate: '',
    reason: ''
  });
  const [message, setMessage] = useState('');

  const leaveTypes = ['Sick Leave', 'Casual Leave', 'Annual Leave', 'Emergency Leave'];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newLeave = {
      ...formData,
      id: Date.now(),
      status: 'Pending',
      appliedDate: new Date().toLocaleDateString()
    };
    setLeaves([...leaves, newLeave]);
    setMessage('Leave application submitted successfully!');
    setFormData({ employeeName: '', leaveType: 'Sick Leave', startDate: '', endDate: '', reason: '' });
    setTimeout(() => setMessage(''), 3000);
  };

  const handleApprove = (id) => {
    setLeaves(leaves.map(l => l.id === id ? { ...l, status: 'Approved' } : l));
  };

  const handleReject = (id) => {
    setLeaves(leaves.map(l => l.id === id ? { ...l, status: 'Rejected' } : l));
  };

  const pending = leaves.filter(l => l.status === 'Pending').length;
  const approved = leaves.filter(l => l.status === 'Approved').length;
  const rejected = leaves.filter(l => l.status === 'Rejected').length;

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
        <div style={{ backgroundColor: '#FF9800', color: 'white', padding: '20px', borderRadius: '10px', minWidth: '180px', textAlign: 'center' }}>
          <h3>⏳ Pending</h3>
          <h1>{pending}</h1>
        </div>
        <div style={{ backgroundColor: '#4CAF50', color: 'white', padding: '20px', borderRadius: '10px', minWidth: '180px', textAlign: 'center' }}>
          <h3>✅ Approved</h3>
          <h1>{approved}</h1>
        </div>
        <div style={{ backgroundColor: '#e53935', color: 'white', padding: '20px', borderRadius: '10px', minWidth: '180px', textAlign: 'center' }}>
          <h3>❌ Rejected</h3>
          <h1>{rejected}</h1>
        </div>
        <div style={{ backgroundColor: '#9C27B0', color: 'white', padding: '20px', borderRadius: '10px', minWidth: '180px', textAlign: 'center' }}>
          <h3>📋 Total</h3>
          <h1>{leaves.length}</h1>
        </div>
      </div>

      {/* Form */}
      <div style={{ maxWidth: '600px', margin: '0 30px 30px', backgroundColor: 'white', padding: '30px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        <h2 style={{ color: '#1a237e', marginBottom: '20px' }}>📝 Apply for Leave</h2>

        {message && (
          <div style={{ backgroundColor: '#e8f5e9', color: '#2e7d32', padding: '12px', borderRadius: '8px', marginBottom: '20px' }}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Employee Name</label>
            <input type="text" name="employeeName" value={formData.employeeName} onChange={handleChange} required
              style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ddd', boxSizing: 'border-box' }} />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Leave Type</label>
            <select name="leaveType" value={formData.leaveType} onChange={handleChange}
              style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ddd' }}>
              {leaveTypes.map(type => <option key={type} value={type}>{type}</option>)}
            </select>
          </div>

          <div style={{ display: 'flex', gap: '15px', marginBottom: '15px' }}>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Start Date</label>
              <input type="date" name="startDate" value={formData.startDate} onChange={handleChange} required
                style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ddd', boxSizing: 'border-box' }} />
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>End Date</label>
              <input type="date" name="endDate" value={formData.endDate} onChange={handleChange} required
                style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ddd', boxSizing: 'border-box' }} />
            </div>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Reason</label>
            <textarea name="reason" value={formData.reason} onChange={handleChange} required rows="3"
              style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ddd', boxSizing: 'border-box' }} />
          </div>

          <button type="submit" style={{ width: '100%', padding: '12px', backgroundColor: '#1a237e', color: 'white', border: 'none', borderRadius: '5px', fontSize: '16px', cursor: 'pointer', fontWeight: 'bold' }}>
            Submit Leave Application
          </button>
        </form>
      </div>

      {/* Leave Table */}
      {leaves.length > 0 && (
        <div style={{ margin: '0 30px 30px', backgroundColor: 'white', borderRadius: '10px', padding: '20px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
          <h2 style={{ color: '#1a237e' }}>Leave Applications</h2>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#1a237e', color: 'white' }}>
                <th style={{ padding: '12px', textAlign: 'left' }}>Employee</th>
                <th style={{ padding: '12px', textAlign: 'left' }}>Type</th>
                <th style={{ padding: '12px', textAlign: 'left' }}>Start Date</th>
                <th style={{ padding: '12px', textAlign: 'left' }}>End Date</th>
                <th style={{ padding: '12px', textAlign: 'left' }}>Reason</th>
                <th style={{ padding: '12px', textAlign: 'left' }}>Status</th>
                <th style={{ padding: '12px', textAlign: 'left' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {leaves.map((leave, index) => (
                <tr key={leave.id} style={{ backgroundColor: index % 2 === 0 ? '#f5f5f5' : 'white' }}>
                  <td style={{ padding: '12px', fontWeight: 'bold' }}>{leave.employeeName}</td>
                  <td style={{ padding: '12px' }}>{leave.leaveType}</td>
                  <td style={{ padding: '12px' }}>{leave.startDate}</td>
                  <td style={{ padding: '12px' }}>{leave.endDate}</td>
                  <td style={{ padding: '12px' }}>{leave.reason}</td>
                  <td style={{ padding: '12px' }}>
                    <span style={{
                      backgroundColor: leave.status === 'Approved' ? '#e8f5e9' : leave.status === 'Rejected' ? '#ffebee' : '#fff3e0',
                      color: leave.status === 'Approved' ? '#2e7d32' : leave.status === 'Rejected' ? '#c62828' : '#e65100',
                      padding: '4px 10px', borderRadius: '20px'
                    }}>{leave.status}</span>
                  </td>
                  <td style={{ padding: '12px' }}>
                    {leave.status === 'Pending' && (
                      <>
                        <button onClick={() => handleApprove(leave.id)} style={{ backgroundColor: '#4CAF50', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '5px', cursor: 'pointer', marginRight: '8px' }}>Approve</button>
                        <button onClick={() => handleReject(leave.id)} style={{ backgroundColor: '#e53935', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '5px', cursor: 'pointer' }}>Reject</button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div style={{ textAlign: 'center', padding: '20px', color: '#999' }}>
        HRMS System © 2024 — All Rights Reserved
      </div>
    </div>
  );
}

export default Leave;