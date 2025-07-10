import { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronRight } from "lucide-react";

interface CategoryCardProps {
  title: string;
  description: string;
  ideaCount: number;
  chart: ReactNode;
}

export default function CategoryCard({ title, description, ideaCount, chart }: CategoryCardProps) {
  return (
    <Card className="border border-gray-200 hover:shadow-md transition-shadow cursor-pointer">
      <CardContent className="p-6">
        <div className="h-48 mb-4">
          {chart}
        </div>
        <h4 className="font-semibold text-slate-custom mb-2">{title}</h4>
        <p className="text-sm text-gray-600 mb-3">{description}</p>
        <div className="flex items-center text-sm text-emerald-primary">
          <span>{ideaCount} ideas</span>
          <ChevronRight className="w-4 h-4 ml-1" />
        </div>
      </CardContent>
    </Card>
  );
}
