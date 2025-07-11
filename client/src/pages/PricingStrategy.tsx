import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import CustomBarChart from "@/components/charts/BarChart";
import DoughnutChart from "@/components/charts/DoughnutChart";
import { Check, X, Star, TrendingUp, Users, DollarSign } from "lucide-react";
import Citations from "@/components/Citations";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";

const pricingTiers = [
  {
    name: "Starter",
    price: "$0",
    period: "forever",
    description: "Perfect for casual resellers",
    features: [
      "10 AI-powered listings per month",
      "Basic product recognition",
      "2 marketplace integrations (eBay, Facebook)",
      "Standard pricing suggestions",
      "Email support"
    ],
    limitations: [
      "Limited to 2 platforms",
      "Basic analytics only",
      "No bulk operations"
    ],
    popular: false
  },
  {
    name: "Professional",
    price: "$29",
    period: "per month",
    description: "For serious resale entrepreneurs",
    features: [
      "Unlimited AI listings",
      "Advanced computer vision recognition",
      "All marketplace integrations (eBay, Poshmark, Mercari, Facebook, Depop)",
      "Dynamic pricing optimization",
      "Inventory management",
      "Performance analytics",
      "Priority support",
      "Bulk listing tools"
    ],
    limitations: [
      "Single user account"
    ],
    popular: true
  },
  {
    name: "Business",
    price: "$99",
    period: "per month",
    description: "For resale businesses & teams",
    features: [
      "Everything in Professional",
      "Multi-user team access",
      "Custom marketplace integrations",
      "API access for automation",
      "Advanced reporting & insights",
      "Dedicated account manager",
      "White-label options",
      "Custom AI training"
    ],
    limitations: [],
    popular: false
  }
];

export default function Pricing() {
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const { data: ideaOfTheDay, isLoading: ideaLoading } = useQuery({
    queryKey: ['/api/idea-of-the-day'],
    queryFn: async () => {
      const response = await fetch('/api/idea-of-the-day');
      if (!response.ok) {
        throw new Error('Failed to get idea of the day');
      }
      return response.json();
    },
  });
  const competitorPricing = ideaOfTheDay?.pricingStrategy?.competitorComparison?.map(comp => ({
    name: comp.name,
    value: comp.price
  })) || [
    { name: 'Our Platform', value: 29 },
    { name: 'Vendoo Plus', value: 30 },
    { name: 'Crosslist Gold', value: 45 },
    { name: 'List Perfectly Pro', value: 69 },
  ];

  const revenueProjection = [
    { name: 'Starter', value: 0 },
    { name: 'Professional', value: 70 },
    { name: 'Business', value: 30 },
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="gradient-bg text-white p-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Pricing Strategy</h1>
          <p className="text-emerald-100 text-lg max-w-3xl">
            Strategic pricing for {ideaOfTheDay?.title || 'the AI-Powered Automatic Resale Platform'} - optimized for different seller segments from casual users to professional resale businesses.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-8">
        {/* Pricing Tiers */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-slate-custom mb-2 text-center">Resale Platform Pricing Tiers</h2>
          <p className="text-gray-600 text-center mb-8">Flexible pricing designed for different resale business models and volumes</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingTiers.map((tier, index) => (
              <Card key={index} className={`border-2 transition-all duration-300 ${
                tier.popular 
                  ? 'border-teal-primary shadow-lg scale-105' 
                  : 'border-gray-200 hover:border-teal-primary hover:shadow-md'
              }`}>
                <CardContent className="p-6">
                  {tier.popular && (
                    <div className="text-center mb-4">
                      <Badge className="bg-teal-primary text-white">
                        <Star className="w-3 h-3 mr-1" />
                        Most Popular
                      </Badge>
                    </div>
                  )}
                  
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold text-slate-custom mb-2">{tier.name}</h3>
                    <div className="mb-2">
                      <span className="text-3xl font-bold text-slate-custom">{tier.price}</span>
                      <span className="text-gray-500 ml-1">/{tier.period}</span>
                    </div>
                    <p className="text-gray-600 text-sm">{tier.description}</p>
                  </div>
                  
                  <div className="space-y-3 mb-6">
                    {tier.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-emerald-primary mt-0.5" />
                        <span className="text-sm text-gray-600">{feature}</span>
                      </div>
                    ))}
                    {tier.limitations.map((limitation, limitationIndex) => (
                      <div key={limitationIndex} className="flex items-start gap-2">
                        <X className="w-4 h-4 text-red-500 mt-0.5" />
                        <span className="text-sm text-gray-400">{limitation}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Button 
                    className={`w-full ${
                      tier.popular 
                        ? 'bg-teal-primary hover:bg-teal-secondary text-white' 
                        : 'bg-gray-100 hover:bg-gray-200 text-slate-custom'
                    }`}
                  >
                    {tier.price === '$0' ? 'Get Started Free' : 'Choose Plan'}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Competitive Analysis */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <Card className="border border-gray-100 shadow-sm">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-slate-custom mb-4">Competitive Pricing Analysis</h3>
              <CustomBarChart data={competitorPricing} height={300} />
              <p className="text-sm text-gray-600 mt-4">
                Pricing comparison with major resale automation platforms shows our AI-powered solution offers the best value for comprehensive marketplace integration.
              </p>
              
              {/* Citations */}
              <div className="mt-12 p-6 bg-gray-50 rounded-lg">
                <h3 className="text-lg font-semibold text-slate-custom mb-4">Data Sources & Citations</h3>
                <div className="space-y-3 text-sm text-gray-700">
                  <div>
                    <strong>Competitor Pricing Data:</strong> Crosslist.com, Vendoo.co, List Perfectly pricing pages (accessed January 2025)
                  </div>
                  <div>
                    <strong>Market Size:</strong> ThredUp 2025 Resale Report - Global secondhand market: $367 billion by 2029
                  </div>
                  <div>
                    <strong>Growth Rate:</strong> ThredUp 2025 Resale Report - Online resale growing 23% annually
                  </div>
                  <div>
                    <strong>Conversion Rates:</strong> Based on SaaS industry benchmarks for freemium models (Profitwell, 2024)
                  </div>
                  <div>
                    <strong>Computer Vision Market:</strong> AI in Computer Vision Market Report - $30.54B market size in 2024, 37% CAGR
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border border-gray-100 shadow-sm">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-slate-custom mb-4">Revenue Distribution</h3>
              <DoughnutChart data={revenueProjection} height={300} />
              <p className="text-sm text-gray-600 mt-4">
                Projected revenue distribution across pricing tiers based on market analysis.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="border border-gray-100 shadow-sm">
            <CardContent className="p-6 text-center">
              <TrendingUp className="w-8 h-8 text-emerald-primary mx-auto mb-3" />
              <h3 className="text-2xl font-bold text-slate-custom mb-1">15%</h3>
              <p className="text-sm text-gray-600">Free to Paid Conversion Rate</p>
            </CardContent>
          </Card>

          <Card className="border border-gray-100 shadow-sm">
            <CardContent className="p-6 text-center">
              <Users className="w-8 h-8 text-teal-primary mx-auto mb-3" />
              <h3 className="text-2xl font-bold text-slate-custom mb-1">$38</h3>
              <p className="text-sm text-gray-600">Average Revenue Per User</p>
            </CardContent>
          </Card>

          <Card className="border border-gray-100 shadow-sm">
            <CardContent className="p-6 text-center">
              <DollarSign className="w-8 h-8 text-amber-primary mx-auto mb-3" />
              <h3 className="text-2xl font-bold text-slate-custom mb-1">$850K</h3>
              <p className="text-sm text-gray-600">Projected Year 1 Revenue</p>
            </CardContent>
          </Card>
        </div>

        {/* Pricing Strategy Insights */}
        <Card className="border border-gray-100 shadow-sm">
          <CardContent className="p-6">
            <h3 className="text-xl font-bold text-slate-custom mb-4">Pricing Strategy Insights</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-slate-custom mb-3">Strategic Advantages</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-primary mt-0.5" />
                    <span>Free tier attracts casual resellers and drives platform adoption</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-primary mt-0.5" />
                    <span>Professional tier targets serious resellers generating primary revenue</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-primary mt-0.5" />
                    <span>Business tier captures enterprise resale operations</span>
                  </li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-slate-custom mb-3">Market Position</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <TrendingUp className="w-4 h-4 text-emerald-primary mt-0.5" />
                    <span>36% lower than Crosslist Gold ($45) while offering superior AI features</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <TrendingUp className="w-4 h-4 text-emerald-primary mt-0.5" />
                    <span>Competitive with Vendoo Plus ($30) but includes advanced automation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <TrendingUp className="w-4 h-4 text-emerald-primary mt-0.5" />
                    <span>Value-based pricing reflects ROI from automated sales</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Citations */}
        <Citations citations={ideaOfTheDay?.sourcesCitations || [
          {
            label: "Resale Platform Pricing",
            source: "Crosslist Pricing Page 2024",
            description: "Crosslist Gold plan at $45/month for serious resellers"
          },
          {
            label: "Competitor Analysis",
            source: "Vendoo Plus Pricing 2024",
            description: "Vendoo Plus at $30/month for professional sellers"
          },
          {
            label: "Market Research",
            source: "List Perfectly Pro Pricing 2024",
            description: "List Perfectly Pro at $69/month for high-volume sellers"
          },
          {
            label: "Pricing Strategy",
            source: "SaaS Pricing Research by ProfitWell",
            description: "Freemium model increases user acquisition by 30-50%"
          }
        ]} />
      </div>
    </div>
  );
}
