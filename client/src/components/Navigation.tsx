import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Zap } from "lucide-react";

export default function Navigation() {
  const [location] = useLocation();

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="ml-2 text-xl font-bold text-slate-custom">Build Sense AI</span>
            </Link>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Link 
                href="/idea-database" 
                className={`px-3 py-2 text-sm font-medium ${
                  location.startsWith('/idea-database') 
                    ? 'text-teal-primary' 
                    : 'text-slate-custom hover:text-teal-primary'
                }`}
              >
                Idea Database
              </Link>
              <Link 
                href="/market-analysis" 
                className={`px-3 py-2 text-sm font-medium ${
                  location.startsWith('/market-analysis') 
                    ? 'text-teal-primary' 
                    : 'text-slate-custom hover:text-teal-primary'
                }`}
              >
                Trends
              </Link>
              <a href="#" className="text-slate-custom hover:text-teal-primary px-3 py-2 text-sm font-medium">
                Idea Agent
              </a>
              <a href="#" className="text-slate-custom hover:text-teal-primary px-3 py-2 text-sm font-medium">
                Pricing
              </a>
              <a href="#" className="text-slate-custom hover:text-teal-primary px-3 py-2 text-sm font-medium">
                More
              </a>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button variant="ghost" className="text-slate-custom hover:text-teal-primary">
              Login
            </Button>
            <Button className="bg-teal-primary hover:bg-teal-secondary text-white">
              Sign Up
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
