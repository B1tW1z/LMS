import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

type Row = { id: number; class_id: string; student_id: string; student_name: string; status: string; marked_at: string };

const AdminReports = () => {
  const navigate = useNavigate();
  const [rows, setRows] = useState<Row[]>([]);
  useEffect(() => {
    (async () => {
      const res = await fetch("http://localhost:5174/api/attendance");
      setRows(await res.json());
    })();
  }, []);

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-semibold">Reports</div>
          <Button variant="ghost" onClick={() => navigate(-1)}>Back</Button>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Recent Attendance Records</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-5 gap-2 text-sm font-medium mb-2">
              <div>Class</div>
              <div>Student</div>
              <div>Roll</div>
              <div>Status</div>
              <div>Time</div>
            </div>
            <div className="space-y-1 max-h-[480px] overflow-y-auto">
              {rows.map(r => (
                <div key={r.id} className="grid grid-cols-5 gap-2 text-sm p-2 rounded border">
                  <div>{r.class_id}</div>
                  <div>{r.student_name}</div>
                  <div>{r.student_id}</div>
                  <div>{r.status}</div>
                  <div className="text-muted-foreground">{r.marked_at}</div>
                </div>
              ))}
              {rows.length === 0 && <div className="text-sm text-muted-foreground">No data yet</div>}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminReports;


