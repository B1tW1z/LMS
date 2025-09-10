import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router-dom";

const TeacherEndSession = () => {
  const navigate = useNavigate();
  const [classId, setClassId] = useState("MATH-101-A");
  const [info, setInfo] = useState<string | null>(null);

  const onEnd = async () => {
    // For demo: not deleting anything, just writing a log line into attendance as 'absent' marker
    await fetch("http://localhost:5174/api/attendance/mark", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ classId, studentId: 'SESSION', studentName: 'Session Ended', status: 'absent' })
    });
    setInfo(`Ended session for ${classId}`);
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-semibold">End Session</div>
          <Button variant="ghost" onClick={() => navigate(-1)}>Back</Button>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Close Attendance Session</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Class ID</Label>
              <Input value={classId} onChange={(e) => setClassId(e.target.value)} />
            </div>
            <Button onClick={onEnd}>End Session</Button>
            {info && <div className="text-sm text-muted-foreground">{info}</div>}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TeacherEndSession;


