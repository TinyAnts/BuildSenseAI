import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Mail, Sparkles, X } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

interface EmailCaptureProps {
  onClose?: () => void;
  source?: string;
  className?: string;
}

export default function EmailCapture({ onClose, source = "website", className = "" }: EmailCaptureProps) {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const subscribeEmailMutation = useMutation({
    mutationFn: async (email: string) => {
      return await apiRequest('/api/email-subscribe', {
        method: 'POST',
        body: JSON.stringify({ email, source })
      });
    },
    onSuccess: () => {
      setIsSubmitted(true);
      toast({
        title: "Successfully Subscribed!",
        description: "You'll receive our daily idea newsletter and exclusive insights.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Subscription Failed",
        description: error.message || "Failed to subscribe. Please try again.",
        variant: "destructive",
      });
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast({
        title: "Invalid Email",
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
      return;
    }

    subscribeEmailMutation.mutate(email);
  };

  if (isSubmitted) {
    return (
      <Card className={`border-2 border-emerald-200 bg-emerald-50 ${className}`}>
        <CardContent className="p-6">
          <div className="text-center">
            <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-6 h-6 text-emerald-600" />
            </div>
            <h3 className="text-lg font-semibold text-emerald-800 mb-2">
              Welcome to Build Sense AI!
            </h3>
            <p className="text-emerald-700 text-sm mb-4">
              You're now subscribed to our daily idea newsletter. Check your inbox for a welcome message!
            </p>
            {onClose && (
              <Button 
                variant="outline" 
                size="sm" 
                onClick={onClose}
                className="border-emerald-300 text-emerald-700 hover:bg-emerald-100"
              >
                <X className="w-4 h-4 mr-2" />
                Close
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={`border-2 border-teal-200 bg-gradient-to-br from-teal-50 to-emerald-50 ${className}`}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center">
              <Mail className="w-5 h-5 text-teal-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-800">
                Get Daily Startup Ideas
              </h3>
              <p className="text-gray-600 text-sm">
                Join thousands of entrepreneurs getting AI-powered business insights
              </p>
            </div>
          </div>
          {onClose && (
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="w-4 h-4" />
            </Button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex gap-2">
            <Input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1"
              required
            />
            <Button 
              type="submit"
              className="bg-teal-600 hover:bg-teal-700 text-white"
              disabled={subscribeEmailMutation.isPending}
            >
              {subscribeEmailMutation.isPending ? 'Subscribing...' : 'Subscribe'}
            </Button>
          </div>
          
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="text-xs">
              <Sparkles className="w-3 h-3 mr-1" />
              Free
            </Badge>
            <span className="text-xs text-gray-500">
              Daily idea of the day + market insights • Unsubscribe anytime
            </span>
          </div>
        </form>

        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex items-center justify-between text-xs text-gray-500">
            <span>✓ No spam, ever</span>
            <span>✓ Unsubscribe anytime</span>
            <span>✓ 10k+ subscribers</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}