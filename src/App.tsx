import { useState, useEffect } from "react";
import { Toaster } from "@/features/shared/ui/toaster";
import { Toaster as Sonner } from "@/features/shared/ui/sonner";
import { TooltipProvider } from "@/features/shared/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { MysticalBackground } from "@/features/shared/components/MysticalBackground";
import Index from "@/features/auth/Index";
import { AppPage } from "@/features/main/AppPage";
import { AppAdmin } from "@/features/appadmin/Index";
import NotFound from "@/features/shared/NotFound";
import { isDemoModeEnabled } from "@/config/app";
import { DemoMainApp } from "@/features/demo/components/DemoMainApp";
import { AuthService } from "@/plugins/base/services";
import type { User } from '@supabase/supabase-js';
import { Banana } from "lucide-react";
import { AuthProvider } from "@/contexts/AuthContext";

const queryClient = new QueryClient();

// /app ルート用のコンポーネント
const AppRoute = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const currentUser = await AuthService.getCurrentUser();
      setUser(currentUser);
      setIsLoading(false);
    };

    checkAuth();

    // 認証状態変更の監視
    const { data: { subscription } } = AuthService.onAuthStateChange((user) => {
      setUser(user);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await AuthService.signOut();
    setUser(null);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Banana className="w-12 h-12 text-accent mx-auto mb-4 animate-pulse" />
          <p className="text-muted-foreground">読み込み中...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/" replace />;
  }

  return <AppPage user={user} onLogout={handleLogout} />;
};

const App = () => {
  console.log('App rendered', { isDemoModeEnabled: isDemoModeEnabled() });
  
  return (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <MysticalBackground />
        <Toaster />
        <Sonner />
        <BrowserRouter
          future={{
            v7_relativeSplatPath: true,
            v7_startTransition: true
          }}
        >
          <Routes>
            <Route 
              path="/" 
              element={
                isDemoModeEnabled() ? (
                  <Navigate to="/demo" replace />
                ) : (
                  <Index />
                )
              } 
            />
            <Route path="/demo" element={<DemoMainApp />} />
            <Route path="/app/*" element={<AppRoute />} />
            <Route path="/admin/*" element={<AppAdmin />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
  );
};

export default App;
