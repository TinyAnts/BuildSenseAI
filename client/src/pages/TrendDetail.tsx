import { useRoute } from "wouter";
import { useEffect } from "react";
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
  "3d-modeling-software": {
    title: "3D Modeling Software",
    growth: "+178%",
    score: 78.5,
    emoji: "🎯",
    hook: "3D modeling is becoming essential across industries",
    description: "3D modeling software refers to specialized computer programs that create three-dimensional representations of objects and scenes.",
    searchVolume: 2100000,
    searchVolumeChange: "+178%",
    avgCPC: 5.67,
    competition: "High",
    relatedQueries: ["3D design software", "CAD modeling", "blender tutorials", "3D animation", "product design"],
    topCountries: [
      { name: "United States", value: 32 },
      { name: "India", value: 18 },
      { name: "China", value: 15 },
      { name: "United Kingdom", value: 8 },
      { name: "Germany", value: 7 },
      { name: "Canada", value: 6 },
      { name: "France", value: 5 },
      { name: "Japan", value: 4 },
      { name: "Brazil", value: 3 },
      { name: "Australia", value: 2 }
    ],
    ageGroups: [
      { name: "18-24", value: 35 },
      { name: "25-34", value: 40 },
      { name: "35-44", value: 18 },
      { name: "45-54", value: 5 },
      { name: "55+", value: 2 }
    ],
    timeSeriesData: [
      { name: "Jan", value: 89 },
      { name: "Feb", value: 95 },
      { name: "Mar", value: 108 },
      { name: "Apr", value: 125 },
      { name: "May", value: 142 },
      { name: "Jun", value: 156 },
      { name: "Jul", value: 148 },
      { name: "Aug", value: 135 },
      { name: "Sep", value: 165 },
      { name: "Oct", value: 178 },
      { name: "Nov", value: 185 },
      { name: "Dec", value: 192 }
    ],
    seasonalData: [
      { name: "Q1", value: 97 },
      { name: "Q2", value: 141 },
      { name: "Q3", value: 149 },
      { name: "Q4", value: 185 }
    ],
    relatedTopics: [
      { name: "Blender", value: 92 },
      { name: "AutoCAD", value: 88 },
      { name: "Maya", value: 75 },
      { name: "SolidWorks", value: 68 },
      { name: "SketchUp", value: 55 }
    ],
    keyInsights: [
      "Gaming and VR industries drive 45% of 3D modeling software demand",
      "Student searches peak during fall semester (September-October)",
      "Free vs paid software comparisons account for 67% of research queries",
      "YouTube tutorials influence 89% of software selection decisions",
      "Architecture and engineering sectors show highest commercial adoption"
    ],
    marketOpportunity: "The 3D modeling software market is valued at $15.8B with 12.8% annual growth, driven by gaming, VR, and manufacturing industries.",
    targetAudience: "Students, game developers, architects, engineers, and creative professionals",
    bestTimeToPost: "Evenings 6-9 PM EST when students and freelancers are most active",
    contentStrategy: [
      "Create beginner-friendly tutorial series",
      "Showcase industry-specific use cases",
      "Develop free vs paid software comparison guides",
      "Build project-based learning resources"
    ]
  },
  "ai-assistant": {
    title: "AI Assistant",
    growth: "+461%",
    score: 94.2,
    emoji: "🤖",
    hook: "AI assistants are revolutionizing productivity",
    description: "AI assistant refers to software applications that use artificial intelligence to help users accomplish tasks and provide intelligent support.",
    searchVolume: 3450000,
    searchVolumeChange: "+461%",
    avgCPC: 7.23,
    competition: "Very High",
    relatedQueries: ["ChatGPT", "virtual assistant", "AI productivity tools", "voice assistant", "AI chatbot"],
    topCountries: [
      { name: "United States", value: 38 },
      { name: "India", value: 20 },
      { name: "China", value: 12 },
      { name: "United Kingdom", value: 8 },
      { name: "Germany", value: 6 },
      { name: "Canada", value: 5 },
      { name: "France", value: 4 },
      { name: "Japan", value: 3 },
      { name: "Brazil", value: 2 },
      { name: "Australia", value: 2 }
    ],
    ageGroups: [
      { name: "18-24", value: 25 },
      { name: "25-34", value: 42 },
      { name: "35-44", value: 22 },
      { name: "45-54", value: 8 },
      { name: "55+", value: 3 }
    ],
    timeSeriesData: [
      { name: "Jan", value: 156 },
      { name: "Feb", value: 178 },
      { name: "Mar", value: 195 },
      { name: "Apr", value: 225 },
      { name: "May", value: 268 },
      { name: "Jun", value: 289 },
      { name: "Jul", value: 275 },
      { name: "Aug", value: 252 },
      { name: "Sep", value: 298 },
      { name: "Oct", value: 325 },
      { name: "Nov", value: 342 },
      { name: "Dec", value: 365 }
    ],
    seasonalData: [
      { name: "Q1", value: 176 },
      { name: "Q2", value: 261 },
      { name: "Q3", value: 275 },
      { name: "Q4", value: 344 }
    ],
    relatedTopics: [
      { name: "ChatGPT", value: 98 },
      { name: "Productivity", value: 85 },
      { name: "Automation", value: 78 },
      { name: "Voice Assistant", value: 65 },
      { name: "Workflow", value: 52 }
    ],
    keyInsights: [
      "Business productivity use cases dominate 72% of AI assistant searches",
      "Mobile app downloads spike during commute hours (8-9 AM, 5-6 PM)",
      "Integration capabilities are the #1 factor in enterprise adoption",
      "Privacy concerns mentioned in 34% of AI assistant research queries",
      "Subscription-based models show 156% higher user retention"
    ],
    marketOpportunity: "The AI assistant market is projected to reach $25.6B by 2026, with enterprise adoption driving 68% of growth.",
    targetAudience: "Business professionals, students, developers, and productivity enthusiasts",
    bestTimeToPost: "Weekday mornings 8-10 AM EST when professionals seek productivity solutions",
    contentStrategy: [
      "Demonstrate real-world productivity use cases",
      "Create integration tutorials and workflows",
      "Address privacy and security concerns",
      "Build industry-specific AI assistant guides"
    ]
  },
  "investment-strategies": {
    title: "Investment Strategies",
    growth: "+58%",
    score: 82.1,
    emoji: "📈",
    hook: "Smart investing is becoming more accessible",
    description: "Investment strategies refer to systematic plans designed to guide investment decisions and maximize returns while managing risk.",
    searchVolume: 2780000,
    searchVolumeChange: "+58%",
    avgCPC: 9.45,
    competition: "Very High",
    relatedQueries: ["portfolio diversification", "value investing", "index funds", "retirement planning", "risk management"],
    topCountries: [
      { name: "United States", value: 52 },
      { name: "United Kingdom", value: 12 },
      { name: "Canada", value: 8 },
      { name: "Australia", value: 7 },
      { name: "Germany", value: 6 },
      { name: "India", value: 5 },
      { name: "Singapore", value: 4 },
      { name: "France", value: 3 },
      { name: "Netherlands", value: 2 },
      { name: "Switzerland", value: 1 }
    ],
    ageGroups: [
      { name: "18-24", value: 12 },
      { name: "25-34", value: 35 },
      { name: "35-44", value: 28 },
      { name: "45-54", value: 18 },
      { name: "55+", value: 7 }
    ],
    timeSeriesData: [
      { name: "Jan", value: 225 },
      { name: "Feb", value: 198 },
      { name: "Mar", value: 245 },
      { name: "Apr", value: 267 },
      { name: "May", value: 289 },
      { name: "Jun", value: 312 },
      { name: "Jul", value: 295 },
      { name: "Aug", value: 278 },
      { name: "Sep", value: 298 },
      { name: "Oct", value: 325 },
      { name: "Nov", value: 342 },
      { name: "Dec", value: 358 }
    ],
    seasonalData: [
      { name: "Q1", value: 223 },
      { name: "Q2", value: 289 },
      { name: "Q3", value: 290 },
      { name: "Q4", value: 342 }
    ],
    relatedTopics: [
      { name: "Portfolio Management", value: 92 },
      { name: "Risk Assessment", value: 88 },
      { name: "Market Analysis", value: 75 },
      { name: "Asset Allocation", value: 68 },
      { name: "Financial Planning", value: 55 }
    ],
    keyInsights: [
      "New Year financial resolutions drive 45% spike in January searches",
      "Market volatility periods see 234% increase in strategy research",
      "Millennial investors prefer ESG and tech-focused strategies",
      "Retirement planning queries peak among 35-44 age group",
      "Robo-advisor comparisons account for 28% of investment strategy searches"
    ],
    marketOpportunity: "The investment advisory market is worth $89.2B with digital platforms capturing 34% of new asset flows.",
    targetAudience: "Young professionals, pre-retirees, and DIY investors seeking systematic approaches",
    bestTimeToPost: "Sunday evenings 6-8 PM EST when people plan their financial week",
    contentStrategy: [
      "Create beginner-friendly investment guides",
      "Develop risk assessment tools and calculators",
      "Share market analysis and strategy updates",
      "Build retirement planning resources"
    ]
  },
  "intuit-quickbooks-online": {
    title: "Intuit QuickBooks Online",
    growth: "+118%",
    score: 76.8,
    emoji: "💼",
    hook: "Small businesses are digitizing their accounting",
    description: "Intuit QuickBooks Online refers to a cloud-based accounting software designed to help small and medium businesses manage their finances.",
    searchVolume: 1890000,
    searchVolumeChange: "+118%",
    avgCPC: 15.67,
    competition: "Very High",
    relatedQueries: ["accounting software", "bookkeeping", "small business accounting", "tax preparation", "expense tracking"],
    topCountries: [
      { name: "United States", value: 78 },
      { name: "Canada", value: 8 },
      { name: "United Kingdom", value: 5 },
      { name: "Australia", value: 4 },
      { name: "India", value: 2 },
      { name: "Germany", value: 1.5 },
      { name: "France", value: 1 },
      { name: "Netherlands", value: 0.5 }
    ],
    ageGroups: [
      { name: "25-34", value: 32 },
      { name: "35-44", value: 38 },
      { name: "45-54", value: 22 },
      { name: "55+", value: 8 }
    ],
    timeSeriesData: [
      { name: "Jan", value: 145 },
      { name: "Feb", value: 158 },
      { name: "Mar", value: 189 },
      { name: "Apr", value: 167 },
      { name: "May", value: 178 },
      { name: "Jun", value: 195 },
      { name: "Jul", value: 185 },
      { name: "Aug", value: 172 },
      { name: "Sep", value: 198 },
      { name: "Oct", value: 212 },
      { name: "Nov", value: 225 },
      { name: "Dec", value: 245 }
    ],
    seasonalData: [
      { name: "Q1", value: 164 },
      { name: "Q2", value: 180 },
      { name: "Q3", value: 185 },
      { name: "Q4", value: 227 }
    ],
    relatedTopics: [
      { name: "Tax Season", value: 95 },
      { name: "Bookkeeping", value: 88 },
      { name: "Payroll", value: 75 },
      { name: "Invoicing", value: 68 },
      { name: "Expense Tracking", value: 55 }
    ],
    keyInsights: [
      "Tax season (January-April) drives 67% of new user signups",
      "Small business owners research accounting software during evening hours",
      "Mobile app usage increases 45% during business travel periods",
      "Integration capabilities with banks are the #1 decision factor",
      "Subscription pricing concerns mentioned in 56% of comparison searches"
    ],
    marketOpportunity: "The accounting software market is valued at $12.4B with small business segment growing 15% annually.",
    targetAudience: "Small business owners, freelancers, accountants, and financial managers",
    bestTimeToPost: "Weekday evenings 6-8 PM EST when business owners handle finances",
    contentStrategy: [
      "Create tax preparation guides and checklists",
      "Develop small business accounting tutorials",
      "Build integration setup guides",
      "Share cost-benefit analysis tools"
    ]
  },
  "leadership-speakers": {
    title: "Leadership Speakers",
    growth: "+68%",
    score: 71.2,
    emoji: "🎤",
    hook: "Corporate leadership development is booming",
    description: "Leadership speakers refer to professional speakers who deliver presentations and workshops on leadership development and management skills.",
    searchVolume: 890000,
    searchVolumeChange: "+68%",
    avgCPC: 8.95,
    competition: "High",
    relatedQueries: ["keynote speakers", "corporate training", "leadership development", "motivational speakers", "executive coaching"],
    topCountries: [
      { name: "United States", value: 68 },
      { name: "United Kingdom", value: 12 },
      { name: "Canada", value: 8 },
      { name: "Australia", value: 5 },
      { name: "Germany", value: 3 },
      { name: "Singapore", value: 2 },
      { name: "Netherlands", value: 1 },
      { name: "France", value: 1 }
    ],
    ageGroups: [
      { name: "25-34", value: 25 },
      { name: "35-44", value: 42 },
      { name: "45-54", value: 25 },
      { name: "55+", value: 8 }
    ],
    timeSeriesData: [
      { name: "Jan", value: 89 },
      { name: "Feb", value: 95 },
      { name: "Mar", value: 108 },
      { name: "Apr", value: 125 },
      { name: "May", value: 142 },
      { name: "Jun", value: 156 },
      { name: "Jul", value: 148 },
      { name: "Aug", value: 135 },
      { name: "Sep", value: 165 },
      { name: "Oct", value: 178 },
      { name: "Nov", value: 185 },
      { name: "Dec", value: 192 }
    ],
    seasonalData: [
      { name: "Q1", value: 97 },
      { name: "Q2", value: 141 },
      { name: "Q3", value: 149 },
      { name: "Q4", value: 185 }
    ],
    relatedTopics: [
      { name: "Corporate Training", value: 92 },
      { name: "Executive Development", value: 85 },
      { name: "Team Building", value: 78 },
      { name: "Public Speaking", value: 65 },
      { name: "Change Management", value: 52 }
    ],
    keyInsights: [
      "Corporate event planning peaks in Q4 for next year's conferences",
      "Virtual speaking engagements increased 340% since remote work adoption",
      "Leadership development budgets are 23% higher in tech companies",
      "Employee retention programs drive 45% of leadership speaker bookings",
      "Diversity and inclusion topics represent fastest-growing speaking category"
    ],
    marketOpportunity: "The corporate training market is valued at $87.6B with leadership development representing 31% of total spending.",
    targetAudience: "HR managers, event planners, corporate executives, and learning & development professionals",
    bestTimeToPost: "Weekday mornings 9-11 AM EST when corporate planners research speakers",
    contentStrategy: [
      "Showcase speaker credentials and testimonials",
      "Create topic-specific speaking portfolios",
      "Develop virtual event presentation samples",
      "Build corporate training ROI calculators"
    ]
  },
  "homeowners-insurance-cost": {
    title: "Homeowners Insurance Cost",
    growth: "+243%",
    score: 79.6,
    emoji: "🏡",
    hook: "Insurance costs are forcing homeowners to find alternatives",
    description: "Homeowners insurance cost refers to the premium and expenses associated with protecting one's home and property against various risks.",
    searchVolume: 2340000,
    searchVolumeChange: "+243%",
    avgCPC: 11.23,
    competition: "Very High",
    relatedQueries: ["home insurance quotes", "property insurance", "insurance comparison", "flood insurance", "dwelling coverage"],
    topCountries: [
      { name: "United States", value: 89 },
      { name: "Canada", value: 6 },
      { name: "United Kingdom", value: 3 },
      { name: "Australia", value: 2 }
    ],
    ageGroups: [
      { name: "25-34", value: 28 },
      { name: "35-44", value: 35 },
      { name: "45-54", value: 25 },
      { name: "55+", value: 12 }
    ],
    timeSeriesData: [
      { name: "Jan", value: 67 },
      { name: "Feb", value: 78 },
      { name: "Mar", value: 98 },
      { name: "Apr", value: 134 },
      { name: "May", value: 167 },
      { name: "Jun", value: 230 },
      { name: "Jul", value: 215 },
      { name: "Aug", value: 198 },
      { name: "Sep", value: 189 },
      { name: "Oct", value: 205 },
      { name: "Nov", value: 225 },
      { name: "Dec", value: 245 }
    ],
    seasonalData: [
      { name: "Q1", value: 81 },
      { name: "Q2", value: 177 },
      { name: "Q3", value: 201 },
      { name: "Q4", value: 225 }
    ],
    relatedTopics: [
      { name: "Hurricane Season", value: 95 },
      { name: "Home Values", value: 88 },
      { name: "Claims Process", value: 75 },
      { name: "Deductibles", value: 68 },
      { name: "Coverage Options", value: 55 }
    ],
    keyInsights: [
      "Hurricane season (June-November) drives 78% of insurance cost searches",
      "Home buying season correlates with 156% increase in insurance queries",
      "Climate change concerns mentioned in 45% of insurance research",
      "Mortgage requirement searches peak during spring home buying season",
      "State-specific insurance costs vary by up to 340% across US regions"
    ],
    marketOpportunity: "The homeowners insurance market is valued at $102.4B with annual premium increases of 8-12% creating comparison shopping opportunities.",
    targetAudience: "Homeowners, prospective home buyers, and property investors",
    bestTimeToPost: "Evenings 6-8 PM EST when homeowners research insurance options",
    contentStrategy: [
      "Create state-by-state insurance cost guides",
      "Develop insurance comparison tools",
      "Share money-saving tips and discounts",
      "Build natural disaster preparedness content"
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
  
  // Scroll to top when component mounts or slug changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);
  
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