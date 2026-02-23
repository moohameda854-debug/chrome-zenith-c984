import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Reports from './pages/Reports';
import AddTransaction from './pages/AddTransaction';
import AiAnalysis from './pages/AiAnalysis';

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/addtransaction" element={<AddTransaction />} />
        <Route path="/ai-analysis" element={<AiAnalysis />} />
      </Routes>
    </div>
  );
}