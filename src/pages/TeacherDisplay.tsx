import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

type Row = { id: number; class_id: string; student_id: string; student_name: string; status: string; marked_at: string };

const TeacherDisplay = () => {
  const navigate = useNavigate();
  const [classId] = useState("MATH-101-A");
  const [rows, setRows] = useState<Row[]>([]);

  useEffect(() => {
    let stop = false;
    const poll = async () => {
      try {
        const res = await fetch(`http://localhost:5174/api/attendance?classId=${encodeURIComponent(classId)}`);
        const data = await res.json();
        if (!stop) setRows(data);
      } catch {}
      if (!stop) setTimeout(poll, 2000);
    };
    poll();
    return () => { stop = true; };
  }, [classId]);

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-5xl mx-auto space-y-4">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-semibold">Display Mode — {classId}</div>
          <Button variant="ghost" onClick={() => navigate(-1)}>Back</Button>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {rows.map(r => (
            <div key={r.id} className="p-4 rounded-lg border text-center">
              <div className="text-lg font-medium">{r.student_name}</div>
              <div className="text-sm text-muted-foreground">{r.student_id}</div>
              <div className="mt-2 text-sm">{r.status} at {r.marked_at}</div>
            </div>
          ))}
          {rows.length === 0 && <div className="text-sm text-muted-foreground">Waiting for attendance...</div>}
        </div>
      </div>
    </div>
  );
};

export default TeacherDisplay;


