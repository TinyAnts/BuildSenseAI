import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import TrendChart from "@/components/charts/TrendChart";
import { Search, Filter, TrendingUp, ArrowUpRight } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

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



export default function Trends() {
  const [searchTerm, setSearchTerm] = useState("");
  
  const filteredTrends = trendingTopics.filter(trend => 
    trend.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    trend.hook.toLowerCase().includes(searchTerm.toLowerCase())
  );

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

        {/* Trending Topics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTrends.map((trend, index) => (
            <Card key={index} className="border border-gray-200 hover:shadow-lg transition-all cursor-pointer group">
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
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center mt-8">
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">Previous</Button>
            <div className="flex items-center gap-1">
              <button className="w-8 h-8 bg-teal-600 text-white rounded text-sm">1</button>
              <button className="w-8 h-8 hover:bg-gray-100 rounded text-sm">2</button>
              <button className="w-8 h-8 hover:bg-gray-100 rounded text-sm">3</button>
              <button className="w-8 h-8 hover:bg-gray-100 rounded text-sm">4</button>
              <button className="w-8 h-8 hover:bg-gray-100 rounded text-sm">5</button>
            </div>
            <Button variant="outline" size="sm">Next</Button>
          </div>
        </div>
        
        <div className="text-center mt-4">
          <p className="text-sm text-gray-600">Page 1 of 15</p>
        </div>
      </div>
    </div>
  );
}