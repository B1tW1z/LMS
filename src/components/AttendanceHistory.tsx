import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar, Clock, Users, Search, Download, Filter } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface AttendanceRecord {
  id: string;
  studentName: string;
  studentId: string;
  className: string;
  classId: string;
  timestamp: number;
  status: "present" | "late" | "absent";
}

interface AttendanceHistoryProps {
  userRole: "student" | "teacher" | "admin";
  userId?: string;
}

const AttendanceHistory = ({ userRole, userId }: AttendanceHistoryProps) => {
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [isLoading, setIsLoading] = useState(true);

  // Mock data generation
  useEffect(() => {
    const generateMockData = (): AttendanceRecord[] => {
      const mockData: AttendanceRecord[] = [];
      const classes = ["Mathematics", "Physics", "Chemistry", "Biology", "English"];
      const students = [
        "John Doe", "Jane Smith", "Alice Johnson", "Bob Wilson", 
        "Charlie Brown", "Diana Prince", "Edward Norton", "Fiona Apple"
      ];
      
      for (let i = 0; i < 50; i++) {
        const date = new Date();
        date.setDate(date.getDate() - Math.floor(Math.random() * 30));
        
        mockData.push({
          id: `record-${i}`,
          studentName: students[Math.floor(Math.random() * students.length)],
          studentId: `STU${1000 + i}`,
          className: classes[Math.floor(Math.random() * classes.length)],
          classId: `CLS${100 + (i % 5)}`,
          timestamp: date.getTime(),
          status: Math.random() > 0.8 ? "late" : Math.random() > 0.9 ? "absent" : "present"
        });
      }
      
      return mockData.sort((a, b) => b.timestamp - a.timestamp);
    };

    setTimeout(() => {
      setRecords(generateMockData());
      setIsLoading(false);
    }, 1000);
  }, []);

  const filteredRecords = records.filter(record => {
    const matchesSearch = record.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.className.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.studentId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === "all" || record.status === filterStatus;
    
    // If student role, only show their own records
    if (userRole === "student") {
      return matchesSearch && matchesFilter && record.studentId === userId;
    }
    
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "present":
        return "bg-gradient-success";
      case "late":
        return "bg-gradient-accent";
      case "absent":
        return "bg-destructive";
      default:
        return "bg-muted";
    }
  };

  const exportToCSV = () => {
    const csvContent = [
      ["Student Name", "Student ID", "Class", "Date", "Time", "Status"],
      ...filteredRecords.map(record => [
        record.studentName,
        record.studentId,
        record.className,
        new Date(record.timestamp).toLocaleDateString(),
        new Date(record.timestamp).toLocaleTimeString(),
        record.status
      ])
    ];

    const csvString = csvContent.map(row => row.join(",")).join("\n");
    const blob = new Blob([csvString], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `attendance-history-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  if (isLoading) {
    return (
      <Card className="shadow-soft">
        <CardContent className="p-6">
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex items-center space-x-4">
                <div className="h-4 w-4 bg-muted rounded animate-pulse" />
                <div className="h-4 w-24 bg-muted rounded animate-pulse" />
                <div className="h-4 w-32 bg-muted rounded animate-pulse" />
                <div className="h-4 w-20 bg-muted rounded animate-pulse" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-soft animate-fade-in">
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <CardTitle className="flex items-center">
            <Calendar className="w-5 h-5 mr-2 text-primary" />
            Attendance History
          </CardTitle>
          
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search records..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 w-full sm:w-64"
              />
            </div>
            
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-full sm:w-32">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="present">Present</SelectItem>
                <SelectItem value="late">Late</SelectItem>
                <SelectItem value="absent">Absent</SelectItem>
              </SelectContent>
            </Select>
            
            {userRole !== "student" && (
              <Button variant="outline" onClick={exportToCSV}>
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            )}
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-3">
        {filteredRecords.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Users className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No attendance records found</p>
          </div>
        ) : (
          <div className="space-y-2">
            {filteredRecords.slice(0, 20).map((record, index) => (
              <div
                key={record.id}
                className="flex items-center justify-between p-3 rounded-lg border bg-card hover:bg-muted/50 transition-all duration-200 animate-slide-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="flex items-center space-x-3 flex-1">
                  <Badge className={`${getStatusColor(record.status)} text-white`}>
                    {record.status}
                  </Badge>
                  
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{record.studentName}</p>
                    <p className="text-sm text-muted-foreground truncate">
                      {record.className} • {record.studentId}
                    </p>
                  </div>
                </div>
                
                <div className="text-right text-sm text-muted-foreground">
                  <div className="flex items-center">
                    <Calendar className="w-3 h-3 mr-1" />
                    {new Date(record.timestamp).toLocaleDateString()}
                  </div>
                  <div className="flex items-center mt-1">
                    <Clock className="w-3 h-3 mr-1" />
                    {new Date(record.timestamp).toLocaleTimeString([], { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </div>
                </div>
              </div>
            ))}
            
            {filteredRecords.length > 20 && (
              <div className="text-center pt-4">
                <p className="text-sm text-muted-foreground">
                  Showing 20 of {filteredRecords.length} records
                </p>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default AttendanceHistory;