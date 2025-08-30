import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Wand2, Download, Heart, Share2, Sparkles } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  timestamp: Date;
  isLiked: boolean;
}

interface ImageGeneratorProps {
  onImageGenerated: (image: GeneratedImage) => void;
}

export const ImageGenerator = ({ onImageGenerated }: ImageGeneratorProps) => {
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  // Mock image URLs for demo
  const mockImages = [
    "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=800&fit=crop",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=800&fit=crop",
    "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&h=800&fit=crop",
    "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop",
    "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=800&fit=crop",
  ];

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast({
        title: "プロンプトを入力してください",
        description: "作成したいものを説明してください",
        variant: "destructive",
      });
      return;
    }

    setIsGenerating(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const newImage: GeneratedImage = {
      id: Date.now().toString(),
      url: mockImages[Math.floor(Math.random() * mockImages.length)],
      prompt,
      timestamp: new Date(),
      isLiked: false,
    };

    onImageGenerated(newImage);
    setIsGenerating(false);
    setPrompt("");
    
    toast({
      title: "画像が生成されました！",
      description: "あなたの作品が完成しました",
    });
  };

  return (
    <Card className="glass-card border-accent/30">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wand2 className="w-5 h-5 text-accent" />
          新しい画像を生成
        </CardTitle>
        <CardDescription>
          あなたのビジョンを描き、AIが実現します
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Textarea
            placeholder="光るキノコと幻想的な照明がある魔法の森..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="glass-card border-accent/30 min-h-[100px] resize-none"
            maxLength={500}
          />
          <div className="text-xs text-muted-foreground text-right">
            {prompt.length}/500
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-2">
          <Input 
            placeholder="スタイル（オプション）" 
            className="glass-card border-accent/30" 
          />
          <Input 
            placeholder="アスペクト比" 
            defaultValue="1:1"
            className="glass-card border-accent/30" 
          />
        </div>

        <Button 
          onClick={handleGenerate} 
          disabled={isGenerating || !prompt.trim()}
          className="w-full"
          variant="hero"
          size="lg"
        >
          {isGenerating ? (
            <>
              <Sparkles className="w-4 h-4 animate-spin" />
              生成中...
            </>
          ) : (
            <>
              <Wand2 className="w-4 h-4" />
              画像を生成
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  );
};