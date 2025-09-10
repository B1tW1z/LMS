import { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { QrCode, Download, RefreshCw, Timer } from "lucide-react";

interface QRGeneratorProps {
  classId: string;
  className: string;
  sessionId?: string;
  onClose?: () => void;
}

const QRGenerator = ({ classId, className, sessionId, onClose }: QRGeneratorProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [qrData, setQrData] = useState("");
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes
  const [isActive, setIsActive] = useState(true);

  // Generate unique attendance data
  const generateAttendanceData = () => {
    const timestamp = Date.now();
    const sessionCode = sessionId || `${classId}-${timestamp}`;
    const attendanceData = {
      classId,
      sessionCode,
      timestamp,
      expires: timestamp + (5 * 60 * 1000), // 5 minutes
      type: "attendance"
    };
    return JSON.stringify(attendanceData);
  };

  const generateQR = async () => {
    const data = generateAttendanceData();
    setQrData(data);
    
    if (canvasRef.current) {
      try {
        await QRCode.toCanvas(canvasRef.current, data, {
          width: 300,
          margin: 2,
          color: {
            dark: '#1e40af', // Use actual hex colors instead of CSS variables
            light: '#ffffff'
          }
        });
      } catch (error) {
        console.error('Error generating QR code:', error);
      }
    }
  };

  const downloadQR = () => {
    if (canvasRef.current) {
      const link = document.createElement('a');
      link.download = `attendance-qr-${classId}-${Date.now()}.png`;
      link.href = canvasRef.current.toDataURL();
      link.click();
    }
  };

  const refreshQR = () => {
    setTimeLeft(300);
    setIsActive(true);
    generateQR();
  };

  useEffect(() => {
    generateQR();
  }, [classId]);

  useEffect(() => {
    if (!isActive || timeLeft <= 0) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsActive(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <Card className="shadow-soft">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center">
              <QrCode className="w-5 h-5 mr-2 text-primary" />
              Attendance QR Code
            </CardTitle>
            <p className="text-sm text-muted-foreground mt-1">{className}</p>
          </div>
          <div className="flex items-center gap-2">
            <Badge 
              variant={isActive ? "default" : "outline"}
              className={isActive ? "bg-gradient-success" : "border-destructive text-destructive"}
            >
              <Timer className="w-3 h-3 mr-1" />
              {isActive ? formatTime(timeLeft) : "Expired"}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-center">
          <div className={`p-6 rounded-lg border-2 border-dashed transition-all duration-500 ${
            isActive 
              ? 'border-primary bg-primary/5 shadow-glow animate-pulse-glow' 
              : 'border-muted bg-muted/20'
          }`}>
            <canvas 
              ref={canvasRef} 
              className={`transition-all duration-300 ${
                !isActive ? 'opacity-50 grayscale' : 'animate-scale-in'
              }`} 
            />
          </div>
        </div>
        
        <div className="text-center space-y-2">
          <p className="text-sm text-muted-foreground">
            Students can scan this QR code to mark their attendance
          </p>
          {!isActive && (
            <p className="text-sm text-destructive font-medium">
              QR code has expired. Generate a new one to continue.
            </p>
          )}
        </div>

        <div className="flex gap-2">
          <Button 
            variant="outline" 
            className="flex-1" 
            onClick={downloadQR}
            disabled={!isActive}
          >
            <Download className="w-4 h-4 mr-2" />
            Download
          </Button>
          <Button 
            variant="outline" 
            className="flex-1" 
            onClick={refreshQR}
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
        </div>

        {onClose && (
          <Button variant="secondary" className="w-full" onClick={onClose}>
            Close
          </Button>
        )}
      </CardContent>
    </Card>
  );
};

export default QRGenerator;