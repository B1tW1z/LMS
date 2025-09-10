import { useState } from "react";
import { useNavigate } from "react-router-dom";
import RoleSelection from "@/components/RoleSelection";
import StudentDashboard from "@/components/StudentDashboard";
import TeacherDashboard from "@/components/TeacherDashboard";
import AdminDashboard from "@/components/AdminDashboard";

type UserRole = 'student' | 'teacher' | 'admin' | null;

const Index = () => {
  const [currentRole, setCurrentRole] = useState<UserRole>(null);
  const navigate = useNavigate();

  const handleRoleSelect = (role: UserRole) => {
    setCurrentRole(role);
    if (role === 'student') navigate('/student');
    if (role === 'teacher') navigate('/teacher');
    if (role === 'admin') navigate('/admin');
  };

  const handleBack = () => {
    setCurrentRole(null);
    navigate('/');
  };

  if (currentRole === 'student') {
    return <StudentDashboard onBack={handleBack} />;
  }

  if (currentRole === 'teacher') {
    return <TeacherDashboard onBack={handleBack} />;
  }

  if (currentRole === 'admin') {
    return <AdminDashboard onBack={handleBack} />;
  }

  return <RoleSelection onRoleSelect={handleRoleSelect} />;
};

export default Index;
