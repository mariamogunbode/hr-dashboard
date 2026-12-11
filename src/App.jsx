import { Routes, Route, Navigate } from "react-router-dom";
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
  <Sidebar />
  
  <main className="main-content">
  <Header />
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
