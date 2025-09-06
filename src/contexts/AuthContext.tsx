import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";
import { isDemoModeEnabled } from "@/config/app";

interface AuthContextType {
  user: any;
  loading: boolean;
  error: string | null;
  signOut: () => Promise<void>;
  isAppAdmin: () => Promise<boolean>;
  clearError: () => void;
  retryAuth: () => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  error: null,
  signOut: async () => {},
  isAppAdmin: async () => false,
  clearError: () => {},
  retryAuth: () => {},
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const signOut = async () => {
    try {
      if (isDemoModeEnabled()) {
        // デモモードでは単純にユーザーをクリア
        setUser(null);
        return;
      }
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      setUser(null);
    } catch (e: any) {
      setError('ログアウトに失敗しました');
      throw e;
    }
  };

  // アプリ管理者判定（user_settings.is_app_admin）
  const isAppAdmin = async (): Promise<boolean> => {
    if (!user?.id) return false;
    
    if (isDemoModeEnabled()) {
      // デモモードでは管理者権限なし
      return false;
    }
    
    return new Promise<boolean>((resolve) => {
      setTimeout(async () => {
        try {
          const { data, error } = await supabase
            .from('user_settings')
            .select('is_app_admin')
            .eq('id', user.id)
            .single();
          
          if (error) throw error;
          resolve(data?.is_app_admin || false);
        } catch (e) {
          console.error('管理者判定エラー:', e);
          resolve(false);
        }
      }, 0);
    });
  };

  useEffect(() => {
    if (isDemoModeEnabled()) {
      // デモモードでは認証状態をスキップ
      setLoading(false);
      return;
    }

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        console.log('AuthContext: Auth state change', { event, userId: session?.user?.id });
        setLoading(true);
        const currentUser = session?.user ?? null;
        setUser(currentUser);
        setError(null);

        // 非同期処理をsetTimeoutで分離（Supabase推奨事項）
        setTimeout(async () => {
          try {
            console.log('AuthContext: All async operations completed, setting loading to false');
            setLoading(false);
          } catch (error) {
            console.error('AuthContext: Error during auth state change', error);
            setLoading(false);
          }
        }, 0);
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const clearError = () => setError(null);
  
  const retryAuth = () => {
    console.log('AuthContext: Retrying authentication');
    setLoading(true);
    setError(null);
    
    if (isDemoModeEnabled()) {
      // デモモードでは認証リトライをスキップ
      setLoading(false);
      return;
    }
    
    // 現在のセッションを再確認
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUser(session.user);
      }
      setLoading(false);
    });
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      loading, 
      error, 
      signOut, 
      isAppAdmin,
      clearError,
      retryAuth
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
