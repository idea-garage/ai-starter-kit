import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/features/shared/ui/dialog";
import { Button } from "@/features/shared/ui/button";
import { Textarea } from "@/features/shared/ui/textarea";
import { Slider } from "@/features/shared/ui/slider";
import { Badge } from "@/features/shared/ui/badge";
import { Shuffle, Sparkles } from "lucide-react";
import { useToast } from "@/features/shared/ui/use-toast";
import bgAurora from "@/assets/bg-aurora.jpg";
import bgSea from "@/assets/bg-sea.jpg";
import bgSky from "@/assets/bg-sky.jpg";
import bgWind from "@/assets/bg-wind.jpg";
import heroImage from "@/assets/hero-bg.jpg";
import { glassCardStyles, accentTextStyles } from "@/lib/ui-styles";

interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  timestamp: Date;
  isLiked: boolean;
}

interface RemixDialogProps {
  image: GeneratedImage;
  onClose: () => void;
  onRemixComplete: (image: GeneratedImage) => void;
}

export const RemixDialog = ({ image, onClose, onRemixComplete }: RemixDialogProps) => {
  const [newPrompt, setNewPrompt] = useState(image.prompt);
  const [strength, setStrength] = useState([0.7]);
  const [isRemixing, setIsRemixing] = useState(false);
  const { toast } = useToast();

  // assetsフォルダの画像を使用
  const mockRemixImages = [
    bgAurora,
    bgSea,
    bgSky,
    bgWind,
    heroImage,
  ];

  const handleRemix = async () => {
    if (!newPrompt.trim()) {
      toast({
        title: "プロンプトを入力してください",
        description: "画像をどのように変更したいか説明してください",
        variant: "destructive",
      });
      return;
    }

    setIsRemixing(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const remixedImage: GeneratedImage = {
      id: Date.now().toString(),
      url: mockRemixImages[Math.floor(Math.random() * mockRemixImages.length)],
      prompt: newPrompt,
      timestamp: new Date(),
      isLiked: false,
    };

    onRemixComplete(remixedImage);
    setIsRemixing(false);
    
    toast({
      title: "リミックスが完了しました！",
      description: "新しい作品が完成しました",
    });
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className={`${glassCardStyles} border-[var(--color-accent)]/30 max-w-2xl`}>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Shuffle className={`w-5 h-5 ${accentTextStyles}`} />
            画像をリミックス
          </DialogTitle>
          <DialogDescription>
            新しい指示でオリジナル画像を変更
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Original Image */}
          <div className="space-y-2">
            <h3 className="text-sm font-medium">元の画像</h3>
            <div className="flex gap-4">
              <img
                src={image.url}
                alt="Original"
                className="w-24 h-24 object-cover rounded-lg border border-[var(--color-accent)]/30"
              />
              <div className="flex-1 space-y-2">
                <Badge variant="secondary" className={glassCardStyles}>元のプロンプト</Badge>
                <p className="text-sm text-muted-foreground">{image.prompt}</p>
              </div>
            </div>
          </div>

          {/* New Prompt */}
          <div className="space-y-2">
            <h3 className="text-sm font-medium">リミックスの指示</h3>
            <Textarea
              placeholder="画像をどのように変更したいか説明してください..."
              value={newPrompt}
              onChange={(e) => setNewPrompt(e.target.value)}
              className={`${glassCardStyles} border-[var(--color-accent)]/30 min-h-[100px] resize-none`}
              maxLength={500}
            />
            <div className="text-xs text-muted-foreground text-right">
              {newPrompt.length}/500
            </div>
          </div>

          {/* Strength Slider */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium">リミックスの強度</h3>
              <Badge variant="outline" className="glass-card">
                {Math.round(strength[0] * 100)}%
              </Badge>
            </div>
            <Slider
              value={strength}
              onValueChange={setStrength}
              max={1}
              min={0.1}
              step={0.1}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>微細な変更</span>
              <span>大きな変更</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button
              variant="ghost"
              onClick={onClose}
              className="flex-1"
              disabled={isRemixing}
            >
              キャンセル
            </Button>
            <Button
              onClick={handleRemix}
              disabled={isRemixing || !newPrompt.trim()}
              className="flex-1"
              variant="hero"
            >
              {isRemixing ? (
                <>
                  <Sparkles className="w-4 h-4 animate-spin" />
                  リミックス中...
                </>
              ) : (
                <>
                  <Shuffle className="w-4 h-4" />
                  リミックスを作成
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};