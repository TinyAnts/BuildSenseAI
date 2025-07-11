import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Check, X, Star, TrendingUp, Users, DollarSign, Sparkles, Zap, Building } from "lucide-react";
import { useEffect } from "react";

const pricingTiers = [
  {
    name: "Free Tier",
    price: "$0",
    period: "forever",
    description: "Perfect for testing the waters",
    tagline: "Start your journey",
    features: [
      "5 idea analyses per month",
      "Basic market insights",
      "Community access",
      "Email support",
      "Basic trend data",
      "Simple reports"
    ],
    limitations: [
      "Limited detailed reports",
      "No priority support",
      "Basic charts only"
    ],
    popular: false,
    icon: <Sparkles className="w-5 h-5" />,
    buttonText: "Get Started Free",
    buttonVariant: "outline"
  },
  {
    name: "Hustle Pro",
    price: "$7",
    period: "per month",
    description: "For broke & hungry entrepreneurs",
    tagline: "Bootstrap special",
    features: [
      "Everything in Free Tier",
      "Validate 3 ideas per month",
      "Advanced market intelligence",
      "Full report exports",
      "Priority email support",
      "Advanced visualizations",
      "Trend alerts & notifications",
      "API access",
      "Competitor analysis",
      "Market timing insights",
      "Pricing strategy tools",
      "Extra idea validation: $3/idea"
    ],
    limitations: [],
    popular: true,
    icon: <Zap className="w-5 h-5" />,
    buttonText: "Start Hustling",
    buttonVariant: "default"
  },
  {
    name: "Enterprise",
    price: "$49",
    period: "per month",
    description: "For established teams & organizations",
    tagline: "Scale your success",
    features: [
      "Everything in Hustle Pro",
      "Validate up to 15 ideas per month",
      "Multi-user accounts (up to 25)",
      "Custom integrations",
      "Dedicated support manager",
      "Training & onboarding",
      "White-label options",
      "Advanced analytics dashboard",
      "Custom reports",
      "Priority feature requests",
      "SLA guarantee",
      "Unlimited additional validations"
    ],
    limitations: [],
    popular: false,
    icon: <Building className="w-5 h-5" />,
    buttonText: "Contact Sales",
    buttonVariant: "outline"
  }
];

const competitorComparison = [
  { name: 'Build Sense AI', value: 7 },
  { name: 'IdeaBuddy', value: 29 },
  { name: 'Validation Board', value: 39 },
  { name: 'Lean Canvas', value: 19 },
  { name: 'Business Model Canvas', value: 49 },
];

const featureComparison = [
  {
    category: "Core Features",
    features: [
      { name: "Idea Analysis", free: true, pro: true, enterprise: true },
      { name: "Market Intelligence", free: "Limited", pro: true, enterprise: true },
      { name: "Trend Analysis", free: "Basic", pro: true, enterprise: true },
      { name: "Export Reports", free: false, pro: true, enterprise: true },
      { name: "API Access", free: false, pro: true, enterprise: true },
    ]
  },
  {
    category: "Advanced Features", 
    features: [
      { name: "Competitor Analysis", free: false, pro: true, enterprise: true },
      { name: "Pricing Strategy", free: false, pro: true, enterprise: true },
      { name: "Market Timing", free: false, pro: true, enterprise: true },
      { name: "Custom Integrations", free: false, pro: false, enterprise: true },
      { name: "White-label", free: false, pro: false, enterprise: true },
    ]
  },
  {
    category: "Support & Limits",
    features: [
      { name: "Monthly Idea Validations", free: "View only", pro: "3 ideas", enterprise: "15 ideas" },
      { name: "Extra Validations", free: "Sign up required", pro: "$3/idea", enterprise: "Unlimited" },
      { name: "Users", free: "1", pro: "1", enterprise: "25" },
      { name: "Support", free: "Email", pro: "Priority Email", enterprise: "Dedicated Manager" },
      { name: "SLA", free: false, pro: false, enterprise: "99.9%" },
    ]
  }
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
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white">
        <div className="max-w-6xl mx-auto px-6 py-16 text-center">
          <h1 className="text-4xl font-bold text-slate-800 mb-4">Find Your Next Big Idea</h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-8">
            Affordable pricing designed specifically for bootstrapped entrepreneurs and growing businesses. 
            No hidden fees, no long-term contracts.
          </p>
          <div className="flex justify-center">
            <Badge className="bg-emerald-100 text-emerald-700 px-4 py-2">
              💡 Special pricing for broke & hungry entrepreneurs
            </Badge>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 pb-16">
        {/* Pricing Tiers */}
        <div className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 -mt-8">
            {pricingTiers.map((tier, index) => (
              <Card key={index} className={`relative bg-white transition-all duration-300 ${
                tier.popular 
                  ? 'border-2 border-teal-500 shadow-xl scale-105 z-10' 
                  : 'border border-gray-200 hover:border-teal-300 hover:shadow-lg'
              }`}>
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-teal-600 text-white px-6 py-2">
                      <Star className="w-4 h-4 mr-1" />
                      Most Popular
                    </Badge>
                  </div>
                )}
                
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <div className="flex justify-center mb-3">
                      <div className={`p-3 rounded-full ${
                        tier.popular 
                          ? 'bg-teal-100 text-teal-600' 
                          : 'bg-gray-100 text-gray-600'
                      }`}>
                        {tier.icon}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-slate-800 mb-1">{tier.name}</h3>
                    <p className="text-sm text-gray-500 mb-4">{tier.tagline}</p>
                    <div className="mb-4">
                      <span className="text-4xl font-bold text-slate-800">{tier.price}</span>
                      <span className="text-gray-500 ml-1">/{tier.period}</span>
                    </div>
                    <p className="text-gray-600 text-sm">{tier.description}</p>
                  </div>
                  
                  <div className="space-y-3 mb-8">
                    {tier.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start gap-3">
                        <Check className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Button 
                    className={`w-full h-12 font-semibold ${
                      tier.popular 
                        ? 'bg-teal-600 hover:bg-teal-700 text-white' 
                        : tier.buttonVariant === 'outline' 
                          ? 'border-2 border-teal-600 text-teal-600 hover:bg-teal-50' 
                          : 'bg-gray-900 hover:bg-gray-800 text-white'
                    }`}
                    variant={tier.buttonVariant as any}
                  >
                    {tier.buttonText}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Feature Comparison Table */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-slate-800 mb-8 text-center">Compare Plans</h2>
          <Card className="bg-white border border-gray-200">
            <CardContent className="p-0">
              {/* Table Header */}
              <div className="grid grid-cols-4 gap-4 p-4 bg-gray-50 border-b border-gray-200">
                <div className="font-semibold text-slate-800">Features</div>
                <div className="text-center font-semibold text-slate-800">Free Tier</div>
                <div className="text-center font-semibold text-slate-800">Hustle Pro</div>
                <div className="text-center font-semibold text-slate-800">Enterprise</div>
              </div>
              
              {featureComparison.map((section, sectionIndex) => (
                <div key={sectionIndex}>
                  <div className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white p-4">
                    <h3 className="font-semibold text-lg">{section.category}</h3>
                  </div>
                  <div className="divide-y divide-gray-100">
                    {section.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="grid grid-cols-4 gap-4 p-4 hover:bg-gray-50">
                        <div className="font-medium text-slate-700">{feature.name}</div>
                        <div className="text-center">
                          {feature.free === true ? (
                            <Check className="w-5 h-5 text-emerald-500 mx-auto" />
                          ) : feature.free === false ? (
                            <X className="w-5 h-5 text-gray-300 mx-auto" />
                          ) : (
                            <span className="text-sm text-gray-600">{feature.free}</span>
                          )}
                        </div>
                        <div className="text-center">
                          {feature.pro === true ? (
                            <Check className="w-5 h-5 text-emerald-500 mx-auto" />
                          ) : feature.pro === false ? (
                            <X className="w-5 h-5 text-gray-300 mx-auto" />
                          ) : (
                            <span className="text-sm text-gray-600">{feature.pro}</span>
                          )}
                        </div>
                        <div className="text-center">
                          {feature.enterprise === true ? (
                            <Check className="w-5 h-5 text-emerald-500 mx-auto" />
                          ) : feature.enterprise === false ? (
                            <X className="w-5 h-5 text-gray-300 mx-auto" />
                          ) : (
                            <span className="text-sm text-gray-600">{feature.enterprise}</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Competitive Analysis */}
        <div className="mb-16">
          <Card className="bg-white border border-gray-200">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold text-slate-800 mb-6 text-center">We're 75% More Affordable</h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
                {competitorComparison.map((comp, index) => (
                  <div key={index} className={`p-4 rounded-lg ${
                    comp.name === 'Build Sense AI' 
                      ? 'bg-teal-50 border-2 border-teal-500' 
                      : 'bg-gray-50 border border-gray-200'
                  }`}>
                    <div className="text-2xl font-bold text-slate-800">${comp.value}</div>
                    <div className="text-sm text-gray-600 mt-1">{comp.name}</div>
                    {comp.name === 'Build Sense AI' && (
                      <Badge className="mt-2 bg-teal-600 text-white text-xs">Best Value</Badge>
                    )}
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-600 mt-6 text-center max-w-2xl mx-auto">
                Why pay more? We believe great business intelligence shouldn't break the bank. 
                Our pricing is designed specifically for bootstrap entrepreneurs who need premium features at startup-friendly prices.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* FAQ Section */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-slate-800 mb-8 text-center">Frequently Asked Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-slate-800 mb-3">Why is the Hustle Pro plan so affordable?</h4>
                <p className="text-gray-600 leading-relaxed">We believe every entrepreneur deserves access to premium business intelligence tools, regardless of their budget. Our $7/month pricing is specifically designed for bootstrapped founders who need professional features without the enterprise price tag.</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-slate-800 mb-3">Can I change plans anytime?</h4>
                <p className="text-gray-600 leading-relaxed">Absolutely! You can upgrade or downgrade your plan at any time. Changes take effect immediately, and we'll prorate any billing adjustments.</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-slate-800 mb-3">What payment methods do you accept?</h4>
                <p className="text-gray-600 leading-relaxed">We accept all major credit cards, PayPal, and even crypto payments. Enterprise plans can pay via bank transfer or invoice.</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-slate-800 mb-3">Is there a free trial for paid plans?</h4>
                <p className="text-gray-600 leading-relaxed">Yes! All paid plans include a 14-day free trial. No credit card required to start, and you can cancel anytime.</p>
              </div>
            </div>
            
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-slate-800 mb-3">Do you offer refunds?</h4>
                <p className="text-gray-600 leading-relaxed">Yes, we offer a 30-day money-back guarantee for all paid plans. If you're not satisfied, we'll refund your payment, no questions asked.</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-slate-800 mb-3">Can I get custom features?</h4>
                <p className="text-gray-600 leading-relaxed">Enterprise plans include custom development and integrations. For smaller requests, we often implement popular feature requests for all users.</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-slate-800 mb-3">Is my data secure?</h4>
                <p className="text-gray-600 leading-relaxed">Absolutely. We use enterprise-grade security, encryption, and compliance measures to protect your data. Your business intelligence stays private.</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-slate-800 mb-3">What if I need more than 25 Enterprise users?</h4>
                <p className="text-gray-600 leading-relaxed">No problem! Contact our sales team for custom Enterprise plans that scale with your organization. We offer volume discounts for larger teams.</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <Card className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white border-0">
          <CardContent className="p-12 text-center">
            <h3 className="text-3xl font-bold mb-4">Ready to Find Your Next Big Idea?</h3>
            <p className="text-teal-100 mb-8 max-w-2xl mx-auto text-lg">
              Join thousands of entrepreneurs who use Build Sense AI to validate and develop successful business ideas. 
              Start free, upgrade when you're ready.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-white text-teal-600 hover:bg-gray-50 font-semibold px-8 py-3 h-auto">
                Start Free Today
              </Button>
              <Button variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-teal-600 font-semibold px-8 py-3 h-auto">
                Try Hustle Pro Free
              </Button>
            </div>
            <p className="text-teal-100 text-sm mt-6">
              No credit card required • Cancel anytime • 30-day money-back guarantee
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}