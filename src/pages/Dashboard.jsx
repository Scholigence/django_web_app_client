import { useState } from "react";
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
  const [active, setActive] = useState("Dashboard Overview");

  const menuItems = [
    { name: "Dashboard Overview", icon: <FaTachometerAlt /> },
    { name: "Clients", icon: <FaUsers /> },
    { name: "Sales", icon: <FaChartLine /> },
    { name: "Invoices", icon: <FaFileInvoice /> },
    { name: "Payments", icon: <FaMoneyBill /> },
    { name: "Projects", icon: <FaProjectDiagram /> },
    { name: "Tasks", icon: <FaTasks /> },
    { name: "Employees", icon: <FaUserTie /> },
    { name: "Attendance", icon: <FaClock /> },
    { name: "Reports", icon: <FaChartBar /> },
    { name: "Analytics", icon: <FaChartBar /> },
    { name: "Settings", icon: <FaCog /> },
    { name: "Logout", icon: <FaSignOutAlt /> },
  ];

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
          className={`menu-item ${active === "Dashboard Overview" ? "active" : ""}`}
          onClick={() => setActive("Dashboard Overview")}
        >
          <FaTachometerAlt />
          {!collapsed && <span>Dashboard Overview</span>}
        </div>

        {/* Lead Management BELOW Dashboard */}
        <div
          className={`menu-item ${active.includes("Lead") ? "active" : ""}`}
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
          [
            { name: "Leads", icon: <FaList /> },
            { name: "Deals", icon: <FaFileAlt /> },
            { name: "Renewal", icon: <FaClipboardList /> },
            { name: "Sales Reports", icon: <FaChartBar /> },
            { name: "Calendar", icon: <FaCalendarAlt /> },
          ].map((sub) => (
            <div
              key={sub.name}
              className={`submenu-item ${active === sub.name ? "active" : ""}`}
              onClick={() => setActive(sub.name)}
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
              className={`menu-item ${active === item.name ? "active" : ""}`}
              onClick={() => setActive(item.name)}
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

            {/* <div className="profile">
              <FaUserCircle size={28} />
              <span>Govind</span>
            </div> */}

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
          <h1>{active}</h1>
          <p>Main dashboard content here.</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
