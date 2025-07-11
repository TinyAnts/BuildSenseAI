import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { 
  Target, 
  Users, 
  TrendingUp, 
  Clock, 
  CheckCircle, 
  DollarSign, 
  Zap, 
  Shield,
  Lightbulb,
  Calendar
} from "lucide-react";
import { useEffect } from "react";

const businessModel = {
  type: "Freemium SaaS",
  revenueStreams: [
    "Monthly subscriptions ($29/month Professional, $99/month Enterprise)",
    "Transaction fees (2% on premium features)",
    "API access licensing",
    "White-label solutions"
  ],
  targetMarkets: [
    "Individual resellers and declutterers",
    "Small e-commerce businesses",
    "Estate sale companies",
    "Relocation services"
  ]
};

const coreStrategy = {
  approach: "AI-First",
  valueProposition: "Snap, list, sell - automated cross-platform selling",
  differentiators: [
    "Advanced AI pricing optimization",
    "Seamless multi-platform integration",
    "One-click listing across all major platforms",
    "Automated inventory management"
  ]
};

const leadGeneration = [
  {
    channel: "Content Marketing",
    tactics: ["SEO-optimized blog posts", "Video tutorials", "Selling guides"],
    expectedConversion: "2-3%",
    timeline: "3-6 months"
  },
  {
    channel: "Social Media",
    tactics: ["Facebook groups", "Reddit communities", "YouTube partnerships"],
    expectedConversion: "1-2%",
    timeline: "1-3 months"
  },
  {
    channel: "Google Ads",
    tactics: ["Search campaigns", "Display remarketing", "YouTube ads"],
    expectedConversion: "3-5%",
    timeline: "1-2 months"
  },
  {
    channel: "Partnerships",
    tactics: ["Estate sale companies", "Moving services", "Storage facilities"],
    expectedConversion: "5-8%",
    timeline: "6-12 months"
  }
];

const developmentTimeline = [
  {
    phase: "MVP Development",
    duration: "3 months",
    deliverables: ["Core AI pricing", "Basic platform integration", "User authentication"],
    budget: "$150k"
  },
  {
    phase: "Beta Launch",
    duration: "2 months",
    deliverables: ["100 beta users", "User feedback integration", "Performance optimization"],
    budget: "$75k"
  },
  {
    phase: "Full Launch",
    duration: "1 month",
    deliverables: ["Marketing campaign", "Customer support", "Analytics dashboard"],
    budget: "$100k"
  },
  {
    phase: "Scale & Growth",
    duration: "6 months",
    deliverables: ["Advanced features", "Enterprise solutions", "API platform"],
    budget: "$500k"
  }
];

const resourceRequirements = [
  { role: "Technical Lead", count: 1, description: "Full-stack development, AI integration" },
  { role: "AI/ML Engineer", count: 1, description: "Pricing algorithms, computer vision" },
  { role: "Product Manager", count: 1, description: "Product strategy, user experience" },
  { role: "Marketing Manager", count: 1, description: "Growth marketing, community building" },
  { role: "Customer Success", count: 1, description: "Support, onboarding, retention" }
];

const nextSteps = [
  "Finalize MVP specifications and technical architecture",
  "Secure initial funding round ($500k seed)",
  "Hire core development team",
  "Establish key platform partnerships (eBay, Etsy, Facebook)",
  "Build initial user community through content marketing",
  "Develop and test core AI pricing algorithms",
  "Create beta user program and feedback loops",
  "Launch marketing website and early access program"
];

export default function ExecutionPlan() {
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="gradient-bg text-white p-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Execution Plan</h1>
          <p className="text-emerald-100 text-lg max-w-3xl">
            Comprehensive business execution strategy with detailed implementation roadmap, resource allocation, and growth milestones.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-8">
        {/* Business Model & Market */}
        <Card className="border border-gray-100 shadow-sm mb-8">
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold text-slate-custom mb-6">Business Model & Market</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold text-slate-custom mb-4">Business Model</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <DollarSign className="w-5 h-5 text-emerald-primary" />
                    <span className="font-medium text-slate-custom">{businessModel.type}</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-slate-custom mb-2">Revenue Streams</h4>
                    <ul className="space-y-1 text-sm text-gray-600">
                      {businessModel.revenueStreams.map((stream, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <CheckCircle className="w-3 h-3 text-emerald-primary mt-1" />
                          <span>{stream}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-slate-custom mb-4">Target Audience</h3>
                <div className="space-y-3">
                  {businessModel.targetMarkets.map((market, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <Users className="w-4 h-4 text-teal-primary" />
                      <span className="text-sm text-gray-600">{market}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Core Strategy */}
        <Card className="border border-gray-100 shadow-sm mb-8">
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold text-slate-custom mb-6">Core Strategy</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <Zap className="w-6 h-6 text-amber-primary" />
                  <h3 className="text-lg font-semibold text-slate-custom">Strategic Approach</h3>
                </div>
                <p className="text-gray-600 mb-4">{coreStrategy.approach}</p>
                <div className="p-4 bg-gradient-to-r from-teal-50 to-emerald-50 rounded-lg">
                  <p className="text-slate-custom font-medium">{coreStrategy.valueProposition}</p>
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-slate-custom mb-4">Key Differentiators</h3>
                <div className="space-y-3">
                  {coreStrategy.differentiators.map((diff, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <Target className="w-4 h-4 text-emerald-primary mt-1" />
                      <span className="text-sm text-gray-600">{diff}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Lead Generation Strategy */}
        <Card className="border border-gray-100 shadow-sm mb-8">
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold text-slate-custom mb-6">Lead Generation Strategy</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {leadGeneration.map((channel, index) => (
                <Card key={index} className="border border-gray-200">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold text-slate-custom">{channel.channel}</h3>
                      <Badge variant="secondary" className="text-emerald-primary">
                        {channel.expectedConversion}
                      </Badge>
                    </div>
                    
                    <div className="space-y-2 mb-3">
                      {channel.tactics.map((tactic, tacticIndex) => (
                        <div key={tacticIndex} className="text-sm text-gray-600">
                          • {tactic}
                        </div>
                      ))}
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Calendar className="w-4 h-4" />
                      <span>Timeline: {channel.timeline}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Development Timeline */}
        <Card className="border border-gray-100 shadow-sm mb-8">
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold text-slate-custom mb-6">Development Timeline</h2>
            
            <div className="space-y-6">
              {developmentTimeline.map((phase, index) => (
                <div key={index} className="relative">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-teal-primary rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-slate-custom">{phase.phase}</h3>
                        <div className="flex items-center gap-4">
                          <Badge variant="outline">{phase.duration}</Badge>
                          <Badge className="bg-amber-100 text-amber-primary">{phase.budget}</Badge>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-3">
                        {phase.deliverables.map((deliverable, deliverableIndex) => (
                          <div key={deliverableIndex} className="flex items-center gap-2 text-sm text-gray-600">
                            <CheckCircle className="w-3 h-3 text-emerald-primary" />
                            <span>{deliverable}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  {index < developmentTimeline.length - 1 && (
                    <div className="absolute left-4 top-8 w-0.5 h-8 bg-gray-200"></div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Resource Requirements */}
        <Card className="border border-gray-100 shadow-sm mb-8">
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold text-slate-custom mb-6">Resource Requirements</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {resourceRequirements.map((resource, index) => (
                <Card key={index} className="border border-gray-200">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-slate-custom">{resource.role}</h3>
                      <Badge variant="secondary" className="text-teal-primary">
                        {resource.count}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600">{resource.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Next Action Steps */}
        <Card className="border border-gray-100 shadow-sm">
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold text-slate-custom mb-6">Next Action Steps</h2>
            
            <div className="space-y-3">
              {nextSteps.map((step, index) => (
                <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-6 h-6 bg-teal-primary rounded-full flex items-center justify-center text-white font-bold text-xs">
                    {index + 1}
                  </div>
                  <span className="text-sm text-gray-600">{step}</span>
                </div>
              ))}
            </div>
            
            <Separator className="my-6" />
            
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-slate-custom mb-1">Ready to Execute?</h3>
                <p className="text-sm text-gray-600">Start your execution plan with the first action items.</p>
              </div>
              <Button className="bg-teal-primary hover:bg-teal-secondary text-white">
                Begin Execution
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
