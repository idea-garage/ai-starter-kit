import { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { AuthPage } from "@/features/auth/components/AuthPage";
import { AppPage } from "@/features/main/AppPage";
import { AuthService } from "@/plugins/base/services";
import { useToast } from "@/features/shared/ui/use-toast";
import { Banana } from "lucide-react";
import type { User } from '@supabase/supabase-js';

const Index = () => {
  const { toast } = useToast();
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
    toast({
      title: "ログアウトしました",
      description: "またお越しください",
      duration: 3000, // 3秒で自動で閉じる
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Banana className="w-12 h-12 text-gray-400 mx-auto mb-4 animate-pulse" />
          <p className="text-muted-foreground">読み込み中...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <AuthPage onLogin={handleLogin} />;
  }

  // ログイン済みの場合は /app にリダイレクト
  return <Navigate to="/app" replace />;
};

export default Index;
