import "./App.css";
import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import DashboardOverview from "./pages/DashboardOverview";
import Clients from "./pages/Clients";
import Sales from "./pages/Sales";
import Invoices from "./pages/Invoices";
import Payments from "./pages/Payments";
import Projects from "./pages/Projects";
import Tasks from "./pages/Tasks";
import Employees from "./pages/Employees";
import Attendance from "./pages/Attendance";
import Reports from "./pages/Reports";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";
import Leads from "./pages/Leads";
import Deals from "./pages/Deals";
import Renewal from "./pages/Renewal";
import SalesReports from "./pages/SalesReports";
import Calendar from "./pages/Calendar";
import Logout from "./pages/Logout";
import Documents from "./pages/Documents";

function App() {
  return (
    <Routes>
      <Route element={<Dashboard />}>
        <Route path="/" element={<DashboardOverview />} />
        <Route path="/clients" element={<Clients />} />
        <Route path="/sales" element={<Sales />} />
        <Route path="/invoices" element={<Invoices />} />
        <Route path="/payments" element={<Payments />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/employees" element={<Employees />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/leads" element={<Leads />} />
        <Route path="/deals" element={<Deals />} />
        <Route path="/renewal" element={<Renewal />} />
        <Route path="/sales-reports" element={<SalesReports />} />
        <Route path="/calendar" element={<Calendar />} />
        <Route path="/documents" element={<Documents />} />
        <Route path="/logout" element={<Logout />} />
      </Route>
      <Route
        path="*"
        element={
          <h1 className="text-center mt-5">
            <b>Page Not Found</b>
          </h1>
        }
      />
    </Routes>
  );
}

export default App;
