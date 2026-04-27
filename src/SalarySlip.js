import React, { useState, useEffect } from 'react';

function SalarySlip() {
  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('2024');
  const [slip, setSlip] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5000/api/employees')
      .then(res => res.json())
      .then(data => setEmployees(data));
  }, []);

  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  const generateSlip = () => {
    const emp = employees.find(e => e._id === selectedEmployee);
    if (!emp || !month) return;

    const basicSalary = Number(emp.salary);
    const houseAllowance = Math.round(basicSalary * 0.2);
    const medicalAllowance = Math.round(basicSalary * 0.1);
    const transportAllowance = Math.round(basicSalary * 0.05);
    const grossSalary = basicSalary + houseAllowance + medicalAllowance + transportAllowance;
    const incomeTax = Math.round(grossSalary * 0.05);
    const providentFund = Math.round(basicSalary * 0.05);
    const totalDeductions = incomeTax + providentFund;
    const netSalary = grossSalary - totalDeductions;

    setSlip({
      ...emp,
      month,
      year,
      basicSalary,
      houseAllowance,
      medicalAllowance,
      transportAllowance,
      grossSalary,
      incomeTax,
      providentFund,
      totalDeductions,
      netSalary
    });
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#f0f2f5', minHeight: '100vh' }}>

      {/* Header */}
      <div style={{ backgroundColor: '#1a237e', color: 'white', padding: '15px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ margin: 0, fontSize: '24px' }}>🏢 HRMS System</h1>
        <button onClick={() => window.location.href = '/dashboard'} style={{ backgroundColor: '#43a047', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer' }}>
          Back to Dashboard
        </button>
      </div>

      {/* Form */}
      <div style={{ maxWidth: '500px', margin: '30px auto', backgroundColor: 'white', padding: '30px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        <h2 style={{ color: '#1a237e', marginBottom: '20px' }}>💰 Generate Salary Slip</h2>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Select Employee</label>
          <select value={selectedEmployee} onChange={(e) => setSelectedEmployee(e.target.value)}
            style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ddd', fontSize: '14px' }}>
            <option value="">-- Select Employee --</option>
            {employees.map(emp => (
              <option key={emp._id} value={emp._id}>{emp.name} — {emp.department}</option>
            ))}
          </select>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Select Month</label>
          <select value={month} onChange={(e) => setMonth(e.target.value)}
            style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ddd', fontSize: '14px' }}>
            <option value="">-- Select Month --</option>
            {months.map(m => <option key={m} value={m}>{m}</option>)}
          </select>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Year</label>
          <input type="number" value={year} onChange={(e) => setYear(e.target.value)}
            style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ddd', fontSize: '14px', boxSizing: 'border-box' }} />
        </div>

        <button onClick={generateSlip} style={{ width: '100%', padding: '12px', backgroundColor: '#1a237e', color: 'white', border: 'none', borderRadius: '5px', fontSize: '16px', cursor: 'pointer', fontWeight: 'bold' }}>
          Generate Salary Slip
        </button>
      </div>

      {/* Salary Slip */}
      {slip && (
        <div id="salary-slip" style={{ maxWidth: '700px', margin: '0 auto 30px', backgroundColor: 'white', padding: '40px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
          
          {/* Slip Header */}
          <div style={{ textAlign: 'center', borderBottom: '2px solid #1a237e', paddingBottom: '20px', marginBottom: '20px' }}>
            <h2 style={{ color: '#1a237e', margin: 0 }}>🏢 HRMS System</h2>
            <h3 style={{ margin: '5px 0' }}>SALARY SLIP</h3>
            <p style={{ margin: 0, color: '#666' }}>{slip.month} {slip.year}</p>
          </div>

          {/* Employee Info */}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
            <div>
              <p><strong>Employee Name:</strong> {slip.name}</p>
              <p><strong>Department:</strong> {slip.department}</p>
              <p><strong>Designation:</strong> {slip.designation}</p>
            </div>
            <div>
              <p><strong>Email:</strong> {slip.email}</p>
              <p><strong>Status:</strong> {slip.status}</p>
              <p><strong>Month:</strong> {slip.month} {slip.year}</p>
            </div>
          </div>

          {/* Earnings */}
          <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '20px' }}>
            <thead>
              <tr style={{ backgroundColor: '#1a237e', color: 'white' }}>
                <th style={{ padding: '10px', textAlign: 'left' }}>Earnings</th>
                <th style={{ padding: '10px', textAlign: 'right' }}>Amount</th>
                <th style={{ padding: '10px', textAlign: 'left' }}>Deductions</th>
                <th style={{ padding: '10px', textAlign: 'right' }}>Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ backgroundColor: '#f5f5f5' }}>
                <td style={{ padding: '10px' }}>Basic Salary</td>
                <td style={{ padding: '10px', textAlign: 'right' }}>Rs. {slip.basicSalary.toLocaleString()}</td>
                <td style={{ padding: '10px' }}>Income Tax (5%)</td>
                <td style={{ padding: '10px', textAlign: 'right' }}>Rs. {slip.incomeTax.toLocaleString()}</td>
              </tr>
              <tr>
                <td style={{ padding: '10px' }}>House Allowance (20%)</td>
                <td style={{ padding: '10px', textAlign: 'right' }}>Rs. {slip.houseAllowance.toLocaleString()}</td>
                <td style={{ padding: '10px' }}>Provident Fund (5%)</td>
                <td style={{ padding: '10px', textAlign: 'right' }}>Rs. {slip.providentFund.toLocaleString()}</td>
              </tr>
              <tr style={{ backgroundColor: '#f5f5f5' }}>
                <td style={{ padding: '10px' }}>Medical Allowance (10%)</td>
                <td style={{ padding: '10px', textAlign: 'right' }}>Rs. {slip.medicalAllowance.toLocaleString()}</td>
                <td style={{ padding: '10px' }}></td>
                <td style={{ padding: '10px' }}></td>
              </tr>
              <tr>
                <td style={{ padding: '10px' }}>Transport Allowance (5%)</td>
                <td style={{ padding: '10px', textAlign: 'right' }}>Rs. {slip.transportAllowance.toLocaleString()}</td>
                <td style={{ padding: '10px' }}></td>
                <td style={{ padding: '10px' }}></td>
              </tr>
              <tr style={{ backgroundColor: '#e8f5e9', fontWeight: 'bold' }}>
                <td style={{ padding: '10px' }}>Gross Salary</td>
                <td style={{ padding: '10px', textAlign: 'right' }}>Rs. {slip.grossSalary.toLocaleString()}</td>
                <td style={{ padding: '10px' }}>Total Deductions</td>
                <td style={{ padding: '10px', textAlign: 'right' }}>Rs. {slip.totalDeductions.toLocaleString()}</td>
              </tr>
            </tbody>
          </table>

          {/* Net Salary */}
          <div style={{ backgroundColor: '#1a237e', color: 'white', padding: '15px 20px', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ margin: 0 }}>💰 Net Salary</h3>
            <h2 style={{ margin: 0 }}>Rs. {slip.netSalary.toLocaleString()}</h2>
          </div>

          {/* Print Button */}
          <div style={{ textAlign: 'center', marginTop: '20px' }}>
            <button onClick={() => window.print()} style={{ backgroundColor: '#43a047', color: 'white', border: 'none', padding: '12px 30px', borderRadius: '8px', fontSize: '16px', cursor: 'pointer', fontWeight: 'bold' }}>
              🖨️ Print Salary Slip
            </button>
          </div>
        </div>
      )}

      <div style={{ textAlign: 'center', padding: '20px', color: '#999' }}>
        HRMS System © 2024 — All Rights Reserved
      </div>
    </div>
  );
}

export default SalarySlip;