import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { QrCode, Monitor, Users, Settings } from "lucide-react";
import QRGenerator from "./QRGenerator";
import QRScanner from "./QRScanner";

interface QRManagementProps {
  userRole: "student" | "teacher" | "admin";
  userId: string;
  userName: string;
  classId?: string;
  className?: string;
}

const QRManagement = ({ userRole, userId, userName, classId, className }: QRManagementProps) => {
  const [showQRGenerator, setShowQRGenerator] = useState(false);
  const [showQRScanner, setShowQRScanner] = useState(false);

  return (
    <div className="grid md:grid-cols-2 gap-4">
      {/* QR Generator - For Teachers and Admins */}
      {(userRole === "teacher" || userRole === "admin") && (
        <Dialog open={showQRGenerator} onOpenChange={setShowQRGenerator}>
          <DialogTrigger asChild>
            <Card className="shadow-soft cursor-pointer hover:shadow-glow hover:scale-105 transition-all duration-300 animate-fade-in group">
              <CardContent className="p-6 text-center">
                <div className="relative">
                  <QrCode className="w-12 h-12 text-primary mx-auto mb-4 group-hover:animate-pulse-glow transition-all duration-300" />
                  <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-10 rounded-full transition-opacity duration-300" />
                </div>
                <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">Generate QR Code</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Create attendance QR code for students to scan
                </p>
                <Badge className="bg-gradient-primary shadow-soft group-hover:shadow-medium transition-shadow">
                  {userRole === "admin" ? "Admin Access" : "Teacher Tools"}
                </Badge>
              </CardContent>
            </Card>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <QRGenerator 
              classId={classId || `${userRole.toUpperCase()}-DEMO`}
              className={className || `${userRole} Demo Session`}
              onClose={() => setShowQRGenerator(false)}
            />
          </DialogContent>
        </Dialog>
      )}

      {/* QR Scanner - For Students */}
      {userRole === "student" && (
        <Dialog open={showQRScanner} onOpenChange={setShowQRScanner}>
          <DialogTrigger asChild>
            <Card className="shadow-soft cursor-pointer hover:shadow-glow hover:scale-105 transition-all duration-300 animate-fade-in group" style={{ animationDelay: "0.1s" }}>
              <CardContent className="p-6 text-center">
                <div className="relative">
                  <QrCode className="w-12 h-12 text-primary mx-auto mb-4 group-hover:animate-pulse transition-all duration-300" />
                  <div className="absolute inset-0 bg-gradient-success opacity-0 group-hover:opacity-10 rounded-full transition-opacity duration-300" />
                </div>
                <h3 className="font-semibold mb-2 group-hover:text-success transition-colors">Scan QR Code</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Scan teacher's QR code to mark your attendance
                </p>
                <Badge className="bg-gradient-success shadow-soft group-hover:shadow-medium transition-shadow">
                  Student Access
                </Badge>
              </CardContent>
            </Card>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <QRScanner 
              studentId={userId}
              studentName={userName}
              onAttendanceMarked={(success, message) => {
                if (success) {
                  setShowQRScanner(false);
                }
              }}
            />
          </DialogContent>
        </Dialog>
      )}

      {/* Display Mode - For Teachers and Admins */}
      {(userRole === "teacher" || userRole === "admin") && (
        <Card className="shadow-soft cursor-pointer hover:shadow-glow hover:scale-105 transition-all duration-300 animate-fade-in group" style={{ animationDelay: "0.2s" }}>
          <CardContent className="p-6 text-center">
            <div className="relative">
              <Monitor className="w-12 h-12 text-accent mx-auto mb-4 group-hover:animate-pulse transition-all duration-300" />
              <div className="absolute inset-0 bg-gradient-accent opacity-0 group-hover:opacity-10 rounded-full transition-opacity duration-300" />
            </div>
            <h3 className="font-semibold mb-2 group-hover:text-accent transition-colors">Live Tracker</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Real-time attendance monitoring and analytics
            </p>
            <Badge variant="outline" className="border-accent text-accent shadow-soft group-hover:shadow-medium transition-shadow">
              Live View
            </Badge>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default QRManagement;