import "./App.css";
import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

// Layout & Auth Components
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import RoleRoute from "./components/RoleRoute";
import DashboardRedirect from "./components/DashboardRedirect";

// Pages
import Login from "./pages/Login";
import Unauthorized from "./pages/Unauthorized";
import AdminDashboard from "./pages/AdminDashboard";
import ClientDashboard from "./pages/ClientDashboard";
import OperatorDashboard from "./pages/OperatorDashboard";

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/unauthorized" element={<Unauthorized />} />

        {/* Protected Routes with Layout */}
        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>
            
            {/* Dynamic redirect based on user role */}
            <Route path="/" element={<DashboardRedirect />} />

            {/* Admin Routes */}
            <Route element={<RoleRoute allowedRoles={['admin']} />}>
              <Route path="/admin" element={<AdminDashboard />} />
              {/* Mock routes for admin nav items */}
              <Route path="/users" element={<div className="p-4">Users Management Mock</div>} />
              <Route path="/reports" element={<div className="p-4">Reports Mock</div>} />
            </Route>

            {/* Client Routes */}
            <Route element={<RoleRoute allowedRoles={['client']} />}>
              <Route path="/client" element={<ClientDashboard />} />
              <Route path="/projects" element={<div className="p-4">Projects Mock</div>} />
              <Route path="/billing" element={<div className="p-4">Billing Mock</div>} />
            </Route>

            {/* Operator Routes */}
            <Route element={<RoleRoute allowedRoles={['operator']} />}>
              <Route path="/operator" element={<OperatorDashboard />} />
              <Route path="/tasks" element={<div className="p-4">Active Tasks Mock</div>} />
              <Route path="/tickets" element={<div className="p-4">Support Tickets Mock</div>} />
            </Route>
            
            {/* Common profile setting */}
            <Route path="/profile" element={<div className="p-4"><h2>Profile Settings</h2><p>Common page for authenticated users.</p></div>} />
          </Route>
        </Route>

        <Route path="*" element={<h1 className="text-center mt-5"><b>Page Not Found</b></h1>} />
      </Routes>
    </AuthProvider>
  );
}

export default App;
