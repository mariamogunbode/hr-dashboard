import { useNavigate } from "react-router-dom";
import { Icon } from "@iconify/react";
import "./sidebar.css"

export function Sidebar({ isOpen, onClose}) {

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
      navigate("/login");
  }
  return (
    <>
    {isOpen && (
      <div className="sidebar-overlay"
          onClick={onClose}></div>
    )}
      <div className={`sidebar-container ${isOpen ? "open" : ""}`}>
    <aside>
      <h2>HR DASHBOARD</h2>

      <nav className="nav-buttons">
        <button className="dashboard">Dashboard</button>
        <button>Employees</button>
        <button>Department</button>
        <button>Payroll</button>
        <button>Settings</button>
        <button
        onClick={handleLogout}>
          Log Out
          </button>
      </nav>
    </aside>
    </div>
    </>
  );
}