import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const AdminSettings = () => {
  const navigate = useNavigate();
  const [apiBase, setApiBase] = useState("http://localhost:5174");
  const [orgName, setOrgName] = useState("Demo University");

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-semibold">System Settings</div>
          <Button variant="ghost" onClick={() => navigate(-1)}>Back</Button>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>General</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Organization Name</Label>
              <Input value={orgName} onChange={(e) => setOrgName(e.target.value)} />
            </div>
            <div>
              <Label>API Base URL</Label>
              <Input value={apiBase} onChange={(e) => setApiBase(e.target.value)} />
            </div>
            <Button>Save</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminSettings;


