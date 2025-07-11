import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import CustomLineChart from "@/components/charts/LineChart";
import CustomBarChart from "@/components/charts/BarChart";
import TrendChart from "@/components/charts/TrendChart";
import DoughnutChart from "@/components/charts/DoughnutChart";
import { TrendingUp, TrendingDown, Minus, Target, Clock, Shield, ArrowUpRight, ArrowDownRight } from "lucide-react";

const marketTrends = [
  {
    category: "AI & Machine Learning",
    growth: "+156%",
    score: 9.2,
    direction: "up",
    description: "Rapid adoption across all business sectors",
    data: [
      { name: 'Q1 2023', value: 45 },
      { name: 'Q2 2023', value: 68 },
      { name: 'Q3 2023', value: 89 },
      { name: 'Q4 2023', value: 125 },
      { name: 'Q1 2024', value: 156 },
    ]
  },
  {
    category: "Sustainability Tech",
    growth: "+89%",
    score: 8.7,
    direction: "up",
    description: "Green technology solutions gaining momentum",
    data: [
      { name: 'Q1 2023', value: 32 },
      { name: 'Q2 2023', value: 45 },
      { name: 'Q3 2023', value: 61 },
      { name: 'Q4 2023', value: 78 },
      { name: 'Q1 2024', value: 89 },
    ]
  },
  {
    category: "Remote Work Tools",
    growth: "+34%",
    score: 7.8,
    direction: "stable",
    description: "Steady growth in distributed work solutions",
    data: [
      { name: 'Q1 2023', value: 78 },
      { name: 'Q2 2023', value: 82 },
      { name: 'Q3 2023', value: 91 },
      { name: 'Q4 2023', value: 98 },
      { name: 'Q1 2024', value: 105 },
    ]
  },
  {
    category: "Blockchain & Web3",
    growth: "-12%",
    score: 6.2,
    direction: "down",
    description: "Market correction and consolidation phase",
    data: [
      { name: 'Q1 2023', value: 95 },
      { name: 'Q2 2023', value: 88 },
      { name: 'Q3 2023', value: 79 },
      { name: 'Q4 2023', value: 71 },
      { name: 'Q1 2024', value: 64 },
    ]
  }
];

const emergingTrends = [
  { name: 'AI-Powered SaaS', value: 245, growth: '+67%' },
  { name: 'Climate Tech', value: 189, growth: '+89%' },
  { name: 'Health Tech', value: 156, growth: '+23%' },
  { name: 'EdTech', value: 134, growth: '+45%' },
  { name: 'FinTech', value: 98, growth: '+12%' },
];

const sectorDistribution = [
  { name: 'Technology', value: 35 },
  { name: 'Healthcare', value: 22 },
  { name: 'Finance', value: 18 },
  { name: 'Education', value: 12 },
  { name: 'Retail', value: 13 },
];

const globalTrends = [
  { region: 'North America', score: 8.9, trends: ['AI Integration', 'Remote Work', 'Climate Tech'] },
  { region: 'Europe', score: 8.2, trends: ['Sustainability', 'RegTech', 'Digital Health'] },
  { region: 'Asia Pacific', score: 7.8, trends: ['Mobile Commerce', 'Fintech', 'Gaming'] },
  { region: 'Latin America', score: 7.1, trends: ['Digital Banking', 'AgTech', 'E-commerce'] },
];

export default function Trends() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="gradient-bg text-white p-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Market Trends</h1>
          <p className="text-emerald-100 text-lg max-w-3xl">
            Real-time analysis of emerging market trends, sector opportunities, and innovation patterns across global markets.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-8">
        {/* Trending Categories */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-custom mb-6">Top Trending Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {marketTrends.map((trend, index) => (
              <Card key={index} className="border border-gray-200 hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-custom mb-2">{trend.category}</h3>
                      <p className="text-sm text-gray-600 mb-3">{trend.description}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {trend.direction === 'up' ? (
                        <ArrowUpRight className="w-5 h-5 text-emerald-primary" />
                      ) : trend.direction === 'down' ? (
                        <ArrowDownRight className="w-5 h-5 text-red-500" />
                      ) : (
                        <Minus className="w-5 h-5 text-amber-primary" />
                      )}
                      <Badge 
                        variant="secondary" 
                        className={
                          trend.direction === 'up' ? 'bg-emerald-100 text-emerald-primary' :
                          trend.direction === 'down' ? 'bg-red-100 text-red-500' :
                          'bg-amber-100 text-amber-primary'
                        }
                      >
                        {trend.growth}
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="h-40 mb-4">
                    <TrendChart 
                      data={trend.data} 
                      height={160}
                      color={trend.direction === 'up' ? "hsl(153, 94%, 20%)" : trend.direction === 'down' ? "hsl(0, 84%, 60%)" : "hsl(38, 92%, 50%)"}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Trend Score</span>
                    <Badge className="bg-teal-100 text-teal-primary">
                      {trend.score}/10
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <Card className="border border-gray-100 shadow-sm">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-slate-custom mb-4">Emerging Opportunities</h3>
              <CustomBarChart data={emergingTrends} height={300} />
              <p className="text-sm text-gray-600 mt-4">
                High-growth sectors with significant investment and innovation activity
              </p>
            </CardContent>
          </Card>

          <Card className="border border-gray-100 shadow-sm">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-slate-custom mb-4">Market Distribution</h3>
              <DoughnutChart data={sectorDistribution} height={300} />
              <p className="text-sm text-gray-600 mt-4">
                Investment distribution across major industry sectors
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Global Trends */}
        <Card className="border border-gray-100 shadow-sm mb-8">
          <CardContent className="p-6">
            <h3 className="text-xl font-bold text-slate-custom mb-6">Global Market Trends</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {globalTrends.map((region, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-slate-custom">{region.region}</h4>
                    <Badge className="bg-emerald-100 text-emerald-primary">
                      {region.score}
                    </Badge>
                  </div>
                  
                  <div className="space-y-2">
                    <h5 className="text-sm font-medium text-gray-700">Top Trends</h5>
                    {region.trends.map((trend, trendIndex) => (
                      <div key={trendIndex} className="text-xs text-gray-600 bg-gray-50 px-2 py-1 rounded">
                        {trend}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Market Insights */}
        <Card className="border border-gray-100 shadow-sm">
          <CardContent className="p-6">
            <h3 className="text-xl font-bold text-slate-custom mb-4">Key Market Insights</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-emerald-primary mb-3">Rising Opportunities</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <TrendingUp className="w-4 h-4 text-emerald-primary mt-0.5" />
                    <span>AI-powered business automation shows 156% growth</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <TrendingUp className="w-4 h-4 text-emerald-primary mt-0.5" />
                    <span>Climate technology attracting significant investment</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <TrendingUp className="w-4 h-4 text-emerald-primary mt-0.5" />
                    <span>Remote collaboration tools maintaining strong demand</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <TrendingUp className="w-4 h-4 text-emerald-primary mt-0.5" />
                    <span>Health tech innovation accelerating post-pandemic</span>
                  </li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-amber-primary mb-3">Market Shifts</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <TrendingDown className="w-4 h-4 text-red-500 mt-0.5" />
                    <span>Crypto/blockchain markets in consolidation phase</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Minus className="w-4 h-4 text-amber-primary mt-0.5" />
                    <span>Social media platforms seeking new revenue models</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Target className="w-4 h-4 text-teal-primary mt-0.5" />
                    <span>B2B SaaS focusing on AI integration</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Clock className="w-4 h-4 text-amber-primary mt-0.5" />
                    <span>Hardware startups facing supply chain challenges</span>
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="mt-6 p-4 bg-gradient-to-r from-teal-50 to-emerald-50 rounded-lg">
              <h4 className="font-semibold text-slate-custom mb-2">Investment Forecast</h4>
              <p className="text-sm text-gray-600">
                AI and sustainability sectors expected to receive 60% of venture funding in 2024, 
                with emphasis on practical applications and measurable ROI.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}