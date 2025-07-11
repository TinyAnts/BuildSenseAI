import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { 
  Zap, 
  Brain, 
  Target, 
  TrendingUp, 
  Clock, 
  DollarSign, 
  Users, 
  CheckCircle,
  AlertTriangle,
  Lightbulb,
  FileText,
  Send
} from "lucide-react";
import { useState } from "react";

const validationSteps = [
  { id: 1, name: "Market Analysis", status: "completed", score: 8.7 },
  { id: 2, name: "Timing Assessment", status: "completed", score: 9.1 },
  { id: 3, name: "Competition Review", status: "completed", score: 7.8 },
  { id: 4, name: "Proof Signals", status: "completed", score: 8.2 },
  { id: 5, name: "Market Gap Analysis", status: "completed", score: 8.9 },
  { id: 6, name: "Financial Projections", status: "processing", score: null },
  { id: 7, name: "Risk Assessment", status: "pending", score: null },
  { id: 8, name: "Execution Plan", status: "pending", score: null }
];

const quickAnalysis = {
  overallScore: 8.4,
  strengths: [
    "Strong market demand for cross-platform automation",
    "AI technology maturity enables accurate pricing",
    "Clear competitive differentiation opportunity",
    "Growing resale market with $80B projection by 2029"
  ],
  concerns: [
    "High competition from established platforms",
    "API dependency risks from major marketplaces",
    "Customer acquisition costs may be significant"
  ],
  recommendations: [
    "Focus on AI-powered pricing as key differentiator",
    "Build strategic partnerships early",
    "Develop freemium model to reduce acquisition costs",
    "Target suburban/rural markets initially"
  ]
};

const exampleIdeas = [
  {
    title: "AI-Powered Meal Planning App",
    description: "Personalized meal planning with grocery integration and nutritional tracking",
    status: "analyzing",
    timeLeft: "2 min"
  },
  {
    title: "Remote Team Wellness Platform",
    description: "Mental health and productivity tools for distributed teams",
    status: "completed",
    score: 7.6
  },
  {
    title: "Sustainable Supply Chain Tracker",
    description: "ESG compliance and carbon footprint monitoring for businesses",
    status: "completed",
    score: 8.9
  }
];

export default function IdeaAgent() {
  const [ideaText, setIdeaText] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const handleAnalyze = () => {
    if (!ideaText.trim()) return;
    setIsAnalyzing(true);
    // Simulate analysis
    setTimeout(() => {
      setIsAnalyzing(false);
      setShowResults(true);
    }, 3000);
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="gradient-bg text-white p-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold">Idea Agent</h1>
              <p className="text-emerald-100 text-lg">
                AI-powered business idea validation and analysis
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-8">
        {/* Idea Input Section */}
        <Card className="border border-gray-100 shadow-sm mb-8">
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold text-slate-custom mb-4">Validate Your Business Idea</h2>
            <p className="text-gray-600 mb-6">
              Describe your business idea and get comprehensive AI-powered analysis including market timing, 
              competition assessment, and strategic recommendations.
            </p>
            
            <div className="space-y-4">
              <Textarea
                placeholder="Describe your business idea in detail. Include the problem you're solving, your proposed solution, target market, and any unique features or advantages..."
                value={ideaText}
                onChange={(e) => setIdeaText(e.target.value)}
                className="min-h-32 resize-none"
              />
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <span className="text-sm text-gray-500">
                    {ideaText.length}/2000 characters
                  </span>
                  {ideaText.length > 50 && (
                    <Badge className="bg-emerald-100 text-emerald-primary">
                      Ready for analysis
                    </Badge>
                  )}
                </div>
                
                <Button 
                  onClick={handleAnalyze}
                  disabled={ideaText.length < 50 || isAnalyzing}
                  className="bg-teal-primary hover:bg-teal-secondary text-white"
                >
                  {isAnalyzing ? (
                    <>
                      <Brain className="w-4 h-4 mr-2 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Analyze Idea
                    </>
                  )}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Analysis Progress */}
        {(isAnalyzing || showResults) && (
          <Card className="border border-gray-100 shadow-sm mb-8">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-slate-custom mb-4">Validation Progress</h3>
              
              <div className="space-y-4">
                {validationSteps.map((step) => (
                  <div key={step.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      {step.status === 'completed' ? (
                        <CheckCircle className="w-5 h-5 text-emerald-primary" />
                      ) : step.status === 'processing' ? (
                        <Brain className="w-5 h-5 text-teal-primary animate-spin" />
                      ) : (
                        <Clock className="w-5 h-5 text-gray-400" />
                      )}
                      <span className="font-medium text-slate-custom">{step.name}</span>
                    </div>
                    
                    {step.score && (
                      <Badge className="bg-emerald-100 text-emerald-primary">
                        {step.score}/10
                      </Badge>
                    )}
                  </div>
                ))}
              </div>
              
              <div className="mt-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Overall Progress</span>
                  <span className="text-sm text-gray-600">
                    {isAnalyzing ? '62%' : '100%'} Complete
                  </span>
                </div>
                <Progress value={isAnalyzing ? 62 : 100} className="h-2" />
              </div>
            </CardContent>
          </Card>
        )}

        {/* Results Section */}
        {showResults && (
          <>
            {/* Overall Score */}
            <Card className="border border-gray-100 shadow-sm mb-8">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-custom mb-2">Validation Results</h2>
                    <p className="text-gray-600">Comprehensive analysis of your business idea</p>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-emerald-primary mb-2">{quickAnalysis.overallScore}/10</div>
                    <Badge className="bg-emerald-100 text-emerald-primary">Strong Potential</Badge>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <Target className="w-8 h-8 text-emerald-primary mx-auto mb-2" />
                    <h3 className="font-semibold text-slate-custom mb-1">Market Fit</h3>
                    <p className="text-sm text-gray-600">Strong demand signals</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <TrendingUp className="w-8 h-8 text-teal-primary mx-auto mb-2" />
                    <h3 className="font-semibold text-slate-custom mb-1">Growth Potential</h3>
                    <p className="text-sm text-gray-600">High scalability</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <Clock className="w-8 h-8 text-amber-primary mx-auto mb-2" />
                    <h3 className="font-semibold text-slate-custom mb-1">Market Timing</h3>
                    <p className="text-sm text-gray-600">Optimal entry window</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Detailed Analysis */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              {/* Strengths */}
              <Card className="border border-gray-100 shadow-sm">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-slate-custom mb-4 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-emerald-primary" />
                    Key Strengths
                  </h3>
                  <div className="space-y-3">
                    {quickAnalysis.strengths.map((strength, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 bg-emerald-50 rounded-lg">
                        <TrendingUp className="w-4 h-4 text-emerald-primary mt-0.5" />
                        <span className="text-sm text-gray-700">{strength}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Concerns */}
              <Card className="border border-gray-100 shadow-sm">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-slate-custom mb-4 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-amber-primary" />
                    Areas of Concern
                  </h3>
                  <div className="space-y-3">
                    {quickAnalysis.concerns.map((concern, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 bg-amber-50 rounded-lg">
                        <AlertTriangle className="w-4 h-4 text-amber-primary mt-0.5" />
                        <span className="text-sm text-gray-700">{concern}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recommendations */}
            <Card className="border border-gray-100 shadow-sm mb-8">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-slate-custom mb-4 flex items-center gap-2">
                  <Lightbulb className="w-6 h-6 text-amber-primary" />
                  Strategic Recommendations
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {quickAnalysis.recommendations.map((recommendation, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-teal-primary rounded-full flex items-center justify-center text-white font-bold text-sm">
                          {index + 1}
                        </div>
                        <span className="text-sm text-gray-700">{recommendation}</span>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 flex gap-4">
                  <Button className="bg-teal-primary hover:bg-teal-secondary text-white">
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Full Report
                  </Button>
                  <Button variant="outline" className="text-teal-primary border-teal-primary hover:bg-teal-50">
                    Save Analysis
                  </Button>
                </div>
              </CardContent>
            </Card>
          </>
        )}

        {/* Recent Analyses */}
        <Card className="border border-gray-100 shadow-sm">
          <CardContent className="p-6">
            <h3 className="text-xl font-bold text-slate-custom mb-4">Recent Analyses</h3>
            
            <div className="space-y-4">
              {exampleIdeas.map((idea, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-semibold text-slate-custom">{idea.title}</h4>
                      <p className="text-sm text-gray-600">{idea.description}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {idea.status === 'analyzing' ? (
                        <>
                          <Brain className="w-4 h-4 text-teal-primary animate-spin" />
                          <span className="text-sm text-gray-500">{idea.timeLeft}</span>
                        </>
                      ) : (
                        <Badge className="bg-emerald-100 text-emerald-primary">
                          {idea.score}/10
                        </Badge>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex justify-end">
                    <Button variant="ghost" size="sm" className="text-teal-primary hover:text-teal-secondary">
                      {idea.status === 'analyzing' ? 'View Progress' : 'View Results'}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}