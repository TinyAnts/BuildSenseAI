import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, TrendingUp, Users, DollarSign, Target } from "lucide-react";

const ideaCategories = [
  { name: "SaaS", count: 278, growth: "+12%" },
  { name: "E-commerce", count: 156, growth: "+8%" },
  { name: "HealthTech", count: 203, growth: "+15%" },
  { name: "FinTech", count: 89, growth: "+6%" },
  { name: "EdTech", count: 134, growth: "+10%" },
  { name: "Sustainability", count: 67, growth: "+22%" },
];

const featuredIdeas = [
  {
    title: "AI-Powered Resale Platform",
    description: "Automated cross-platform listing tool that uses AI to optimize pricing and product descriptions",
    category: "E-commerce",
    marketSize: "$2.3B",
    competition: "Medium",
    potential: "High",
    tags: ["AI", "Marketplace", "Automation"]
  },
  {
    title: "Mental Health Companion App",
    description: "Personalized mental wellness platform with AI-driven mood tracking and therapy recommendations",
    category: "HealthTech",
    marketSize: "$1.8B",
    competition: "High",
    potential: "Very High",
    tags: ["Mental Health", "AI", "Wellness"]
  },
  {
    title: "Sustainable Supply Chain SaaS",
    description: "Platform for businesses to track and optimize their environmental impact across supply chains",
    category: "Sustainability",
    marketSize: "$890M",
    competition: "Low",
    potential: "High",
    tags: ["Sustainability", "Supply Chain", "Analytics"]
  }
];

export default function IdeaDatabase() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="gradient-bg text-white p-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Idea Database</h1>
          <p className="text-emerald-100 text-lg max-w-3xl">
            Explore our comprehensive collection of AI-analyzed business ideas, complete with market insights and strategic analysis.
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
                placeholder="Search ideas, categories, or keywords..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-primary focus:border-transparent"
              />
            </div>
            <Button variant="outline" className="flex items-center gap-2">
              <Filter className="h-4 w-4" />
              Filter
            </Button>
          </div>
        </div>

        {/* Category Overview */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-custom mb-6">Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {ideaCategories.map((category) => (
              <Card key={category.name} className="border border-gray-200 hover:shadow-md transition-shadow cursor-pointer">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-slate-custom">{category.name}</h3>
                    <Badge variant="secondary" className="text-emerald-primary">
                      {category.growth}
                    </Badge>
                  </div>
                  <p className="text-gray-600 text-sm mb-2">{category.count} ideas</p>
                  <div className="flex items-center text-sm text-emerald-primary">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    <span>Trending</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Featured Ideas */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-custom mb-6">Featured Ideas</h2>
          <div className="space-y-6">
            {featuredIdeas.map((idea, index) => (
              <Card key={index} className="border border-gray-200 hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-start gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-xl font-semibold text-slate-custom">{idea.title}</h3>
                        <Badge variant="outline">{idea.category}</Badge>
                      </div>
                      <p className="text-gray-600 mb-4">{idea.description}</p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {idea.tags.map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="lg:w-80">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                          <DollarSign className="w-5 h-5 text-emerald-primary mx-auto mb-1" />
                          <p className="text-sm font-medium text-slate-custom">Market Size</p>
                          <p className="text-sm text-gray-600">{idea.marketSize}</p>
                        </div>
                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                          <Users className="w-5 h-5 text-amber-primary mx-auto mb-1" />
                          <p className="text-sm font-medium text-slate-custom">Competition</p>
                          <p className="text-sm text-gray-600">{idea.competition}</p>
                        </div>
                        <div className="col-span-2 text-center p-3 bg-gray-50 rounded-lg">
                          <Target className="w-5 h-5 text-teal-primary mx-auto mb-1" />
                          <p className="text-sm font-medium text-slate-custom">Potential</p>
                          <p className="text-sm text-gray-600">{idea.potential}</p>
                        </div>
                      </div>
                      <Button className="w-full mt-4 bg-teal-primary hover:bg-teal-secondary text-white">
                        View Analysis
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <Card className="border border-gray-100 shadow-sm">
          <CardContent className="p-6">
            <h3 className="text-xl font-bold text-slate-custom mb-4">Database Statistics</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-teal-primary">927</p>
                <p className="text-sm text-gray-600">Total Ideas</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-emerald-primary">12</p>
                <p className="text-sm text-gray-600">Categories</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-amber-primary">87.3%</p>
                <p className="text-sm text-gray-600">Success Rate</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-copper-primary">24</p>
                <p className="text-sm text-gray-600">New This Week</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
