
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// Admin Pages
import AdminLogin from "./pages/Admin/AdminLogin";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import ComplaintManagement from "./pages/Admin/ComplaintManagement";
import SmartBinManagement from "./pages/Admin/SmartBinManagement";
import CollectorManagement from "./pages/Admin/CollectorManagement";
import TaskAssignmentManagement from "./pages/Admin/TaskAssignment";
import LiveTracking from "./pages/Admin/LiveTracking";
import ReportsAnalytics from "./pages/Admin/ReportsAnalytics";
import Settings from "./pages/Admin/Settings";
import CitizenManagement from "./pages/Admin/CitizenManagement";
import ZoneManagement from "./pages/Admin/ZoneManagement";
import WasteCategory from "./pages/Admin/WasteCategory";

// Admin Layout
import AdminLayout from "./components/layout/AdminLayout";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Admin Login */}
        <Route path="/" element={<AdminLogin />} />

        {/* Admin Dashboard Layout */}
        <Route path="/admin" element={<AdminLayout />}>

          <Route
            path="dashboard"
            element={<AdminDashboard />}
          />

          <Route
            path="complaints"
            element={<ComplaintManagement />}
          />

          <Route
            path="bins"
            element={<SmartBinManagement />}
          />

          <Route
            path="collectors"
            element={<CollectorManagement />}
          />

          <Route
            path="tasks"
            element={<TaskAssignmentManagement />}
          />

          <Route
            path="tracking"
            element={<LiveTracking />}
          />

          <Route
            path="reports"
            element={<ReportsAnalytics />}
          />

          <Route
            path="citizens"
            element={<CitizenManagement />}
          />

          <Route
            path="zones"
            element={<ZoneManagement />}
          />

          <Route
            path="waste-categories"
            element={<WasteCategory />}
          />

          <Route
            path="settings"
            element={<Settings />}
          />

          {/* Default Admin Page */}
          <Route
            index
            element={<Navigate to="dashboard" replace />}
          />

        </Route>

        {/* Invalid Routes */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
