import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";

// Route-level code splitting: each page is fetched only when visited.
const Landingpage = lazy(() => import("./pages/Landingpage/Landingpage"));
const ResetPasswordModal = lazy(
  () => import("./components/ResetPasswordModal/ResetPasswordModal"),
);

// Admin pages
const Dashboard = lazy(() => import("./pages/Dashboard/Dashboard"));
const Programs = lazy(() => import("./pages/Programs/Programs"));
const ProgramStudents = lazy(() => import("./pages/Programs/ProgramStudents"));
const Events = lazy(() => import("./pages/Events/Events"));
const Attendance = lazy(() => import("./pages/Attendance/Attendance"));
const Notifications = lazy(() => import("./pages/Notifications/Notifications"));
const AttendanceHistory = lazy(
  () => import("./pages/Attendance History/AttendanceHistory"),
);
const Calendar = lazy(() => import("./pages/Calendar/Calendar"));
const Settings = lazy(() => import("./pages/SettingsProfile/Settings"));

// Student pages
const StudentDashboard = lazy(
  () => import("./pages/StudentDashboard/StudentDashboard"),
);
const StudentEvents = lazy(() => import("./pages/StudentEvents/StudentEvents"));
const StudentNotifications = lazy(
  () => import("./pages/StudentNotification/StudentNotification"),
);
const StudentCalendar = lazy(
  () => import("./pages/StudentCalendar/StudentCalendar"),
);
const StudentAttendanceHistory = lazy(
  () => import("./pages/StudentAttendanceHistory/StudentAttendanceHistory"),
);
const StudentSettings = lazy(
  () => import("./pages/StudentSettings/StudentSettings"),
);

function PageLoading() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}>
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading…</span>
      </div>
    </div>
  );
}

function App() {
  return (
    <Suspense fallback={<PageLoading />}>
      <Routes>
        {/* Public Route */}
        <Route path="/" element={<Landingpage />} />

        {/* Public — reached via the reset link sent to the user's email */}
        <Route path="/reset-password" element={<ResetPasswordModal />} />

        {/* ── Admin Routes ── */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/programs"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <Programs />
            </ProtectedRoute>
          }
        />
        <Route
          path="/programs/:programCode/students"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <ProgramStudents />
            </ProtectedRoute>
          }
        />
        <Route
          path="/events"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <Events />
            </ProtectedRoute>
          }
        />
        <Route
          path="/attendance/:eventId"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <Attendance />
            </ProtectedRoute>
          }
        />
        <Route
          path="/notifications"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <Notifications />
            </ProtectedRoute>
          }
        />
        <Route
          path="/attendancehistory"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AttendanceHistory />
            </ProtectedRoute>
          }
        />
        <Route
          path="/calendar"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <Calendar />
            </ProtectedRoute>
          }
        />
        <Route
          path="/settings"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <Settings />
            </ProtectedRoute>
          }
        />

        {/* ── Student Routes ── */}
        <Route
          path="/student-dashboard"
          element={
            <ProtectedRoute allowedRoles={["student"]}>
              <StudentDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/student-events"
          element={
            <ProtectedRoute allowedRoles={["student"]}>
              <StudentEvents />
            </ProtectedRoute>
          }
        />
        <Route
          path="/student-calendar"
          element={
            <ProtectedRoute allowedRoles={["student"]}>
              <StudentCalendar />
            </ProtectedRoute>
          }
        />
        <Route
          path="/student-notifications"
          element={
            <ProtectedRoute allowedRoles={["student"]}>
              <StudentNotifications />
            </ProtectedRoute>
          }
        />
        <Route
          path="/student-attendancehistory"
          element={
            <ProtectedRoute allowedRoles={["student"]}>
              <StudentAttendanceHistory />
            </ProtectedRoute>
          }
        />
        <Route
          path="/student-settings"
          element={
            <ProtectedRoute allowedRoles={["student"]}>
              <StudentSettings />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Suspense>
  );
}

export default App;
