import { Card, CardContent } from "@/components/ui/card";

interface Citation {
  label: string;
  source: string;
  description: string;
}

interface CitationsProps {
  citations: Citation[];
  title?: string;
}

export default function Citations({ citations, title = "Data Sources & Citations" }: CitationsProps) {
  return (
    <div className="mt-8 p-6 bg-gray-50 rounded-lg">
      <h3 className="text-lg font-semibold text-slate-800 mb-4">{title}</h3>
      <div className="space-y-3 text-sm text-gray-700">
        {citations.map((citation, index) => (
          <div key={index}>
            <strong>{citation.label}:</strong> {citation.source} - {citation.description}
          </div>
        ))}
      </div>
    </div>
  );
}