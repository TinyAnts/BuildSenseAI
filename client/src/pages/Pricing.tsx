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
      "5 idea analyses per month",
      "Basic market insights",
      "Community access",
      "Email support"
    ],
    limitations: [
      "Limited detailed reports",
      "No priority support",
      "Basic charts only"
    ],
    popular: false
  },
  {
    name: "Professional",
    price: "$29",
    period: "per month",
    description: "For serious entrepreneurs",
    features: [
      "Unlimited idea analyses",
      "Advanced market intelligence",
      "Full report exports",
      "Priority support",
      "Advanced visualizations",
      "Trend alerts",
      "API access"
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
    description: "For teams and organizations",
    features: [
      "Everything in Professional",
      "Multi-user accounts (up to 10)",
      "Custom integrations",
      "Dedicated support",
      "Training sessions",
      "White-label options",
      "Advanced analytics dashboard"
    ],
    limitations: [],
    popular: false
  }
];

const competitorComparison = [
  { name: 'Build Sense AI', value: 29 },
  { name: 'Competitor A', value: 49 },
  { name: 'Competitor B', value: 39 },
  { name: 'Competitor C', value: 59 },
  { name: 'Competitor D', value: 35 },
];

const usageDistribution = [
  { name: 'Free', value: 65 },
  { name: 'Professional', value: 30 },
  { name: 'Enterprise', value: 5 },
];

const valueProps = [
  {
    title: "AI-Powered Analysis",
    description: "Advanced algorithms analyze market trends and opportunities",
    icon: <TrendingUp className="w-6 h-6 text-emerald-primary" />
  },
  {
    title: "Real-time Data",
    description: "Live market intelligence and competitive insights",
    icon: <Users className="w-6 h-6 text-teal-primary" />
  },
  {
    title: "Actionable Insights",
    description: "Clear recommendations and strategic guidance",
    icon: <DollarSign className="w-6 h-6 text-amber-primary" />
  }
];

export default function Pricing() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="gradient-bg text-white p-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Pricing</h1>
          <p className="text-emerald-100 text-lg max-w-3xl">
            Transparent, competitive pricing for entrepreneurs and businesses of all sizes.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-8">
        {/* Value Propositions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {valueProps.map((prop, index) => (
            <Card key={index} className="border border-gray-100 shadow-sm text-center">
              <CardContent className="p-6">
                <div className="flex justify-center mb-4">
                  {prop.icon}
                </div>
                <h3 className="font-semibold text-slate-custom mb-2">{prop.title}</h3>
                <p className="text-sm text-gray-600">{prop.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Pricing Tiers */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-slate-custom mb-2 text-center">Choose Your Plan</h2>
          <p className="text-gray-600 text-center mb-8">Start free, upgrade as you grow</p>
          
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
              <h3 className="text-lg font-semibold text-slate-custom mb-4">Market Comparison</h3>
              <CustomBarChart data={competitorComparison} height={300} />
              <p className="text-sm text-gray-600 mt-4">
                Our pricing is positioned competitively while offering superior AI-powered features.
              </p>
            </CardContent>
          </Card>

          <Card className="border border-gray-100 shadow-sm">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-slate-custom mb-4">User Distribution</h3>
              <DoughnutChart data={usageDistribution} height={300} />
              <p className="text-sm text-gray-600 mt-4">
                Most users start with our free tier and upgrade as their needs grow.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* FAQ Section */}
        <Card className="border border-gray-100 shadow-sm mb-8">
          <CardContent className="p-6">
            <h3 className="text-xl font-bold text-slate-custom mb-6">Frequently Asked Questions</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-slate-custom mb-2">Can I change plans anytime?</h4>
                  <p className="text-sm text-gray-600">Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.</p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-slate-custom mb-2">What payment methods do you accept?</h4>
                  <p className="text-sm text-gray-600">We accept all major credit cards, PayPal, and bank transfers for Enterprise plans.</p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-slate-custom mb-2">Is there a free trial?</h4>
                  <p className="text-sm text-gray-600">Our free tier gives you access to core features. Professional plans include a 14-day free trial.</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-slate-custom mb-2">Do you offer refunds?</h4>
                  <p className="text-sm text-gray-600">Yes, we offer a 30-day money-back guarantee for all paid plans.</p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-slate-custom mb-2">Can I get custom features?</h4>
                  <p className="text-sm text-gray-600">Enterprise plans include custom development. Contact us for specific requirements.</p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-slate-custom mb-2">Is my data secure?</h4>
                  <p className="text-sm text-gray-600">Yes, we use enterprise-grade security and encryption to protect your data.</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* CTA Section */}
        <Card className="border border-gray-100 shadow-sm bg-gradient-to-r from-teal-50 to-emerald-50">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold text-slate-custom mb-4">Ready to validate your next big idea?</h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Join thousands of entrepreneurs who use Build Sense AI to validate and develop successful business ideas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-teal-primary hover:bg-teal-secondary text-white">
                Start Free Today
              </Button>
              <Button variant="outline" className="text-teal-primary border-teal-primary hover:bg-teal-50">
                Contact Sales
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}