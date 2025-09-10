import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Radio, Users, Clock, CheckCircle, AlertCircle, UserCheck } from "lucide-react";

interface Student {
  id: string;
  name: string;
  status: "present" | "pending" | "absent";
  scanTime?: number;
  avatar?: string;
}

interface LiveAttendanceTrackerProps {
  classId?: string;
  className?: string;
  userRole: "teacher" | "admin";
}

const LiveAttendanceTracker = ({ classId = "DEMO-CLASS", className = "Demo Session", userRole }: LiveAttendanceTrackerProps) => {
  const [students, setStudents] = useState<Student[]>([]);
  const [isSessionActive, setIsSessionActive] = useState(false);
  const [sessionStartTime, setSessionStartTime] = useState<number | null>(null);
  const [autoMarkInterval, setAutoMarkInterval] = useState<NodeJS.Timeout | null>(null);

  // Mock student data
  useEffect(() => {
    const mockStudents: Student[] = [
      { id: "STU001", name: "Alice Johnson", status: "pending" },
      { id: "STU002", name: "Bob Wilson", status: "pending" },
      { id: "STU003", name: "Charlie Brown", status: "pending" },
      { id: "STU004", name: "Diana Prince", status: "pending" },
      { id: "STU005", name: "Edward Norton", status: "pending" },
      { id: "STU006", name: "Fiona Apple", status: "pending" },
      { id: "STU007", name: "George Lucas", status: "pending" },
      { id: "STU008", name: "Helen Mirren", status: "pending" },
      { id: "STU009", name: "Ian McKellen", status: "pending" },
      { id: "STU010", name: "Julia Roberts", status: "pending" }
    ];
    setStudents(mockStudents);
  }, []);

  const startSession = () => {
    setIsSessionActive(true);
    setSessionStartTime(Date.now());
    
    // Simulate students scanning QR codes randomly
    const interval = setInterval(() => {
      setStudents(prev => {
        const pendingStudents = prev.filter(s => s.status === "pending");
        if (pendingStudents.length === 0) {
          clearInterval(interval);
          return prev;
        }

        const randomStudent = pendingStudents[Math.floor(Math.random() * pendingStudents.length)];
        const randomDelay = Math.random() * 8000; // 0-8 seconds

        setTimeout(() => {
          setStudents(current => 
            current.map(s => 
              s.id === randomStudent.id 
                ? { ...s, status: "present", scanTime: Date.now() }
                : s
            )
          );
        }, randomDelay);

        return prev;
      });
    }, 3000);

    setAutoMarkInterval(interval);

    // Auto-mark remaining students as absent after 2 minutes
    setTimeout(() => {
      setStudents(prev => 
        prev.map(s => 
          s.status === "pending" 
            ? { ...s, status: "absent" } 
            : s
        )
      );
      clearInterval(interval);
    }, 120000);
  };

  const endSession = () => {
    setIsSessionActive(false);
    if (autoMarkInterval) {
      clearInterval(autoMarkInterval);
    }
    // Mark remaining pending students as absent
    setStudents(prev => 
      prev.map(s => 
        s.status === "pending" 
          ? { ...s, status: "absent" } 
          : s
      )
    );
  };

  const resetSession = () => {
    setStudents(prev => prev.map(s => ({ ...s, status: "pending", scanTime: undefined })));
    setIsSessionActive(false);
    setSessionStartTime(null);
    if (autoMarkInterval) {
      clearInterval(autoMarkInterval);
    }
  };

  const presentCount = students.filter(s => s.status === "present").length;
  const pendingCount = students.filter(s => s.status === "pending").length;
  const absentCount = students.filter(s => s.status === "absent").length;
  const attendanceRate = students.length > 0 ? Math.round((presentCount / students.length) * 100) : 0;

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "present":
        return <CheckCircle className="w-4 h-4 text-success" />;
      case "pending":
        return <Clock className="w-4 h-4 text-accent animate-pulse" />;
      case "absent":
        return <AlertCircle className="w-4 h-4 text-destructive" />;
      default:
        return null;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "present":
        return <Badge className="bg-gradient-success">Present</Badge>;
      case "pending":
        return <Badge className="bg-gradient-accent animate-pulse">Scanning...</Badge>;
      case "absent":
        return <Badge variant="outline" className="border-destructive text-destructive">Absent</Badge>;
      default:
        return null;
    }
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Session Controls */}
      <Card className="shadow-soft">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center">
              <Radio className={`w-5 h-5 mr-2 ${isSessionActive ? 'text-success animate-pulse-glow' : 'text-primary'}`} />
              Live Attendance Tracker
            </CardTitle>
            <Badge className={isSessionActive ? "bg-gradient-success animate-pulse" : "bg-muted"}>
              {isSessionActive ? "Active Session" : "Session Idle"}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            {className} • {students.length} students enrolled
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            {!isSessionActive ? (
              <Button 
                onClick={startSession} 
                className="bg-gradient-primary flex-1"
              >
                <Radio className="w-4 h-4 mr-2" />
                Start Attendance Session
              </Button>
            ) : (
              <Button 
                onClick={endSession} 
                variant="outline" 
                className="border-destructive text-destructive flex-1"
              >
                End Session
              </Button>
            )}
            <Button onClick={resetSession} variant="outline">
              Reset All
            </Button>
          </div>

          {sessionStartTime && (
            <div className="text-sm text-muted-foreground">
              Session started at {new Date(sessionStartTime).toLocaleTimeString()}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="shadow-soft animate-scale-in">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-success">{presentCount}</div>
            <div className="text-sm text-muted-foreground">Present</div>
          </CardContent>
        </Card>
        
        <Card className="shadow-soft animate-scale-in" style={{ animationDelay: "0.1s" }}>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-accent">{pendingCount}</div>
            <div className="text-sm text-muted-foreground">Pending</div>
          </CardContent>
        </Card>
        
        <Card className="shadow-soft animate-scale-in" style={{ animationDelay: "0.2s" }}>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-destructive">{absentCount}</div>
            <div className="text-sm text-muted-foreground">Absent</div>
          </CardContent>
        </Card>
        
        <Card className="shadow-soft animate-scale-in" style={{ animationDelay: "0.3s" }}>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-primary">{attendanceRate}%</div>
            <div className="text-sm text-muted-foreground">Rate</div>
          </CardContent>
        </Card>
      </div>

      {/* Attendance Progress */}
      <Card className="shadow-soft animate-slide-up">
        <CardContent className="p-6">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Attendance Progress</span>
              <span>{presentCount + absentCount}/{students.length} completed</span>
            </div>
            <Progress 
              value={((presentCount + absentCount) / students.length) * 100} 
              className="h-3"
            />
          </div>
        </CardContent>
      </Card>

      {/* Student List */}
      <Card className="shadow-soft animate-slide-up" style={{ animationDelay: "0.2s" }}>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Users className="w-5 h-5 mr-2 text-primary" />
            Student Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {students.map((student, index) => (
              <div
                key={student.id}
                className={`flex items-center justify-between p-3 rounded-lg border transition-all duration-300 hover:bg-muted/50 animate-slide-up ${
                  student.status === 'present' ? 'bg-success/5 border-success/20' :
                  student.status === 'absent' ? 'bg-destructive/5 border-destructive/20' :
                  'bg-card'
                }`}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="flex items-center space-x-3">
                  <Avatar className="w-10 h-10">
                    <AvatarFallback className={`text-xs font-medium ${
                      student.status === 'present' ? 'bg-success text-white' :
                      student.status === 'absent' ? 'bg-destructive text-white' :
                      'bg-accent text-white'
                    }`}>
                      {getInitials(student.name)}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1">
                    <p className="font-medium">{student.name}</p>
                    <p className="text-sm text-muted-foreground">{student.id}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  {student.scanTime && (
                    <span className="text-xs text-muted-foreground">
                      {new Date(student.scanTime).toLocaleTimeString([], { 
                        hour: '2-digit', 
                        minute: '2-digit' 
                      })}
                    </span>
                  )}
                  
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(student.status)}
                    {getStatusBadge(student.status)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default LiveAttendanceTracker;