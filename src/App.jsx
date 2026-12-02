import { Sidebar } from "./Sidebar/sidebar";
import { Header } from "./Header/header";
import { KPICard } from "./KPICard/kpi";
import { EmployeeTable } from "./EmployeeTable/employeeTable";
import { EmployeeChart } from "./EmployeeChart/employeeChart";
import { DepartmentOverview } from "./DepartmentOverview/departmentOverview";
import './App.css'

function App() {
 return (
  <>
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
  </>
 )
}

export default App
