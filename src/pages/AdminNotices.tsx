import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router-dom";

type Notice = { id: number; title: string; body?: string; audience?: string; created_at: string };

const AdminNotices = () => {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [audience, setAudience] = useState("all");
  const [rows, setRows] = useState<Notice[]>([]);

  const fetchRows = async () => {
    const res = await fetch("http://localhost:5174/api/notices");
    setRows(await res.json());
  };
  useEffect(() => { fetchRows(); }, []);

  const onCreate = async () => {
    if (!title.trim()) return;
    await fetch("http://localhost:5174/api/notices", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, body, audience })
    });
    setTitle("");
    setBody("");
    setAudience("all");
    fetchRows();
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-semibold">Notices</div>
          <Button variant="ghost" onClick={() => navigate(-1)}>Back</Button>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Create Notice</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <Label>Title</Label>
                <Input value={title} onChange={(e) => setTitle(e.target.value)} />
              </div>
              <div>
                <Label>Audience</Label>
                <select className="w-full border h-10 rounded-md px-3" value={audience} onChange={(e) => setAudience(e.target.value)}>
                  <option value="all">All</option>
                  <option value="students">Students</option>
                  <option value="teachers">Teachers</option>
                </select>
              </div>
            </div>
            <div>
              <Label>Body</Label>
              <Textarea value={body} onChange={(e) => setBody(e.target.value)} />
            </div>
            <Button onClick={onCreate}>Publish</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Notices</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {rows.map(n => (
              <div key={n.id} className="p-3 rounded-md border">
                <div className="flex items-center justify-between">
                  <div className="font-medium">{n.title}</div>
                  <div className="text-xs text-muted-foreground">{n.created_at}</div>
                </div>
                {n.body && <div className="text-sm text-muted-foreground mt-1">{n.body}</div>}
                {n.audience && n.audience !== 'all' && <div className="text-xs mt-1">Audience: {n.audience}</div>}
              </div>
            ))}
            {rows.length === 0 && <div className="text-sm text-muted-foreground">No notices yet</div>}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminNotices;


