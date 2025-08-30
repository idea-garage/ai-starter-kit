import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Wand2, Image, ArrowRight, Eye } from "lucide-react";
import { PublicPreviewGallery } from "./PublicPreviewGallery";
import heroImage from "@/assets/hero-bg.jpg";

interface AuthPageProps {
  onLogin: () => void;
}

export const AuthPage = ({ onLogin }: AuthPageProps) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPreview, setShowPreview] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock authentication
    onLogin();
  };

  if (showPreview) {
    return (
      <div className="min-h-screen">
        <div className="container mx-auto px-6 py-8">
          {/* Header with back button */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-gradient-to-r from-primary to-accent">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold gradient-text">ArtfulAI</h1>
            </div>
            <Button 
              variant="ghost" 
              onClick={() => setShowPreview(false)}
              className="flex items-center gap-2"
            >
              <ArrowRight className="w-4 h-4 rotate-180" />
              戻る
            </Button>
          </div>
          
          <PublicPreviewGallery onSignUp={() => {
            setShowPreview(false);
            setIsLogin(false);
          }} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20" />
      
      {/* Floating elements */}
      <div className="absolute top-20 left-20 opacity-30">
        <Sparkles className="w-8 h-8 text-accent animate-pulse" />
      </div>
      <div className="absolute top-40 right-32 opacity-30">
        <Wand2 className="w-6 h-6 text-primary animate-bounce" />
      </div>
      <div className="absolute bottom-32 left-16 opacity-30">
        <Image className="w-10 h-10 text-accent animate-pulse" />
      </div>

      <div className="w-full max-w-md space-y-6 relative z-10">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="p-2 rounded-lg bg-gradient-to-r from-primary to-accent">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold gradient-text">ArtfulAI</h1>
          <p className="text-muted-foreground">
            AIの力で美しい画像を作成しよう
          </p>
        </div>

        {/* Auth Card */}
        <Card className="glass-card border-accent/30">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">
              {isLogin ? "おかえりなさい" : "ArtfulAIへようこそ"}
            </CardTitle>
            <CardDescription>
              {isLogin 
                ? "ログインして素晴らしいアートの制作を続けましょう" 
                : "今日からクリエイティブな旅を始めましょう"
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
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
          </CardContent>
        </Card>

        {/* Features preview */}
        <div className="grid grid-cols-3 gap-4 mt-8">
          <div className="glass-card p-3 text-center">
            <Wand2 className="w-6 h-6 text-accent mx-auto mb-2" />
            <p className="text-xs text-muted-foreground">生成</p>
          </div>
          <div className="glass-card p-3 text-center">
            <Image className="w-6 h-6 text-primary mx-auto mb-2" />
            <p className="text-xs text-muted-foreground">リミックス</p>
          </div>
          <div className="glass-card p-3 text-center">
            <Sparkles className="w-6 h-6 text-accent mx-auto mb-2" />
            <p className="text-xs text-muted-foreground">作成</p>
          </div>
        </div>

        {/* Public gallery preview CTA */}
        <div className="mt-8">
          <Button
            variant="outline"
            className="w-full glass-card border-accent/30 hover:border-accent/50"
            onClick={() => setShowPreview(true)}
          >
            <Eye className="w-4 h-4 mr-2" />
            コミュニティ作品をプレビュー
          </Button>
        </div>
      </div>
    </div>
  );
};