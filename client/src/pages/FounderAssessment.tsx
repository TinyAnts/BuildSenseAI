import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  User, 
  CheckCircle, 
  ChevronRight,
  TrendingUp, 
  Code, 
  DollarSign, 
  Users, 
  Target,
  Shield
} from "lucide-react";
import { useEffect } from "react";

const founderFitData = {
  categories: [
    {
      name: "Technical Skills",
      icon: <Code className="w-5 h-5 text-teal-600" />,
      required: ["Full-stack development experience", "AI/ML integration knowledge", "API development"],
      preferred: ["Mobile development experience", "Cloud platform expertise"]
    },
    {
      name: "Market Knowledge",
      icon: <Target className="w-5 h-5 text-emerald-600" />,
      required: ["E-commerce platform understanding", "Resale market insights"],
      preferred: ["B2B sales experience", "Competitive analysis skills"]
    },
    {
      name: "Business Skills",
      icon: <DollarSign className="w-5 h-5 text-amber-600" />,
      required: ["Financial modeling", "Revenue strategy", "Pricing optimization"],
      preferred: ["Fundraising experience", "Investor relations"]
    },
    {
      name: "Leadership & Team",
      icon: <Users className="w-5 h-5 text-purple-600" />,
      required: ["Remote team management", "Agile methodology"],
      preferred: ["Hiring experience", "Strong professional network"]
    }
  ]
};

export default function FounderAssessment() {
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="gradient-bg text-white p-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Founder Requirements</h1>
          <p className="text-emerald-100 text-lg max-w-3xl">
            Essential qualities and skills needed to successfully execute this AI-powered resale platform idea.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-8 space-y-8">
        {/* Essential Founder Qualities */}
        <Card className="border border-teal-200 bg-gradient-to-r from-teal-50 to-emerald-50">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <User className="w-8 h-8 text-teal-600" />
              <div>
                <h2 className="text-2xl font-bold text-teal-800">Ideal Founder Profile</h2>
                <p className="text-teal-600">Key qualities for success with this business idea</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Required Skills & Qualities */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {founderFitData.categories.map((category, index) => (
            <Card key={index} className="border border-gray-200">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  {category.icon}
                  <h3 className="font-semibold text-slate-800 text-lg">{category.name}</h3>
                  <Badge variant="secondary" className="ml-auto bg-teal-100 text-teal-700">
                    Critical
                  </Badge>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <h4 className="text-sm font-medium text-green-700 mb-2">Required Skills</h4>
                    <ul className="text-sm text-gray-600 space-y-2">
                      {category.required.map((skill, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-amber-700 mb-2">Nice to Have</h4>
                    <ul className="text-sm text-gray-600 space-y-2">
                      {category.preferred.map((skill, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <ChevronRight className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Success Factors */}
        <Card className="border border-gray-200">
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Success Factors for This Idea</h2>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-4 bg-green-50 rounded-lg border border-green-200">
                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-green-800">Technical Execution</h3>
                  <p className="text-sm text-green-700">Strong development skills to integrate AI/ML features and multiple marketplace APIs effectively.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <Target className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-blue-800">Market Understanding</h3>
                  <p className="text-sm text-blue-700">Deep knowledge of resale market dynamics and user behavior patterns across different platforms.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 p-4 bg-purple-50 rounded-lg border border-purple-200">
                <Users className="w-5 h-5 text-purple-600 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-purple-800">User-Centric Approach</h3>
                  <p className="text-sm text-purple-700">Focus on solving real pain points for resellers and creating intuitive user experiences.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3 p-4 bg-amber-50 rounded-lg border border-amber-200">
                <DollarSign className="w-5 h-5 text-amber-600 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-amber-800">Business Model Clarity</h3>
                  <p className="text-sm text-amber-700">Clear monetization strategy and understanding of unit economics in the resale marketplace.</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Team Building Recommendations */}
        <Card className="border border-gray-200">
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Building Your Team</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-teal-600" />
                  Core Team Roles
                </h3>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    Technical Co-founder (Full-stack + AI/ML)
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    Business Development Lead
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    Product Manager/UX Designer
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    Marketing Specialist
                  </li>
                </ul>
              </div>
              
              <div className="space-y-4">
                <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-emerald-600" />
                  Advisory Needs
                </h3>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                    E-commerce/Marketplace Expert
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                    AI/ML Technical Advisor
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                    Fundraising/Investment Advisor
                  </li>
                  <li className="flex items-start gap-2">
                    <ChevronRight className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                    Legal/Compliance Specialist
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