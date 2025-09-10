import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Settings, Users, BarChart3, Calendar, ArrowLeft, TrendingUp, AlertTriangle, CheckCircle, QrCode, Monitor } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import QRGenerator from "./QRGenerator";

interface AdminDashboardProps {
  onBack: () => void;
}

const AdminDashboard = ({ onBack }: AdminDashboardProps) => {
  const [showQR, setShowQR] = useState(false);
  const stats = [
    { label: "Total Students", value: "2,847", change: "+5.2%", trend: "up" },
    { label: "Total Teachers", value: "127", change: "+2.1%", trend: "up" },
    { label: "Average Attendance", value: "87.3%", change: "+1.8%", trend: "up" },
    { label: "Active Classes", value: "45", change: "0%", trend: "neutral" }
  ];

  const recentActivity = [
    { type: "attendance", message: "Math-101-A attendance completed", time: "2 min ago", status: "success" },
    { type: "alert", message: "Low attendance in Physics-201-B", time: "15 min ago", status: "warning" },
    { type: "system", message: "QR code generated for Chemistry-103", time: "23 min ago", status: "info" },
    { type: "attendance", message: "English-205-A attendance completed", time: "1 hour ago", status: "success" }
  ];

  const departmentStats = [
    { name: "Mathematics", students: 678, attendance: 92.1, classes: 12 },
    { name: "Physics", students: 543, attendance: 84.7, classes: 10 },
    { name: "Chemistry", students: 489, attendance: 88.3, classes: 9 },
    { name: "English", students: 721, attendance: 89.6, classes: 14 },
    { name: "Computer Science", students: 416, attendance: 91.8, classes: 8 }
  ];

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
              <h1 className="text-3xl font-bold">Admin Dashboard</h1>
              <p className="text-muted-foreground">University of Petroleum and Energy Studies • System Overview</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => navigate('/admin/reports')}>
              <BarChart3 className="w-4 h-4 mr-2" />
              Reports
            </Button>
            <Dialog open={showQR} onOpenChange={setShowQR}>
              <DialogTrigger asChild>
                <Button variant="outline">
                  <QrCode className="w-4 h-4 mr-2" />
                  Generate QR
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <QRGenerator 
                  classId="ADMIN-DEMO"
                  className="Admin Demo Session"
                  onClose={() => setShowQR(false)}
                />
              </DialogContent>
            </Dialog>
            <Button className="bg-gradient-primary" onClick={() => navigate('/admin/settings')}>
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-6">
          {stats.map((stat, index) => (
            <Card key={index} className="shadow-soft">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                  </div>
                  <div className={`flex items-center text-sm ${
                    stat.trend === 'up' ? 'text-success' : 
                    stat.trend === 'down' ? 'text-destructive' : 
                    'text-muted-foreground'
                  }`}>
                    {stat.trend === 'up' && <TrendingUp className="w-4 h-4 mr-1" />}
                    {stat.change}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Department Performance */}
          <div className="lg:col-span-2">
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle>Department Performance</CardTitle>
                <CardDescription>Attendance rates and class activity by department</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {departmentStats.map((dept, index) => (
                    <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-muted/20">
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium">{dept.name}</span>
                          <span className="text-sm text-muted-foreground">
                            {dept.students} students • {dept.classes} classes
                          </span>
                        </div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-muted-foreground">Attendance Rate</span>
                          <span className="text-sm font-medium">{dept.attendance}%</span>
                        </div>
                        <Progress value={dept.attendance} className="h-2" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity */}
          <div>
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Live system updates</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className={`w-2 h-2 rounded-full mt-2 ${
                        activity.status === 'success' ? 'bg-success' :
                        activity.status === 'warning' ? 'bg-accent' :
                        'bg-primary'
                      }`} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium">{activity.message}</p>
                        <p className="text-xs text-muted-foreground">{activity.time}</p>
                      </div>
                      {activity.status === 'success' && <CheckCircle className="w-4 h-4 text-success" />}
                      {activity.status === 'warning' && <AlertTriangle className="w-4 h-4 text-accent" />}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="shadow-soft mt-6">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Dialog open={showQR} onOpenChange={setShowQR}>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="w-full justify-start" onClick={() => navigate('/qr/generate')}>
                      <QrCode className="w-4 h-4 mr-2" />
                      Generate QR Code
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <QRGenerator 
                      classId="ADMIN-DEMO"
                      className="Admin Demo Session"
                      onClose={() => setShowQR(false)}
                    />
                  </DialogContent>
                </Dialog>
                <Button variant="outline" className="w-full justify-start" onClick={() => navigate('/admin/users')}>
                  <Users className="w-4 h-4 mr-2" />
                  Manage Users
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={() => navigate('/admin/schedule')}>
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule Management
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={() => navigate('/admin/reports')}>
                  <BarChart3 className="w-4 h-4 mr-2" />
                  Generate Reports
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={() => navigate('/admin/notices')}>
                  <Settings className="w-4 h-4 mr-2" />
                  Notices
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* System Health */}
        <Card className="shadow-soft mt-6">
          <CardHeader>
            <CardTitle>System Health</CardTitle>
            <CardDescription>Real-time system performance metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-success">99.8%</div>
                <p className="text-sm text-muted-foreground">Uptime</p>
                <Progress value={99.8} className="mt-2 h-2" />
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">156ms</div>
                <p className="text-sm text-muted-foreground">Response Time</p>
                <Progress value={85} className="mt-2 h-2" />
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">2.3GB</div>
                <p className="text-sm text-muted-foreground">Storage Used</p>
                <Progress value={23} className="mt-2 h-2" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;