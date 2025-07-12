import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import CustomLineChart from "@/components/charts/LineChart";
import CustomBarChart from "@/components/charts/BarChart";
import TrendChart from "@/components/charts/TrendChart";
import { TrendingUp, TrendingDown, Minus, Target, Clock, Shield } from "lucide-react";
import Citations from "@/components/Citations";
import { useEffect } from "react";

const marketTiming = [
  {
    title: "Market Timing Factors",
    score: 9,
    icon: <TrendingUp className="w-5 h-5 text-emerald-primary" />,
    items: [
      { title: "Growing Resale Market", description: "The global resale market is projected to reach $367 billion by 2029, driven by increasing consumer demand for sustainable and affordable shopping options." },
      { title: "AI & ML Advancements", description: "AI advancements enable automatic pricing and listing optimization, reducing manual effort and enhancing user experience." }
    ]
  },
  {
    title: "Technological Enablers",
    score: 8,
    icon: <Target className="w-5 h-5 text-teal-primary" />,
    items: [
      { title: "AI & ML Advancements", description: "AI advancements enable automatic pricing and listing optimization, reducing manual effort and enhancing user experience." },
      { title: "Proven Models & APIs", description: "Established APIs and success of similar platforms reduce integration risks and validate market demand." }
    ]
  },
  {
    title: "Regulatory & Social Catalysts",
    score: 8,
    icon: <Shield className="w-5 h-5 text-amber-primary" />,
    items: [
      { title: "Supportive Regulatory Environment", description: "Governments are encouraging resale and circular economy practices, creating a favorable environment for resale platforms." }
    ]
  },
  {
    title: "Risk Reduction Factors",
    score: 8,
    icon: <Shield className="w-5 h-5 text-emerald-primary" />,
    items: [
      { title: "Proven Models & APIs", description: "Established APIs and success of similar platforms reduce integration risks and validate market demand." }
    ]
  }
];

export default function MarketAnalysis() {
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const marketGrowthData = [
    { name: '2020', value: 28 },
    { name: '2021', value: 35 },
    { name: '2022', value: 39 },
    { name: '2023', value: 43 },
    { name: '2024', value: 48 },
    { name: '2025', value: 53 },
  ];

  const competitionData = [
    { name: 'eBay', value: 35 },
    { name: 'Facebook Marketplace', value: 32 },
    { name: 'Mercari', value: 12 },
    { name: 'Poshmark', value: 8 },
    { name: 'Vinted', value: 6 },
  ];

  const trendData = [
    { name: 'Q1', value: 65 },
    { name: 'Q2', value: 78 },
    { name: 'Q3', value: 89 },
    { name: 'Q4', value: 95 },
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="gradient-bg text-white p-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Market Analysis</h1>
          <p className="text-emerald-100 text-lg max-w-3xl">
            Comprehensive market intelligence and competitive analysis for strategic decision making.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-8">
        {/* Market Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <Card className="border border-gray-100 shadow-sm">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-slate-custom mb-4">Market Growth</h3>
              <CustomLineChart data={marketGrowthData} height={200} />
              <p className="text-sm text-gray-600 mt-2">
                Projected market growth showing strong upward trajectory
              </p>
            </CardContent>
          </Card>

          <Card className="border border-gray-100 shadow-sm">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-slate-custom mb-4">Competition Landscape</h3>
              <CustomBarChart data={competitionData} height={200} />
              <p className="text-sm text-gray-600 mt-2">
                Market share distribution among key competitors
              </p>
            </CardContent>
          </Card>

          <Card className="border border-gray-100 shadow-sm">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-slate-custom mb-4">Trend Analysis</h3>
              <TrendChart data={trendData} height={200} />
              <p className="text-sm text-gray-600 mt-2">
                Quarterly trend analysis showing market momentum
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Market Timing Analysis */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-slate-custom">Market Timing Analysis</h2>
            <Badge className="bg-teal-600 text-white rounded-full px-3 py-1">
              Overall Rating: 9/10
            </Badge>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {marketTiming.map((section, index) => (
              <Card key={index} className="border border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      {section.icon}
                      <h3 className="font-semibold text-slate-custom">{section.title}</h3>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-500">Score:</span>
                      <Badge className="bg-teal-600 text-white rounded-full px-3 py-1">
                        {section.score}/10
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    {section.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="border-l-4 border-emerald-primary pl-4">
                        <h4 className="font-medium text-slate-custom mb-1">{item.title}</h4>
                        <p className="text-sm text-gray-600">{item.description}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Key Insights */}
        <Card className="border border-gray-100 shadow-sm">
          <CardContent className="p-6">
            <h3 className="text-xl font-bold text-slate-custom mb-4">Key Market Insights</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-slate-custom mb-3">Market Opportunities</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <TrendingUp className="w-4 h-4 text-emerald-primary mt-0.5" />
                    <span>Growing demand for sustainable shopping solutions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <TrendingUp className="w-4 h-4 text-emerald-primary mt-0.5" />
                    <span>Increasing adoption of AI-powered pricing tools</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <TrendingUp className="w-4 h-4 text-emerald-primary mt-0.5" />
                    <span>Cross-platform integration gap in current market</span>
                  </li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-slate-custom mb-3">Risk Factors</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <TrendingDown className="w-4 h-4 text-red-500 mt-0.5" />
                    <span>High competition from established platforms</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Minus className="w-4 h-4 text-amber-primary mt-0.5" />
                    <span>Potential API restrictions from major platforms</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Clock className="w-4 h-4 text-amber-primary mt-0.5" />
                    <span>Time-sensitive market entry window</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Citations */}
        <Citations citations={[
          {
            label: "Global Resale Market Size",
            source: "ThredUp 2025 Resale Report",
            description: "Global secondhand market projected to reach $367 billion by 2029"
          },
          {
            label: "U.S. Market Growth",
            source: "ThredUp 2025 Resale Report",
            description: "U.S. secondhand market reached $43 billion in 2023, growing 11% annually"
          },
          {
            label: "Online Resale Growth",
            source: "ThredUp 2025 Resale Report",
            description: "Online resale growing 23% annually, faster than overall market"
          },
          {
            label: "Marketplace Competition",
            source: "eMarketer US Resale 2024",
            description: "Analysis of major resale platforms and market share distribution"
          },
          {
            label: "AI Market Data",
            source: "Verified Market Research 2024",
            description: "AI in Computer Vision market: $30.54B in 2024, 37% CAGR"
          }
        ]} />
      </div>
    </div>
  );
}
