import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { 
  User, 
  CheckCircle, 
  X, 
  TrendingUp, 
  Code, 
  DollarSign, 
  Users, 
  Target,
  Lightbulb,
  Shield,
  ChevronRight
} from "lucide-react";
import { useState, useEffect } from "react";

const founderFitData = {
  overallScore: 8,
  categories: [
    {
      name: "Technical Skills",
      score: 9,
      icon: <Code className="w-5 h-5 text-teal-primary" />,
      strengths: ["Full-stack development experience", "AI/ML integration knowledge", "API development"],
      gaps: ["Limited mobile development experience"]
    },
    {
      name: "Market Knowledge",
      score: 7,
      icon: <Target className="w-5 h-5 text-emerald-primary" />,
      strengths: ["E-commerce platform understanding", "Resale market insights"],
      gaps: ["Limited B2B sales experience", "Need deeper competitive analysis"]
    },
    {
      name: "Business Acumen",
      score: 8,
      icon: <DollarSign className="w-5 h-5 text-amber-primary" />,
      strengths: ["Financial modeling", "Revenue strategy", "Pricing optimization"],
      gaps: ["Limited fundraising experience"]
    },
    {
      name: "Leadership & Team",
      score: 6,
      icon: <Users className="w-5 h-5 text-copper-primary" />,
      strengths: ["Remote team management", "Agile methodology"],
      gaps: ["Limited hiring experience", "Need stronger network for key roles"]
    }
  ]
};

const assessmentQuestions = [
  {
    category: "Technical Background",
    questions: [
      "Do you have experience with full-stack web development?",
      "Have you worked with AI/ML technologies before?",
      "Can you integrate with multiple third-party APIs?",
      "Do you have experience with cloud platforms (AWS, GCP, Azure)?"
    ]
  },
  {
    category: "Market Experience",
    questions: [
      "Have you sold products online before?",
      "Do you understand e-commerce platform dynamics?",
      "Have you analyzed competitive landscapes?",
      "Do you have experience with marketplace selling?"
    ]
  },
  {
    category: "Business Skills",
    questions: [
      "Can you create financial models and projections?",
      "Have you raised funding before?",
      "Do you have experience with pricing strategies?",
      "Can you develop go-to-market strategies?"
    ]
  },
  {
    category: "Leadership",
    questions: [
      "Have you managed remote teams?",
      "Do you have experience hiring technical talent?",
      "Can you build strategic partnerships?",
      "Have you led product development cycles?"
    ]
  }
];

const bestFitFor = [
  "Solo founders with marketplace tech skills",
  "Teams with e-commerce marketing expertise"
];

const lessIdealFor = [
  "Non-technical founders new to e-commerce",
  "Founders without growth strategy experience"
];

const improvementAreas = [
  {
    area: "Network Building",
    description: "Expand connections in e-commerce and AI communities",
    priority: "High",
    timeframe: "1-3 months"
  },
  {
    area: "Fundraising Skills",
    description: "Learn pitch development and investor relations",
    priority: "Medium",
    timeframe: "3-6 months"
  },
  {
    area: "Team Building",
    description: "Develop hiring processes and team management skills",
    priority: "High",
    timeframe: "2-4 months"
  }
];

export default function FounderAssessment() {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleCheckboxChange = (questionId: string, checked: boolean) => {
    setCheckedItems(prev => ({
      ...prev,
      [questionId]: checked
    }));
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="gradient-bg text-white p-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center mb-4">
            <ChevronRight className="w-4 h-4 mr-2" />
            <span className="text-emerald-100 text-sm">Back to App That Automatically Sells Your Used Stuff Online</span>
          </div>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
              <User className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold">Founder Fit Assessment</h1>
              <p className="text-emerald-100 text-lg">
                Evaluate if this idea aligns with your strengths and experience
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-8">
        {/* Overall Score */}
        <Card className="border border-gray-100 shadow-sm mb-8">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-custom mb-2">Get Your Founder Fit Score</h2>
                <p className="text-gray-600">We'll analyze this opportunity against your professional background, technical skills, and available resources to give you a personalized assessment.</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-emerald-primary mb-2">8/10</div>
                <Badge className="bg-emerald-100 text-emerald-primary">Strong Fit</Badge>
              </div>
            </div>
            
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Assessment Progress</span>
                <span className="text-sm text-gray-600">About You</span>
              </div>
              <Progress value={85} className="h-2" />
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600 mb-2">
                Share your background, goals, and anything else you want the AI to know about you. This information helps provide better context when analyzing ideas and doing founder fit checks.
              </p>
              <p className="text-xs text-gray-500">
                This information is used as context when analyzing ideas and doing founder fit checks.
              </p>
              <div className="flex items-center gap-2 mt-3">
                <Checkbox id="update-profile" />
                <label htmlFor="update-profile" className="text-sm text-gray-600">
                  Update my default profile with this information
                </label>
              </div>
            </div>
            
            <div className="mt-6">
              <Button className="bg-teal-primary hover:bg-teal-secondary text-white">
                Upgrade to get founder fit checks →
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Quick Assessment */}
        <Card className="border border-gray-100 shadow-sm mb-8">
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold text-slate-custom mb-6">Quick Assessment</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-semibold text-emerald-primary mb-4">Best For</h3>
                <div className="space-y-3">
                  {bestFitFor.map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-emerald-primary mt-0.5" />
                      <span className="text-sm text-gray-600">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="font-semibold text-red-500 mb-4">Less Ideal For</h3>
                <div className="space-y-3">
                  {lessIdealFor.map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <X className="w-5 h-5 text-red-500 mt-0.5" />
                      <span className="text-sm text-gray-600">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Detailed Assessment */}
        <Card className="border border-gray-100 shadow-sm mb-8">
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold text-slate-custom mb-6">Detailed Founder Fit Analysis</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {founderFitData.categories.map((category, index) => (
                <Card key={index} className="border border-gray-200">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        {category.icon}
                        <h3 className="font-semibold text-slate-custom">{category.name}</h3>
                      </div>
                      <Badge 
                        variant="secondary" 
                        className={`${category.score >= 8 ? 'bg-emerald-100 text-emerald-primary' : category.score >= 6 ? 'bg-amber-100 text-amber-primary' : 'bg-red-100 text-red-500'}`}
                      >
                        {category.score}/10
                      </Badge>
                    </div>
                    
                    <div className="space-y-3">
                      <div>
                        <h4 className="text-sm font-medium text-gray-700 mb-2">Strengths</h4>
                        <ul className="space-y-1">
                          {category.strengths.map((strength, strengthIndex) => (
                            <li key={strengthIndex} className="flex items-start gap-2 text-xs text-gray-600">
                              <CheckCircle className="w-3 h-3 text-emerald-primary mt-0.5" />
                              <span>{strength}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="text-sm font-medium text-gray-700 mb-2">Areas for Development</h4>
                        <ul className="space-y-1">
                          {category.gaps.map((gap, gapIndex) => (
                            <li key={gapIndex} className="flex items-start gap-2 text-xs text-gray-600">
                              <div className="w-3 h-3 border border-amber-primary rounded-full mt-0.5" />
                              <span>{gap}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Self-Assessment Checklist */}
        <Card className="border border-gray-100 shadow-sm mb-8">
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold text-slate-custom mb-6">Self-Assessment Checklist</h2>
            <p className="text-gray-600 mb-6">Check off the areas where you have experience or confidence:</p>
            
            <div className="space-y-6">
              {assessmentQuestions.map((section, sectionIndex) => (
                <div key={sectionIndex}>
                  <h3 className="font-semibold text-slate-custom mb-3">{section.category}</h3>
                  <div className="space-y-3">
                    {section.questions.map((question, questionIndex) => (
                      <div key={questionIndex} className="flex items-start gap-3">
                        <Checkbox
                          id={`${sectionIndex}-${questionIndex}`}
                          checked={checkedItems[`${sectionIndex}-${questionIndex}`] || false}
                          onCheckedChange={(checked) => 
                            handleCheckboxChange(`${sectionIndex}-${questionIndex}`, checked as boolean)
                          }
                        />
                        <label 
                          htmlFor={`${sectionIndex}-${questionIndex}`}
                          className="text-sm text-gray-600 cursor-pointer"
                        >
                          {question}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Improvement Recommendations */}
        <Card className="border border-gray-100 shadow-sm">
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold text-slate-custom mb-6">Improvement Recommendations</h2>
            
            <div className="space-y-4">
              {improvementAreas.map((area, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-slate-custom">{area.area}</h3>
                    <div className="flex items-center gap-2">
                      <Badge 
                        variant="outline"
                        className={area.priority === 'High' ? 'border-red-500 text-red-500' : 'border-amber-500 text-amber-500'}
                      >
                        {area.priority}
                      </Badge>
                      <Badge variant="secondary">{area.timeframe}</Badge>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600">{area.description}</p>
                </div>
              ))}
            </div>
            
            <div className="mt-6 p-4 bg-amber-50 rounded-lg">
              <h4 className="font-semibold text-slate-custom mb-2">Assessment Note</h4>
              <p className="text-sm text-gray-600">
                Scored on marketplace and e-commerce experience. Click to assess your fit.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
