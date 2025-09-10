import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Users, QrCode, Monitor, CheckCircle, Clock, ArrowLeft, AlertCircle } from "lucide-react";
import { useState } from "react";
import QRGenerator from "./QRGenerator";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

interface TeacherDashboardProps {
  onBack: () => void;
}

const TeacherDashboard = ({ onBack }: TeacherDashboardProps) => {
  const [selectedClass, setSelectedClass] = useState("MATH-101-A");
  const [showQR, setShowQR] = useState(false);
  const [tasks, setTasks] = useState<{ id: number; title: string; due_date?: string }[]>([]);
  
  const todayClasses = [
    { 
      id: "MATH-101-A", 
      subject: "Mathematics", 
      time: "09:00-10:30", 
      room: "Room 101", 
      students: 32, 
      present: 28,
      status: "active"
    },
    { 
      id: "MATH-102-B", 
      subject: "Advanced Mathematics", 
      time: "11:00-12:30", 
      room: "Room 102", 
      students: 28, 
      present: 0,
      status: "upcoming"
    },
    { 
      id: "MATH-101-C", 
      subject: "Mathematics", 
      time: "14:00-15:30", 
      room: "Room 101", 
      students: 30, 
      present: 0,
      status: "upcoming"
    }
  ];

  const currentClassStudents = [
    { id: 1, name: "Aryan", rollNo: "2023001", status: "present", time: "09:02" },
    { id: 2, name: "Ayush", rollNo: "2023002", status: "present", time: "09:01" },
    { id: 3, name: "Dhruv", rollNo: "2023003", status: "absent", time: "-" },
    { id: 4, name: "Devishi", rollNo: "2023004", status: "present", time: "09:05" },
    { id: 5, name: "Vedant", rollNo: "2023005", status: "late", time: "09:15" }
  ];

  const currentClass = todayClasses.find(c => c.id === selectedClass);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`http://localhost:5174/api/tasks?classId=${encodeURIComponent(selectedClass)}`);
        setTasks(await res.json());
      } catch {}
    })();
  }, [selectedClass]);

  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center">
            <Button variant="ghost" onClick={onBack} className="mr-4">
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold">Teacher Dashboard</h1>
              <p className="text-muted-foreground">Prof. Aryan • Mathematics Department</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => navigate('/teacher/display')}>
              <Monitor className="w-4 h-4 mr-2" />
              Display Mode
            </Button>
            <Dialog open={showQR} onOpenChange={setShowQR}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-primary">
                  <QrCode className="w-4 h-4 mr-2" />
                  Generate QR
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <QRGenerator 
                  classId={selectedClass}
                  className={currentClass?.subject || ""}
                  onClose={() => setShowQR(false)}
                />
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Today's Classes */}
          <div className="lg:col-span-1">
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle>Today's Classes</CardTitle>
                <CardDescription>November 15, 2024</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {todayClasses.map((classInfo) => (
                    <div 
                      key={classInfo.id}
                      onClick={() => setSelectedClass(classInfo.id)}
                      className={`p-4 rounded-lg border cursor-pointer transition-all ${
                        selectedClass === classInfo.id 
                          ? 'border-primary bg-primary/5' 
                          : 'border-border hover:border-primary/50'
                      } ${
                        classInfo.status === 'active' 
                          ? 'ring-2 ring-accent/20' 
                          : ''
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="font-medium text-sm">{classInfo.subject}</div>
                        <Badge 
                          variant={classInfo.status === 'active' ? 'default' : 'outline'}
                          className={classInfo.status === 'active' ? 'bg-gradient-accent' : ''}
                        >
                          {classInfo.status === 'active' ? 'Live' : 'Upcoming'}
                        </Badge>
                      </div>
                      <div className="text-xs text-muted-foreground mb-2">
                        {classInfo.time} • {classInfo.room}
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs">
                          {classInfo.present}/{classInfo.students} present
                        </span>
                        <Progress 
                          value={(classInfo.present / classInfo.students) * 100} 
                          className="w-16 h-2"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Current Class Attendance */}
          <div className="lg:col-span-2">
            <Card className="shadow-soft">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center">
                      <Users className="w-5 h-5 mr-2 text-primary" />
                      {currentClass?.subject} - Live Attendance
                    </CardTitle>
                    <CardDescription>
                      {currentClass?.time} • {currentClass?.room}
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="text-2xl font-bold text-success">
                        {currentClass?.present}/{currentClass?.students}
                      </div>
                      <div className="text-sm text-muted-foreground">Students Present</div>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3 max-h-96 overflow-y-auto">
                  {currentClassStudents.map((student) => (
                    <div 
                      key={student.id}
                      className={`flex items-center justify-between p-3 rounded-lg border ${
                        student.status === 'present' ? 'bg-gradient-success/10 border-success/20' :
                        student.status === 'late' ? 'bg-gradient-accent/10 border-accent/20' :
                        'bg-muted/20 border-border'
                      }`}
                    >
                      <div className="flex items-center">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mr-3">
                          <span className="text-sm font-medium text-primary">
                            {student.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div>
                          <div className="font-medium text-sm">{student.name}</div>
                          <div className="text-xs text-muted-foreground">Roll No: {student.rollNo}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        {student.time !== '-' && (
                          <div className="text-xs text-muted-foreground flex items-center">
                            <Clock className="w-3 h-3 mr-1" />
                            {student.time}
                          </div>
                        )}
                        <Badge 
                          variant={
                            student.status === 'present' ? 'default' :
                            student.status === 'late' ? 'secondary' :
                            'outline'
                          }
                          className={`${
                            student.status === 'present' ? 'bg-gradient-success' :
                            student.status === 'late' ? 'bg-gradient-accent' :
                            'border-destructive text-destructive'
                          }`}
                        >
                          {student.status === 'present' && <CheckCircle className="w-3 h-3 mr-1" />}
                          {student.status === 'late' && <AlertCircle className="w-3 h-3 mr-1" />}
                          {student.status.charAt(0).toUpperCase() + student.status.slice(1)}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-4 gap-4 mt-6">
          <Dialog open={showQR} onOpenChange={setShowQR}>
            <DialogTrigger asChild>
              <Card className="shadow-soft cursor-pointer hover:shadow-md transition-shadow">
                <CardContent className="p-4 text-center">
                  <QrCode className="w-8 h-8 text-primary mx-auto mb-2" />
                  <div className="font-medium text-sm">Generate QR Code</div>
                  <div className="text-xs text-muted-foreground">For attendance</div>
                </CardContent>
              </Card>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <QRGenerator 
                classId={selectedClass}
                className={currentClass?.subject || ""}
                onClose={() => setShowQR(false)}
              />
            </DialogContent>
          </Dialog>
          <Card className="shadow-soft" onClick={() => navigate('/teacher/display')}>
            <CardContent className="p-4 text-center">
              <Monitor className="w-8 h-8 text-accent mx-auto mb-2" />
              <div className="font-medium text-sm">Display Mode</div>
              <div className="text-xs text-muted-foreground">Live attendance</div>
            </CardContent>
          </Card>
          <Card className="shadow-soft" onClick={() => navigate('/teacher/manual-entry')}>
            <CardContent className="p-4 text-center">
              <Users className="w-8 h-8 text-success mx-auto mb-2" />
              <div className="font-medium text-sm">Manual Entry</div>
              <div className="text-xs text-muted-foreground">Mark attendance</div>
            </CardContent>
          </Card>
          <Card className="shadow-soft" onClick={() => navigate('/teacher/end-session')}>
            <CardContent className="p-4 text-center">
              <CheckCircle className="w-8 h-8 text-primary mx-auto mb-2" />
              <div className="font-medium text-sm">End Session</div>
              <div className="text-xs text-muted-foreground">Close attendance</div>
            </CardContent>
          </Card>
          <Card className="shadow-soft cursor-pointer" onClick={() => navigate('/teacher/tasks')}>
            <CardContent className="p-4">
              <div className="font-medium text-sm mb-2">Tasks (latest)</div>
              <div className="space-y-1">
                {tasks.slice(0, 3).map(t => (
                  <div key={t.id} className="text-xs text-muted-foreground">
                    {t.title} {t.due_date ? `• Due ${t.due_date}` : ''}
                  </div>
                ))}
                {tasks.length === 0 && <div className="text-xs text-muted-foreground">No tasks yet</div>}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;