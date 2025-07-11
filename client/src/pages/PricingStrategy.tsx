import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import CustomBarChart from "@/components/charts/BarChart";
import DoughnutChart from "@/components/charts/DoughnutChart";
import { Check, X, Star, TrendingUp, Users, DollarSign } from "lucide-react";

const pricingTiers = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for getting started",
    features: [
      "5 listings per month",
      "Basic AI pricing",
      "2 platform integrations",
      "Community support"
    ],
    limitations: [
      "Limited analytics",
      "No priority support",
      "Basic templates only"
    ],
    popular: false
  },
  {
    name: "Professional",
    price: "$29",
    period: "per month",
    description: "For serious sellers",
    features: [
      "Unlimited listings",
      "Advanced AI pricing",
      "All platform integrations",
      "Priority support",
      "Advanced analytics",
      "Custom templates",
      "Bulk operations"
    ],
    limitations: [
      "Single user account"
    ],
    popular: true
  },
  {
    name: "Enterprise",
    price: "$99",
    period: "per month",
    description: "For teams and businesses",
    features: [
      "Everything in Professional",
      "Multi-user accounts",
      "API access",
      "Custom integrations",
      "Dedicated support",
      "Training sessions",
      "Advanced reporting"
    ],
    limitations: [],
    popular: false
  }
];

export default function Pricing() {
  const competitorPricing = [
    { name: 'Our Platform', value: 29 },
    { name: 'Poshmark Pro', value: 49 },
    { name: 'Vendoo', value: 39 },
    { name: 'Crosslist', value: 59 },
    { name: 'List Perfectly', value: 35 },
  ];

  const revenueProjection = [
    { name: 'Free', value: 0 },
    { name: 'Professional', value: 65 },
    { name: 'Enterprise', value: 35 },
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="gradient-bg text-white p-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Pricing Strategy</h1>
          <p className="text-emerald-100 text-lg max-w-3xl">
            Pricing model for AI-Powered Automatic Resale Platform - designed to maximize user acquisition and revenue growth.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-8">
        {/* Pricing Tiers */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-slate-custom mb-2 text-center">AI-Powered Resale Platform Pricing</h2>
          <p className="text-gray-600 text-center mb-8">Choose the right plan for your automated resale business</p>
          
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
                Our AI-powered platform is competitively priced against existing resale tools, offering superior automation and cross-platform integration.
              </p>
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
              <h3 className="text-2xl font-bold text-slate-custom mb-1">23%</h3>
              <p className="text-sm text-gray-600">Expected Conversion Rate</p>
            </CardContent>
          </Card>

          <Card className="border border-gray-100 shadow-sm">
            <CardContent className="p-6 text-center">
              <Users className="w-8 h-8 text-teal-primary mx-auto mb-3" />
              <h3 className="text-2xl font-bold text-slate-custom mb-1">$87</h3>
              <p className="text-sm text-gray-600">Average Revenue Per User</p>
            </CardContent>
          </Card>

          <Card className="border border-gray-100 shadow-sm">
            <CardContent className="p-6 text-center">
              <DollarSign className="w-8 h-8 text-amber-primary mx-auto mb-3" />
              <h3 className="text-2xl font-bold text-slate-custom mb-1">$1.2M</h3>
              <p className="text-sm text-gray-600">Projected Annual Revenue</p>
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
                    <span>Freemium model drives user acquisition</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-primary mt-0.5" />
                    <span>Professional tier captures majority of revenue</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-primary mt-0.5" />
                    <span>Enterprise pricing allows for premium positioning</span>
                  </li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-slate-custom mb-3">Market Position</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <TrendingUp className="w-4 h-4 text-emerald-primary mt-0.5" />
                    <span>20% lower than premium competitors</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <TrendingUp className="w-4 h-4 text-emerald-primary mt-0.5" />
                    <span>Superior value proposition in mid-market</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <TrendingUp className="w-4 h-4 text-emerald-primary mt-0.5" />
                    <span>Scalable pricing model for growth</span>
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
