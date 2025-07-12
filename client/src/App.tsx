import { Switch, Route } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/contexts/AuthContext";
import Navigation from "@/components/Navigation";
import Dashboard from "@/pages/Dashboard";
import IdeaDatabase from "@/pages/IdeaDatabase";
import IdeaDetail from "@/pages/IdeaDetail";
import Trends from "@/pages/Trends";
import TrendDetail from "@/pages/TrendDetail";
import IdeaAgent from "@/pages/IdeaAgent";
import ValidationDetail from "@/pages/ValidationDetail";
import Pricing from "@/pages/Pricing";
import MarketAnalysis from "@/pages/MarketAnalysis";
import PricingStrategy from "@/pages/PricingStrategy";
import MarketTiming from "@/pages/MarketTiming";
import ProofSignals from "@/pages/ProofSignals";
import MarketGap from "@/pages/MarketGap";
import ExecutionPlan from "@/pages/ExecutionPlan";
import FounderAssessment from "@/pages/FounderAssessment";
import CommunitySignals from "@/pages/CommunitySignals";
import Blog from "@/pages/Blog";
import BlogPost from "@/pages/BlogPost";
import AccountSettings from "@/pages/AccountSettings";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <div className="min-h-screen bg-cream">
      <Navigation />
      <main className="overflow-y-auto">
        <Switch>
          <Route path="/" component={Dashboard} />
          <Route path="/idea-database" component={IdeaDatabase} />
          <Route path="/idea/:id" component={IdeaDetail} />
          <Route path="/trends" component={Trends} />
          <Route path="/trend/:slug" component={TrendDetail} />
          <Route path="/idea-agent" component={IdeaAgent} />
          <Route path="/validation/:id" component={ValidationDetail} />
          <Route path="/pricing" component={Pricing} />
          <Route path="/market-analysis" component={MarketAnalysis} />
          <Route path="/pricing-strategy" component={PricingStrategy} />
          <Route path="/market-timing" component={MarketTiming} />
          <Route path="/proof-signals" component={ProofSignals} />
          <Route path="/market-gap" component={MarketGap} />
          <Route path="/execution-plan" component={ExecutionPlan} />
          <Route path="/founder-assessment" component={FounderAssessment} />
          <Route path="/community-signals" component={CommunitySignals} />
          <Route path="/blog" component={Blog} />
          <Route path="/blog/:slug" component={BlogPost} />
          <Route path="/account-settings" component={AccountSettings} />
          <Route component={NotFound} />
        </Switch>
      </main>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
