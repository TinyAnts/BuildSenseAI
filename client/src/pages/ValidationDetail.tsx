import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  ArrowLeft,
  Target,
  TrendingUp,
  Clock,
  DollarSign,
  Users,
  CheckCircle,
  AlertTriangle,
  Lightbulb,
  Download,
  ExternalLink,
  BarChart3,
  PieChart,
  Star
} from "lucide-react";
import { useEffect } from "react";
import { useParams, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { UserValidation } from "@shared/schema";
import Citations from "@/components/Citations";

export default function ValidationDetail() {
  const { id } = useParams<{ id: string }>();
  const [, navigate] = useLocation();
  const validationId = parseInt(id || "0");

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Get specific validation
  const { data: validation, isLoading, error } = useQuery<UserValidation>({
    queryKey: ['/api/user-validations', validationId],
    enabled: !!validationId,
  });

  const handleDownload = () => {
    if (!validation) return;
    
    const reportData = {
      title: validation.title,
      description: validation.description,
      overallScore: validation.overallScore,
      strengths: validation.strengths,
      concerns: validation.concerns,
      recommendations: validation.recommendations,
      marketAnalysis: validation.marketAnalysis,
      competitorAnalysis: validation.competitorAnalysis,
      pricingStrategy: validation.pricingStrategy,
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

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-6xl mx-auto p-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
            <div className="h-6 bg-gray-200 rounded w-1/3 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="h-32 bg-gray-200 rounded"></div>
              <div className="h-32 bg-gray-200 rounded"></div>
              <div className="h-32 bg-gray-200 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !validation) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-6xl mx-auto p-8">
          <div className="text-center py-12">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Validation Not Found</h1>
            <p className="text-gray-600 mb-8">The validation you're looking for doesn't exist or you don't have access to it.</p>
            <Button onClick={() => navigate('/idea-agent')} className="bg-teal-600 hover:bg-teal-700">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Should I build this app?
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto p-8">
        {/* Header */}
        <div className="mb-8">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/idea-agent')}
            className="mb-4 text-teal-600 hover:text-teal-700"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Should I build this app?
          </Button>
          
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{validation.title}</h1>
              <div className="flex items-center gap-4">
                <Badge variant="outline">{validation.category}</Badge>
                <span className="text-sm text-gray-500">
                  Validated on {new Date(validation.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-center">
                <div className="text-4xl font-bold text-emerald-600 mb-1">{validation.overallScore}/10</div>
                <Badge className="bg-emerald-100 text-emerald-600">
                  {validation.overallScore >= 8 ? 'Strong' : 
                   validation.overallScore >= 6 ? 'Good' : 
                   'Needs Work'}
                </Badge>
              </div>
              <Button onClick={handleDownload} className="bg-teal-600 hover:bg-teal-700">
                <Download className="w-4 h-4 mr-2" />
                Download Report
              </Button>
            </div>
          </div>
        </div>

        {/* Overview */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold mb-4">Business Idea Overview</h2>
            <p className="text-gray-700 leading-relaxed">{validation.description}</p>
          </CardContent>
        </Card>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6 text-center">
              <Target className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
              <h3 className="font-semibold text-gray-900 mb-1">Market Size</h3>
              <p className="text-2xl font-bold text-emerald-600">${validation.marketSize}M</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <DollarSign className="w-8 h-8 text-teal-600 mx-auto mb-2" />
              <h3 className="font-semibold text-gray-900 mb-1">Revenue Potential</h3>
              <p className="text-2xl font-bold text-teal-600">${validation.potentialRevenue}M</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Users className="w-8 h-8 text-orange-600 mx-auto mb-2" />
              <h3 className="font-semibold text-gray-900 mb-1">Competition</h3>
              <p className="text-2xl font-bold text-orange-600">{validation.competitionLevel}/10</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <BarChart3 className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <h3 className="font-semibold text-gray-900 mb-1">Trending Score</h3>
              <p className="text-2xl font-bold text-purple-600">{validation.trendingScore}/100</p>
            </CardContent>
          </Card>
        </div>

        {/* Analysis Sections */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Strengths */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                Key Strengths
              </h3>
              <div className="space-y-3">
                {validation.strengths.map((strength, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <Star className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-700">{strength}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Concerns */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-orange-500" />
                Areas of Concern
              </h3>
              <div className="space-y-3">
                {validation.concerns.map((concern, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-700">{concern}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recommendations */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-blue-500" />
                Recommendations
              </h3>
              <div className="space-y-3">
                {validation.recommendations.map((rec, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5 flex-shrink-0">
                      {index + 1}
                    </div>
                    <span className="text-sm text-gray-700">{rec}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Market Analysis */}
        {validation.marketAnalysis && (
          <Card className="mb-8">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-teal-600" />
                Market Analysis
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2">Market Size & Growth</h4>
                  <p className="text-sm text-gray-700 mb-3">{validation.marketAnalysis.marketSizeData}</p>
                  <div className="bg-gray-50 p-3 rounded">
                    <span className="text-sm font-medium">Growth Rate: </span>
                    <span className="text-sm text-gray-700">{validation.marketAnalysis.growthRate}</span>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Target Market</h4>
                  <p className="text-sm text-gray-700 mb-3">{validation.marketAnalysis.targetMarket}</p>
                  <div className="bg-gray-50 p-3 rounded">
                    <span className="text-sm font-medium">Key Trends:</span>
                    <ul className="text-sm text-gray-700 mt-1 space-y-1">
                      {validation.marketAnalysis.keyTrends.map((trend, index) => (
                        <li key={index}>• {trend}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Competitor Analysis */}
        {validation.competitorAnalysis && (
          <Card className="mb-8">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <PieChart className="w-6 h-6 text-purple-600" />
                Competitive Landscape
              </h3>
              <div className="mb-6">
                <h4 className="font-semibold mb-2">Competitive Advantage</h4>
                <p className="text-sm text-gray-700 bg-green-50 p-3 rounded border-l-4 border-green-500">
                  {validation.competitorAnalysis.competitiveAdvantage}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {validation.competitorAnalysis.mainCompetitors.map((competitor, index) => (
                  <div key={index} className="border rounded p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h5 className="font-semibold">{competitor.name}</h5>
                      <Badge variant="outline">{competitor.marketShare}% share</Badge>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                      <div>
                        <span className="text-green-600 font-medium">Strengths:</span>
                        <ul className="text-gray-700 mt-1 space-y-1">
                          {competitor.strengths.map((strength, idx) => (
                            <li key={idx}>• {strength}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <span className="text-orange-600 font-medium">Weaknesses:</span>
                        <ul className="text-gray-700 mt-1 space-y-1">
                          {competitor.weaknesses.map((weakness, idx) => (
                            <li key={idx}>• {weakness}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Pricing Strategy */}
        {validation.pricingStrategy && (
          <Card className="mb-8">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <DollarSign className="w-6 h-6 text-green-600" />
                Pricing Strategy
              </h3>
              <div className="mb-6">
                <h4 className="font-semibold mb-2">Revenue Model</h4>
                <p className="text-sm text-gray-700">{validation.pricingStrategy.model}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3">Pricing Tiers</h4>
                  <div className="space-y-3">
                    {validation.pricingStrategy.tiers.map((tier, index) => (
                      <div key={index} className="border rounded p-3">
                        <div className="flex items-center justify-between mb-2">
                          <h5 className="font-medium">{tier.name}</h5>
                          <span className="text-lg font-bold text-teal-600">${tier.price}</span>
                        </div>
                        <ul className="text-sm text-gray-700 space-y-1">
                          {tier.features.map((feature, idx) => (
                            <li key={idx}>• {feature}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">Competitor Pricing</h4>
                  <div className="space-y-2">
                    {validation.pricingStrategy.competitorComparison.map((comp, index) => (
                      <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                        <span className="text-sm">{comp.name}</span>
                        <span className="text-sm font-medium">${comp.price}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Citations */}
        {validation.sourcesCitations && validation.sourcesCitations.length > 0 && (
          <Citations citations={validation.sourcesCitations} />
        )}
      </div>
    </div>
  );
}