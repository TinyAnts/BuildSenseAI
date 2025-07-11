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
  Send,
  Download,
  ChevronRight
} from "lucide-react";
import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { UserValidation } from "@shared/schema";
import { useLocation } from "wouter";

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

// Define the card component for displaying validation results
interface ValidationCardProps {
  validation: UserValidation;
}

function ValidationCard({ validation }: ValidationCardProps) {
  const [, navigate] = useLocation();
  
  const getHookText = (validation: UserValidation) => {
    if (validation.hookType === 'arr') {
      return `💰 Build a $${validation.hookValue}M ARR business`;
    } else if (validation.hookType === 'mrr') {
      return `🚀 Generate $${validation.hookValue}K monthly recurring revenue`;
    } else if (validation.hookType === 'market') {
      return `📈 Tap into a $${validation.hookValue}M market`;
    } else if (validation.hookType === 'revenue') {
      return `💵 Create $${validation.hookValue}M annual revenue stream`;
    } else if (validation.potentialRevenue && validation.potentialRevenue > 0) {
      return `💰 $${validation.potentialRevenue}M market opportunity`;
    } else {
      return `🚀 Transform this idea into reality`;
    }
  };

  const handleClick = () => {
    navigate(`/validation/${validation.id}`);
  };

  const handleDownload = (e: React.MouseEvent) => {
    e.stopPropagation();
    // Generate PDF report
    const reportData = {
      title: validation.title,
      description: validation.description,
      overallScore: validation.overallScore,
      strengths: validation.strengths,
      concerns: validation.concerns,
      recommendations: validation.recommendations,
      marketAnalysis: validation.marketAnalysis,
      competitorAnalysis: validation.competitorAnalysis,
      createdAt: validation.createdAt
    };
    
    const dataStr = JSON.stringify(reportData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = `${validation.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_validation_report.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  return (
    <Card className="border border-gray-200 hover:shadow-lg transition-all cursor-pointer group" onClick={handleClick}>
      <CardContent className="p-4">
        <div className="space-y-3">
          {/* Hook - Catchy headline */}
          <div className="text-sm font-medium text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full inline-block">
            {getHookText(validation)}
          </div>
          
          {/* Title */}
          <h3 className="font-semibold text-slate-800 text-lg group-hover:text-teal-600 transition-colors line-clamp-2">
            {validation.title}
          </h3>
          
          {/* Brief description - truncated to force click */}
          <p className="text-gray-600 text-sm line-clamp-2">
            {validation.description}
          </p>
          
          {/* Category and metrics */}
          <div className="flex items-center justify-between">
            <Badge variant="outline" className="text-xs">
              {validation.category}
            </Badge>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span>Score: {validation.overallScore}/10</span>
              <span>•</span>
              <span>Market: ${validation.marketSize}M</span>
            </div>
          </div>
          
          {/* Actions */}
          <div className="flex items-center justify-between pt-2 border-t border-gray-100">
            <div className="text-xs text-teal-600 font-medium group-hover:text-teal-700">
              Click to view full analysis →
            </div>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={handleDownload}
              className="text-gray-500 hover:text-gray-700"
            >
              <Download className="w-4 h-4 mr-1" />
              PDF
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function IdeaAgent() {
  const [ideaText, setIdeaText] = useState("");
  const [currentValidation, setCurrentValidation] = useState<UserValidation | null>(null);
  const { user, isAuthenticated } = useAuth();
  const queryClient = useQueryClient();

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Get user's validation history
  const { data: userValidations = [], isLoading: validationsLoading } = useQuery<UserValidation[]>({
    queryKey: ['/api/user-validations'],
    enabled: isAuthenticated,
  });

  // Validation mutation
  const validationMutation = useMutation({
    mutationFn: async (ideaText: string) => {
      return await apiRequest('/api/validate-idea', {
        method: 'POST',
        body: JSON.stringify({ ideaText }),
        headers: { 'Content-Type': 'application/json' },
      });
    },
    onSuccess: (data) => {
      setCurrentValidation(data.validation);
      queryClient.invalidateQueries({ queryKey: ['/api/user-validations'] });
      setIdeaText("");
    },
    onError: (error: any) => {
      console.error('Validation error:', error);
    },
  });

  const handleAnalyze = () => {
    if (!ideaText.trim() || ideaText.length < 50) return;
    validationMutation.mutate(ideaText.trim());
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
                  disabled={ideaText.length < 50 || validationMutation.isPending || !isAuthenticated}
                  className="bg-teal-primary hover:bg-teal-secondary text-white"
                >
                  {validationMutation.isPending ? (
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
            
            {validationMutation.error && (
              <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded text-sm text-red-600">
                {validationMutation.error.message}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Current validation result */}
        {currentValidation && (
          <Card className="border border-gray-100 shadow-sm mb-8">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-slate-custom mb-2">Validation Results</h2>
                  <p className="text-gray-600">AI-powered analysis of your business idea</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-emerald-primary mb-2">{currentValidation.overallScore}/10</div>
                  <Badge className="bg-emerald-100 text-emerald-primary">
                    {currentValidation.overallScore >= 8 ? 'Strong Potential' : 
                     currentValidation.overallScore >= 6 ? 'Good Potential' : 
                     'Needs Improvement'}
                  </Badge>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <Target className="w-8 h-8 text-emerald-primary mx-auto mb-2" />
                  <h3 className="font-semibold text-slate-custom mb-1">Market Size</h3>
                  <p className="text-sm text-gray-600">${currentValidation.marketSize}M</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <TrendingUp className="w-8 h-8 text-teal-primary mx-auto mb-2" />
                  <h3 className="font-semibold text-slate-custom mb-1">Revenue Potential</h3>
                  <p className="text-sm text-gray-600">${currentValidation.potentialRevenue}M</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <Clock className="w-8 h-8 text-amber-primary mx-auto mb-2" />
                  <h3 className="font-semibold text-slate-custom mb-1">Competition</h3>
                  <p className="text-sm text-gray-600">{currentValidation.competitionLevel}/10</p>
                </div>
              </div>
              
              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h4 className="font-semibold text-slate-custom mb-2 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Strengths
                  </h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {currentValidation.strengths.map((strength, index) => (
                      <li key={index}>• {strength}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-slate-custom mb-2 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-orange-500" />
                    Concerns
                  </h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {currentValidation.concerns.map((concern, index) => (
                      <li key={index}>• {concern}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-slate-custom mb-2 flex items-center gap-2">
                    <Lightbulb className="w-4 h-4 text-blue-500" />
                    Recommendations
                  </h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {currentValidation.recommendations.map((rec, index) => (
                      <li key={index}>• {rec}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Analysis Progress */}
        {validationMutation.isPending && (
          <Card className="border border-gray-100 shadow-sm mb-8">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-slate-custom mb-4">Validation Progress</h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Brain className="w-5 h-5 text-teal-primary animate-spin" />
                    <span className="font-medium text-slate-custom">Analyzing your business idea...</span>
                  </div>
                </div>
              </div>
              
              <div className="mt-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">AI Analysis in Progress</span>
                  <span className="text-sm text-gray-600">Please wait...</span>
                </div>
                <Progress value={75} className="h-2" />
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
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-slate-custom">Recent Analyses</h3>
                <p className="text-gray-600">Your validated business ideas</p>
              </div>
              <Badge className="bg-blue-100 text-blue-primary">
                {user ? `${user.validationsUsed}/${user.validationsLimit} Used` : '0/0 Used'}
              </Badge>
            </div>
            
            {validationsLoading ? (
              <div className="space-y-4">
                <div className="border border-gray-200 rounded-lg p-4 animate-pulse">
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-2/3 mb-2"></div>
                  <div className="h-2 bg-gray-200 rounded w-1/3"></div>
                </div>
                <div className="border border-gray-200 rounded-lg p-4 animate-pulse">
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-2/3 mb-2"></div>
                  <div className="h-2 bg-gray-200 rounded w-1/3"></div>
                </div>
              </div>
            ) : userValidations.length > 0 ? (
              <div className="space-y-4">
                {userValidations.slice(0, 3).map((validation) => (
                  <ValidationCard key={validation.id} validation={validation} />
                ))}
                {userValidations.length > 3 && (
                  <div className="text-center pt-4">
                    <Button variant="outline" className="text-teal-primary border-teal-primary hover:bg-teal-50">
                      View All {userValidations.length} Validations
                    </Button>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-12 text-gray-500">
                <Brain className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                <p className="text-lg mb-2">No ideas validated yet</p>
                <p className="text-sm">Start by describing your business idea above and click "Analyze Idea"</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}