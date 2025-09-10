import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Student from "./pages/Student";
import Teacher from "./pages/Teacher";
import Admin from "./pages/Admin";
import QrGenerate from "./pages/QrGenerate";
import QrScan from "./pages/QrScan";
import AttendanceLive from "./pages/AttendanceLive";
import AttendanceHistoryPage from "./pages/AttendanceHistoryPage";
import AttendanceAnalyticsPage from "./pages/AttendanceAnalyticsPage";
import AdminReports from "./pages/AdminReports";
import AdminSettings from "./pages/AdminSettings";
import AdminUsers from "./pages/AdminUsers";
import AdminSchedule from "./pages/AdminSchedule";
import TeacherDisplay from "./pages/TeacherDisplay";
import TeacherManualEntry from "./pages/TeacherManualEntry";
import TeacherEndSession from "./pages/TeacherEndSession";
import TeacherTasks from "./pages/TeacherTasks";
import StudentTasks from "./pages/StudentTasks";
import AdminNotices from "./pages/AdminNotices";
import Navbar from "@/components/ui/Navbar";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/student" element={<Student />} />
          <Route path="/teacher" element={<Teacher />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/teacher/tasks" element={<TeacherTasks />} />
          <Route path="/student/tasks" element={<StudentTasks />} />

          {/* QR and Attendance routes */}
          <Route path="/qr/generate" element={<QrGenerate />} />
          <Route path="/qr/scan" element={<QrScan />} />
          <Route path="/attendance/live" element={<AttendanceLive />} />
          <Route path="/attendance/history" element={<AttendanceHistoryPage />} />
          <Route path="/attendance/analytics" element={<AttendanceAnalyticsPage />} />

          {/* Admin subsections */}
          <Route path="/admin/reports" element={<AdminReports />} />
          <Route path="/admin/settings" element={<AdminSettings />} />
          <Route path="/admin/users" element={<AdminUsers />} />
          <Route path="/admin/schedule" element={<AdminSchedule />} />
          <Route path="/admin/notices" element={<AdminNotices />} />

          {/* Teacher quick actions */}
          <Route path="/teacher/display" element={<TeacherDisplay />} />
          <Route path="/teacher/manual-entry" element={<TeacherManualEntry />} />
          <Route path="/teacher/end-session" element={<TeacherEndSession />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
