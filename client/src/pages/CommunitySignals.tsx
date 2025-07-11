import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import CustomBarChart from "@/components/charts/BarChart";
import { 
  MessageSquare, 
  Users, 
  TrendingUp, 
  Youtube, 
  Facebook,
  ChevronDown,
  ExternalLink,
  Eye,
  ThumbsUp,
  Share2
} from "lucide-react";
import { useState, useEffect } from "react";

const communityData = {
  platforms: [
    {
      name: "Reddit",
      icon: <MessageSquare className="w-6 h-6 text-orange-500" />,
      totalCommunities: 22,
      relevantCommunities: 5,
      totalMembers: "2.5M+",
      analysis: "Strong activity and engagement",
      communities: [
        { name: "r/flipping", members: "147k", activity: "High" },
        { name: "r/reselling", members: "108k", activity: "Medium" },
        { name: "r/declutter", members: "85k", activity: "High" },
        { name: "r/frugal", members: "1.2M", activity: "Medium" },
        { name: "r/minimalism", members: "950k", activity: "Medium" }
      ]
    },
    {
      name: "Facebook",
      icon: <Facebook className="w-6 h-6 text-blue-600" />,
      totalCommunities: 16,
      relevantCommunities: 6,
      totalMembers: "150k+",
      analysis: "Diverse engagement patterns",
      communities: [
        { name: "Online Selling Tips", members: "45k", activity: "High" },
        { name: "Reseller Community", members: "32k", activity: "High" },
        { name: "Decluttering & Organizing", members: "28k", activity: "Medium" },
        { name: "eBay Sellers United", members: "25k", activity: "Medium" },
        { name: "Marketplace Sellers", members: "20k", activity: "Medium" }
      ]
    },
    {
      name: "YouTube",
      icon: <Youtube className="w-6 h-6 text-red-500" />,
      totalCommunities: 14,
      relevantCommunities: 15,
      totalMembers: null,
      analysis: "High view counts and engagement",
      communities: [
        { name: "Reselling Channels", members: "500k+ subs", activity: "High" },
        { name: "Decluttering Content", members: "2M+ views", activity: "High" },
        { name: "Selling Tips Videos", members: "1.5M+ views", activity: "Medium" },
        { name: "Marketplace Tutorials", members: "800k+ views", activity: "Medium" }
      ]
    },
    {
      name: "Other Communities",
      icon: <Users className="w-6 h-6 text-gray-500" />,
      totalCommunities: 3,
      relevantCommunities: 5,
      totalMembers: null,
      analysis: "Niche but engaged audiences",
      communities: [
        { name: "Discord Servers", members: "25k", activity: "High" },
        { name: "Telegram Groups", members: "15k", activity: "Medium" },
        { name: "Slack Communities", members: "8k", activity: "Low" }
      ]
    }
  ]
};

const engagementMetrics = [
  { name: 'Reddit', value: 2500 },
  { name: 'Facebook', value: 1500 },
  { name: 'YouTube', value: 800 },
  { name: 'Others', value: 500 }
];

const trendingTopics = [
  { topic: "AI-powered pricing", mentions: 1250, trend: "up" },
  { topic: "Cross-platform selling", mentions: 950, trend: "up" },
  { topic: "Automated listing", mentions: 750, trend: "stable" },
  { topic: "Reselling apps", mentions: 1800, trend: "up" },
  { topic: "Marketplace integration", mentions: 650, trend: "down" }
];

const detailedAnalysis = `
Across various platforms, a strong interest in improving selling processes emerges, with users consistently seeking efficient, 
integrated solutions for reselling and decluttering. Community engagements on platforms like Reddit, Facebook, YouTube, and other 
professional networks. Communities are vocal about their struggles with manual listings, pricing complexities, and platform navigation, 
highlighting an untapped market potential for a comprehensive tool that streamlines these processes. Industry trends indicate a growing 
interest in automation, analytics, and seamless integration, aligning with user demands for enhanced usability and faster transactions.

Within Reddit, communities such as r/declutter, r/reselling, and r/Flipping show strong membership numbers, collectively exceeding 
774,000 members, discussing pain points around selling unused items and integrating multiple marketplaces. Engagement is consistently high, 
with users expressing a desire for user-friendly app features that simplify sales processes. These discussions open avenues for businesses 
to engage directly with potential customers and gather valuable feedback to create a tailored solution that addresses their needs with precision.
`;

export default function CommunitySignals() {
  const [expandedPlatform, setExpandedPlatform] = useState<string | null>(null);
  const [showFullAnalysis, setShowFullAnalysis] = useState(false);

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const togglePlatform = (platform: string) => {
    setExpandedPlatform(expandedPlatform === platform ? null : platform);
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="gradient-bg text-white p-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Community Signals</h1>
          <p className="text-emerald-100 text-lg max-w-3xl">
            Analysis of community engagement and interest across different platforms
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-8">
        {/* Summary Analysis */}
        <Card className="border border-gray-100 shadow-sm mb-8">
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold text-slate-custom mb-4">Summary of Community Analysis</h2>
            
            <div className="prose prose-gray max-w-none">
              <p className="text-gray-600 leading-relaxed mb-4">
                {showFullAnalysis ? detailedAnalysis : detailedAnalysis.substring(0, 500) + '...'}
              </p>
              
              <Button 
                variant="outline" 
                onClick={() => setShowFullAnalysis(!showFullAnalysis)}
                className="text-teal-primary hover:text-teal-secondary"
              >
                {showFullAnalysis ? 'Show Less' : 'Show More'} 
                <ChevronDown className={`w-4 h-4 ml-1 transition-transform ${showFullAnalysis ? 'rotate-180' : ''}`} />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Platform Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {communityData.platforms.map((platform, index) => (
            <Card key={index} className="border border-gray-200 hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  {platform.icon}
                  <h3 className="font-semibold text-slate-custom">{platform.name}</h3>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Communities Found</span>
                    <span className="font-medium text-slate-custom">{platform.totalCommunities}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Relevant Communities</span>
                    <span className="font-medium text-slate-custom">{platform.relevantCommunities}</span>
                  </div>
                  {platform.totalMembers && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total Members</span>
                      <span className="font-medium text-slate-custom">{platform.totalMembers}</span>
                    </div>
                  )}
                </div>
                
                <div className="mt-3 pt-3 border-t border-gray-200">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => togglePlatform(platform.name)}
                    className="w-full text-teal-primary hover:text-teal-secondary"
                  >
                    View Analysis
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Engagement Chart */}
        <Card className="border border-gray-100 shadow-sm mb-8">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-slate-custom mb-4">Community Engagement by Platform</h3>
            <CustomBarChart data={engagementMetrics} height={300} />
          </CardContent>
        </Card>

        {/* Detailed Platform Analysis */}
        <div className="space-y-6 mb-8">
          {communityData.platforms.map((platform, index) => (
            <Card key={index} className="border border-gray-200">
              <Collapsible>
                <CollapsibleTrigger 
                  onClick={() => togglePlatform(platform.name)}
                  className="w-full"
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {platform.icon}
                        <div className="text-left">
                          <h3 className="font-semibold text-slate-custom">{platform.name}</h3>
                          <p className="text-sm text-gray-600">{platform.analysis}</p>
                        </div>
                      </div>
                      <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${
                        expandedPlatform === platform.name ? 'rotate-180' : ''
                      }`} />
                    </div>
                  </CardContent>
                </CollapsibleTrigger>
                
                <CollapsibleContent>
                  <CardContent className="px-6 pb-6 pt-0">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {platform.communities.map((community, communityIndex) => (
                        <div key={communityIndex} className="border border-gray-200 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium text-slate-custom">{community.name}</h4>
                            <Badge 
                              variant="secondary"
                              className={
                                community.activity === 'High' ? 'bg-emerald-100 text-emerald-primary' :
                                community.activity === 'Medium' ? 'bg-amber-100 text-amber-primary' :
                                'bg-gray-100 text-gray-500'
                              }
                            >
                              {community.activity}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Users className="w-4 h-4" />
                            <span>{community.members}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </CollapsibleContent>
              </Collapsible>
            </Card>
          ))}
        </div>

        {/* Trending Topics */}
        <Card className="border border-gray-100 shadow-sm mb-8">
          <CardContent className="p-6">
            <h3 className="text-xl font-bold text-slate-custom mb-4">Trending Topics & Keywords</h3>
            
            <div className="space-y-3">
              {trendingTopics.map((topic, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <TrendingUp className={`w-4 h-4 ${
                      topic.trend === 'up' ? 'text-emerald-primary' : 
                      topic.trend === 'stable' ? 'text-amber-primary' : 
                      'text-red-500'
                    }`} />
                    <span className="font-medium text-slate-custom">{topic.topic}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600">{topic.mentions.toLocaleString()} mentions</span>
                    <Badge 
                      variant="outline"
                      className={
                        topic.trend === 'up' ? 'border-emerald-primary text-emerald-primary' :
                        topic.trend === 'stable' ? 'border-amber-primary text-amber-primary' :
                        'border-red-500 text-red-500'
                      }
                    >
                      {topic.trend}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Action Items */}
        <Card className="border border-gray-100 shadow-sm">
          <CardContent className="p-6">
            <h3 className="text-xl font-bold text-slate-custom mb-4">Community Engagement Opportunities</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-emerald-primary mb-3">High-Value Communities</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <MessageSquare className="w-4 h-4 text-emerald-primary mt-0.5" />
                    <span>r/flipping - 147k active resellers</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <MessageSquare className="w-4 h-4 text-emerald-primary mt-0.5" />
                    <span>r/declutter - 85k members seeking solutions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Facebook className="w-4 h-4 text-emerald-primary mt-0.5" />
                    <span>Online Selling Tips - 45k engaged users</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Youtube className="w-4 h-4 text-emerald-primary mt-0.5" />
                    <span>Reselling tutorials - 2M+ views</span>
                  </li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-teal-primary mb-3">Engagement Strategies</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <TrendingUp className="w-4 h-4 text-teal-primary mt-0.5" />
                    <span>Share valuable selling tips and guides</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <TrendingUp className="w-4 h-4 text-teal-primary mt-0.5" />
                    <span>Respond to common pain points</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <TrendingUp className="w-4 h-4 text-teal-primary mt-0.5" />
                    <span>Create educational content</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <TrendingUp className="w-4 h-4 text-teal-primary mt-0.5" />
                    <span>Build thought leadership presence</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
