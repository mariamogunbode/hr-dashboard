import { Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import { Login } from "./login/login";
import { Sidebar } from "./Sidebar/sidebar";
import { Header } from "./Header/header";
import { KPICard } from "./KPICard/kpi";
import { EmployeeTable } from "./EmployeeTable/employeeTable";
import { EmployeeChart } from "./EmployeeChart/employeeChart";
import { DepartmentOverview } from "./DepartmentOverview/departmentOverview";
import { ProtectedRoute } from "./ProtectedRoute"
import './App.css'

function App() {
  const  [isSidebarOpen, setIsSidebarOpen] = useState(false);
 return (
  <Routes>
 
    <Route 
    path="/"
    element={<Navigate to="/login" replace />} />
  <Route 
  path="/login"
  element={<Login />} />

  <Route
    path="/dashboard"
    element={
      <ProtectedRoute>
    <div className="dashboard-container">
  <Sidebar 
  isOpen={isSidebarOpen}
  onClose={() => setIsSidebarOpen(false)}/>
  
  <main className="main-content">
  <Header 
  onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)}/>
  <KPICard />
  <EmployeeTable />
  <EmployeeChart />
  <DepartmentOverview />
  </main>
  </div>
  </ProtectedRoute>
  }
  />
  </Routes>
 )
}

export default App
