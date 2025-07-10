import { Link, useLocation } from "wouter";
import { 
  BarChart3, 
  Database, 
  TrendingUp, 
  DollarSign, 
  Clock, 
  CheckCircle, 
  Target, 
  FileText, 
  User, 
  Users 
} from "lucide-react";

const sidebarItems = [
  { path: "/", icon: BarChart3, label: "Idea of the Day" },
  { path: "/idea-database", icon: Database, label: "Idea Database" },
  { path: "/market-analysis", icon: TrendingUp, label: "Market Analysis" },
  { path: "/pricing-strategy", icon: DollarSign, label: "Pricing Strategy" },
  { path: "/market-timing", icon: Clock, label: "Market Timing" },
  { path: "/proof-signals", icon: CheckCircle, label: "Proof Signals" },
  { path: "/market-gap", icon: Target, label: "Market Gap" },
  { path: "/execution-plan", icon: FileText, label: "Execution Plan" },
  { path: "/founder-assessment", icon: User, label: "Founder Assessment" },
  { path: "/community-signals", icon: Users, label: "Community Signals" },
];

export default function Sidebar() {
  const [location] = useLocation();

  return (
    <div className="w-64 bg-white shadow-lg h-screen overflow-y-auto">
      <div className="p-4">
        <div className="space-y-2">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.path;
            
            return (
              <Link key={item.path} href={item.path}>
                <div className={`
                  flex items-center px-3 py-2 rounded-lg cursor-pointer transition-colors
                  ${isActive 
                    ? 'sidebar-active text-white' 
                    : 'text-slate-custom hover:bg-emerald-50 hover:text-emerald-primary'
                  }
                `}>
                  <Icon className="w-5 h-5 mr-3" />
                  <span className="font-medium">{item.label}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
