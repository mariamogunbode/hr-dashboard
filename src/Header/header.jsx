import { Icon } from "@iconify/react";
import "./header.css"

export function Header({onMenuClick}) {
  return (
    <>
    <header className="header">
      <button 
      className="menu-toggle" 
      onClick={onMenuClick}
      aria-label="Open sidebar">
        <Icon icon="mdi:menu" />
      </button>

      <div className="welcome-admin">
      <h2>Welcome back,</h2>
      <h2>Admin</h2>
      </div>
      <div className="search-icon-container">
        <input
        className="search" 
        placeholder="Search"/>
        <button  
        className="search-icon">
          <Icon 
          className="iconSearch"
          icon="mdi:magnify" />
        </button>
      </div>
      <div className="notification-admin">
      <div className="notification-icon">
        <Icon icon="mdi:bell-outline" />
        <p>Notification</p>
      </div>
      <div className="admin-icon">
        <Icon icon="mdi:shield-account-outline" />
        <p>Admin</p>
      </div>
      </div>
    </header>
    </>
  );
}