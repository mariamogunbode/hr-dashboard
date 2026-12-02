import { Icon } from "@iconify/react";
import "./sidebar.css"

export function Sidebar() {
  return (
    <div  className="sidebar-container">
    <aside>
      <h2>HR DASHBOARD</h2>

      <nav className="nav-buttons">
        <button className="dashboard">Dashboard</button>
        <button>Employees</button>
        <button>Department</button>
        <button>Payroll</button>
        <button>Settings</button>
      </nav>
    </aside>
    </div>
  );
}