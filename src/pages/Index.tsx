import { useState, useEffect } from "react";
import { AuthPage } from "@/components/AuthPage";
import { MainApp } from "@/components/MainApp";
import AuthService from "@/plugins/sugoude/bananano/services/auth.service";
import { Banana } from "lucide-react";
import type { User } from '@supabase/supabase-js';

const Index = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // 初期認証状態チェック
    const checkAuth = async () => {
      const currentUser = await AuthService.getCurrentUser();
      setUser(currentUser);
      setIsAuthenticated(!!currentUser);
      setIsLoading(false);
    };

    checkAuth();

    // 認証状態変更の監視
    const { data: { subscription } } = AuthService.onAuthStateChange((user) => {
      setUser(user);
      setIsAuthenticated(!!user);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = async () => {
    await AuthService.signOut();
    setIsAuthenticated(false);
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

  if (!isAuthenticated) {
    return <AuthPage onLogin={handleLogin} />;
  }

  return <MainApp onLogout={handleLogout} user={user} />;
};

export default Index;
