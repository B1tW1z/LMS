import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router-dom";

type Task = { id: number; class_id: string; title: string; description?: string; due_date?: string };

const TeacherTasks = () => {
  const navigate = useNavigate();
  const [classId, setClassId] = useState("MATH-101-A");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchTasks = async () => {
    const res = await fetch(`http://localhost:5174/api/tasks?classId=${encodeURIComponent(classId)}`);
    const data = await res.json();
    setTasks(data);
  };

  useEffect(() => { fetchTasks(); }, [classId]);

  const onCreate = async () => {
    if (!title.trim()) return;
    setLoading(true);
    await fetch("http://localhost:5174/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ classId, title, description, dueDate })
    });
    setTitle("");
    setDescription("");
    setDueDate("");
    await fetchTasks();
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-semibold">Teacher Tasks (LMS)</div>
          <Button variant="ghost" onClick={() => navigate(-1)}>Back</Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Create Task</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="classId">Class ID</Label>
                <Input id="classId" value={classId} onChange={(e) => setClassId(e.target.value)} />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="title">Title</Label>
                <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} />
              </div>
            </div>
            <div>
              <Label htmlFor="desc">Description</Label>
              <Textarea id="desc" value={description} onChange={(e) => setDescription(e.target.value)} />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="due">Due date (optional)</Label>
                <Input id="due" type="datetime-local" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
              </div>
            </div>
            <Button onClick={onCreate} disabled={loading}>Create Task</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tasks for {classId}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {tasks.map((t) => (
              <div key={t.id} className="p-4 rounded-lg border">
                <div className="flex items-center justify-between">
                  <div className="font-medium">{t.title}</div>
                  {t.due_date && <div className="text-sm text-muted-foreground">Due: {t.due_date}</div>}
                </div>
                {t.description && <div className="text-sm text-muted-foreground mt-1">{t.description}</div>}
              </div>
            ))}
            {tasks.length === 0 && <div className="text-sm text-muted-foreground">No tasks yet</div>}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TeacherTasks;


