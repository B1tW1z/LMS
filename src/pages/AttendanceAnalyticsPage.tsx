import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import AttendanceAnalytics from "@/components/AttendanceAnalytics";

const AttendanceAnalyticsPage = () => {
  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-5xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Attendance Analytics</CardTitle>
          </CardHeader>
          <CardContent>
            <AttendanceAnalytics />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AttendanceAnalyticsPage;


