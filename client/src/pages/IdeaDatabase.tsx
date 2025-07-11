import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, TrendingUp, Users, DollarSign, Target } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { type Idea } from "@shared/schema";

interface IdeaCardProps {
  idea: Idea;
  onClick: () => void;
}

function IdeaCard({ idea, onClick }: IdeaCardProps) {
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
    <Card className="border border-gray-200 hover:shadow-lg transition-all cursor-pointer group" onClick={onClick}>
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

export default function IdeaDatabase() {
  const [selectedIdea, setSelectedIdea] = useState<Idea | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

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

  if (selectedIdea) {
    return (
      <div className="min-h-screen">
        {/* Header */}
        <div className="gradient-bg text-white p-8">
          <div className="max-w-6xl mx-auto">
            <Button 
              variant="outline" 
              onClick={() => setSelectedIdea(null)}
              className="mb-4 bg-white/10 border-white/20 text-white hover:bg-white/20"
            >
              ← Back to Ideas
            </Button>
            <h1 className="text-4xl font-bold mb-4">{selectedIdea.title}</h1>
            <p className="text-emerald-100 text-lg max-w-3xl">
              {selectedIdea.hookType === 'arr' ? 
                `💰 Build a $${selectedIdea.hookValue}M ARR business with this opportunity` :
                selectedIdea.hookType === 'mrr' ? 
                  `🚀 Generate $${selectedIdea.hookValue}K monthly recurring revenue` :
                  selectedIdea.hookType === 'market' ? 
                    `📈 Tap into a $${selectedIdea.hookValue}M market waiting to be disrupted` :
                    selectedIdea.hookType === 'revenue' ? 
                      `💵 Create a revenue stream worth $${selectedIdea.hookValue}M annually` :
                      'Transform this idea into reality'
              }
            </p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto p-8">
          {/* Idea Details */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold text-slate-800 mb-4">Overview</h2>
                  <p className="text-gray-600 text-lg leading-relaxed mb-6">
                    {selectedIdea.description}
                  </p>
                  
                  {selectedIdea.analysisData && (
                    <div className="space-y-4">
                      <h3 className="text-xl font-semibold text-slate-800">Key Metrics</h3>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="text-center p-4 bg-gray-50 rounded-lg">
                          <p className="text-2xl font-bold text-teal-600">{selectedIdea.analysisData.keyMetrics?.revenue || selectedIdea.potentialRevenue}M</p>
                          <p className="text-sm text-gray-600">Revenue Potential</p>
                        </div>
                        <div className="text-center p-4 bg-gray-50 rounded-lg">
                          <p className="text-2xl font-bold text-emerald-600">{selectedIdea.analysisData.keyMetrics?.marketSize || selectedIdea.marketSize}M</p>
                          <p className="text-sm text-gray-600">Market Size</p>
                        </div>
                        <div className="text-center p-4 bg-gray-50 rounded-lg">
                          <p className="text-2xl font-bold text-amber-600">{selectedIdea.analysisData.keyMetrics?.trending || selectedIdea.trendingScore}/100</p>
                          <p className="text-sm text-gray-600">Trending Score</p>
                        </div>
                        <div className="text-center p-4 bg-gray-50 rounded-lg">
                          <p className="text-2xl font-bold text-copper-600">{selectedIdea.analysisData.keyMetrics?.difficulty || selectedIdea.implementationDifficulty}/10</p>
                          <p className="text-sm text-gray-600">Difficulty</p>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-slate-800 mb-4">Quick Stats</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Category</span>
                      <Badge variant="outline">{selectedIdea.category}</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Competition</span>
                      <span className="text-sm font-medium">{selectedIdea.competitionLevel}/10</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Market Size</span>
                      <span className="text-sm font-medium">${selectedIdea.marketSize}M</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {selectedIdea.tags && selectedIdea.tags.length > 0 && (
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-slate-800 mb-4">Tags</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedIdea.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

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
                <Button
                  key={category.name}
                  variant="outline"
                  className="flex items-center gap-2 hover:bg-teal-50 hover:border-teal-200"
                >
                  <span>{category.name}</span>
                  <Badge variant="secondary" className="text-xs">{category.count}</Badge>
                </Button>
              ))}
            </div>
          </div>
        )}

        {/* Ideas Grid */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">
            {searchTerm ? `Search Results (${filteredIdeas.length})` : 'All Ideas'}
          </h2>
          
          {ideasLoading ? (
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
          ) : filteredIdeas.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No ideas found matching your search.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredIdeas.map((idea) => (
                <IdeaCard 
                  key={idea.id} 
                  idea={idea} 
                  onClick={() => setSelectedIdea(idea)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Pagination */}
        <div className="flex justify-center">
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">Previous</Button>
            <span className="text-sm text-gray-600">Page 1 of 1</span>
            <Button variant="outline" size="sm">Next</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
