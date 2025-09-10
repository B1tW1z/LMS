import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import QRGenerator from "@/components/QRGenerator";
import { useNavigate } from "react-router-dom";

const QrGenerate = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Generate QR</CardTitle>
          </CardHeader>
          <CardContent>
            <QRGenerator classId="DEMO-CLASS" className="Demo Class" onClose={() => navigate(-1)} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default QrGenerate;


