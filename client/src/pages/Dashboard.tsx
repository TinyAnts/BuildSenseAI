import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import MetricCard from "@/components/MetricCard";
import CategoryCard from "@/components/CategoryCard";
import CustomLineChart from "@/components/charts/LineChart";
import DoughnutChart from "@/components/charts/DoughnutChart";
import CustomBarChart from "@/components/charts/BarChart";
import TrendChart from "@/components/charts/TrendChart";
import { 
  Lightbulb, 
  Zap, 
  Target, 
  Users, 
  ChevronRight,
  TrendingUp,
  DollarSign,
  Clock,
  CheckCircle,
  FileText,
  User,
  ArrowUpRight
} from "lucide-react";
import { dashboardMetrics, categoryChartData, trendChartData } from "@/lib/chartData";
import Citations from "@/components/Citations";
import { useQuery } from "@tanstack/react-query";
import { type Idea } from "@shared/schema";

interface IdeaCardProps {
  idea: Idea;
}

function IdeaCard({ idea }: IdeaCardProps) {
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
      return `🚀 Transform this idea into reality`;
    }
  };

  return (
    <Card className="border border-gray-200 hover:shadow-lg transition-all cursor-pointer group">
      <CardContent className="p-4">
        <div className="space-y-3">
          {/* Hook - Catchy headline */}
          <div className="text-sm font-medium text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full inline-block">
            {getHookText(idea)}
          </div>
          
          {/* Title */}
          <h3 className="font-semibold text-slate-800 text-lg group-hover:text-teal-600 transition-colors line-clamp-2">
            {idea.title}
          </h3>
          
          {/* Brief description - truncated to force click */}
          <p className="text-gray-600 text-sm line-clamp-2">
            {idea.description}
          </p>
          
          {/* Category and metrics */}
          <div className="flex items-center justify-between">
            <Badge variant="outline" className="text-xs">
              {idea.category}
            </Badge>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span>Market: ${idea.marketSize}M</span>
              <span>•</span>
              <span>Trending: {idea.trendingScore}/100</span>
            </div>
          </div>
          
          {/* Click to read more */}
          <div className="text-xs text-teal-600 font-medium group-hover:text-teal-700">
            Click to read full analysis →
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function IdeaCards() {
  const { data: ideas = [], isLoading } = useQuery<Idea[]>({
    queryKey: ['/api/ideas'],
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="animate-pulse">
            <Card className="border border-gray-200">
              <CardContent className="p-4">
                <div className="space-y-3">
                  <div className="h-6 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-200 rounded w-full"></div>
                  <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                </div>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    );
  }

  const recentIdeas = ideas.slice(0, 6);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {recentIdeas.map((idea) => (
        <a key={idea.id} href="/idea-database" className="block">
          <IdeaCard idea={idea} />
        </a>
      ))}
    </div>
  );
}

export default function Dashboard() {
  const { data: ideaOfTheDay, isLoading: ideaLoading } = useQuery({
    queryKey: ['/api/idea-of-the-day'],
    queryFn: async () => {
      const response = await fetch('/api/idea-of-the-day');
      if (!response.ok) {
        // If no idea exists, try to initialize one
        const initResponse = await fetch('/api/initialize-daily-idea', { method: 'POST' });
        if (initResponse.ok) {
          const result = await initResponse.json();
          return result.idea;
        }
        throw new Error('Failed to get idea of the day');
      }
      return response.json();
    },
  });

  const marketTrendsData = [
    { name: 'Jan', value: 197 },
    { name: 'Feb', value: 215 },
    { name: 'Mar', value: 238 },
    { name: 'Apr', value: 265 },
    { name: 'May', value: 295 },
    { name: 'Jun', value: 325 },
  ];

  const categoriesData = [
    { name: 'SaaS', value: 278 },
    { name: 'E-commerce', value: 197 },
    { name: 'HealthTech', value: 203 },
    { name: 'FinTech', value: 89 },
    { name: 'EdTech', value: 134 },
  ];

  const ecommerceData = [
    { name: 'Q1', value: 12 },
    { name: 'Q2', value: 19 },
    { name: 'Q3', value: 8 },
    { name: 'Q4', value: 15 },
    { name: 'Q1 24', value: 22 },
  ];

  const healthData = [
    { name: 'Q1', value: 18 },
    { name: 'Q2', value: 25 },
    { name: 'Q3', value: 14 },
    { name: 'Q4', value: 28 },
    { name: 'Q1 24', value: 35 },
  ];

  const aiTrendData = [
    { name: 'Jan', value: 26 },
    { name: 'Feb', value: 28 },
    { name: 'Mar', value: 30 },
    { name: 'Apr', value: 33 },
    { name: 'May', value: 37 },
  ];

  return (
    <div className="min-h-screen">
      {/* Header Section */}
      <div className="gradient-bg text-white p-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Somebody build this app!</h1>
          <p className="text-emerald-100 text-lg max-w-3xl">
            {ideaLoading ? 'Loading today\'s opportunity...' : (
              ideaOfTheDay ? (
                ideaOfTheDay.hookType === 'arr' ? 
                  `💰 Build a $${ideaOfTheDay.hookValue}M ARR business with this opportunity` :
                  ideaOfTheDay.hookType === 'mrr' ? 
                    `🚀 Generate $${ideaOfTheDay.hookValue}K monthly recurring revenue` :
                    ideaOfTheDay.hookType === 'market' ? 
                      `📈 Tap into a $${ideaOfTheDay.hookValue}M market waiting to be disrupted` :
                      ideaOfTheDay.hookType === 'revenue' ? 
                        `💵 Create a revenue stream worth $${ideaOfTheDay.hookValue}M annually` :
                        ideaOfTheDay.potentialRevenue && ideaOfTheDay.potentialRevenue > 0 ? 
                          `💰 $${ideaOfTheDay.potentialRevenue}M market opportunity waiting to be captured` :
                          ideaOfTheDay.marketSize && ideaOfTheDay.marketSize > 0 ? 
                            `🚀 Tap into a $${ideaOfTheDay.marketSize}M market with this breakthrough idea` :
                            'Transform your next big idea into reality'
              ) : 'Transform your next big idea into reality'
            )}
          </p>
        </div>
      </div>

      {/* Detailed Idea Description */}
      <div className="max-w-6xl mx-auto p-8">
        <Card className="border border-emerald-200 shadow-sm mb-8 bg-gradient-to-r from-emerald-50 to-teal-50">
          <CardContent className="p-8">
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center">
                <Lightbulb className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <Badge className="bg-emerald-600 text-white px-3 py-1 text-sm font-medium">
                    Idea of the Day
                  </Badge>
                  <Badge className="bg-blue-600 text-white px-3 py-1 text-sm font-medium">
                    Market Opportunity
                  </Badge>
                </div>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">
                  {ideaLoading ? 'Loading...' : (ideaOfTheDay?.title || 'AI-Powered Automatic Resale Platform')}
                </h2>
                <div className="prose prose-gray max-w-none">
                  <div className="text-gray-800 text-lg leading-relaxed mb-6">
                    {ideaLoading ? 'Loading idea details...' : (
                      ideaOfTheDay?.description ? (
                        ideaOfTheDay.description.split('\n\n').map((paragraph, index) => (
                          <p key={index} className={`mb-4 ${index === 0 ? 'font-semibold text-emerald-800' : ''}`}>
                            {paragraph}
                          </p>
                        ))
                      ) : (
                        <div>
                          <p className="font-semibold text-emerald-800 mb-4">
                            The $80 billion resale market is experiencing rapid growth, creating significant opportunities for automation platforms.
                          </p>
                          <p className="mb-4">
                            A revolutionary platform that leverages artificial intelligence to automatically list, price, and sell your unused items across multiple online marketplaces. The system uses computer vision to identify products, AI algorithms to determine optimal pricing, and automated posting to maximize your selling potential.
                          </p>
                          <p className="mb-4">
                            With Poshmark's IPO at $3.5B and ThredUp raising $168M, the market is validated and growing. There's strong demand for comprehensive automation solutions that can streamline the selling process.
                          </p>
                        </div>
                      )
                    )}
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="bg-white p-4 rounded-lg border border-emerald-200">
                      <h4 className="font-semibold text-emerald-800 mb-2">Market Size</h4>
                      <p className="text-2xl font-bold text-emerald-600">
                        ${ideaOfTheDay?.marketSize || 367}M
                      </p>
                      <p className="text-sm text-gray-600">Total addressable market</p>
                    </div>
                    <div className="bg-white p-4 rounded-lg border border-teal-200">
                      <h4 className="font-semibold text-teal-800 mb-2">Revenue Potential</h4>
                      <p className="text-2xl font-bold text-teal-600">
                        ${ideaOfTheDay?.potentialRevenue || 75}M
                      </p>
                      <p className="text-sm text-gray-600">Annual opportunity</p>
                    </div>
                    <div className="bg-white p-4 rounded-lg border border-blue-200">
                      <h4 className="font-semibold text-blue-800 mb-2">Trending Score</h4>
                      <p className="text-2xl font-bold text-blue-600">
                        {ideaOfTheDay?.trendingScore || 85}/100
                      </p>
                      <p className="text-sm text-gray-600">Market momentum</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div className="bg-white p-6 rounded-lg border border-gray-200">
                      <h4 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-emerald-600" />
                        Market Analysis
                      </h4>
                      <div className="space-y-3 text-sm">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Market Growth</span>
                          <span className="font-semibold text-emerald-600">
                            {ideaOfTheDay?.marketAnalysis?.growthRate || '23% CAGR'}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Competition Level</span>
                          <span className="font-semibold text-slate-600">
                            {ideaOfTheDay?.competitionLevel || 0}/10
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Implementation</span>
                          <span className="font-semibold text-amber-600">
                            {ideaOfTheDay?.implementationDifficulty || 0}/10
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-emerald-100 to-teal-100 p-6 rounded-lg border border-emerald-200">
                      <h4 className="font-semibold text-emerald-800 mb-2 flex items-center gap-2">
                        <Clock className="w-5 h-5" />
                        Market Timing
                      </h4>
                      <p className="text-emerald-700 text-sm">
                        Strong market momentum with increasing consumer adoption of secondhand shopping. Early automation solutions have competitive advantages in this growing market.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-lg border border-gray-200">
                    <h4 className="font-semibold text-slate-800 mb-3">Supporting Market Data:</h4>
                    <div className="space-y-3 text-sm">
                      {ideaOfTheDay?.sourcesCitations?.map((citation, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <Badge variant="outline" className="text-xs">{citation.label}</Badge>
                          <div>
                            <p className="font-medium text-slate-700">{citation.source}</p>
                            <p className="text-gray-600">{citation.description}</p>
                          </div>
                        </div>
                      )) || (
                        <div className="space-y-3">
                          <div className="flex items-start gap-3">
                            <Badge variant="outline" className="text-xs">Market Research</Badge>
                            <div>
                              <p className="font-medium text-slate-700">ThredUp 2025 Resale Report</p>
                              <p className="text-gray-600">Global secondhand market: $367 billion by 2029, online resale growing 23% annually</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <Badge variant="outline" className="text-xs">Industry Analysis</Badge>
                            <div>
                              <p className="font-medium text-slate-700">McKinsey Global Institute</p>
                              <p className="text-gray-600">Resale platforms show strong growth potential with automation being a key differentiator</p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto p-8">
        
        {/* Navigation Cards for App Analysis */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <a href="/market-analysis" className="block">
            <Card className="border border-gray-200 hover:shadow-md transition-shadow cursor-pointer h-full">
              <CardContent className="p-4 text-center">
                <TrendingUp className="w-8 h-8 text-emerald-primary mx-auto mb-2" />
                <h3 className="font-semibold text-slate-custom mb-1">Market Analysis</h3>
                <p className="text-xs text-gray-600">Comprehensive market intelligence</p>
              </CardContent>
            </Card>
          </a>
          
          <a href="/pricing-strategy" className="block">
            <Card className="border border-gray-200 hover:shadow-md transition-shadow cursor-pointer h-full">
              <CardContent className="p-4 text-center">
                <DollarSign className="w-8 h-8 text-teal-primary mx-auto mb-2" />
                <h3 className="font-semibold text-slate-custom mb-1">Pricing Strategy</h3>
                <p className="text-xs text-gray-600">Optimal pricing models</p>
              </CardContent>
            </Card>
          </a>
          
          <a href="/market-timing" className="block">
            <Card className="border border-gray-200 hover:shadow-md transition-shadow cursor-pointer h-full">
              <CardContent className="p-4 text-center">
                <Clock className="w-8 h-8 text-amber-primary mx-auto mb-2" />
                <h3 className="font-semibold text-slate-custom mb-1">Market Timing</h3>
                <p className="text-xs text-gray-600">Perfect entry timing</p>
              </CardContent>
            </Card>
          </a>
          
          <a href="/proof-signals" className="block">
            <Card className="border border-gray-200 hover:shadow-md transition-shadow cursor-pointer h-full">
              <CardContent className="p-4 text-center">
                <CheckCircle className="w-8 h-8 text-emerald-primary mx-auto mb-2" />
                <h3 className="font-semibold text-slate-custom mb-1">Proof Signals</h3>
                <p className="text-xs text-gray-600">Market validation evidence</p>
              </CardContent>
            </Card>
          </a>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <a href="/market-gap" className="block">
            <Card className="border border-gray-200 hover:shadow-md transition-shadow cursor-pointer h-full">
              <CardContent className="p-4 text-center">
                <Target className="w-8 h-8 text-copper-primary mx-auto mb-2" />
                <h3 className="font-semibold text-slate-custom mb-1">Market Gap</h3>
                <p className="text-xs text-gray-600">Opportunity identification</p>
              </CardContent>
            </Card>
          </a>
          
          <a href="/execution-plan" className="block">
            <Card className="border border-gray-200 hover:shadow-md transition-shadow cursor-pointer h-full">
              <CardContent className="p-4 text-center">
                <FileText className="w-8 h-8 text-teal-primary mx-auto mb-2" />
                <h3 className="font-semibold text-slate-custom mb-1">Execution Plan</h3>
                <p className="text-xs text-gray-600">Strategic roadmap</p>
              </CardContent>
            </Card>
          </a>
          
          <a href="/founder-assessment" className="block">
            <Card className="border border-gray-200 hover:shadow-md transition-shadow cursor-pointer h-full">
              <CardContent className="p-4 text-center">
                <User className="w-8 h-8 text-amber-primary mx-auto mb-2" />
                <h3 className="font-semibold text-slate-custom mb-1">Founder Assessment</h3>
                <p className="text-xs text-gray-600">Capability evaluation</p>
              </CardContent>
            </Card>
          </a>
          
          <a href="/community-signals" className="block">
            <Card className="border border-gray-200 hover:shadow-md transition-shadow cursor-pointer h-full">
              <CardContent className="p-4 text-center">
                <Users className="w-8 h-8 text-emerald-primary mx-auto mb-2" />
                <h3 className="font-semibold text-slate-custom mb-1">Community Signals</h3>
                <p className="text-xs text-gray-600">Social validation metrics</p>
              </CardContent>
            </Card>
          </a>
        </div>

        {/* Real-time Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border border-gray-100 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Today's Opportunity</p>
                  <p className="text-2xl font-bold text-emerald-600">
                    {ideaLoading ? '...' : (
                      ideaOfTheDay?.hookType === 'arr' ? `$${ideaOfTheDay?.hookValue}M ARR` :
                      ideaOfTheDay?.hookType === 'mrr' ? `$${ideaOfTheDay?.hookValue}K MRR` :
                      ideaOfTheDay?.hookType === 'market' ? `$${ideaOfTheDay?.hookValue}M Market` :
                      ideaOfTheDay?.hookType === 'revenue' ? `$${ideaOfTheDay?.hookValue}M Revenue` :
                      'New Idea'
                    )}
                  </p>
                  <p className="text-xs text-emerald-600 mt-1">AI-generated today</p>
                </div>
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                  <Lightbulb className="w-6 h-6 text-emerald-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border border-gray-100 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Market Size</p>
                  <p className="text-2xl font-bold text-teal-600">
                    {ideaLoading ? '...' : `$${ideaOfTheDay?.marketSize || 0}M`}
                  </p>
                  <p className="text-xs text-teal-600 mt-1">Target addressable market</p>
                </div>
                <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
                  <Target className="w-6 h-6 text-teal-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border border-gray-100 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Trending Score</p>
                  <p className="text-2xl font-bold text-amber-600">
                    {ideaLoading ? '...' : `${ideaOfTheDay?.trendingScore || 0}/100`}
                  </p>
                  <p className="text-xs text-amber-600 mt-1">Market momentum</p>
                </div>
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-amber-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border border-gray-100 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Implementation</p>
                  <p className="text-2xl font-bold text-copper-600">
                    {ideaLoading ? '...' : `${ideaOfTheDay?.implementationDifficulty || 0}/10`}
                  </p>
                  <p className="text-xs text-copper-600 mt-1">Difficulty level</p>
                </div>
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <Zap className="w-6 h-6 text-copper-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>



        {/* Trending Topics Section */}
        <Card className="border border-gray-100 shadow-sm mb-8">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-slate-custom">🔥 Trending Now</h2>
              <a href="/trends">
                <Button variant="ghost" className="text-teal-primary hover:text-teal-secondary">
                  View All Trends
                </Button>
              </a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="border border-gray-200 hover:shadow-lg transition-all cursor-pointer group" onClick={() => window.location.href = '/trends'}>
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">🤖</span>
                        <h3 className="font-semibold text-slate-800 group-hover:text-teal-600 transition-colors text-sm">
                          AI Learning
                        </h3>
                      </div>
                      <Badge className="bg-emerald-100 text-emerald-600 text-xs">+481%</Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-teal-600">95.5</span>
                      <span className="text-xs text-gray-500">trending score</span>
                    </div>
                    <div className="bg-gray-50 p-2 rounded">
                      <p className="text-xs text-gray-700 font-medium">
                        AI is revolutionizing education with personalized learning paths
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                      <span className="text-xs text-gray-500">Click to explore trends</span>
                      <ArrowUpRight className="w-3 h-3 text-gray-400 group-hover:text-teal-600 transition-colors" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border border-gray-200 hover:shadow-lg transition-all cursor-pointer group" onClick={() => window.location.href = '/trends'}>
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">💼</span>
                        <h3 className="font-semibold text-slate-800 group-hover:text-teal-600 transition-colors text-sm">
                          AI Consulting Firms
                        </h3>
                      </div>
                      <Badge className="bg-emerald-100 text-emerald-600 text-xs">+1862%</Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-teal-600">87.2</span>
                      <span className="text-xs text-gray-500">trending score</span>
                    </div>
                    <div className="bg-gray-50 p-2 rounded">
                      <p className="text-xs text-gray-700 font-medium">
                        Businesses are desperately seeking AI transformation guidance
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                      <span className="text-xs text-gray-500">Click to explore trends</span>
                      <ArrowUpRight className="w-3 h-3 text-gray-400 group-hover:text-teal-600 transition-colors" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border border-gray-200 hover:shadow-lg transition-all cursor-pointer group" onClick={() => window.location.href = '/trends'}>
                <CardContent className="p-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">🏠</span>
                        <h3 className="font-semibold text-slate-800 group-hover:text-teal-600 transition-colors text-sm">
                          Housing For Low Income
                        </h3>
                      </div>
                      <Badge className="bg-emerald-100 text-emerald-600 text-xs">+342%</Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-teal-600">91.7</span>
                      <span className="text-xs text-gray-500">trending score</span>
                    </div>
                    <div className="bg-gray-50 p-2 rounded">
                      <p className="text-xs text-gray-700 font-medium">
                        Affordable housing solutions are desperately needed
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                      <span className="text-xs text-gray-500">Click to explore trends</span>
                      <ArrowUpRight className="w-3 h-3 text-gray-400 group-hover:text-teal-600 transition-colors" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>

        {/* Idea Database Section */}
        <Card className="border border-gray-100 shadow-sm mb-8">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-slate-custom">The Idea Database</h3>
              <Button className="bg-teal-primary hover:bg-teal-secondary text-white">
                <a href="/idea-database" className="text-white">Explore Database</a>
              </Button>
            </div>
            <p className="text-gray-600 mb-8">Dive into our extensive collection of AI-analyzed business ideas.</p>
            
            <IdeaCards />
          </CardContent>
        </Card>

        {/* Trends Section */}
        <Card className="border border-gray-100 shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-slate-custom">Market Trends</h3>
              <Button className="bg-teal-primary hover:bg-teal-secondary text-white" onClick={() => window.location.href = '/trends'}>
                View Trends
              </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="border border-gray-200 hover:shadow-lg transition-all cursor-pointer group" onClick={() => window.location.href = '/trends'}>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">🌍</span>
                        <h3 className="font-semibold text-slate-800 group-hover:text-teal-600 transition-colors">
                          Climate Tech
                        </h3>
                      </div>
                      <div className="flex items-center gap-1">
                        <Badge 
                          variant="secondary" 
                          className="bg-emerald-100 text-emerald-600 font-medium"
                        >
                          +423%
                        </Badge>
                        <ArrowUpRight className="w-4 h-4 text-emerald-600" />
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-teal-600">88.2</span>
                      <div className="flex items-center gap-1 text-sm text-gray-500">
                        <TrendingUp className="w-4 h-4" />
                        <span>trending score</span>
                      </div>
                    </div>
                    
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-sm text-gray-700 font-medium">
                        Build carbon tracking solutions for $2.1B market
                      </p>
                    </div>
                    
                    <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                      <span className="text-xs text-gray-500">Click for detailed analysis</span>
                      <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-teal-600 transition-colors" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border border-gray-200 hover:shadow-lg transition-all cursor-pointer group" onClick={() => window.location.href = '/trends'}>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">🏢</span>
                        <h3 className="font-semibold text-slate-800 group-hover:text-teal-600 transition-colors">
                          Virtual Offices
                        </h3>
                      </div>
                      <div className="flex items-center gap-1">
                        <Badge 
                          variant="secondary" 
                          className="bg-emerald-100 text-emerald-600 font-medium"
                        >
                          +673%
                        </Badge>
                        <ArrowUpRight className="w-4 h-4 text-emerald-600" />
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-teal-600">79.8</span>
                      <div className="flex items-center gap-1 text-sm text-gray-500">
                        <TrendingUp className="w-4 h-4" />
                        <span>trending score</span>
                      </div>
                    </div>
                    
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-sm text-gray-700 font-medium">
                        Remote work solutions reaching $16.4B market
                      </p>
                    </div>
                    
                    <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                      <span className="text-xs text-gray-500">Click for detailed analysis</span>
                      <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-teal-600 transition-colors" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border border-gray-200 hover:shadow-lg transition-all cursor-pointer group" onClick={() => window.location.href = '/trends'}>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">💊</span>
                        <h3 className="font-semibold text-slate-800 group-hover:text-teal-600 transition-colors">
                          Digital Health
                        </h3>
                      </div>
                      <div className="flex items-center gap-1">
                        <Badge 
                          variant="secondary" 
                          className="bg-emerald-100 text-emerald-600 font-medium"
                        >
                          +298%
                        </Badge>
                        <ArrowUpRight className="w-4 h-4 text-emerald-600" />
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-teal-600">84.3</span>
                      <div className="flex items-center gap-1 text-sm text-gray-500">
                        <TrendingUp className="w-4 h-4" />
                        <span>trending score</span>
                      </div>
                    </div>
                    
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-sm text-gray-700 font-medium">
                        AI health diagnostics in $350B healthcare market
                      </p>
                    </div>
                    
                    <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                      <span className="text-xs text-gray-500">Click for detailed analysis</span>
                      <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-teal-600 transition-colors" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>
        
        {/* Citations */}
        <Citations citations={ideaOfTheDay?.sourcesCitations || [
          {
            label: "Market Size Data",
            source: "ThredUp 2025 Resale Report",
            description: "Global secondhand market: $367 billion by 2029, online resale growing 23% annually"
          },
          {
            label: "AI Computer Vision Market",
            source: "Verified Market Research 2024",
            description: "$30.54B market size in 2024, 37% CAGR through 2031"
          },
          {
            label: "U.S. Secondhand Market",
            source: "ThredUp 2025 Resale Report",
            description: "U.S. market reached $43 billion in 2023, growing 11% year-over-year"
          },
          {
            label: "E-commerce Growth",
            source: "eMarketer US Resale 2024",
            description: "Online resale platforms courting high-income shoppers, turning to AI amid growth"
          }
        ]} />
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <span className="ml-2 text-lg font-bold text-slate-custom">Build Sense AI</span>
              </div>
              <p className="text-gray-600 text-sm">
                AI-powered business intelligence for strategic decision making and market analysis.
              </p>
            </div>
            <div>
              <h5 className="font-semibold text-slate-custom mb-4">Links</h5>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-teal-primary">Somebody build this app!</a></li>
                <li><a href="#" className="hover:text-teal-primary">Database</a></li>
                <li><a href="#" className="hover:text-teal-primary">Trends</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold text-slate-custom mb-4">Legal</h5>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-teal-primary">Terms of Service</a></li>
                <li><a href="#" className="hover:text-teal-primary">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-teal-primary">Data Protection</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold text-slate-custom mb-4">Company</h5>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-teal-primary">About</a></li>
                <li><a href="#" className="hover:text-teal-primary">Contact</a></li>
                <li><a href="#" className="hover:text-teal-primary">Support</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 mt-8 pt-8 text-center text-sm text-gray-600">
            © 2024 Build Sense AI. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
