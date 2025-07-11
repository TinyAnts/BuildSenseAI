import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface TrendChartProps {
  data: Array<{
    name: string;
    value: number;
  }>;
  color?: string;
  height?: number;
}

export default function TrendChart({ data, color = "hsl(38, 92%, 50%)", height = 200 }: TrendChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
        <XAxis dataKey="name" tick={{ fontSize: 10 }} />
        <YAxis tick={{ fontSize: 10 }} />
        <Tooltip 
          contentStyle={{
            backgroundColor: 'white',
            border: '1px solid #e0e0e0',
            borderRadius: '8px',
            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
          }}
        />
        <Legend />
        <Area 
          type="monotone" 
          dataKey="value" 
          stroke={color} 
          fill={color}
          fillOpacity={0.6}
          name="Trend Analysis"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
