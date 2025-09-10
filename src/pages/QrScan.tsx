import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import QRScanner from "@/components/QRScanner";
import { useNavigate } from "react-router-dom";

const QrScan = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Scan Attendance</CardTitle>
          </CardHeader>
          <CardContent>
            <QRScanner studentId="DEMO-STUDENT" studentName="Demo Student" onAttendanceMarked={() => navigate(-1)} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default QrScan;


