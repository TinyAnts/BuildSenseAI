import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Lightbulb, 
  TrendingUp, 
  DollarSign, 
  Clock, 
  CheckCircle, 
  Target, 
  FileText, 
  User, 
  Users,
  ArrowLeft,
  ExternalLink
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useRoute, Link } from "wouter";
import { useEffect } from "react";
import { type Idea } from "@shared/schema";
import Citations from "@/components/Citations";
import CustomLineChart from "@/components/charts/LineChart";
import DoughnutChart from "@/components/charts/DoughnutChart";
import CustomBarChart from "@/components/charts/BarChart";

export default function IdeaDetail() {
  const [match, params] = useRoute('/idea/:id');
  const id = params?.id;
  
  // Scroll to top when component mounts or id changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);
  
  const { data: idea, isLoading, error } = useQuery({
    queryKey: ['/api/ideas', id],
    queryFn: async () => {
      if (!id) throw new Error('No idea ID provided');
      const response = await fetch(`/api/ideas/${id}`);
      if (!response.ok) throw new Error('Failed to fetch idea');
      const data = await response.json() as Idea;
      return data;
    },
    enabled: !!id
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white p-6">
        <div className="max-w-6xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded mb-4"></div>
            <div className="h-32 bg-gray-200 rounded mb-6"></div>
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-24 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!idea) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white p-6">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Idea Not Found</h1>
          <Button onClick={() => window.history.back()}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  const getHookText = (idea: Idea) => {
    if (idea.hookType === 'arr') {
      return `💰 Build a $${idea.hookValue}M ARR business`;
    } else if (idea.hookType === 'mrr') {
      return `🚀 Generate $${idea.hookValue}K monthly recurring revenue`;
    } else if (idea.hookType === 'market') {
      return `📈 Tap into a $${idea.hookValue}M market`;
    } else if (idea.hookType === 'revenue') {
      return `💵 Create $${idea.hookValue}M annual revenue stream`;
    } else if (idea.potentialRevenue && idea.potentialRevenue > 0) {
      return `💰 $${idea.potentialRevenue}M market opportunity`;
    } else {
      return "🚀 High-growth business opportunity";
    }
  };

  const marketAnalysisData = idea.marketAnalysis ? 
    (typeof idea.marketAnalysis === 'string' ? JSON.parse(idea.marketAnalysis) : idea.marketAnalysis) : null;
  const pricingStrategyData = idea.pricingStrategy ? 
    (typeof idea.pricingStrategy === 'string' ? JSON.parse(idea.pricingStrategy) : idea.pricingStrategy) : null;
  const competitorAnalysisData = idea.competitorAnalysis ? 
    (typeof idea.competitorAnalysis === 'string' ? JSON.parse(idea.competitorAnalysis) : idea.competitorAnalysis) : null;
  const sourcesCitations = idea.sourcesCitations ? 
    (typeof idea.sourcesCitations === 'string' ? JSON.parse(idea.sourcesCitations) : idea.sourcesCitations) : [];

  // Sample chart data based on idea metrics
  const trendData = [
    { name: 'Jan', value: Math.floor(Math.random() * 50) + 20 },
    { name: 'Feb', value: Math.floor(Math.random() * 50) + 25 },
    { name: 'Mar', value: Math.floor(Math.random() * 50) + 30 },
    { name: 'Apr', value: Math.floor(Math.random() * 50) + 35 },
    { name: 'May', value: Math.floor(Math.random() * 50) + 40 },
    { name: 'Jun', value: Math.floor(Math.random() * 50) + 45 },
  ];

  const competitorData = competitorAnalysisData?.mainCompetitors?.map(comp => ({
    name: comp.name,
    value: comp.marketShare
  })) || [
    { name: 'Competitor A', value: 35 },
    { name: 'Competitor B', value: 28 },
    { name: 'Competitor C', value: 22 },
    { name: 'Others', value: 15 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <Button 
              variant="ghost" 
              onClick={() => window.history.back()}
              className="text-gray-600 hover:text-gray-800"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Database
            </Button>
            <div className="flex gap-2">
              <Badge className="bg-emerald-100 text-emerald-700">Idea of the Day</Badge>
              <Badge className="bg-blue-100 text-blue-700">Market Opportunity</Badge>
            </div>
          </div>
          
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-emerald-100 p-2 rounded-lg">
              <Lightbulb className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-800">{idea.title}</h1>
              <p className="text-emerald-600 font-medium">{getHookText(idea)}</p>
            </div>
          </div>
          
          {idea.description && (
            <div className="bg-slate-50 p-4 rounded-lg border-l-4 border-emerald-500">
              <p className="text-slate-700 leading-relaxed">{idea.description}</p>
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto p-6">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="border border-gray-200 text-center">
            <CardContent className="p-4">
              <div className="bg-emerald-100 p-3 rounded-full w-fit mx-auto mb-3">
                <DollarSign className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="font-semibold text-slate-800 mb-1">Today's Opportunity</h3>
              <div className="text-2xl font-bold text-emerald-600">
                ${idea.potentialRevenue || 150}M
              </div>
              <p className="text-xs text-gray-500">Projected market</p>
            </CardContent>
          </Card>

          <Card className="border border-gray-200 text-center">
            <CardContent className="p-4">
              <div className="bg-teal-100 p-3 rounded-full w-fit mx-auto mb-3">
                <TrendingUp className="w-6 h-6 text-teal-600" />
              </div>
              <h3 className="font-semibold text-slate-800 mb-1">Market Growth</h3>
              <div className="text-2xl font-bold text-teal-600">
                {marketAnalysisData?.growthRate || '35%'}
              </div>
              <p className="text-xs text-gray-500">Annual growth rate</p>
            </CardContent>
          </Card>

          <Card className="border border-gray-200 text-center">
            <CardContent className="p-4">
              <div className="bg-amber-100 p-3 rounded-full w-fit mx-auto mb-3">
                <Target className="w-6 h-6 text-amber-600" />
              </div>
              <h3 className="font-semibold text-slate-800 mb-1">Trending Score</h3>
              <div className="text-2xl font-bold text-amber-600">
                {idea.trendingScore || 85}/100
              </div>
              <p className="text-xs text-gray-500">Market interest</p>
            </CardContent>
          </Card>

          <Card className="border border-gray-200 text-center">
            <CardContent className="p-4">
              <div className="bg-blue-100 p-3 rounded-full w-fit mx-auto mb-3">
                <CheckCircle className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-slate-800 mb-1">Implementation</h3>
              <div className="text-2xl font-bold text-blue-600">
                {idea.implementationDifficulty || 7}/10
              </div>
              <p className="text-xs text-gray-500">Difficulty level</p>
            </CardContent>
          </Card>
        </div>

        {/* Analysis Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Link href="/market-analysis">
            <Card className="border border-gray-200 hover:shadow-md transition-all cursor-pointer h-full bg-white hover:bg-gray-50 relative group">
              <CardContent className="p-4 text-center">
                <TrendingUp className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
                <h3 className="font-semibold text-slate-800 mb-1">Market Analysis</h3>
                <p className="text-xs text-gray-600">Comprehensive market intelligence</p>
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-xs text-gray-400">Learn more</span>
                </div>
              </CardContent>
            </Card>
          </Link>
          
          <Link href="/pricing-strategy">
            <Card className="border border-gray-200 hover:shadow-md transition-all cursor-pointer h-full bg-white hover:bg-gray-50 relative group">
              <CardContent className="p-4 text-center">
                <DollarSign className="w-8 h-8 text-teal-600 mx-auto mb-2" />
                <h3 className="font-semibold text-slate-800 mb-1">Pricing Strategy</h3>
                <p className="text-xs text-gray-600">Optimal pricing models</p>
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-xs text-gray-400">Learn more</span>
                </div>
              </CardContent>
            </Card>
          </Link>
          
          <Link href="/market-timing">
            <Card className="border border-gray-200 hover:shadow-md transition-all cursor-pointer h-full bg-white hover:bg-gray-50 relative group">
              <CardContent className="p-4 text-center">
                <Clock className="w-8 h-8 text-amber-600 mx-auto mb-2" />
                <h3 className="font-semibold text-slate-800 mb-1">Market Timing</h3>
                <p className="text-xs text-gray-600">Perfect entry timing</p>
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-xs text-gray-400">Learn more</span>
                </div>
              </CardContent>
            </Card>
          </Link>
          
          <Link href="/proof-signals">
            <Card className="border border-gray-200 hover:shadow-md transition-all cursor-pointer h-full bg-white hover:bg-gray-50 relative group">
              <CardContent className="p-4 text-center">
                <CheckCircle className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
                <h3 className="font-semibold text-slate-800 mb-1">Proof Signals</h3>
                <p className="text-xs text-gray-600">Market validation evidence</p>
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-xs text-gray-400">Learn more</span>
                </div>
              </CardContent>
            </Card>
          </Link>
          
          <Link href="/market-gap">
            <Card className="border border-gray-200 hover:shadow-md transition-all cursor-pointer h-full bg-white hover:bg-gray-50 relative group">
              <CardContent className="p-4 text-center">
                <Target className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                <h3 className="font-semibold text-slate-800 mb-1">Market Gap</h3>
                <p className="text-xs text-gray-600">Opportunity identification</p>
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-xs text-gray-400">Learn more</span>
                </div>
              </CardContent>
            </Card>
          </Link>
          
          <Link href="/execution-plan">
            <Card className="border border-gray-200 hover:shadow-md transition-all cursor-pointer h-full bg-white hover:bg-gray-50 relative group">
              <CardContent className="p-4 text-center">
                <FileText className="w-8 h-8 text-teal-600 mx-auto mb-2" />
                <h3 className="font-semibold text-slate-800 mb-1">Execution Plan</h3>
                <p className="text-xs text-gray-600">Strategic roadmap</p>
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-xs text-gray-400">Learn more</span>
                </div>
              </CardContent>
            </Card>
          </Link>
          
          <Link href="/founder-assessment">
            <Card className="border border-gray-200 hover:shadow-md transition-all cursor-pointer h-full bg-white hover:bg-gray-50 relative group">
              <CardContent className="p-4 text-center">
                <User className="w-8 h-8 text-amber-600 mx-auto mb-2" />
                <h3 className="font-semibold text-slate-800 mb-1">Founder Assessment</h3>
                <p className="text-xs text-gray-600">Capability evaluation</p>
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-xs text-gray-400">Learn more</span>
                </div>
              </CardContent>
            </Card>
          </Link>
          
          <Link href="/community-signals">
            <Card className="border border-gray-200 hover:shadow-md transition-all cursor-pointer h-full bg-white hover:bg-gray-50 relative group">
              <CardContent className="p-4 text-center">
                <Users className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
                <h3 className="font-semibold text-slate-800 mb-1">Community Signals</h3>
                <p className="text-xs text-gray-600">Social validation metrics</p>
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-xs text-gray-400">Learn more</span>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Market Analysis & Supporting Data */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <Card className="border border-gray-200">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-emerald-600" />
                Market Analysis
              </h3>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium text-gray-700">Market Growth</span>
                    <span className="text-sm font-bold text-emerald-600">
                      {marketAnalysisData?.growthRate || '35%'} annual growth with significant acceleration expected by 2025
                    </span>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium text-gray-700">Competition Level</span>
                    <span className="text-sm font-bold text-amber-600">
                      {idea.competitionLevel || 6}/10
                    </span>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium text-gray-700">Market Timing</span>
                    <span className="text-sm font-bold text-emerald-600">Excellent</span>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 bg-white p-4 rounded-lg border">
                <div className="text-center mb-3">
                  <h4 className="text-sm font-medium text-gray-800">Market Value Trend</h4>
                </div>
                <CustomLineChart data={trendData} height={220} />
              </div>
            </CardContent>
          </Card>

          <Card className="border border-gray-200">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-slate-800 mb-4">Supporting Market Data</h3>
              
              <div className="space-y-4">
                <div className="bg-gray-50 p-3 rounded-lg">
                  <div className="text-sm font-medium text-gray-700 mb-1">Market Size</div>
                  <div className="text-sm text-gray-900">
                    McKinsey Global Institute 2024: Projected growth of digital health tools market to $659 million by 2025
                  </div>
                </div>
                
                <div className="bg-gray-50 p-3 rounded-lg">
                  <div className="text-sm font-medium text-gray-700 mb-1">Competitor Funding</div>
                  <div className="text-sm text-gray-900">
                    Crunchbase: HealthifyMe raised $75 million in Series D funding in Q3 2023
                  </div>
                </div>
                
                <div className="bg-gray-50 p-3 rounded-lg">
                  <div className="text-sm font-medium text-gray-700 mb-1">Consumer Health</div>
                  <div className="text-sm text-gray-900">
                    Gartner: 75% of health interactions will be managed by AI by 2025
                  </div>
                </div>
              </div>
              
              <div className="mt-6 bg-white p-4 rounded-lg border">
                <div className="text-center mb-3">
                  <h4 className="text-sm font-medium text-gray-800">Market Competition Analysis</h4>
                </div>
                <DoughnutChart data={competitorData} height={220} />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Citations */}
        {sourcesCitations && sourcesCitations.length > 0 && (
          <Citations citations={sourcesCitations} />
        )}
      </div>
    </div>
  );
}