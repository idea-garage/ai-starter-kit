import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { BanananoApp } from "@/features/bananano/components";
import { AuthService } from "@/plugins/base/services";
import type { User } from '@supabase/supabase-js';
import { useToast } from "@/hooks/use-toast";

interface BanananoIndexProps {
  user: User | null;
  onLogout: () => void;
}

export const BanananoIndex = ({ user, onLogout }: BanananoIndexProps) => {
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
          title: "ログアウトしました",
          description: "またお越しください",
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

  return <BanananoApp onLogout={onLogout} user={user} />;
};

export default BanananoIndex;
