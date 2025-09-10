import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { TrendingUp, Users, Clock, Calendar, Award, AlertTriangle } from "lucide-react";

interface AnalyticsData {
  totalClasses: number;
  attendanceRate: number;
  presentCount: number;
  lateCount: number;
  absentCount: number;
  weeklyTrend: number[];
  topPerformers: Array<{
    name: string;
    rate: number;
    streak: number;
  }>;
  classStats: Array<{
    className: string;
    attendance: number;
    totalStudents: number;
  }>;
}

interface AttendanceAnalyticsProps {
  userRole: "student" | "teacher" | "admin";
  userId?: string;
}

const AttendanceAnalytics = ({ userRole, userId }: AttendanceAnalyticsProps) => {
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const generateAnalytics = (): AnalyticsData => {
      const mockData: AnalyticsData = {
        totalClasses: Math.floor(Math.random() * 50) + 30,
        attendanceRate: Math.floor(Math.random() * 25) + 75,
        presentCount: Math.floor(Math.random() * 200) + 150,
        lateCount: Math.floor(Math.random() * 30) + 10,
        absentCount: Math.floor(Math.random() * 20) + 5,
        weeklyTrend: Array.from({ length: 7 }, () => Math.floor(Math.random() * 30) + 70),
        topPerformers: [
          { name: "Alice Johnson", rate: 98, streak: 15 },
          { name: "Bob Wilson", rate: 95, streak: 12 },
          { name: "Charlie Brown", rate: 92, streak: 8 },
          { name: "Diana Prince", rate: 90, streak: 6 },
          { name: "Edward Norton", rate: 88, streak: 4 }
        ],
        classStats: [
          { className: "Mathematics", attendance: 85, totalStudents: 30 },
          { className: "Physics", attendance: 78, totalStudents: 28 },
          { className: "Chemistry", attendance: 92, totalStudents: 25 },
          { className: "Biology", attendance: 88, totalStudents: 32 },
          { className: "English", attendance: 94, totalStudents: 29 }
        ]
      };
      
      return mockData;
    };

    setTimeout(() => {
      setAnalytics(generateAnalytics());
      setIsLoading(false);
    }, 800);
  }, []);

  if (isLoading || !analytics) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[...Array(6)].map((_, i) => (
          <Card key={i} className="shadow-soft">
            <CardContent className="p-6">
              <div className="h-8 w-32 bg-muted rounded animate-pulse mb-4" />
              <div className="h-12 w-24 bg-muted rounded animate-pulse" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  const getAttendanceColor = (rate: number) => {
    if (rate >= 90) return "text-success";
    if (rate >= 75) return "text-accent";
    return "text-destructive";
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="shadow-soft hover:shadow-medium transition-shadow duration-300 animate-scale-in">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Overall Rate</p>
                <p className={`text-3xl font-bold ${getAttendanceColor(analytics.attendanceRate)}`}>
                  {analytics.attendanceRate}%
                </p>
              </div>
              <div className="p-3 bg-gradient-primary rounded-full">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-soft hover:shadow-medium transition-shadow duration-300 animate-scale-in" style={{ animationDelay: "0.1s" }}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Present</p>
                <p className="text-3xl font-bold text-success">{analytics.presentCount}</p>
              </div>
              <div className="p-3 bg-gradient-success rounded-full">
                <Users className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-soft hover:shadow-medium transition-shadow duration-300 animate-scale-in" style={{ animationDelay: "0.2s" }}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Late Arrivals</p>
                <p className="text-3xl font-bold text-accent">{analytics.lateCount}</p>
              </div>
              <div className="p-3 bg-gradient-accent rounded-full">
                <Clock className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-soft hover:shadow-medium transition-shadow duration-300 animate-scale-in" style={{ animationDelay: "0.3s" }}>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Classes</p>
                <p className="text-3xl font-bold text-primary">{analytics.totalClasses}</p>
              </div>
              <div className="p-3 bg-primary rounded-full">
                <Calendar className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Trend */}
        <Card className="shadow-soft animate-slide-up">
          <CardHeader>
            <CardTitle className="flex items-center">
              <TrendingUp className="w-5 h-5 mr-2 text-primary" />
              Weekly Attendance Trend
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {analytics.weeklyTrend.map((rate, index) => {
              const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
              return (
                <div key={index} className="flex items-center space-x-3">
                  <span className="w-8 text-sm font-medium">{days[index]}</span>
                  <div className="flex-1">
                    <Progress value={rate} className="h-3" />
                  </div>
                  <span className={`text-sm font-medium w-12 text-right ${getAttendanceColor(rate)}`}>
                    {rate}%
                  </span>
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* Top Performers */}
        {userRole !== "student" && (
          <Card className="shadow-soft animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Award className="w-5 h-5 mr-2 text-accent" />
                Top Performers
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {analytics.topPerformers.map((student, index) => (
                <div key={student.name} className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                      index === 0 ? "bg-gradient-accent text-white" : 
                      index === 1 ? "bg-muted text-foreground" : 
                      "bg-muted/50 text-muted-foreground"
                    }`}>
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium">{student.name}</p>
                      <p className="text-sm text-muted-foreground">{student.streak} day streak</p>
                    </div>
                  </div>
                  <Badge className="bg-gradient-success">
                    {student.rate}%
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Class Statistics */}
        {userRole === "admin" && (
          <Card className="shadow-soft animate-slide-up" style={{ animationDelay: "0.4s" }}>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Users className="w-5 h-5 mr-2 text-primary" />
                Class Statistics
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {analytics.classStats.map((cls, index) => (
                <div key={cls.className} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{cls.className}</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-muted-foreground">
                        {Math.floor(cls.attendance * cls.totalStudents / 100)}/{cls.totalStudents}
                      </span>
                      <Badge 
                        variant={cls.attendance >= 85 ? "default" : "outline"}
                        className={cls.attendance >= 85 ? "bg-gradient-success" : "border-accent text-accent"}
                      >
                        {cls.attendance}%
                      </Badge>
                    </div>
                  </div>
                  <Progress value={cls.attendance} className="h-2" />
                </div>
              ))}
            </CardContent>
          </Card>
        )}
      </div>

      {/* Alerts & Insights */}
      {analytics.attendanceRate < 80 && (
        <Card className="border-destructive/50 bg-destructive/5 shadow-soft animate-bounce-in">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <AlertTriangle className="w-6 h-6 text-destructive" />
              <div>
                <h4 className="font-semibold text-destructive">Attendance Alert</h4>
                <p className="text-sm text-muted-foreground">
                  Overall attendance is below 80%. Consider implementing engagement strategies.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default AttendanceAnalytics;