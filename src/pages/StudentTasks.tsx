import { useEffect, useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router-dom";

type Task = { id: number; class_id: string; title: string; description?: string; due_date?: string };
type Submission = { id: number; task_id: number; student_id: string; student_name: string; content?: string; submitted_at: string };

const StudentTasks = () => {
  const navigate = useNavigate();
  const [studentId] = useState("2023001");
  const [studentName] = useState("Demo Student");
  const [classId] = useState("MATH-101-A");
  const [tasks, setTasks] = useState<Task[]>([]);
  const [selectedTaskId, setSelectedTaskId] = useState<number | null>(null);
  const [content, setContent] = useState("");
  const [submissions, setSubmissions] = useState<Submission[]>([]);

  const selectedTask = useMemo(() => tasks.find(t => t.id === selectedTaskId) || null, [tasks, selectedTaskId]);

  const fetchTasks = async () => {
    const res = await fetch(`http://localhost:5174/api/tasks?classId=${encodeURIComponent(classId)}`);
    const data = await res.json();
    setTasks(data);
    if (data.length && !selectedTaskId) setSelectedTaskId(data[0].id);
  };
  const fetchSubmissions = async (taskId: number) => {
    const res = await fetch(`http://localhost:5174/api/submissions?taskId=${encodeURIComponent(String(taskId))}`);
    const data = await res.json();
    setSubmissions(data);
  };

  useEffect(() => { fetchTasks(); }, [classId]);
  useEffect(() => { if (selectedTaskId) fetchSubmissions(selectedTaskId); }, [selectedTaskId]);

  const onSubmit = async () => {
    if (!selectedTaskId) return;
    await fetch("http://localhost:5174/api/submissions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ taskId: selectedTaskId, studentId, studentName, content })
    });
    setContent("");
    await fetchSubmissions(selectedTaskId);
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-semibold">My Tasks</div>
          <Button variant="ghost" onClick={() => navigate(-1)}>Back</Button>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="md:col-span-1">
            <CardHeader>
              <CardTitle>Tasks</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {tasks.map(t => (
                <div key={t.id} className={`p-3 rounded-md border cursor-pointer ${selectedTaskId === t.id ? 'bg-primary/5 border-primary' : ''}`} onClick={() => setSelectedTaskId(t.id)}>
                  <div className="font-medium text-sm">{t.title}</div>
                  {t.due_date && <div className="text-xs text-muted-foreground">Due: {t.due_date}</div>}
                </div>
              ))}
              {tasks.length === 0 && <div className="text-sm text-muted-foreground">No tasks yet</div>}
            </CardContent>
          </Card>

          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>{selectedTask ? selectedTask.title : 'Select a task'}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {selectedTask && (
                <>
                  {selectedTask.description && <div className="text-sm text-muted-foreground">{selectedTask.description}</div>}
                  <div>
                    <Label htmlFor="content">Submission</Label>
                    <Textarea id="content" value={content} onChange={(e) => setContent(e.target.value)} placeholder="Enter your answer or link" />
                    <div className="mt-3"><Button onClick={onSubmit}>Submit</Button></div>
                  </div>
                  <div className="space-y-2">
                    <div className="font-medium">Previous Submissions</div>
                    {submissions.map(s => (
                      <div key={s.id} className="p-3 rounded-md border">
                        <div className="text-sm">{s.content || '(no content)'}</div>
                        <div className="text-xs text-muted-foreground">{s.submitted_at}</div>
                      </div>
                    ))}
                    {submissions.length === 0 && <div className="text-sm text-muted-foreground">No submissions yet</div>}
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default StudentTasks;


