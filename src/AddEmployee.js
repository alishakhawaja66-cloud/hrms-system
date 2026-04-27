import React, { useState } from 'react';

function AddEmployee() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    department: '',
    designation: '',
    salary: ''
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/employees', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      if (response.ok) {
        setMessage('Employee added successfully!');
        setFormData({ name: '', email: '', phone: '', department: '', designation: '', salary: '' });
      } else {
        setMessage(data.message);
      }
    } catch (err) {
      setMessage('Server error!');
    }
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#f0f2f5', minHeight: '100vh' }}>
      
      {/* Header */}
      <div style={{
        backgroundColor: '#1a237e',
        color: 'white',
        padding: '15px 30px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <h1 style={{ margin: 0, fontSize: '24px' }}>HRMS System</h1>
        <button onClick={() => window.location.href = '/dashboard'} style={{
          backgroundColor: '#43a047',
          color: 'white',
          border: 'none',
          padding: '8px 15px',
          borderRadius: '5px',
          cursor: 'pointer'
        }}>Back to Dashboard</button>
      </div>

      {/* Form */}
      <div style={{ maxWidth: '600px', margin: '30px auto', backgroundColor: 'white', padding: '30px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        <h2 style={{ color: '#1a237e', marginBottom: '20px' }}>Add New Employee</h2>

        {message && (
          <div style={{
            backgroundColor: message.includes('success') ? '#e8f5e9' : '#ffebee',
            color: message.includes('success') ? '#2e7d32' : '#c62828',
            padding: '12px',
            borderRadius: '8px',
            marginBottom: '20px'
          }}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {[
            { label: 'Full Name', name: 'name', type: 'text' },
            { label: 'Email', name: 'email', type: 'email' },
            { label: 'Phone', name: 'phone', type: 'text' },
            { label: 'Department', name: 'department', type: 'text' },
            { label: 'Designation', name: 'designation', type: 'text' },
            { label: 'Salary', name: 'salary', type: 'number' }
          ].map((field) => (
            <div key={field.name} style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#333' }}>
                {field.label}
              </label>
              <input
                type={field.type}
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
                required
                style={{
                  width: '100%',
                  padding: '10px',
                  borderRadius: '5px',
                  border: '1px solid #ddd',
                  fontSize: '14px',
                  boxSizing: 'border-box'
                }}
              />
            </div>
          ))}

          <button type="submit" style={{
            width: '100%',
            padding: '12px',
            backgroundColor: '#1a237e',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            fontSize: '16px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}>
            Add Employee
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddEmployee;