import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { QrCode, CheckCircle, AlertCircle, Smartphone } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface QRScannerProps {
  studentId: string;
  studentName: string;
  onAttendanceMarked?: (success: boolean, message: string) => void;
}

const QRScanner = ({ studentId, studentName, onAttendanceMarked }: QRScannerProps) => {
  const [qrInput, setQrInput] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [lastScan, setLastScan] = useState<{
    success: boolean;
    message: string;
    timestamp: number;
  } | null>(null);
  const { toast } = useToast();

  const processQRCode = async (qrData: string) => {
    setIsProcessing(true);
    
    try {
      // Parse QR data
      const attendanceData = JSON.parse(qrData);
      
      // Validate QR code structure
      if (attendanceData.type !== "attendance" || !attendanceData.classId || !attendanceData.expires) {
        throw new Error("Invalid QR code format");
      }
      
      // Check if QR code is expired
      const now = Date.now();
      if (now > attendanceData.expires) {
        throw new Error("QR code has expired");
      }
      
      // Simulate attendance marking (in real app, this would be an API call)
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Success
      const successMessage = `Attendance marked successfully for ${attendanceData.classId}`;
      setLastScan({
        success: true,
        message: successMessage,
        timestamp: now
      });
      
      toast({
        title: "Attendance Marked!",
        description: successMessage,
      });
      
      onAttendanceMarked?.(true, successMessage);
      
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Failed to process QR code";
      setLastScan({
        success: false,
        message: errorMessage,
        timestamp: Date.now()
      });
      
      toast({
        title: "Attendance Failed",
        description: errorMessage,
        variant: "destructive",
      });
      
      onAttendanceMarked?.(false, errorMessage);
    } finally {
      setIsProcessing(false);
      setQrInput("");
    }
  };

  const handleManualInput = () => {
    if (!qrInput.trim()) {
      toast({
        title: "Invalid Input",
        description: "Please enter QR code data",
        variant: "destructive",
      });
      return;
    }
    
    processQRCode(qrInput);
  };

  const handleSimulateScan = () => {
    // Simulate a valid QR code for demo purposes
    const mockQRData = JSON.stringify({
      classId: "MATH-101-A",
      sessionCode: `MATH-101-A-${Date.now()}`,
      timestamp: Date.now(),
      expires: Date.now() + (5 * 60 * 1000),
      type: "attendance"
    });
    
    processQRCode(mockQRData);
  };

  return (
    <Card className="shadow-soft">
      <CardHeader>
        <CardTitle className="flex items-center">
          <QrCode className="w-5 h-5 mr-2 text-primary" />
          Mark Attendance
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Scan QR code or enter code manually
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          <div className="p-6 border-2 border-dashed border-primary/30 rounded-lg text-center bg-gradient-to-br from-primary/5 to-accent/5 animate-fade-in">
            <div className="relative">
              <Smartphone className="w-16 h-16 text-primary mx-auto mb-3 animate-bounce-in" />
              {isProcessing && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
                </div>
              )}
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              In a real app, camera would open here to scan QR codes
            </p>
            <Button 
              onClick={handleSimulateScan} 
              disabled={isProcessing}
              className="bg-gradient-primary hover:shadow-glow transition-all duration-300"
            >
              <QrCode className="w-4 h-4 mr-2" />
              {isProcessing ? "Processing..." : "Simulate QR Scan"}
            </Button>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">Or enter manually</span>
            </div>
          </div>
          
          <div className="flex gap-2">
            <Input
              placeholder="Enter QR code data..."
              value={qrInput}
              onChange={(e) => setQrInput(e.target.value)}
              disabled={isProcessing}
            />
            <Button 
              onClick={handleManualInput} 
              disabled={isProcessing || !qrInput.trim()}
              variant="outline"
            >
              Submit
            </Button>
          </div>
        </div>

        {lastScan && (
          <div className={`p-3 rounded-lg border ${
            lastScan.success 
              ? 'bg-gradient-success/10 border-success/20' 
              : 'bg-destructive/10 border-destructive/20'
          }`}>
            <div className="flex items-center gap-2 mb-1">
              {lastScan.success ? (
                <CheckCircle className="w-4 h-4 text-success" />
              ) : (
                <AlertCircle className="w-4 h-4 text-destructive" />
              )}
              <Badge 
                variant={lastScan.success ? "default" : "outline"}
                className={lastScan.success ? "bg-gradient-success" : "border-destructive text-destructive"}
              >
                {lastScan.success ? "Success" : "Failed"}
              </Badge>
            </div>
            <p className="text-sm">{lastScan.message}</p>
            <p className="text-xs text-muted-foreground mt-1">
              {new Date(lastScan.timestamp).toLocaleTimeString()}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default QRScanner;