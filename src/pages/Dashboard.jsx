import { useState } from "react";
import { useNavigate, useLocation, Outlet } from "react-router-dom";
import {
  FaBell,
  FaUserCircle,
  FaBars,
  FaChevronDown,
  FaTachometerAlt,
  FaUsers,
  FaChartLine,
  FaFileInvoice,
  FaMoneyBill,
  FaProjectDiagram,
  FaTasks,
  FaUserTie,
  FaClock,
  FaChartBar,
  FaCog,
  FaSignOutAlt,
  FaUserPlus,
  FaList,
  FaClipboardList,
  FaFileAlt,
  FaCalendarAlt,
} from "react-icons/fa";

import "../assets/styles/Dashboard.css";

const Dashboard = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [leadOpen, setLeadOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { name: "Dashboard Overview", path: "/", icon: <FaTachometerAlt /> },
    { name: "Clients", path: "/clients", icon: <FaUsers /> },
    { name: "Sales", path: "/sales", icon: <FaChartLine /> },
    { name: "Invoices", path: "/invoices", icon: <FaFileInvoice /> },
    { name: "Payments", path: "/payments", icon: <FaMoneyBill /> },
    { name: "Projects", path: "/projects", icon: <FaProjectDiagram /> },
    { name: "Tasks", path: "/tasks", icon: <FaTasks /> },
    { name: "Employees", path: "/employees", icon: <FaUserTie /> },
    { name: "Attendance", path: "/attendance", icon: <FaClock /> },
    { name: "Reports", path: "/reports", icon: <FaChartBar /> },
    { name: "Analytics", path: "/analytics", icon: <FaChartBar /> },
    { name: "Settings", path: "/settings", icon: <FaCog /> },
    { name: "Logout", path: "/logout", icon: <FaSignOutAlt /> },
  ];

  const submenuItems = [
    { name: "Leads", path: "/leads", icon: <FaList /> },
    { name: "Deals", path: "/deals", icon: <FaFileAlt /> },
    { name: "Renewal", path: "/renewal", icon: <FaClipboardList /> },
    { name: "Sales Reports", path: "/sales-reports", icon: <FaChartBar /> },
    { name: "Calendar", path: "/calendar", icon: <FaCalendarAlt /> },
  ];

  const isActive = (path) => location.pathname === path;
  const isSubmenuActive = submenuItems.some((item) => isActive(item.path));
  const isLeadManagementActive =
    location.pathname.startsWith("/leads") ||
    location.pathname.startsWith("/deals") ||
    location.pathname.startsWith("/renewal") ||
    location.pathname.startsWith("/sales-reports") ||
    location.pathname.startsWith("/calendar");

  const handleNavigation = (path) => {
    navigate(path);
  };

  return (
    <div className={`dashboard-wrapper ${collapsed ? "collapsed" : ""}`}>
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          {!collapsed && <h3></h3>}
          <FaBars onClick={() => setCollapsed(!collapsed)} />
        </div>

        {/* Dashboard Overview FIRST */}
        <div
          className={`menu-item ${isActive("/") ? "active" : ""}`}
          onClick={() => handleNavigation("/")}
        >
          <FaTachometerAlt />
          {!collapsed && <span>Dashboard Overview</span>}
        </div>

        {/* Lead Management */}
        <div
          className={`menu-item ${isLeadManagementActive ? "active" : ""}`}
          onClick={() => setLeadOpen(!leadOpen)}
        >
          <FaClipboardList />
          {!collapsed && (
            <>
              <span>Lead Management</span>
              <FaChevronDown
                className={`dropdown-icon ${leadOpen ? "rotate" : ""}`}
              />
            </>
          )}
        </div>

        {leadOpen &&
          !collapsed &&
          submenuItems.map((sub) => (
            <div
              key={sub.name}
              className={`submenu-item ${isActive(sub.path) ? "active" : ""}`}
              onClick={() => handleNavigation(sub.path)}
            >
              {sub.icon}
              <span>{sub.name}</span>
            </div>
          ))}

        {/* Rest of Menu Items */}
        {menuItems
          .filter((item) => item.name !== "Dashboard Overview")
          .map((item) => (
            <div
              key={item.name}
              className={`menu-item ${isActive(item.path) ? "active" : ""}`}
              onClick={() => handleNavigation(item.path)}
            >
              {item.icon}
              {!collapsed && <span>{item.name}</span>}
            </div>
          ))}
      </div>

      {/* Main Area */}
      <div className="main-area">
        <div className="topbar">
          <img src="/logo2.png" alt="Logo" className="logo-img" />

          <div className="top-right">
            <div className="notification">
              <FaBell />
              <span className="badge">3</span>
            </div>

            <div className="profile-card">
              <div className="profile-info">
                <span className="profile-name">Govind Manoj</span>
                <span className="profile-role">Developer</span>
              </div>

              <div className="profile-avatar">
                <img src="https://i.pravatar.cc/40" alt="profile" />
              </div>

              <FaChevronDown className="profile-dropdown" />
            </div>
          </div>
        </div>

        <div className="content">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
