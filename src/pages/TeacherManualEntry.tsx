import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router-dom";

const TeacherManualEntry = () => {
  const navigate = useNavigate();
  const [classId, setClassId] = useState("MATH-101-A");
  const [studentId, setStudentId] = useState("");
  const [studentName, setStudentName] = useState("");
  const [status, setStatus] = useState<'present'|'late'|'absent'>("present");

  const onMark = async () => {
    if (!studentId || !studentName) return;
    await fetch("http://localhost:5174/api/attendance/mark", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ classId, studentId, studentName, status })
    });
    setStudentId("");
    setStudentName("");
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-semibold">Manual Attendance Entry</div>
          <Button variant="ghost" onClick={() => navigate(-1)}>Back</Button>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Mark Attendance</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label>Class ID</Label>
                <Input value={classId} onChange={(e) => setClassId(e.target.value)} />
              </div>
              <div>
                <Label>Status</Label>
                <select className="w-full border h-10 rounded-md px-3" value={status} onChange={(e) => setStatus(e.target.value as any)}>
                  <option value="present">Present</option>
                  <option value="late">Late</option>
                  <option value="absent">Absent</option>
                </select>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label>Student Roll</Label>
                <Input value={studentId} onChange={(e) => setStudentId(e.target.value)} />
              </div>
              <div>
                <Label>Student Name</Label>
                <Input value={studentName} onChange={(e) => setStudentName(e.target.value)} />
              </div>
            </div>
            <Button onClick={onMark}>Submit</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TeacherManualEntry;


