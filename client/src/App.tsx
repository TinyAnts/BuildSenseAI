import { Switch, Route } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navigation from "@/components/Navigation";
import Sidebar from "@/components/Sidebar";
import Dashboard from "@/pages/Dashboard";
import IdeaDatabase from "@/pages/IdeaDatabase";
import Trends from "@/pages/Trends";
import IdeaAgent from "@/pages/IdeaAgent";
import Pricing from "@/pages/Pricing";
import MarketAnalysis from "@/pages/MarketAnalysis";
import PricingStrategy from "@/pages/PricingStrategy";
import MarketTiming from "@/pages/MarketTiming";
import ProofSignals from "@/pages/ProofSignals";
import MarketGap from "@/pages/MarketGap";
import ExecutionPlan from "@/pages/ExecutionPlan";
import FounderAssessment from "@/pages/FounderAssessment";
import CommunitySignals from "@/pages/CommunitySignals";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <div className="min-h-screen bg-cream">
      <Navigation />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 overflow-y-auto">
          <Switch>
            <Route path="/" component={Dashboard} />
            <Route path="/idea-database" component={IdeaDatabase} />
            <Route path="/trends" component={Trends} />
            <Route path="/idea-agent" component={IdeaAgent} />
            <Route path="/pricing" component={Pricing} />
            <Route path="/market-analysis" component={MarketAnalysis} />
            <Route path="/pricing-strategy" component={PricingStrategy} />
            <Route path="/market-timing" component={MarketTiming} />
            <Route path="/proof-signals" component={ProofSignals} />
            <Route path="/market-gap" component={MarketGap} />
            <Route path="/execution-plan" component={ExecutionPlan} />
            <Route path="/founder-assessment" component={FounderAssessment} />
            <Route path="/community-signals" component={CommunitySignals} />
            <Route component={NotFound} />
          </Switch>
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
