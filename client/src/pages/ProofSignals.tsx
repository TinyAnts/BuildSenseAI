import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronDown, Frown, Clock, AlertCircle, Users, ExternalLink } from "lucide-react";
import { useState, useEffect } from "react";

const proofSignals = [
  {
    category: "Emotional Frustration Signals",
    score: 7,
    icon: <Frown className="w-5 h-5 text-red-500" />,
    color: "text-red-500",
    items: [
      {
        title: "Reddit Community Activity",
        description: "subreddit has 108k members, r/Flipping 147k, indicating strong interest in streamlining selling processes"
      },
      {
        title: "Search Demand for Solutions",
        description: "Continued upward trend in searches for 'best apps to sell things' shows consistent frustration with current options"
      }
    ]
  },
  {
    category: "Time-Sensitive Needs",
    score: 8,
    icon: <Clock className="w-5 h-5 text-amber-primary" />,
    color: "text-amber-primary",
    items: [
      {
        title: "YouTube View Counts",
        description: "Videos on selling and reselling apps often exceed 10k views, indicating urgency for quick and easy solutions"
      },
      {
        title: "Google Trends",
        description: "Search term 'best apps to sell stuff' shows consistent high volume, reflecting time-scarcity in manual selling processes"
      }
    ]
  },
  {
    category: "Systemic Barriers",
    score: 6,
    icon: <AlertCircle className="w-5 h-5 text-copper-primary" />,
    color: "text-copper-primary",
    items: [
      {
        title: "Platform Fragmentation",
        description: "Managing selling across eBay, Etsy, and others creates a challenge, highlighting systemic barriers"
      },
      {
        title: "Real-Time AI Vision",
        description: "Challenges in accurate AI pricing and item recognition might existing systemic barriers"
      }
    ]
  },
  {
    category: "Community Demand & Engagement",
    score: 9,
    icon: <Users className="w-5 h-5 text-emerald-primary" />,
    color: "text-emerald-primary",
    items: [
      {
        title: "Reddit and Facebook Groups",
        description: "subreddit has 839k members, and high engagement in Facebook groups for selling"
      },
      {
        title: "Search Volume Trends",
        description: "Strong search volume optimizes 'Mercari app' and 'Mercari app' reflect a community keen on"
      }
    ]
  }
];

const citations = [
  "https://reddit.com/r/selling",
  "https://trends.google.com",
  "https://youtube.com",
  "https://facebook.com",
  "https://www.computerworld.com",
  "https://www.forbes.com"
];

export default function ProofSignals() {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="gradient-bg text-white p-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Proof Signals</h1>
          <p className="text-emerald-100 text-lg max-w-3xl">
            The Home Sale Helper app idea fulfills unmet needs for seamless, automated item resale, evidenced by demand for AI-driven tools and marketplace integrations.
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
                <p className="text-gray-600">Evidence strength across key signal categories</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-emerald-primary mb-2">8/10</div>
                <Badge className="bg-emerald-100 text-emerald-primary">Strong Evidence</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Signal Categories */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-custom mb-6">Evidence Categories</h2>
          <div className="space-y-4">
            {proofSignals.map((signal, index) => (
              <Card key={index} className="border border-gray-200">
                <Collapsible>
                  <CollapsibleTrigger 
                    onClick={() => toggleSection(signal.category)}
                    className="w-full"
                  >
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          {signal.icon}
                          <h3 className="font-semibold text-slate-custom">{signal.category}</h3>
                        </div>
                        <div className="flex items-center gap-3">
                          <Badge 
                            variant="secondary" 
                            className={`${signal.color} ${signal.score >= 8 ? 'bg-emerald-100' : signal.score >= 6 ? 'bg-amber-100' : 'bg-red-100'}`}
                          >
                            {signal.score}/10
                          </Badge>
                          <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${
                            expandedSection === signal.category ? 'rotate-180' : ''
                          }`} />
                        </div>
                      </div>
                    </CardContent>
                  </CollapsibleTrigger>
                  
                  <CollapsibleContent>
                    <CardContent className="px-6 pb-6 pt-0">
                      <div className="space-y-4">
                        {signal.items.map((item, itemIndex) => (
                          <div key={itemIndex} className="border-l-4 border-gray-200 pl-4">
                            <h4 className="font-medium text-slate-custom mb-2">{item.title}</h4>
                            <p className="text-sm text-gray-600">{item.description}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </CollapsibleContent>
                </Collapsible>
              </Card>
            ))}
          </div>
        </div>

        {/* Community Signals Action */}
        <Card className="border border-gray-100 shadow-sm mb-8">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-slate-custom mb-2">Want to go deeper?</h3>
                <p className="text-gray-600">Explore detailed community signals, including Reddit, YouTube, Facebook, and more.</p>
              </div>
              <Button className="bg-teal-primary hover:bg-teal-secondary text-white">
                Explore Community Signals →
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Citations & Sources */}
        <Card className="border border-gray-100 shadow-sm">
          <CardContent className="p-6">
            <h3 className="text-xl font-bold text-slate-custom mb-4">Citations & Sources</h3>
            <div className="space-y-3">
              {citations.map((citation, index) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-teal-primary rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {index + 1}
                  </div>
                  <a 
                    href={citation} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-teal-primary hover:text-teal-secondary text-sm flex items-center gap-1"
                  >
                    {citation}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
