import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, TrendingUp, Users, DollarSign, Target, Lock } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { type Idea } from "@shared/schema";
import { useAuth } from "@/contexts/AuthContext";
import { AuthModal } from "@/components/AuthModal";

interface IdeaCardProps {
  idea: Idea;
}

function IdeaCard({ idea }: IdeaCardProps) {
  const [, navigate] = useLocation();
  const { user, isAuthenticated } = useAuth();
  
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

  const handleClick = () => {
    // Check if user has access to idea details
    if (!isAuthenticated || (user && user.subscriptionTier === 'free')) {
      return; // Do nothing, show upgrade prompt instead
    }
    navigate(`/idea/${idea.id}`);
  };

  const canAccess = isAuthenticated && user && user.subscriptionTier !== 'free';

  return (
    <Card className="border border-gray-200 hover:shadow-lg transition-all cursor-pointer group relative" onClick={handleClick}>
      <CardContent className="p-4">
        <div className="space-y-3">
          {/* Hook - Catchy headline */}
          <div className="text-sm font-medium text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full inline-block">
            {getHookText(idea)}
          </div>
          
          {/* Access Control Overlay */}
          {!canAccess && (
            <div className="absolute inset-0 bg-white/80 backdrop-blur-sm rounded-lg flex items-center justify-center">
              <div className="text-center">
                <Lock className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <AuthModal defaultTab="signup">
                  <Button size="sm" className="bg-teal-600 hover:bg-teal-700 text-white">
                    Get Hustle Pro - $7/month
                  </Button>
                </AuthModal>
              </div>
            </div>
          )}
          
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

export default function IdeaDatabase() {
  const [searchTerm, setSearchTerm] = useState("");

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const { data: ideas = [], isLoading: ideasLoading } = useQuery<Idea[]>({
    queryKey: ['/api/ideas'],
  });

  // Get unique categories from ideas
  const categories = ideas.reduce((acc, idea) => {
    if (!acc[idea.category]) {
      acc[idea.category] = { name: idea.category, count: 0, growth: "+0%" };
    }
    acc[idea.category].count++;
    return acc;
  }, {} as Record<string, { name: string; count: number; growth: string }>);

  const categoryList = Object.values(categories);

  const filteredIdeas = ideas.filter(idea => 
    idea.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    idea.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    idea.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="gradient-bg text-white p-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">The Idea Database</h1>
          <p className="text-emerald-100 text-lg max-w-3xl">
            See opportunities with clarity. Explore our collection of AI-analyzed business ideas with market insights.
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
                placeholder="Search ideas..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-primary focus:border-transparent"
              />
            </div>
            <Button variant="outline" className="flex items-center gap-2">
              <Filter className="h-4 w-4" />
              All filters
            </Button>
          </div>
        </div>

        {/* Categories */}
        {categoryList.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">Categories</h2>
            <div className="flex flex-wrap gap-3">
              {categoryList.map((category) => (
                <Badge key={category.name} variant="secondary" className="text-sm px-3 py-1">
                  {category.name} ({category.count})
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Ideas Grid */}
        {ideasLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-200 rounded-lg h-64"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredIdeas.map((idea) => (
              <IdeaCard key={idea.id} idea={idea} />
            ))}
          </div>
        )}

        {filteredIdeas.length === 0 && !ideasLoading && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No ideas found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
}