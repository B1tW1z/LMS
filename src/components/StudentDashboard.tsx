import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Calendar, Clock, Target, BookOpen, CheckCircle, ArrowLeft, QrCode } from "lucide-react";
import { useEffect, useState } from "react";
import QRScanner from "./QRScanner";
import { useNavigate } from "react-router-dom";

interface StudentDashboardProps {
  onBack: () => void;
}

const StudentDashboard = ({ onBack }: StudentDashboardProps) => {
  const [showQRScanner, setShowQRScanner] = useState(false);
  const [tasks, setTasks] = useState<{ id: number; title: string; due_date?: string }[]>([]);
  const [notices, setNotices] = useState<{ id: number; title: string; body?: string }[]>([]);
  const todaySchedule = [
    { time: "09:00", subject: "Mathematics", room: "Room 101", status: "present" },
    { time: "10:30", subject: "Physics", room: "Lab 202", status: "present" },
    { time: "12:00", subject: "Free Period", room: "-", status: "active" },
    { time: "13:30", subject: "Chemistry", room: "Lab 103", status: "upcoming" },
    { time: "15:00", subject: "English", room: "Room 205", status: "upcoming" }
  ];

  const personalizedTasks = [
    { task: "Complete Math Exercise Set 3.2", priority: "high", category: "Academic", time: "30 min" },
    { task: "Review Physics Formulas", priority: "medium", category: "Study", time: "20 min" },
    { task: "Career Research: Data Science", priority: "low", category: "Goal", time: "15 min" }
  ];

  const weeklyGoals = [
    { goal: "Improve Math Performance", progress: 75, target: "90%" },
    { goal: "Complete Science Projects", progress: 60, target: "100%" },
    { goal: "Career Exploration", progress: 40, target: "80%" }
  ];

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch('http://localhost:5174/api/tasks?classId=MATH-101-A');
        setTasks(await res.json());
      } catch {}
      try {
        const res2 = await fetch('http://localhost:5174/api/notices');
        setNotices(await res2.json());
      } catch {}
    })();
  }, []);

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
              <h1 className="text-3xl font-bold">Welcome back, Abhinav!</h1>
              <p className="text-muted-foreground">Today is 11 September 2025</p>
            </div>
          </div>
          <Dialog open={showQRScanner} onOpenChange={setShowQRScanner}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-primary" onClick={() => navigate('/qr/scan')}>
                <QrCode className="w-4 h-4 mr-2" />
                Scan Attendance
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <QRScanner 
                studentId="2023001"
                studentName="Alex Johnson"
                onAttendanceMarked={(success, message) => {
                  if (success) {
                    setShowQRScanner(false);
                  }
                }}
              />
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Today's Schedule */}
          <div className="lg:col-span-2">
            <Card className="shadow-soft">
              <CardHeader>
                <div className="flex items-center">
                  <Calendar className="w-5 h-5 mr-2 text-primary" />
                  <CardTitle>Today's Schedule</CardTitle>
                </div>
                <CardDescription>Your classes and free periods</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {todaySchedule.map((item, index) => (
                    <div 
                      key={index} 
                      className={`flex items-center justify-between p-4 rounded-lg border ${
                        item.status === 'active' ? 'bg-gradient-accent/10 border-accent' :
                        item.status === 'present' ? 'bg-gradient-success/10 border-success' :
                        'bg-muted/30'
                      }`}
                    >
                      <div className="flex items-center">
                        <div className="text-sm font-medium w-16">{item.time}</div>
                        <div className="ml-4">
                          <div className="font-medium">{item.subject}</div>
                          <div className="text-sm text-muted-foreground">{item.room}</div>
                        </div>
                      </div>
                      <Badge 
                        variant={
                          item.status === 'present' ? 'default' :
                          item.status === 'active' ? 'secondary' :
                          'outline'
                        }
                        className={
                          item.status === 'present' ? 'bg-gradient-success' :
                          item.status === 'active' ? 'bg-gradient-accent' :
                          ''
                        }
                      >
                        {item.status === 'present' ? 'Present' :
                         item.status === 'active' ? 'Free Period' :
                         'Upcoming'}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Stats */}
          <div className="space-y-6">
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle className="text-lg">Attendance Today</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-3xl font-bold text-success">2/5</div>
                  <p className="text-sm text-muted-foreground">Classes Attended</p>
                  <Progress value={40} className="mt-2" />
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle className="text-lg">Free Time</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <Clock className="w-8 h-8 text-accent mx-auto mb-2" />
                  <div className="text-2xl font-bold">45 min</div>
                  <p className="text-sm text-muted-foreground">Available Now</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Personalized Tasks */}
        <div className="grid lg:grid-cols-2 gap-6 mt-6">
          <Card className="shadow-soft">
            <CardHeader>
              <div className="flex items-center">
                <Target className="w-5 h-5 mr-2 text-accent" />
                <CardTitle>Suggested Tasks (Free Period)</CardTitle>
              </div>
              <CardDescription>Personalized activities for your current free time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {tasks.slice(0, 3).map((task) => (
                  <div key={task.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                    <div className="flex-1">
                      <div className="font-medium text-sm">{task.title}</div>
                      {task.due_date && <div className="text-xs text-muted-foreground">Due: {task.due_date}</div>}
                    </div>
                    <Button size="sm" variant="ghost" onClick={() => navigate('/student/tasks')}>
                      <CheckCircle className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
                {tasks.length === 0 && <div className="text-sm text-muted-foreground">No tasks yet</div>}
              </div>
            </CardContent>
          </Card>

          {/* Weekly Goals */}
          <Card className="shadow-soft">
            <CardHeader>
              <div className="flex items-center">
                <BookOpen className="w-5 h-5 mr-2 text-primary" />
                <CardTitle>Weekly Goals</CardTitle>
              </div>
              <CardDescription>Track your progress towards academic goals</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {weeklyGoals.map((goal, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{goal.goal}</span>
                      <span className="text-xs text-muted-foreground">Target: {goal.target}</span>
                    </div>
                    <Progress value={goal.progress} className="h-2" />
                    <div className="text-right">
                      <span className="text-xs text-muted-foreground">{goal.progress}% complete</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Notices */}
        <Card className="shadow-soft mt-6">
          <CardHeader>
            <CardTitle>Notices</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {notices.slice(0, 5).map(n => (
              <div key={n.id} className="p-3 rounded-md border">
                <div className="font-medium text-sm">{n.title}</div>
                {n.body && <div className="text-xs text-muted-foreground">{n.body}</div>}
              </div>
            ))}
            {notices.length === 0 && <div className="text-sm text-muted-foreground">No notices</div>}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default StudentDashboard;