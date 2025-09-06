import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { Checkbox } from "@/components/ui/checkbox";
import { Banana, Loader2 } from "lucide-react";
import { AuthService } from "@/plugins/base/services";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: () => void;
  initialPrompt?: string;
  initialMode?: "login" | "signup";
  showPasswordReset?: boolean;
  onShowPasswordReset?: (show: boolean) => void;
}

// セキュアな認証情報保存のためのユーティリティ関数
const STORAGE_KEY = 'bananano_auth_remember';
const ENCRYPTION_KEY = 'bananano_secure_key_v1';

// 簡易暗号化（実際のプロダクションではより強力な暗号化を使用）
const encrypt = (text: string): string => {
  return btoa(encodeURIComponent(text));
};

const decrypt = (encryptedText: string): string => {
  try {
    return decodeURIComponent(atob(encryptedText));
  } catch {
    return '';
  }
};

const saveCredentials = (email: string, password: string, remember: boolean) => {
  if (remember) {
    const credentials = {
      email: encrypt(email),
      password: encrypt(password),
      timestamp: Date.now()
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(credentials));
  } else {
    localStorage.removeItem(STORAGE_KEY);
  }
};

const loadCredentials = (): { email: string; password: string } => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const credentials = JSON.parse(stored);
      // 30日以上古い場合は削除
      if (Date.now() - credentials.timestamp > 30 * 24 * 60 * 60 * 1000) {
        localStorage.removeItem(STORAGE_KEY);
        return { email: '', password: '' };
      }
      return {
        email: decrypt(credentials.email),
        password: decrypt(credentials.password)
      };
    }
  } catch (error) {
    console.error('認証情報の読み込みに失敗:', error);
    localStorage.removeItem(STORAGE_KEY);
  }
  return { email: '', password: '' };
};

export const LoginModal = ({ isOpen, onClose, onLogin, initialPrompt, initialMode, showPasswordReset = false, onShowPasswordReset }: LoginModalProps) => {
  const { toast } = useToast();
  const [isLogin, setIsLogin] = useState(initialMode === "signup" ? false : true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  // 保存された認証情報を読み込み
  useEffect(() => {
    if (isOpen) {
      const saved = loadCredentials();
      if (saved.email) {
        setEmail(saved.email);
        setPassword(saved.password);
        setRememberMe(true);
      }
    }
  }, [isOpen]);

  // initialModeの変更を監視
  useEffect(() => {
    if (initialMode && isOpen) {
      setIsLogin(initialMode === "signup" ? false : true);
    }
  }, [initialMode, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email.trim() || !password.trim()) {
      toast({
        title: "入力エラー",
        description: "メールアドレスとパスワードを入力してください",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    try {
      const result = isLogin 
        ? await AuthService.signIn(email, password)
        : await AuthService.signUp(email, password);

      if (result.success) {
        // 認証情報を保存（ログイン時のみ）
        if (isLogin) {
          saveCredentials(email, password, rememberMe);
        }
        
        toast({
          title: isLogin ? "ログイン成功" : "アカウント作成成功",
          description: isLogin ? "おかえりなさい！" : "アカウントが作成されました",
        });
        onLogin();
      } else {
        toast({
          title: isLogin ? "ログインエラー" : "アカウント作成エラー",
          description: result.error || "処理に失敗しました",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "エラー",
        description: "予期しないエラーが発生しました",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="glass-card border-accent/30">
        <DialogHeader className="text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="p-2 rounded-lg bg-gradient-to-r from-yellow-400 to-yellow-500">
              <Banana className="w-6 h-6 text-white" />
            </div>
          </div>
          <DialogTitle className="text-2xl">
            {isLogin ? "おかえりなさい" : "Banananoへようこそ"}
          </DialogTitle>
          <DialogDescription>
            {isLogin 
              ? "ログインして素晴らしいアートの制作を続けましょう" 
              : "今日からクリエイティブな旅を始めましょう"
            }
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Input
              type="email"
              placeholder="メールアドレス"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="glass-card border-accent/30"
            />
          </div>
          <div className="space-y-2">
            <Input
              type="password"
              placeholder="パスワード"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="glass-card border-accent/30"
            />
          </div>
          
          {/* Remember Me チェックボックス（ログイン時のみ表示） */}
          {isLogin && (
            <div className="flex items-center space-x-2">
              <Checkbox
                id="remember-me"
                checked={rememberMe}
                onCheckedChange={(checked) => setRememberMe(checked as boolean)}
              />
              <label
                htmlFor="remember-me"
                className="text-sm text-muted-foreground cursor-pointer select-none"
              >
                ログイン情報を記憶する（30日間）
              </label>
            </div>
          )}
          <Button type="submit" className="w-full" variant="hero" size="lg" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                処理中...
              </>
            ) : (
              isLogin ? "ログイン" : "アカウント作成"
            )}
          </Button>
        </form>


        <div className=" flex flex-col items-center justify-center mt-6 text-center space-y-6">
          {/* パスワードを忘れた場合（ログイン時のみ表示） */}
          {isLogin && (
            <button
              onClick={() => onShowPasswordReset?.(true)}
              className="text-sm text-muted-foreground hover:text-accent transition-smooth"
            >
              パスワードを忘れた場合
            </button>
          )}
          
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-sm text-muted-foreground hover:text-accent transition-smooth"
          >
            {isLogin 
              ? "アカウントをお持ちでない方はこちら" 
              : "既にアカウントをお持ちの方はこちら"
            }
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};