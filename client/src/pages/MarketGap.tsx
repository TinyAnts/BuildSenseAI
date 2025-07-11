import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Target, MapPin, Puzzle, Lightbulb, ExternalLink } from "lucide-react";
import { useEffect } from "react";

const marketGaps = [
  {
    category: "Underserved Segments",
    score: 9,
    icon: <Target className="w-5 h-5 text-red-500" />,
    color: "text-red-500",
    items: [
      {
        title: "Casual Home Declutterers",
        description: "This group is interested in selling a few items without extensive time investment. Current solutions do not fully automate the selling process, leaving a gap for tools that can effortlessly launch items across multiple platforms and multi-platform management and manual entry, deterring them from engaging more fully."
      },
      {
        title: "Multi-Platform Listing Automation",
        description: "Managing multiple listing across platforms like eBay and Etsy is cumbersome and time-consuming. This calls for a tool that can synchronize listings, updates, and sales processes seamlessly. A gap still for current market leaders who focus on single marketplaces."
      }
    ]
  },
  {
    category: "Geographic Opportunities",
    score: 7,
    icon: <MapPin className="w-5 h-5 text-amber-primary" />,
    color: "text-amber-primary",
    items: [
      {
        title: "Suburban and Rural Areas",
        description: "These regions are underserved by current e-commerce platforms that do not address the specific logistical challenges and require more localized service options. The opportunity lies in solutions tailored for non-urban areas where users often face additional logistical challenges and require more localized service options."
      }
    ]
  },
  {
    category: "Integration Opportunities",
    score: 8,
    icon: <Puzzle className="w-5 h-5 text-teal-primary" />,
    color: "text-teal-primary",
    items: [
      {
        title: "Estate and Relocation Services",
        description: "By partnering with estate or relocation service providers, there is an opportunity to offer listing services linked to these life events. This integration could offer direct listing services linked to those events, significantly expanding the user base and increasing their direct impact on consumers' lives."
      }
    ]
  },
  {
    category: "Differentiation Levers",
    score: 9,
    icon: <Lightbulb className="w-5 h-5 text-emerald-primary" />,
    color: "text-emerald-primary",
    items: [
      {
        title: "AI-Powered Pricing Accuracy",
        description: "Leveraging advanced AI capabilities for pricing suggestions can offer a clear differentiation. Providing users with accurate market-driven pricing can enhance trust and adoption, especially among sellers concerned about maximizing value with minimal effort."
      },
      {
        title: "Effortless User Experience",
        description: "Emphasizing simplicity and ease of use can attract users who are deterred by complex listing procedures and competitive pricing complexity. A focus on intuitive design and seamless automated processes can differentiate the product significantly."
      }
    ]
  }
];

export default function MarketGap() {
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="gradient-bg text-white p-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Market Gap Analysis</h1>
          <p className="text-emerald-100 text-lg max-w-3xl">
            A significant market gap lies in providing a seamless, AI-driven "snap-to-list" experience across multiple platforms, addressing the time-consuming and fragmented process currently faced by casual sellers.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-8">
        {/* Overall Rating */}
        <Card className="border border-gray-100 shadow-sm mb-8">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold text-slate-custom mb-2">Overall Rating</h2>
                <p className="text-gray-600">Market gap opportunity assessment</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-emerald-primary mb-2">8/10</div>
                <Badge className="bg-emerald-100 text-emerald-primary">Strong Opportunity</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Market Gap Categories */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-custom mb-6">Gap Analysis</h2>
          <div className="space-y-6">
            {marketGaps.map((gap, index) => (
              <Card key={index} className="border border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      {gap.icon}
                      <h3 className="font-semibold text-slate-custom">{gap.category}</h3>
                    </div>
                    <Badge 
                      variant="secondary" 
                      className={`${gap.color} ${gap.score >= 8 ? 'bg-emerald-100' : gap.score >= 6 ? 'bg-amber-100' : 'bg-red-100'}`}
                    >
                      {gap.score}/10
                    </Badge>
                  </div>
                  
                  <div className="space-y-6">
                    {gap.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="border-l-4 border-gray-200 pl-6">
                        <h4 className="font-medium text-slate-custom mb-3">{item.title}</h4>
                        <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Strategic Implications */}
        <Card className="border border-gray-100 shadow-sm mb-8">
          <CardContent className="p-6">
            <h3 className="text-xl font-bold text-slate-custom mb-4">Strategic Implications</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-emerald-primary mb-3">Market Opportunities</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <Target className="w-4 h-4 text-emerald-primary mt-0.5" />
                    <span>Large underserved casual seller segment</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Target className="w-4 h-4 text-emerald-primary mt-0.5" />
                    <span>Cross-platform automation gap</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Target className="w-4 h-4 text-emerald-primary mt-0.5" />
                    <span>Geographic expansion opportunities</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Target className="w-4 h-4 text-emerald-primary mt-0.5" />
                    <span>Service integration partnerships</span>
                  </li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-teal-primary mb-3">Competitive Advantages</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <Lightbulb className="w-4 h-4 text-teal-primary mt-0.5" />
                    <span>AI-powered pricing accuracy</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Lightbulb className="w-4 h-4 text-teal-primary mt-0.5" />
                    <span>Effortless user experience design</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Lightbulb className="w-4 h-4 text-teal-primary mt-0.5" />
                    <span>Multi-platform automation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Lightbulb className="w-4 h-4 text-teal-primary mt-0.5" />
                    <span>Specialized market focus</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Citations & Sources */}
        <Card className="border border-gray-100 shadow-sm">
          <CardContent className="p-6">
            <h3 className="text-xl font-bold text-slate-custom mb-4">Citations & Sources</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-8 h-8 bg-teal-primary rounded-full flex items-center justify-center text-white font-bold text-sm">
                  101
                </div>
                <a 
                  href="https://www.example101.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-teal-primary hover:text-teal-secondary text-sm flex items-center gap-1"
                >
                  https://www.example101.com
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
