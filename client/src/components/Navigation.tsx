import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Zap, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navigation() {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-white/95 backdrop-blur-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center shadow-sm">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-semibold text-slate-800">Build Sense AI</span>
            </Link>
          </div>
          
          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link 
              href="/" 
              className={`text-sm font-medium transition-colors duration-200 ${
                location === '/' 
                  ? 'text-teal-600 border-b-2 border-teal-600 pb-4' 
                  : 'text-slate-600 hover:text-teal-600'
              }`}
            >
              Somebody build this app!
            </Link>
            <Link 
              href="/idea-database" 
              className={`text-sm font-medium transition-colors duration-200 ${
                location.startsWith('/idea-database') 
                  ? 'text-teal-600 border-b-2 border-teal-600 pb-4' 
                  : 'text-slate-600 hover:text-teal-600'
              }`}
            >
              Idea Database
            </Link>
            <Link 
              href="/trends" 
              className={`text-sm font-medium transition-colors duration-200 ${
                location.startsWith('/trends') 
                  ? 'text-teal-600 border-b-2 border-teal-600 pb-4' 
                  : 'text-slate-600 hover:text-teal-600'
              }`}
            >
              Trends
            </Link>
            <Link 
              href="/idea-agent" 
              className={`text-sm font-medium transition-colors duration-200 ${
                location.startsWith('/idea-agent') 
                  ? 'text-teal-600 border-b-2 border-teal-600 pb-4' 
                  : 'text-slate-600 hover:text-teal-600'
              }`}
            >
              Idea Agent
            </Link>
            <Link 
              href="/pricing" 
              className={`text-sm font-medium transition-colors duration-200 ${
                location.startsWith('/pricing') 
                  ? 'text-teal-600 border-b-2 border-teal-600 pb-4' 
                  : 'text-slate-600 hover:text-teal-600'
              }`}
            >
              Pricing
            </Link>
          </div>
          
          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            <Button 
              variant="ghost" 
              className="text-slate-600 hover:text-teal-600 hover:bg-teal-50 font-medium"
            >
              Login
            </Button>
            <Button 
              className="bg-teal-600 hover:bg-teal-700 text-white font-medium px-6 py-2 rounded-lg shadow-sm transition-all duration-200"
            >
              Sign Up
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-slate-600 hover:text-teal-600"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-100 bg-white/95 backdrop-blur-sm">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link 
                href="/" 
                className={`block px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                  location === '/' 
                    ? 'text-teal-600 bg-teal-50 rounded-lg' 
                    : 'text-slate-600 hover:text-teal-600 hover:bg-teal-50 rounded-lg'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Somebody build this app!
              </Link>
              <Link 
                href="/idea-database" 
                className={`block px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                  location.startsWith('/idea-database') 
                    ? 'text-teal-600 bg-teal-50 rounded-lg' 
                    : 'text-slate-600 hover:text-teal-600 hover:bg-teal-50 rounded-lg'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Idea Database
              </Link>
              <Link 
                href="/trends" 
                className={`block px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                  location.startsWith('/trends') 
                    ? 'text-teal-600 bg-teal-50 rounded-lg' 
                    : 'text-slate-600 hover:text-teal-600 hover:bg-teal-50 rounded-lg'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Trends
              </Link>
              <Link 
                href="/idea-agent" 
                className={`block px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                  location.startsWith('/idea-agent') 
                    ? 'text-teal-600 bg-teal-50 rounded-lg' 
                    : 'text-slate-600 hover:text-teal-600 hover:bg-teal-50 rounded-lg'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Idea Agent
              </Link>
              <Link 
                href="/pricing" 
                className={`block px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                  location.startsWith('/pricing') 
                    ? 'text-teal-600 bg-teal-50 rounded-lg' 
                    : 'text-slate-600 hover:text-teal-600 hover:bg-teal-50 rounded-lg'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Pricing
              </Link>
            </div>
            <div className="px-2 pt-2 pb-3 border-t border-gray-100 space-y-2">
              <Button 
                variant="ghost" 
                className="w-full text-left text-slate-600 hover:text-teal-600 hover:bg-teal-50 font-medium justify-start"
              >
                Login
              </Button>
              <Button 
                className="w-full bg-teal-600 hover:bg-teal-700 text-white font-medium rounded-lg shadow-sm transition-all duration-200"
              >
                Sign Up
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
