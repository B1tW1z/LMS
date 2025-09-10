import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, BookOpen, Settings, QrCode } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import QRManagement from "./QRManagement";

interface RoleSelectionProps {
  onRoleSelect: (role: 'student' | 'teacher' | 'admin') => void;
}

const RoleSelection = ({ onRoleSelect }: RoleSelectionProps) => {
  const [showQRTools, setShowQRTools] = useState(false);
  const roles = [
    {
      id: 'student' as const,
      title: 'Student',
      description: 'Access your schedule, attendance, and personalized tasks',
      icon: BookOpen,
      features: ['View Schedule', 'Track Attendance', 'Personal Tasks', 'Goal Management']
    },
    {
      id: 'teacher' as const,
      title: 'Teacher',
      description: 'Mark attendance, view class schedules, and manage students',
      icon: GraduationCap,
      features: ['Mark Attendance', 'Class Management', 'QR Generation', 'Real-time Display']
    },
    {
      id: 'admin' as const,
      title: 'Administrator',
      description: 'Manage institution settings, users, and analytics',
      icon: Settings,
      features: ['User Management', 'Analytics', 'System Settings', 'Reports']
    }
  ];

  return (
    <div className="relative min-h-screen bg-gradient-primary overflow-hidden">
      {/* Decorative background layers */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="absolute -top-24 -left-24 w-[32rem] h-[32rem] rounded-full bg-primary/30 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-[32rem] h-[32rem] rounded-full bg-accent/30 blur-3xl" />
      </div>

      <div className="relative z-10 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mt-12 mb-12">
            <div className="flex items-center justify-center mb-6">
              <QrCode className="w-12 h-12 text-white mr-4" />
              <h1 className="text-4xl font-bold text-white">Attendance and Curriculum Management System</h1>
            </div>
            <p className="text-xl text-white/90 max-w-2xl mx-auto mb-8">
              Smart attendance and productivity management for educational institutions
            </p>

            {/* QR Tools Preview */}
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 max-w-4xl mx-auto mb-8">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Quick Tools</h3>
                <QRManagement 
                  userRole="admin" 
                  userId="demo-user" 
                  userName="Demo User"
                  classId="DEMO-001"
                  className="Demo Class"
                />
              </CardContent>
            </Card>
          </div>

          <div className="grid md:grid-cols-3 gap-8 pb-16">
            {roles.map((role) => {
              const IconComponent = role.icon;
              return (
                <Card 
                  key={role.id} 
                  className="shadow-medium hover:shadow-glow transition-all duration-300 border-0 bg-white/95 backdrop-blur-sm"
                >
                  <CardHeader className="text-center pb-4">
                    <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-2xl">{role.title}</CardTitle>
                    <CardDescription className="text-base">
                      {role.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <ul className="space-y-2 mb-6">
                      {role.features.map((feature, index) => (
                        <li key={index} className="flex items-center text-sm text-muted-foreground">
                          <div className="w-2 h-2 bg-primary rounded-full mr-3" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button 
                      onClick={() => onRoleSelect(role.id)}
                      className="w-full bg-gradient-primary hover:opacity-90 transition-opacity"
                      size="lg"
                    >
                      Continue as {role.title}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoleSelection;