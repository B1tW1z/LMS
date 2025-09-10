import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router-dom";

type ClassRow = { id: string; name: string; teacher_name?: string; created_at: string };

const AdminSchedule = () => {
  const navigate = useNavigate();
  const [id, setId] = useState("MATH-101-A");
  const [name, setName] = useState("Mathematics");
  const [teacher, setTeacher] = useState("Prof. Demo");
  const [rows, setRows] = useState<ClassRow[]>([]);

  const fetchRows = async () => {
    const res = await fetch("http://localhost:5174/api/classes");
    setRows(await res.json());
  };
  useEffect(() => { fetchRows(); }, []);

  const onSave = async () => {
    await fetch("http://localhost:5174/api/classes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, name, teacherName: teacher })
    });
    fetchRows();
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-semibold">Schedule Management</div>
          <Button variant="ghost" onClick={() => navigate(-1)}>Back</Button>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Create / Update Class</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <Label>Class ID</Label>
                <Input value={id} onChange={(e) => setId(e.target.value)} />
              </div>
              <div>
                <Label>Name</Label>
                <Input value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div>
                <Label>Teacher</Label>
                <Input value={teacher} onChange={(e) => setTeacher(e.target.value)} />
              </div>
            </div>
            <Button onClick={onSave}>Save</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Classes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {rows.map(r => (
              <div key={r.id} className="p-3 rounded-md border flex items-center justify-between">
                <div className="text-sm">{r.id} • {r.name}</div>
                <div className="text-xs text-muted-foreground">{r.teacher_name || '-'} • {r.created_at}</div>
              </div>
            ))}
            {rows.length === 0 && <div className="text-sm text-muted-foreground">No classes</div>}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminSchedule;


