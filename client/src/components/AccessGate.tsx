import { ReactNode } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { AuthModal } from '@/components/AuthModal';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Lock, Zap, Crown } from 'lucide-react';

interface AccessGateProps {
  children: ReactNode;
  requiredTier: 'free' | 'pro' | 'enterprise';
  pageName: string;
}

export function AccessGate({ children, requiredTier, pageName }: AccessGateProps) {
  const { user, isAuthenticated } = useAuth();

  // If user is not authenticated and requires anything beyond free
  if (!isAuthenticated && requiredTier !== 'free') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <Card className="max-w-lg w-full text-center">
          <CardContent className="p-8">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Lock className="w-8 h-8 text-gray-400" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-4">
              {requiredTier === 'pro' ? 'Hustle Pro' : 'Enterprise'} Required
            </h2>
            <p className="text-gray-600 mb-6">
              Access to {pageName} requires a {requiredTier === 'pro' ? 'Hustle Pro' : 'Enterprise'} subscription.
            </p>
            <div className="space-y-3">
              <AuthModal defaultTab="signup">
                <Button className="w-full bg-teal-600 hover:bg-teal-700 text-white">
                  <Zap className="w-4 h-4 mr-2" />
                  Get {requiredTier === 'pro' ? 'Hustle Pro' : 'Enterprise'} - ${requiredTier === 'pro' ? '7' : '49'}/month
                </Button>
              </AuthModal>
              <AuthModal>
                <Button variant="outline" className="w-full">
                  Already have an account? Login
                </Button>
              </AuthModal>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // If user is authenticated but doesn't have required tier
  if (isAuthenticated && user) {
    const userTierLevel = user.subscriptionTier === 'free' ? 0 : user.subscriptionTier === 'pro' ? 1 : 2;
    const requiredTierLevel = requiredTier === 'free' ? 0 : requiredTier === 'pro' ? 1 : 2;

    if (userTierLevel < requiredTierLevel) {
      return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
          <Card className="max-w-lg w-full text-center">
            <CardContent className="p-8">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
                {requiredTier === 'pro' ? 
                  <Zap className="w-8 h-8 text-amber-600" /> : 
                  <Crown className="w-8 h-8 text-amber-600" />
                }
              </div>
              <h2 className="text-2xl font-bold text-slate-800 mb-4">
                Upgrade Required
              </h2>
              <p className="text-gray-600 mb-4">
                You're currently on the <Badge variant="secondary">{user.subscriptionTier}</Badge> plan.
              </p>
              <p className="text-gray-600 mb-6">
                Access to {pageName} requires a {requiredTier === 'pro' ? 'Hustle Pro' : 'Enterprise'} subscription.
              </p>
              <Button className="w-full bg-teal-600 hover:bg-teal-700 text-white">
                <Zap className="w-4 h-4 mr-2" />
                Upgrade to {requiredTier === 'pro' ? 'Hustle Pro' : 'Enterprise'} - ${requiredTier === 'pro' ? '7' : '49'}/month
              </Button>
            </CardContent>
          </Card>
        </div>
      );
    }
  }

  // User has access, render the children
  return <>{children}</>;
}