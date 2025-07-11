import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import TrendChart from "@/components/charts/TrendChart";
import { Search, Filter, TrendingUp, ArrowUpRight, Loader2, Lock } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Link } from "wouter";
import { apiRequest } from "@/lib/queryClient";
import { useAuth } from "@/contexts/AuthContext";
import { AuthModal } from "@/components/AuthModal";

interface TrendData {
  title: string;
  growth: string;
  score: number;
  emoji: string;
  hook: string;
  description: string;
  data: Array<{ name: string; value: number }>;
}

// Real-time trending data structure that matches the reference design
const trendingTopics: TrendData[] = [
  {
    title: "AI Learning",
    growth: "+481%",
    score: 95.5,
    emoji: "🤖",
    hook: "AI is revolutionizing education with personalized learning paths",
    description: "AI-powered education platforms are seeing explosive growth as students seek personalized learning experiences.",
    data: [
      { name: 'Jan', value: 12 },
      { name: 'Feb', value: 18 },
      { name: 'Mar', value: 25 },
      { name: 'Apr', value: 41 },
      { name: 'May', value: 68 },
      { name: 'Jun', value: 95 },
    ]
  },
  {
    title: "AI Consulting Firms",
    growth: "+1862%",
    score: 87.2,
    emoji: "💼",
    hook: "Businesses are desperately seeking AI transformation guidance",
    description: "AI consulting firms refer to specialized organizations that assist businesses in integrating artificial intelligence.",
    data: [
      { name: 'Jan', value: 8 },
      { name: 'Feb', value: 15 },
      { name: 'Mar', value: 32 },
      { name: 'Apr', value: 58 },
      { name: 'May', value: 89 },
      { name: 'Jun', value: 124 },
    ]
  },
  {
    title: "3D Modeling Software",
    growth: "+171%",
    score: 82.3,
    emoji: "🎨",
    hook: "3D creation is becoming accessible to everyone",
    description: "3D modeling software refers to specialized computer programs that enable users to create, manipulate, and visualize three-dimensional objects.",
    data: [
      { name: 'Jan', value: 45 },
      { name: 'Feb', value: 52 },
      { name: 'Mar', value: 63 },
      { name: 'Apr', value: 78 },
      { name: 'May', value: 89 },
      { name: 'Jun', value: 122 },
    ]
  },
  {
    title: "AI Assistant",
    growth: "+483%",
    score: 94.1,
    emoji: "⚡",
    hook: "AI assistants are becoming essential business tools",
    description: "AI AI assistant refers to a software application that uses artificial intelligence to assist users with tasks, answer questions, and provide information.",
    data: [
      { name: 'Jan', value: 23 },
      { name: 'Feb', value: 38 },
      { name: 'Mar', value: 56 },
      { name: 'Apr', value: 89 },
      { name: 'May', value: 112 },
      { name: 'Jun', value: 134 },
    ]
  },
  {
    title: "Investment Strategies",
    growth: "+59%",
    score: 78.9,
    emoji: "💰",
    hook: "Smart money is flowing into these emerging sectors",
    description: "Investment strategies refer to systematic plans designed to achieve specific financial goals through careful asset allocation.",
    data: [
      { name: 'Jan', value: 67 },
      { name: 'Feb', value: 71 },
      { name: 'Mar', value: 78 },
      { name: 'Apr', value: 85 },
      { name: 'May', value: 92 },
      { name: 'Jun', value: 106 },
    ]
  },
  {
    title: "Intuit QuickBooks Online",
    growth: "+31%",
    score: 71.2,
    emoji: "📊",
    hook: "Small businesses are going digital-first with cloud accounting",
    description: "Intuit QuickBooks Online refers to a cloud-based accounting software designed to help small and medium-sized businesses manage their financial operations.",
    data: [
      { name: 'Jan', value: 89 },
      { name: 'Feb', value: 92 },
      { name: 'Mar', value: 98 },
      { name: 'Apr', value: 105 },
      { name: 'May', value: 112 },
      { name: 'Jun', value: 117 },
    ]
  },
  {
    title: "Leadership Speakers",
    growth: "+69%",
    score: 65.8,
    emoji: "🎤",
    hook: "Companies are investing heavily in leadership development",
    description: "Leadership speakers are professional presenters who specialize in delivering motivational and educational content on leadership topics.",
    data: [
      { name: 'Jan', value: 34 },
      { name: 'Feb', value: 41 },
      { name: 'Mar', value: 48 },
      { name: 'Apr', value: 52 },
      { name: 'May', value: 56 },
      { name: 'Jun', value: 58 },
    ]
  },
  {
    title: "How To Do Seo For Website",
    growth: "+63%",
    score: 69.4,
    emoji: "🔍",
    hook: "SEO expertise is becoming a critical business skill",
    description: "How to do SEO for website refers to the process of optimizing a website to enhance its visibility and ranking in search engine results.",
    data: [
      { name: 'Jan', value: 78 },
      { name: 'Feb', value: 82 },
      { name: 'Mar', value: 89 },
      { name: 'Apr', value: 95 },
      { name: 'May', value: 104 },
      { name: 'Jun', value: 127 },
    ]
  },
  {
    title: "Housing For Low Income Families",
    growth: "+342%",
    score: 91.7,
    emoji: "🏠",
    hook: "Affordable housing solutions are desperately needed",
    description: "Housing for low-income families refers to residential accommodations that are financially accessible to households with limited income.",
    data: [
      { name: 'Jan', value: 45 },
      { name: 'Feb', value: 52 },
      { name: 'Mar', value: 78 },
      { name: 'Apr', value: 124 },
      { name: 'May', value: 156 },
      { name: 'Jun', value: 199 },
    ]
  },
  {
    title: "Retail Connect",
    growth: "+611%",
    score: 88.3,
    emoji: "🛒",
    hook: "Retail technology is transforming customer experiences",
    description: "Retail Connect refers to platforms designed to increase communication between retailers and their supply chain partners.",
    data: [
      { name: 'Jan', value: 23 },
      { name: 'Feb', value: 31 },
      { name: 'Mar', value: 56 },
      { name: 'Apr', value: 89 },
      { name: 'May', value: 134 },
      { name: 'Jun', value: 163 },
    ]
  },
  {
    title: "Hormone Replacement Therapy For Men",
    growth: "+500%",
    score: 85.9,
    emoji: "💊",
    hook: "Men's health optimization is becoming mainstream",
    description: "Hormone replacement therapy for men refers to medical treatment that supplements or replaces hormones that naturally decline with age.",
    data: [
      { name: 'Jan', value: 34 },
      { name: 'Feb', value: 45 },
      { name: 'Mar', value: 72 },
      { name: 'Apr', value: 112 },
      { name: 'May', value: 145 },
      { name: 'Jun', value: 204 },
    ]
  },
  {
    title: "Homeowners Insurance Cost",
    growth: "+243%",
    score: 79.6,
    emoji: "🏡",
    hook: "Insurance costs are forcing homeowners to find alternatives",
    description: "Homeowners insurance cost refers to the premium and expenses associated with protecting one's home and property against various risks.",
    data: [
      { name: 'Jan', value: 67 },
      { name: 'Feb', value: 78 },
      { name: 'Mar', value: 98 },
      { name: 'Apr', value: 134 },
      { name: 'May', value: 167 },
      { name: 'Jun', value: 230 },
    ]
  }
];

// TrendCard component with access control
interface TrendCardProps {
  trend: TrendData;
}

function TrendCard({ trend }: TrendCardProps) {
  const { user, isAuthenticated } = useAuth();
  const canAccess = isAuthenticated && user && user.subscriptionTier !== 'free';
  
  const trendSlug = trend.title.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '');

  const handleClick = () => {
    // Check if user has access to trend details
    if (!isAuthenticated || (user && user.subscriptionTier === 'free')) {
      // Show upgrade modal when clicking
      const modal = document.querySelector('[data-upgrade-modal]');
      if (modal) {
        (modal as HTMLElement).click();
      }
      return;
    }
    // Navigate to trend detail page
    window.location.href = `/trend/${trendSlug}`;
  };

  return (
    <Card className="border border-gray-200 hover:shadow-lg transition-all cursor-pointer group h-full" onClick={handleClick}>
      <CardContent className="p-6">
        <div className="space-y-4">
          {/* Title and Growth */}
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{trend.emoji}</span>
              <h3 className="font-semibold text-slate-800 group-hover:text-teal-600 transition-colors">
                {trend.title}
              </h3>
            </div>
            <div className="flex items-center gap-1">
              <Badge 
                variant="secondary" 
                className="bg-emerald-100 text-emerald-600 font-medium"
              >
                {trend.growth}
              </Badge>
              <ArrowUpRight className="w-4 h-4 text-emerald-600" />
            </div>
          </div>
          
          {/* Score */}
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-teal-600">{trend.score}</span>
            <div className="flex items-center gap-1 text-sm text-gray-500">
              <TrendingUp className="w-4 h-4" />
              <span>trending score</span>
            </div>
          </div>
          
          {/* Chart */}
          <div className="h-32">
            <TrendChart 
              data={trend.data} 
              height={128}
              color="hsl(173, 80%, 35%)"
            />
          </div>
          
          {/* Hook */}
          <div className="bg-gray-50 p-3 rounded-lg">
            <p className="text-sm text-gray-700 font-medium">
              {trend.hook}
            </p>
          </div>
          
          {/* Description */}
          <p className="text-sm text-gray-600 line-clamp-2">
            {trend.description}
          </p>
          
          {/* Click to view more */}
          <div className="flex items-center justify-between pt-2 border-t border-gray-100">
            <span className="text-xs text-gray-500">Click for detailed analysis</span>
            <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-teal-600 transition-colors" />
          </div>
          
          {/* Hidden upgrade modal trigger */}
          {!canAccess && (
            <AuthModal defaultTab="signup">
              <button data-upgrade-modal className="hidden" />
            </AuthModal>
          )}
        </div>
      </CardContent>
    </Card>
  );
}



export default function Trends() {
  const [searchTerm, setSearchTerm] = useState("");
  const [customQuery, setCustomQuery] = useState("");
  const [customAnalysis, setCustomAnalysis] = useState<TrendData | null>(null);
  const queryClient = useQueryClient();
  
  const filteredTrends = trendingTopics.filter(trend => 
    trend.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    trend.hook.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const analyzeTrendMutation = useMutation({
    mutationFn: async (query: string) => {
      return await apiRequest("/api/analyze-trend", {
        method: "POST",
        body: { query }
      });
    },
    onSuccess: (data) => {
      setCustomAnalysis(data);
    },
    onError: (error) => {
      console.error("Error analyzing trend:", error);
    }
  });

  const handleAnalyzeTrend = () => {
    if (customQuery.trim()) {
      analyzeTrendMutation.mutate(customQuery.trim());
    }
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="gradient-bg text-white p-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Trends</h1>
          <p className="text-emerald-100 text-lg max-w-3xl">
            Discover emerging trends and opportunities. Real-time insights into what's hot and what's not.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-8">
        {/* Search and Filter Section */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search trends..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-primary focus:border-transparent"
              />
            </div>
            <Button variant="outline" className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Most Recent
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <Filter className="h-4 w-4" />
              All Filters
            </Button>
          </div>
        </div>

        {/* Custom Analysis Result */}
        {customAnalysis && (
          <Card className="border border-teal-200 shadow-lg mb-8 bg-gradient-to-r from-teal-50 to-emerald-50">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">{customAnalysis.emoji}</span>
                <h3 className="text-xl font-bold text-teal-800">Custom Analysis: {customAnalysis.title}</h3>
                <Badge className="bg-teal-100 text-teal-700">{customAnalysis.growth}</Badge>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="text-3xl font-bold text-teal-600">{customAnalysis.score}</span>
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <TrendingUp className="w-4 h-4" />
                      <span>trending score</span>
                    </div>
                  </div>
                  
                  <div className="bg-white p-4 rounded-lg border">
                    <h4 className="font-semibold text-slate-800 mb-2">Market Opportunity</h4>
                    <p className="text-sm text-gray-700 font-medium">{customAnalysis.hook}</p>
                  </div>
                  
                  <div className="bg-white p-4 rounded-lg border">
                    <h4 className="font-semibold text-slate-800 mb-2">Key Insights</h4>
                    <ul className="text-sm text-gray-700 space-y-1">
                      {customAnalysis.insights?.map((insight, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <span className="text-teal-600 mt-1">•</span>
                          <span>{insight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="h-48">
                    <TrendChart 
                      data={customAnalysis.data} 
                      height={192}
                      color="hsl(173, 80%, 35%)"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white p-3 rounded-lg border text-center">
                      <p className="text-sm text-gray-600">Market Size</p>
                      <p className="text-lg font-bold text-teal-600">${customAnalysis.marketSize}M</p>
                    </div>
                    <div className="bg-white p-3 rounded-lg border text-center">
                      <p className="text-sm text-gray-600">Difficulty</p>
                      <p className="text-lg font-bold text-amber-600">{customAnalysis.implementationDifficulty}/10</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <Button 
                variant="outline" 
                className="mt-4" 
                onClick={() => setCustomAnalysis(null)}
              >
                Close Analysis
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Trending Topics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTrends.map((trend, index) => (
            <TrendCard key={index} trend={trend} />
          ))}
        </div>

        {/* Custom Search Analysis */}
        <Card className="border border-gray-100 shadow-sm mt-8">
          <CardContent className="p-6">
            <h3 className="text-xl font-bold text-slate-custom mb-4">Analyze Any Trend</h3>
            <p className="text-gray-600 mb-6">
              Want to analyze a specific trend? Search for any topic and get real-time Google Trends data with detailed insights.
            </p>
            <div className="flex gap-4">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Enter any trend to analyze (e.g., 'sustainable fashion', 'remote work tools')..."
                  value={customQuery}
                  onChange={(e) => setCustomQuery(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAnalyzeTrend()}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-primary focus:border-transparent"
                />
              </div>
              <Button 
                className="bg-teal-primary hover:bg-teal-secondary text-white px-6"
                onClick={handleAnalyzeTrend}
                disabled={analyzeTrendMutation.isPending || !customQuery.trim()}
              >
                {analyzeTrendMutation.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    Analyzing...
                  </>
                ) : (
                  'Analyze Trend'
                )}
              </Button>
            </div>
            <p className="text-sm text-gray-500 mt-3">
              Get instant access to search volume, growth patterns, geographic data, and market opportunities
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}