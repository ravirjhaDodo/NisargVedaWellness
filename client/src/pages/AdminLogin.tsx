import { useState } from 'react';
import { useLocation } from 'wouter';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

export default function AdminLogin() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [apiKey, setApiKey] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (apiKey) {
      localStorage.setItem('adminApiKey', apiKey);
      toast({ title: 'Logged in successfully' });
      setLocation('/admin');
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <Card className="p-8 w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-serif font-light text-foreground mb-2">
            NisargVEDA Admin
          </h1>
          <p className="text-muted-foreground">Enter your admin key to continue</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <Input
              type="password"
              placeholder="Admin API Key"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              required
              data-testid="input-admin-key"
            />
            <p className="text-xs text-muted-foreground mt-2">
              Enter your admin API key from Replit Secrets
            </p>
          </div>
          <Button
            type="submit"
            className="w-full rounded-full"
            data-testid="button-admin-login"
          >
            Login
          </Button>
        </form>
      </Card>
    </div>
  );
}
