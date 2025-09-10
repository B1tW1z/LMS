import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import AttendanceHistory from "@/components/AttendanceHistory";

const AttendanceHistoryPage = () => {
  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-5xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Attendance History</CardTitle>
          </CardHeader>
          <CardContent>
            <AttendanceHistory />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AttendanceHistoryPage;


