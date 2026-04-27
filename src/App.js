import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './Login';
import Dashboard from './Dashboard';
import AddEmployee from './AddEmployee';
import EditEmployee from './EditEmployee';
import Leave from './Leave';
import Attendance from './Attendance';
import SalarySlip from './SalarySlip';

function App() {
  const token = localStorage.getItem('token');

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={token ? <Dashboard /> : <Navigate to="/login" />} />
        <Route path="/add-employee" element={token ? <AddEmployee /> : <Navigate to="/login" />} />
        <Route path="/edit-employee/:id" element={token ? <EditEmployee /> : <Navigate to="/login" />} />
        <Route path="/leave" element={<Leave />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/salary-slip" element={<SalarySlip />} />
        <Route path="/" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;