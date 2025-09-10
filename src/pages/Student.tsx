import { useNavigate } from "react-router-dom";
import StudentDashboard from "@/components/StudentDashboard";

const Student = () => {
  const navigate = useNavigate();
  return <StudentDashboard onBack={() => navigate("/")} />;
};

export default Student;


