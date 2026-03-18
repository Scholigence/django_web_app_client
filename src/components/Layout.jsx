import React, { useState } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { Dropdown } from 'react-bootstrap';
import { 
  FaBell, FaBars, FaChevronDown, FaTachometerAlt, FaUsers, 
  FaChartLine, FaFileInvoice, FaMoneyBill, FaProjectDiagram, 
  FaTasks, FaUserTie, FaClock, FaChartBar, FaCog, FaSignOutAlt, 
  FaList, FaClipboardList, FaFileAlt, FaCalendarAlt 
} from 'react-icons/fa';
import { FiUser } from 'react-icons/fi';
import { useAuth } from '../hooks/useAuth';

// Use the old Dashboard sidebar styles
import '../assets/styles/Dashboard.css';

const Layout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname.startsWith(path);

  // Define menu items based on user role
  const getMenuItems = () => {
    if (user?.role === 'admin') {
      return [
        { name: "Dashboard Overview", icon: <FaTachometerAlt />, path: "/admin" },
        { name: "Manage Users", icon: <FaUsers />, path: "/users" },
        { name: "Reports & Analytics", icon: <FaChartBar />, path: "/reports" },
      ];
    }
    if (user?.role === 'operator') {
      return [
        { name: "Operator Dashboard", icon: <FaTachometerAlt />, path: "/operator" },
        { name: "Active Tasks", icon: <FaTasks />, path: "/tasks" },
        { name: "Support Tickets", icon: <FaClipboardList />, path: "/tickets" },
      ];
    }
    if (user?.role === 'client') {
      return [
        { name: "Client Dashboard", icon: <FaTachometerAlt />, path: "/client" },
        { name: "My Projects", icon: <FaProjectDiagram />, path: "/projects" },
        { name: "Billing", icon: <FaFileInvoice />, path: "/billing" },
      ];
    }
    return [];
  };

  const menuItems = getMenuItems();

  return (
    <div className={`dashboard-wrapper ${collapsed ? "collapsed" : ""}`}>
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          {!collapsed && <h3 className="m-0 fs-5">CRM Portal</h3>}
          <FaBars onClick={() => setCollapsed(!collapsed)} />
        </div>

        {menuItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={`menu-item text-decoration-none ${isActive(item.path) ? "active" : ""}`}
          >
            {item.icon}
            {!collapsed && <span>{item.name}</span>}
          </Link>
        ))}
      </div>

      {/* Main Area */}
      <div className="main-area h-100 overflow-auto">
        <div className="topbar">
          <div className="d-flex align-items-center">
            {/* Optional Logo area */}
            <span className="fw-bold fs-5 d-none d-md-inline" style={{color: '#584ff7'}}>Promise Insurance</span>
          </div>

          <div className="top-right">
            <div className="notification">
              <FaBell size={20} />
              <span className="badge bg-danger rounded-circle p-1" style={{ fontSize: '10px' }}>3</span>
            </div>

            <Dropdown align="end" className="profile-dropdown-container">
              <Dropdown.Toggle as="div" className="profile-card d-flex align-items-center gap-2" style={{ cursor: 'pointer' }}>
                <div className="profile-info text-end d-none d-md-flex flex-column">
                  <span className="profile-name text-dark fw-bold" style={{ fontSize: '14px' }}>{user?.name || "User"}</span>
                  <span className="profile-role text-muted" style={{ fontSize: '12px' }}>{user?.role}</span>
                </div>
                <div className="profile-avatar bg-primary text-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: '35px', height: '35px' }}>
                  <FiUser size={18} />
                </div>
                <FaChevronDown size={12} className="text-muted ms-1" />
              </Dropdown.Toggle>

              <Dropdown.Menu className="shadow border-0 mt-2">
                <Dropdown.Header>Logged in as <strong className="text-capitalize text-primary">{user?.role}</strong></Dropdown.Header>
                <Dropdown.Item as={Link} to="/profile">Profile Settings</Dropdown.Item>
                <Dropdown.Divider />
                <Dropdown.Item onClick={handleLogout} className="text-danger">
                  Logout
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </div>
        </div>

        <div className="content bg-light flex-grow-1 p-4">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Layout;
