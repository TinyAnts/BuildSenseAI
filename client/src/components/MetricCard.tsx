import { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";

interface MetricCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  change: string;
  changeLabel: string;
  iconBgColor: string;
}

export default function MetricCard({ 
  title, 
  value, 
  icon, 
  change, 
  changeLabel, 
  iconBgColor 
}: MetricCardProps) {
  return (
    <Card className="border border-gray-100 shadow-sm">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">{title}</p>
            <p className="text-2xl font-bold text-slate-custom">{value}</p>
          </div>
          <div className={`w-12 h-12 ${iconBgColor} rounded-lg flex items-center justify-center`}>
            {icon}
          </div>
        </div>
        <div className="mt-4 flex items-center text-sm">
          <span className="text-emerald-primary">{change}</span>
          <span className="text-gray-500 ml-1">{changeLabel}</span>
        </div>
      </CardContent>
    </Card>
  );
}
