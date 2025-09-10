import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import LiveAttendanceTracker from "@/components/LiveAttendanceTracker";
import { useNavigate } from "react-router-dom";

const AttendanceLive = () => {
  const navigate = useNavigate();
  const [rows, setRows] = useState<any[]>([]);
  const [classId, setClassId] = useState("MATH-101-A");

  useEffect(() => {
    let stop = false;
    const poll = async () => {
      try {
        const res = await fetch(`http://localhost:5174/api/attendance?classId=${encodeURIComponent(classId)}`);
        const data = await res.json();
        if (!stop) setRows(data);
      } catch {}
      if (!stop) setTimeout(poll, 2500);
    };
    poll();
    return () => { stop = true; };
  }, [classId]);

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-3xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Live Attendance</CardTitle>
          </CardHeader>
          <CardContent>
            <LiveAttendanceTracker />
            <div className="mt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="font-medium">Recent Marks for {classId}</div>
                <Button variant="outline" onClick={() => setClassId(classId === 'MATH-101-A' ? 'MATH-102-B' : 'MATH-101-A')}>Switch Class</Button>
              </div>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {rows.map((r) => (
                  <div key={r.id} className="p-3 rounded-md border flex items-center justify-between">
                    <div className="text-sm">{r.student_name} • {r.student_id}</div>
                    <div className="text-xs text-muted-foreground">{r.status} • {r.marked_at}</div>
                  </div>
                ))}
                {rows.length === 0 && <div className="text-sm text-muted-foreground">No recent marks</div>}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AttendanceLive;


