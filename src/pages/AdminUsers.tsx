import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router-dom";

type User = { id: number; role: 'student'|'teacher'|'admin'; name: string; created_at: string };

const AdminUsers = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState<'student'|'teacher'|'admin'>("student");
  const [name, setName] = useState("");
  const [users, setUsers] = useState<User[]>([]);

  const fetchUsers = async () => {
    const res = await fetch("http://localhost:5174/api/users");
    setUsers(await res.json());
  };
  useEffect(() => { fetchUsers(); }, []);

  const onCreate = async () => {
    if (!name.trim()) return;
    await fetch("http://localhost:5174/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role, name })
    });
    setName("");
    fetchUsers();
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-semibold">Manage Users</div>
          <Button variant="ghost" onClick={() => navigate(-1)}>Back</Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Create User</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <Label>Role</Label>
                <select className="w-full border h-10 rounded-md px-3" value={role} onChange={(e) => setRole(e.target.value as any)}>
                  <option value="student">Student</option>
                  <option value="teacher">Teacher</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <Label>Name</Label>
                <Input value={name} onChange={(e) => setName(e.target.value)} />
              </div>
            </div>
            <Button onClick={onCreate}>Create</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Users</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {users.map(u => (
              <div key={u.id} className="p-3 rounded-md border flex items-center justify-between">
                <div className="text-sm">{u.name} • {u.role}</div>
                <div className="text-xs text-muted-foreground">{u.created_at}</div>
              </div>
            ))}
            {users.length === 0 && <div className="text-sm text-muted-foreground">No users yet</div>}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminUsers;


