import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import CustomLineChart from "@/components/charts/LineChart";
import TrendChart from "@/components/charts/TrendChart";
import { Clock, TrendingUp, AlertTriangle, CheckCircle, Target, Zap } from "lucide-react";
import { useEffect } from "react";

const timingFactors = [
  {
    category: "Market Timing Factors",
    score: 9,
    icon: <TrendingUp className="w-5 h-5 text-emerald-primary" />,
    color: "text-emerald-primary",
    items: [
      "Growing Resale Market: The resale market is projected to grow to $80 billion by 2029",
      "AI & ML Advancements: AI advancements enable automatic pricing and listing optimization"
    ]
  },
  {
    category: "Technological Enablers",
    score: 8,
    icon: <Zap className="w-5 h-5 text-teal-primary" />,
    color: "text-teal-primary",
    items: [
      "AI & ML Advancements: AI advancements enable automatic pricing and listing optimization",
      "Proven Models & APIs: Established APIs and success of similar platforms reduce integration risks"
    ]
  },
  {
    category: "Risk Reduction Factors",
    score: 8,
    icon: <CheckCircle className="w-5 h-5 text-emerald-primary" />,
    color: "text-emerald-primary",
    items: [
      "Proven Models & APIs: Established APIs and success of similar platforms reduce integration risks",
      "Market Validation: Existing demand validated through current platform usage"
    ]
  },
  {
    category: "Competitive Window",
    score: 9,
    icon: <Target className="w-5 h-5 text-amber-primary" />,
    color: "text-amber-primary",
    items: [
      "Open Strategic Gap: Current platforms lack seamless cross-listing capabilities",
      "First-Mover Advantage: Opportunity to establish market leadership in AI-powered cross-listing"
    ]
  },
  {
    category: "Supporting Data Points",
    score: 9,
    icon: <CheckCircle className="w-5 h-5 text-emerald-primary" />,
    color: "text-emerald-primary",
    items: [
      "Secondhand Market Size: The U.S. secondhand market was valued at $43 billion in 2024",
      "Consumer Behavior: 73% of consumers willing to pay more for sustainable products"
    ]
  },
  {
    category: "Timing Risks",
    score: 5,
    icon: <AlertTriangle className="w-5 h-5 text-red-500" />,
    color: "text-red-500",
    items: [
      "API Restrictions: Potential changes to marketplace API policies could affect platform integrations",
      "Market Saturation: Risk of market becoming oversaturated with similar solutions"
    ]
  }
];

export default function MarketTiming() {
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const marketGrowthData = [
    { name: '2020', value: 28 },
    { name: '2021', value: 35 },
    { name: '2022', value: 43 },
    { name: '2023', value: 58 },
    { name: '2024', value: 72 },
    { name: '2025', value: 89 },
    { name: '2026', value: 108 },
  ];

  const technologyAdoption = [
    { name: 'Q1 2023', value: 15 },
    { name: 'Q2 2023', value: 22 },
    { name: 'Q3 2023', value: 31 },
    { name: 'Q4 2023', value: 45 },
    { name: 'Q1 2024', value: 58 },
    { name: 'Q2 2024', value: 72 },
  ];

  const competitiveWindow = [
    { name: 'Now', value: 85 },
    { name: '6 months', value: 65 },
    { name: '1 year', value: 45 },
    { name: '18 months', value: 28 },
    { name: '2 years', value: 15 },
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="gradient-bg text-white p-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Market Timing</h1>
          <p className="text-emerald-100 text-lg max-w-3xl">
            Strategic timing analysis for optimal market entry and competitive advantage.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-8">
        {/* Overall Timing Score */}
        <Card className="border border-gray-100 shadow-sm mb-8">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-custom mb-2">Overall Timing Score</h2>
                <p className="text-gray-600">Based on comprehensive market analysis</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-emerald-primary mb-2">9/10</div>
                <Badge className="bg-emerald-100 text-emerald-primary">Excellent Timing</Badge>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <Clock className="w-8 h-8 text-teal-primary mx-auto mb-2" />
                <h3 className="font-semibold text-slate-custom mb-1">Market Readiness</h3>
                <p className="text-sm text-gray-600">High demand, growing market</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <TrendingUp className="w-8 h-8 text-emerald-primary mx-auto mb-2" />
                <h3 className="font-semibold text-slate-custom mb-1">Technology Maturity</h3>
                <p className="text-sm text-gray-600">AI/ML tools readily available</p>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <Target className="w-8 h-8 text-amber-primary mx-auto mb-2" />
                <h3 className="font-semibold text-slate-custom mb-1">Competitive Gap</h3>
                <p className="text-sm text-gray-600">Clear market opportunity</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Market Growth Projections */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <Card className="border border-gray-100 shadow-sm">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-slate-custom mb-4">Market Growth Trajectory</h3>
              <CustomLineChart data={marketGrowthData} height={250} />
              <p className="text-sm text-gray-600 mt-2">
                Projected market growth showing strong upward momentum through 2026
              </p>
            </CardContent>
          </Card>

          <Card className="border border-gray-100 shadow-sm">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-slate-custom mb-4">Technology Adoption</h3>
              <TrendChart data={technologyAdoption} height={250} />
              <p className="text-sm text-gray-600 mt-2">
                Rapid adoption of AI-powered marketplace tools
              </p>
            </CardContent>
          </Card>

          <Card className="border border-gray-100 shadow-sm">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-slate-custom mb-4">Competitive Window</h3>
              <TrendChart data={competitiveWindow} height={250} color="hsl(20, 90%, 48%)" />
              <p className="text-sm text-gray-600 mt-2">
                Opportunity window decreasing over time - act now for maximum advantage
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Timing Factors Analysis */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-custom mb-6">Timing Factors Analysis</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {timingFactors.map((factor, index) => (
              <Card key={index} className="border border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      {factor.icon}
                      <h3 className="font-semibold text-slate-custom">{factor.category}</h3>
                    </div>
                    <Badge 
                      variant="secondary" 
                      className={`${factor.color} ${factor.score >= 8 ? 'bg-emerald-100' : factor.score >= 6 ? 'bg-amber-100' : 'bg-red-100'}`}
                    >
                      {factor.score}/10
                    </Badge>
                  </div>
                  
                  <div className="space-y-3">
                    {factor.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="text-sm text-gray-600 border-l-4 border-gray-200 pl-4">
                        {item}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Strategic Recommendations */}
        <Card className="border border-gray-100 shadow-sm">
          <CardContent className="p-6">
            <h3 className="text-xl font-bold text-slate-custom mb-4">Strategic Timing Recommendations</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-emerald-primary mb-3">Why Launch Now</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-primary mt-0.5" />
                    <span>Market is experiencing rapid growth phase</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-primary mt-0.5" />
                    <span>AI technology is mature and accessible</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-primary mt-0.5" />
                    <span>Clear competitive gap exists</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-primary mt-0.5" />
                    <span>Consumer behavior trends are favorable</span>
                  </li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-red-500 mb-3">Why Wait = Why Fail</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-red-500 mt-0.5" />
                    <span>Competitors may enter and capture market share</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-red-500 mt-0.5" />
                    <span>API restrictions could limit future integrations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-red-500 mt-0.5" />
                    <span>Market saturation risk increases over time</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-red-500 mt-0.5" />
                    <span>First-mover advantage window is closing</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
