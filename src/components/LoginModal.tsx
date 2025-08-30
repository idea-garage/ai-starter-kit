import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Banana } from "lucide-react";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: () => void;
  initialPrompt?: string;
}

export const LoginModal = ({ isOpen, onClose, onLogin, initialPrompt }: LoginModalProps) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("demo@artfulai.com");
  const [password, setPassword] = useState("SecureArt2024!@#");

  useEffect(() => {
    if (initialPrompt && isOpen) {
      localStorage.setItem('artfulai_prompt', initialPrompt);
    }
  }, [initialPrompt, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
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
            {isLogin ? "おかえりなさい" : "ArtfulAIへようこそ"}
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
          <Button type="submit" className="w-full" variant="hero" size="lg">
            {isLogin ? "ログイン" : "アカウント作成"}
          </Button>
        </form>

        <div className="mt-6 text-center">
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