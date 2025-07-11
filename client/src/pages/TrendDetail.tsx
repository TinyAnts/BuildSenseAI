import { useRoute } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TrendingUp, TrendingDown, ArrowLeft, Globe, Search, Users, Calendar, MapPin, BarChart3 } from "lucide-react";
import { Link } from "wouter";
import CustomLineChart from "@/components/charts/LineChart";
import CustomBarChart from "@/components/charts/BarChart";
import DoughnutChart from "@/components/charts/DoughnutChart";
import TrendChart from "@/components/charts/TrendChart";

interface TrendDetailData {
  title: string;
  growth: string;
  score: number;
  emoji: string;
  hook: string;
  description: string;
  searchVolume: number;
  searchVolumeChange: string;
  avgCPC: number;
  competition: string;
  relatedQueries: string[];
  topCountries: Array<{ name: string; value: number }>;
  ageGroups: Array<{ name: string; value: number }>;
  timeSeriesData: Array<{ name: string; value: number }>;
  seasonalData: Array<{ name: string; value: number }>;
  relatedTopics: Array<{ name: string; value: number }>;
  keyInsights: string[];
  marketOpportunity: string;
  targetAudience: string;
  bestTimeToPost: string;
  contentStrategy: string[];
}

// Mock data for different trends - in real app, this would come from API
const trendData: Record<string, TrendDetailData> = {
  "ai-learning": {
    title: "AI Learning",
    growth: "+584%",
    score: 89.3,
    emoji: "🤖",
    hook: "AI learning tools are reshaping education",
    description: "AI learning refers to the application of artificial intelligence technologies to enhance and personalize educational experiences.",
    searchVolume: 2450000,
    searchVolumeChange: "+584%",
    avgCPC: 3.42,
    competition: "High",
    relatedQueries: ["machine learning courses", "AI tutorials", "deep learning", "neural networks", "AI certification"],
    topCountries: [
      { name: "United States", value: 35 },
      { name: "India", value: 22 },
      { name: "China", value: 18 },
      { name: "United Kingdom", value: 8 },
      { name: "Canada", value: 7 },
      { name: "Germany", value: 5 },
      { name: "Australia", value: 3 },
      { name: "France", value: 2 }
    ],
    ageGroups: [
      { name: "18-24", value: 28 },
      { name: "25-34", value: 35 },
      { name: "35-44", value: 22 },
      { name: "45-54", value: 10 },
      { name: "55+", value: 5 }
    ],
    timeSeriesData: [
      { name: "Jan", value: 45 },
      { name: "Feb", value: 52 },
      { name: "Mar", value: 48 },
      { name: "Apr", value: 61 },
      { name: "May", value: 75 },
      { name: "Jun", value: 89 },
      { name: "Jul", value: 95 },
      { name: "Aug", value: 108 },
      { name: "Sep", value: 125 },
      { name: "Oct", value: 142 },
      { name: "Nov", value: 158 },
      { name: "Dec", value: 178 }
    ],
    seasonalData: [
      { name: "Q1", value: 65 },
      { name: "Q2", value: 85 },
      { name: "Q3", value: 125 },
      { name: "Q4", value: 155 }
    ],
    relatedTopics: [
      { name: "Machine Learning", value: 85 },
      { name: "Deep Learning", value: 72 },
      { name: "Neural Networks", value: 68 },
      { name: "AI Ethics", value: 45 },
      { name: "Computer Vision", value: 38 }
    ],
    keyInsights: [
      "Peak search activity occurs during back-to-school months (August-September)",
      "25-34 age group shows highest engagement with AI learning content",
      "Mobile searches account for 65% of total search volume",
      "Average session duration is 4.2 minutes, indicating high user engagement",
      "Conversion rate for AI learning platforms is 8.3% above industry average"
    ],
    marketOpportunity: "The AI learning market is experiencing unprecedented growth with a 584% increase in search volume. This represents a $2.8B market opportunity with strong demand from working professionals seeking to upskill.",
    targetAudience: "Primary audience: 25-34 year old professionals in tech, secondary audience: 18-24 students and career changers",
    bestTimeToPost: "Tuesday-Thursday, 2-4 PM EST for maximum engagement",
    contentStrategy: [
      "Create beginner-friendly AI learning content",
      "Focus on practical applications and real-world projects",
      "Leverage video tutorials and interactive demos",
      "Partner with industry experts for credibility"
    ]
  },
  "ai-consulting-firms": {
    title: "AI Consulting Firms",
    growth: "+1262%",
    score: 92.7,
    emoji: "🏢",
    hook: "Businesses are desperately seeking AI expertise",
    description: "AI consulting firms offer specialized organizational insights for implementing artificial intelligence solutions in business operations.",
    searchVolume: 1890000,
    searchVolumeChange: "+1262%",
    avgCPC: 8.95,
    competition: "Very High",
    relatedQueries: ["AI implementation", "machine learning consulting", "AI strategy", "digital transformation", "AI adoption"],
    topCountries: [
      { name: "United States", value: 45 },
      { name: "United Kingdom", value: 15 },
      { name: "Germany", value: 12 },
      { name: "Canada", value: 8 },
      { name: "Australia", value: 6 },
      { name: "France", value: 5 },
      { name: "Netherlands", value: 4 },
      { name: "Sweden", value: 3 },
      { name: "Singapore", value: 2 }
    ],
    ageGroups: [
      { name: "25-34", value: 25 },
      { name: "35-44", value: 40 },
      { name: "45-54", value: 25 },
      { name: "55+", value: 10 }
    ],
    timeSeriesData: [
      { name: "Jan", value: 25 },
      { name: "Feb", value: 28 },
      { name: "Mar", value: 35 },
      { name: "Apr", value: 45 },
      { name: "May", value: 58 },
      { name: "Jun", value: 72 },
      { name: "Jul", value: 85 },
      { name: "Aug", value: 98 },
      { name: "Sep", value: 125 },
      { name: "Oct", value: 158 },
      { name: "Nov", value: 195 },
      { name: "Dec", value: 245 }
    ],
    seasonalData: [
      { name: "Q1", value: 45 },
      { name: "Q2", value: 75 },
      { name: "Q3", value: 125 },
      { name: "Q4", value: 185 }
    ],
    relatedTopics: [
      { name: "Digital Transformation", value: 92 },
      { name: "AI Strategy", value: 88 },
      { name: "Machine Learning", value: 75 },
      { name: "Data Analytics", value: 65 },
      { name: "Automation", value: 58 }
    ],
    keyInsights: [
      "Enterprise demand for AI consulting has increased 1262% year-over-year",
      "Average project value ranges from $250K to $2M",
      "Financial services and healthcare sectors show highest demand",
      "95% of searches come from decision-makers (C-level, VPs, Directors)",
      "Q4 shows peak activity as companies plan for next year's digital initiatives"
    ],
    marketOpportunity: "AI consulting represents a $4.2B market opportunity with enterprises willing to pay premium rates for expertise. Average consulting fees range from $200-500/hour.",
    targetAudience: "C-suite executives, IT directors, and digital transformation leaders at mid to large enterprises",
    bestTimeToPost: "Monday-Wednesday, 9-11 AM EST for B2B decision makers",
    contentStrategy: [
      "Publish case studies and ROI calculations",
      "Create whitepapers on industry-specific AI applications",
      "Host webinars featuring successful AI implementations",
      "Develop thought leadership content on AI trends"
    ]
  },
  "how-to-do-seo-for-website": {
    title: "How To Do Seo For Website",
    growth: "+63%",
    score: 69.4,
    emoji: "🔍",
    hook: "SEO expertise is becoming a critical business skill",
    description: "How to do SEO for website refers to the process of optimizing a website to enhance its visibility and ranking in search engine results.",
    searchVolume: 1680000,
    searchVolumeChange: "+63%",
    avgCPC: 4.12,
    competition: "High",
    relatedQueries: ["SEO optimization", "website ranking", "search engine marketing", "keyword research", "on-page SEO"],
    topCountries: [
      { name: "United States", value: 28 },
      { name: "India", value: 25 },
      { name: "United Kingdom", value: 12 },
      { name: "Canada", value: 8 },
      { name: "Australia", value: 7 },
      { name: "Germany", value: 6 },
      { name: "Philippines", value: 5 },
      { name: "Pakistan", value: 4 },
      { name: "South Africa", value: 3 },
      { name: "Nigeria", value: 2 }
    ],
    ageGroups: [
      { name: "18-24", value: 22 },
      { name: "25-34", value: 38 },
      { name: "35-44", value: 25 },
      { name: "45-54", value: 12 },
      { name: "55+", value: 3 }
    ],
    timeSeriesData: [
      { name: "Jan", value: 78 },
      { name: "Feb", value: 82 },
      { name: "Mar", value: 89 },
      { name: "Apr", value: 95 },
      { name: "May", value: 104 },
      { name: "Jun", value: 127 },
      { name: "Jul", value: 118 },
      { name: "Aug", value: 112 },
      { name: "Sep", value: 108 },
      { name: "Oct", value: 115 },
      { name: "Nov", value: 122 },
      { name: "Dec", value: 135 }
    ],
    seasonalData: [
      { name: "Q1", value: 83 },
      { name: "Q2", value: 109 },
      { name: "Q3", value: 113 },
      { name: "Q4", value: 124 }
    ],
    relatedTopics: [
      { name: "Keyword Research", value: 92 },
      { name: "On-Page SEO", value: 88 },
      { name: "Link Building", value: 75 },
      { name: "Technical SEO", value: 65 },
      { name: "Content Marketing", value: 58 }
    ],
    keyInsights: [
      "Small business owners account for 68% of SEO-related searches",
      "Mobile searches for SEO services increase by 45% during business hours",
      "Video content about SEO gets 3x more engagement than text-based content",
      "Local SEO queries show 156% higher conversion rates",
      "DIY SEO tutorials have 89% completion rates when under 10 minutes"
    ],
    marketOpportunity: "The SEO services market is worth $42B globally, with 78% of businesses planning to increase their SEO budget in the next 12 months.",
    targetAudience: "Small business owners, digital marketers, freelancers, and e-commerce entrepreneurs",
    bestTimeToPost: "Tuesday-Thursday, 10 AM - 12 PM EST when business decision-makers are most active",
    contentStrategy: [
      "Create step-by-step SEO tutorials and guides",
      "Develop SEO audit tools and checklists",
      "Share before/after case studies with traffic growth",
      "Build interactive SEO learning resources"
    ]
  },
  "retail-connect": {
    title: "Retail Connect",
    growth: "+611%",
    score: 88.3,
    emoji: "🛒",
    hook: "Retail technology is transforming customer experiences",
    description: "Retail Connect refers to platforms designed to increase communication between retailers and their supply chain partners.",
    searchVolume: 890000,
    searchVolumeChange: "+611%",
    avgCPC: 6.78,
    competition: "Very High",
    relatedQueries: ["retail management", "supply chain software", "inventory management", "retail POS", "omnichannel retail"],
    topCountries: [
      { name: "United States", value: 42 },
      { name: "China", value: 18 },
      { name: "United Kingdom", value: 12 },
      { name: "Germany", value: 8 },
      { name: "France", value: 6 },
      { name: "Canada", value: 5 },
      { name: "Japan", value: 4 },
      { name: "Australia", value: 3 },
      { name: "Netherlands", value: 2 }
    ],
    ageGroups: [
      { name: "25-34", value: 28 },
      { name: "35-44", value: 42 },
      { name: "45-54", value: 22 },
      { name: "55+", value: 8 }
    ],
    timeSeriesData: [
      { name: "Jan", value: 23 },
      { name: "Feb", value: 31 },
      { name: "Mar", value: 56 },
      { name: "Apr", value: 89 },
      { name: "May", value: 134 },
      { name: "Jun", value: 163 },
      { name: "Jul", value: 145 },
      { name: "Aug", value: 128 },
      { name: "Sep", value: 142 },
      { name: "Oct", value: 167 },
      { name: "Nov", value: 189 },
      { name: "Dec", value: 195 }
    ],
    seasonalData: [
      { name: "Q1", value: 37 },
      { name: "Q2", value: 129 },
      { name: "Q3", value: 138 },
      { name: "Q4", value: 184 }
    ],
    relatedTopics: [
      { name: "Supply Chain Management", value: 95 },
      { name: "Inventory Control", value: 82 },
      { name: "POS Systems", value: 76 },
      { name: "Retail Analytics", value: 68 },
      { name: "Omnichannel", value: 55 }
    ],
    keyInsights: [
      "Black Friday and holiday seasons drive 340% increase in retail tech searches",
      "B2B retail software queries peak between 9-11 AM on weekdays",
      "Integration capabilities are mentioned in 87% of retail connect searches",
      "Mobile-first retail solutions see 156% higher click-through rates",
      "Cloud-based retail platforms dominate 78% of new implementations"
    ],
    marketOpportunity: "The retail technology market is projected to reach $31.8B by 2026, with supply chain connectivity solutions representing the fastest-growing segment.",
    targetAudience: "Retail managers, supply chain directors, IT decision-makers at mid-to-large retail chains",
    bestTimeToPost: "Monday-Wednesday, 9-11 AM EST during business planning hours",
    contentStrategy: [
      "Showcase retail transformation case studies",
      "Create ROI calculators for retail tech investments",
      "Develop integration guides and API documentation",
      "Build retail industry trend reports and whitepapers"
    ]
  },
  "hormone-replacement-therapy-for-men": {
    title: "Hormone Replacement Therapy For Men",
    growth: "+500%",
    score: 85.9,
    emoji: "💊",
    hook: "Men's health optimization is becoming mainstream",
    description: "Hormone replacement therapy for men refers to medical treatment that supplements or replaces hormones that naturally decline with age.",
    searchVolume: 1240000,
    searchVolumeChange: "+500%",
    avgCPC: 12.45,
    competition: "Very High",
    relatedQueries: ["testosterone therapy", "men's health clinic", "low T treatment", "hormone optimization", "TRT therapy"],
    topCountries: [
      { name: "United States", value: 68 },
      { name: "Canada", value: 12 },
      { name: "United Kingdom", value: 8 },
      { name: "Australia", value: 6 },
      { name: "Germany", value: 3 },
      { name: "France", value: 2 },
      { name: "Netherlands", value: 1 }
    ],
    ageGroups: [
      { name: "25-34", value: 15 },
      { name: "35-44", value: 35 },
      { name: "45-54", value: 32 },
      { name: "55+", value: 18 }
    ],
    timeSeriesData: [
      { name: "Jan", value: 34 },
      { name: "Feb", value: 45 },
      { name: "Mar", value: 72 },
      { name: "Apr", value: 112 },
      { name: "May", value: 145 },
      { name: "Jun", value: 204 },
      { name: "Jul", value: 178 },
      { name: "Aug", value: 156 },
      { name: "Sep", value: 168 },
      { name: "Oct", value: 189 },
      { name: "Nov", value: 195 },
      { name: "Dec", value: 198 }
    ],
    seasonalData: [
      { name: "Q1", value: 50 },
      { name: "Q2", value: 154 },
      { name: "Q3", value: 167 },
      { name: "Q4", value: 194 }
    ],
    relatedTopics: [
      { name: "Testosterone Therapy", value: 98 },
      { name: "Low T Symptoms", value: 85 },
      { name: "Men's Health", value: 78 },
      { name: "Hormone Testing", value: 65 },
      { name: "Anti-Aging", value: 52 }
    ],
    keyInsights: [
      "Search volume peaks during 'New Year, New Me' season (January-March)",
      "87% of searches occur between 6-9 PM when men research health topics privately",
      "Telehealth hormone therapy queries increased 340% since 2022",
      "Men aged 35-44 represent the highest-value patient demographic",
      "Cost-related searches account for 45% of all hormone therapy queries"
    ],
    marketOpportunity: "The men's hormone replacement therapy market is valued at $3.8B and growing at 6.2% annually, driven by increased awareness and telehealth accessibility.",
    targetAudience: "Men aged 35-55 experiencing low energy, decreased libido, or age-related health concerns",
    bestTimeToPost: "Evenings 6-9 PM EST when target audience researches health topics privately",
    contentStrategy: [
      "Create educational content about hormone decline and symptoms",
      "Develop before/after testimonials and success stories",
      "Build cost comparison tools and insurance guides",
      "Offer free hormone level assessments and consultations"
    ]
  },
  "housing-for-low-income-families": {
    title: "Housing For Low Income Families",
    growth: "+342%",
    score: 91.7,
    emoji: "🏠",
    hook: "Affordable housing solutions are desperately needed",
    description: "Housing for low-income families refers to residential accommodations that are financially accessible to households with limited income.",
    searchVolume: 3250000,
    searchVolumeChange: "+342%",
    avgCPC: 2.15,
    competition: "Medium",
    relatedQueries: ["affordable housing", "low income housing programs", "housing assistance", "section 8 housing", "subsidized housing"],
    topCountries: [
      { name: "United States", value: 78 },
      { name: "United Kingdom", value: 8 },
      { name: "Canada", value: 6 },
      { name: "Australia", value: 3 },
      { name: "Germany", value: 2 },
      { name: "France", value: 1.5 },
      { name: "Netherlands", value: 1 },
      { name: "Sweden", value: 0.5 }
    ],
    ageGroups: [
      { name: "18-24", value: 15 },
      { name: "25-34", value: 35 },
      { name: "35-44", value: 25 },
      { name: "45-54", value: 15 },
      { name: "55+", value: 10 }
    ],
    timeSeriesData: [
      { name: "Jan", value: 45 },
      { name: "Feb", value: 52 },
      { name: "Mar", value: 78 },
      { name: "Apr", value: 124 },
      { name: "May", value: 156 },
      { name: "Jun", value: 199 },
      { name: "Jul", value: 185 },
      { name: "Aug", value: 172 },
      { name: "Sep", value: 165 },
      { name: "Oct", value: 178 },
      { name: "Nov", value: 195 },
      { name: "Dec", value: 210 }
    ],
    seasonalData: [
      { name: "Q1", value: 75 },
      { name: "Q2", value: 165 },
      { name: "Q3", value: 155 },
      { name: "Q4", value: 185 }
    ],
    relatedTopics: [
      { name: "Affordable Housing", value: 95 },
      { name: "Section 8", value: 78 },
      { name: "Housing Assistance", value: 65 },
      { name: "Rent Control", value: 45 },
      { name: "Public Housing", value: 38 }
    ],
    keyInsights: [
      "Search volume spikes during spring months when families typically move",
      "Mobile searches account for 72% of total volume",
      "Average time spent on housing assistance websites: 8.5 minutes",
      "Geographic concentration in urban areas with high cost of living",
      "Peak search times: 7-9 PM when families research after work"
    ],
    marketOpportunity: "The affordable housing crisis has created a $180B market opportunity for innovative housing solutions, with both government and private sector funding available.",
    targetAudience: "Low-income families, single parents, young adults, seniors on fixed incomes",
    bestTimeToPost: "Evenings 7-9 PM EST when target audience is most active online",
    contentStrategy: [
      "Create step-by-step guides for housing applications",
      "Develop local resource directories",
      "Share success stories and testimonials",
      "Provide financial literacy content related to housing"
    ]
  }
};

export default function TrendDetail() {
  const [match, params] = useRoute("/trend/:slug");
  const slug = params?.slug || "";
  
  // Convert slug back to key for lookup
  const trendKey = slug.replace(/-/g, " ").toLowerCase();
  const keyMappings: Record<string, string> = {
    "ai learning": "ai-learning",
    "ai consulting firms": "ai-consulting-firms",
    "3d modeling software": "3d-modeling-software",
    "ai assistant": "ai-assistant",
    "investment strategies": "investment-strategies",
    "intuit quickbooks online": "intuit-quickbooks-online",
    "leadership speakers": "leadership-speakers",
    "how to do seo for website": "how-to-do-seo-for-website",
    "housing for low income families": "housing-for-low-income-families",
    "retail connect": "retail-connect",
    "hormone replacement therapy for men": "hormone-replacement-therapy-for-men",
    "homeowners insurance cost": "homeowners-insurance-cost"
  };
  
  const dataKey = keyMappings[trendKey] || "ai-learning";
  const trend = trendData[dataKey];

  if (!trend) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Trend Not Found</h1>
          <Link href="/trends">
            <Button variant="outline">Back to Trends</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-teal-600 to-emerald-600 text-white">
        <div className="max-w-6xl mx-auto p-8">
          <div className="flex items-center gap-4 mb-6">
            <Link href="/trends">
              <Button variant="ghost" className="text-white hover:bg-white/20">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Trends
              </Button>
            </Link>
          </div>
          
          <div className="flex items-center gap-4 mb-4">
            <span className="text-4xl">{trend.emoji}</span>
            <div>
              <h1 className="text-4xl font-bold mb-2">{trend.title}</h1>
              <div className="flex items-center gap-4">
                <Badge className="bg-white text-teal-600 font-semibold text-lg px-3 py-1">
                  {trend.growth}
                </Badge>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold">{trend.score}</span>
                  <span className="text-teal-100">trending score</span>
                </div>
              </div>
            </div>
          </div>
          
          <p className="text-teal-100 text-lg max-w-4xl mb-4">
            {trend.description}
          </p>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 max-w-4xl">
            <h3 className="font-semibold mb-2">Market Opportunity</h3>
            <p className="text-teal-100">{trend.hook}</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto p-8">
        
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-teal-100 rounded-lg">
                  <Search className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Monthly Searches</p>
                  <p className="text-2xl font-bold text-gray-800">{trend.searchVolume.toLocaleString()}</p>
                  <p className="text-sm text-green-600">{trend.searchVolumeChange}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <BarChart3 className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Avg. CPC</p>
                  <p className="text-2xl font-bold text-gray-800">${trend.avgCPC}</p>
                  <p className="text-sm text-gray-500">per click</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-amber-100 rounded-lg">
                  <TrendingUp className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Competition</p>
                  <p className="text-2xl font-bold text-gray-800">{trend.competition}</p>
                  <p className="text-sm text-gray-500">keyword difficulty</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-purple-100 rounded-lg">
                  <Users className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Target Age</p>
                  <p className="text-2xl font-bold text-gray-800">25-34</p>
                  <p className="text-sm text-gray-500">primary audience</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          
          {/* Search Volume Trend */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-teal-600" />
                Search Volume Trend (12 months)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <CustomLineChart 
                  data={trend.timeSeriesData} 
                  height={256}
                  color="hsl(173, 80%, 35%)"
                />
              </div>
            </CardContent>
          </Card>
          
          {/* Geographic Distribution */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-blue-600" />
                Geographic Distribution
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <CustomBarChart 
                  data={trend.topCountries} 
                  height={256}
                  color="hsl(217, 91%, 60%)"
                />
              </div>
            </CardContent>
          </Card>
          
          {/* Age Demographics */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5 text-purple-600" />
                Age Demographics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <DoughnutChart 
                  data={trend.ageGroups} 
                  height={256}
                  colors={["hsl(268, 84%, 75%)", "hsl(268, 84%, 60%)", "hsl(268, 84%, 45%)", "hsl(268, 84%, 30%)", "hsl(268, 84%, 15%)"]}
                />
              </div>
            </CardContent>
          </Card>
          
          {/* Seasonal Patterns */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-amber-600" />
                Seasonal Patterns
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <CustomBarChart 
                  data={trend.seasonalData} 
                  height={256}
                  color="hsl(45, 93%, 47%)"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Related Topics */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Related Topics & Keywords</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h4 className="font-semibold mb-4">Top Related Topics</h4>
                <div className="h-64">
                  <CustomBarChart 
                    data={trend.relatedTopics} 
                    height={256}
                    color="hsl(153, 76%, 42%)"
                  />
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">Related Search Queries</h4>
                <div className="space-y-3">
                  {trend.relatedQueries.map((query, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="text-gray-700">{query}</span>
                      <Badge variant="outline" className="text-xs">
                        {Math.floor(Math.random() * 50) + 10}% related
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Insights & Strategy */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Key Insights */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-teal-600" />
                Key Insights
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {trend.keyInsights.map((insight, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-teal-500 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-gray-700">{insight}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          
          {/* Market Opportunity & Strategy */}
          <Card>
            <CardHeader>
              <CardTitle>Market Opportunity & Strategy</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-2 text-teal-700">Market Opportunity</h4>
                  <p className="text-gray-700">{trend.marketOpportunity}</p>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-2 text-teal-700">Target Audience</h4>
                  <p className="text-gray-700">{trend.targetAudience}</p>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-2 text-teal-700">Best Time to Post</h4>
                  <p className="text-gray-700">{trend.bestTimeToPost}</p>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-2 text-teal-700">Content Strategy</h4>
                  <div className="space-y-2">
                    {trend.contentStrategy.map((strategy, index) => (
                      <div key={index} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-teal-500 rounded-full mt-2 flex-shrink-0"></div>
                        <p className="text-gray-700">{strategy}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}