import React from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage.tsx';
import DepartmentPage from './pages/DepartmentPage.tsx';

const App = () => {
  return (
    <div className="min-h-screen">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/department/:departmentId" element={<DepartmentPage />} />
      </Routes>
    </div>
  );
};

export default App;