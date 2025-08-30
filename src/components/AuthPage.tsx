import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Banana, Wand2, Image, Send } from "lucide-react";
import { PublicPreviewGallery } from "./PublicPreviewGallery";
import { LoginModal } from "./LoginModal";
import heroImage from "@/assets/hero-bg.jpg";

interface AuthPageProps {
  onLogin: () => void;
}

export const AuthPage = ({ onLogin }: AuthPageProps) => {
  const [promptText, setPromptText] = useState("");
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [currentSampleIndex, setCurrentSampleIndex] = useState(0);

  // Simple inspiration prompts
  const inspirationPrompts = [
    "夕焼けの海辺で踊る少女",
    "幻想的な森の中の光る蝶々", 
    "未来都市のネオンサイン",
    "桜が舞い散る美しい日本庭園",
    "星空の下で踊る妖精たち",
    "古代の神殿に差し込む神秘的な光"
  ];

  useEffect(() => {
    // Restore prompt from localStorage
    const savedPrompt = localStorage.getItem('artfulai_prompt');
    if (savedPrompt) {
      setPromptText(savedPrompt);
    }
  }, []);

  // Cycle through inspiration prompts
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSampleIndex((prev) => (prev + 1) % inspirationPrompts.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [inspirationPrompts.length]);

  const handleInspirationClick = () => {
    setPromptText(inspirationPrompts[currentSampleIndex]);
    localStorage.setItem('artfulai_prompt', inspirationPrompts[currentSampleIndex]);
  };

  const handleInputChange = (value: string) => {
    setPromptText(value);
    localStorage.setItem('artfulai_prompt', value);
  };

  const handleInputClick = () => {
    setShowLoginModal(true);
  };

  const handleLogin = () => {
    setShowLoginModal(false);
    onLogin();
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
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
        <Banana className="w-8 h-8 text-yellow-400 animate-pulse" />
      </div>
      <div className="absolute top-40 right-32 opacity-30">
        <Wand2 className="w-6 h-6 text-primary animate-bounce" />
      </div>
      <div className="absolute bottom-32 left-16 opacity-30">
        <Image className="w-10 h-10 text-yellow-400 animate-pulse" />
      </div>

      <div className="container mx-auto px-6 py-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="p-2 rounded-lg bg-gradient-to-r from-yellow-400 to-yellow-500">
              <Banana className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold gradient-text">ArtfulAI</h1>
          <p className="text-muted-foreground">
            AIの力で美しい画像を作成しよう
          </p>
        </div>

        {/* Textarea form at top */}
        <div className="max-w-2xl mx-auto mb-12">
          {/* Simple inspiration display */}
          <div 
            className="text-center p-2 mb-4 cursor-pointer hover:bg-accent/5 rounded-lg transition-all duration-300"
            onClick={handleInspirationClick}
          >
            <p className="text-xs text-muted-foreground mb-1">インスピレーション（タップして使用）</p>
            <p className="text-sm text-accent font-medium transition-all duration-500 ease-in-out">
              {inspirationPrompts[currentSampleIndex]}
            </p>
          </div>
          
          <div className="relative">
            <Textarea
              placeholder="どんな画像を作りたいですか？&#10;&#10;例：&#10;• 夕焼けの海辺で踊る少女&#10;• 幻想的な森の中の光る蝶々&#10;• 未来都市のネオンサイン"
              value={promptText}
              onChange={(e) => handleInputChange(e.target.value)}
              className="glass-card border-accent/30 text-lg py-4 pr-16 resize-none min-h-[120px]"
              rows={5}
            />
            <Button 
              size="lg"
              variant="hero"
              className="absolute right-3 bottom-3 px-6"
              onClick={handleInputClick}
            >
              <Send className="w-4 h-4 mr-2" />
              作成開始
            </Button>
          </div>
          <p className="text-xs text-muted-foreground text-center mt-2">
            クリックしてログイン後、すぐに作成を開始できます
          </p>
        </div>

        {/* Community preview */}
        <div className="max-w-6xl mx-auto">
          <PublicPreviewGallery onSignUp={() => setShowLoginModal(true)} />
        </div>
      </div>

      {/* Login Modal */}
      <LoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onLogin={handleLogin}
        initialPrompt={promptText}
      />
    </div>
  );
};