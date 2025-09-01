import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { MainApp } from "@/components/MainApp";
import AuthService from "@/plugins/sugoude/bananano/services/auth.service";
import type { User } from '@supabase/supabase-js';
import { useToast } from "@/components/ui/use-toast";

interface AppPageProps {
  user: User | null;
  onLogout: () => void;
}

export const AppPage = ({ user, onLogout }: AppPageProps) => {
  const navigate = useNavigate();
  const { toast } = useToast();

  // 認証状態チェック
  useEffect(() => {
    const checkAuth = async () => {
      const currentUser = await AuthService.getCurrentUser();
      if (!currentUser) {
        toast({
          title: "認証が必要です",
          description: "ログインしてください",
          variant: "destructive",
        });
        navigate('/');
        return;
      }
    };

    checkAuth();

    // 認証状態変更の監視
    const { data: { subscription } } = AuthService.onAuthStateChange((user) => {
      if (!user) {
        toast({
          title: "セッションが切れました",
          description: "再度ログインしてください",
          variant: "destructive",
        });
        navigate('/');
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate, toast]);

  // ユーザーが存在しない場合はリダイレクト
  if (!user) {
    navigate('/');
    return null;
  }

  return <MainApp onLogout={onLogout} user={user} />;
};

export default AppPage;
