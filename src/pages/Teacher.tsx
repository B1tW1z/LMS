import { useNavigate } from "react-router-dom";
import TeacherDashboard from "@/components/TeacherDashboard";

const Teacher = () => {
  const navigate = useNavigate();
  return <TeacherDashboard onBack={() => navigate("/")} />;
};

export default Teacher;


