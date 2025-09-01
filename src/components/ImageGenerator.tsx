import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Wand2, Download, Heart, Share2, Sparkles, ImagePlus, Settings2, ChevronDown, ChevronRight } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { ImageGenerationService } from "@/plugins/sugoude/bananano/services/image-generation.service";

interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  timestamp: Date;
  isLiked: boolean;
  visibility: "private" | "community" | "public";
}

interface ImageGeneratorProps {
  onImageGenerated: (image: GeneratedImage) => void;
}

export const ImageGenerator = ({ onImageGenerated }: ImageGeneratorProps) => {
  const [prompt, setPrompt] = useState(() => {
    // Restore prompt from localStorage on component mount
    const savedPrompt = localStorage.getItem('artfulai_prompt');
    return savedPrompt || "";
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentSampleIndex, setCurrentSampleIndex] = useState(0);
  const [showStyles, setShowStyles] = useState(false);
  const [showInspiration, setShowInspiration] = useState(true);
  const [uploadedImage, setUploadedImage] = useState<File | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<string>("");
  const [selectedAspectRatio, setSelectedAspectRatio] = useState<string>("1:1");
  const [selectedQuality, setSelectedQuality] = useState<string>("");
  const [selectedMood, setSelectedMood] = useState<string>("");
  const { toast } = useToast();

  // Style options
  const styleOptions = ["アニメ風", "リアル", "油絵", "水彩画", "ピクセルアート", "3Dレンダー", "スケッチ"];
  const aspectRatioOptions = ["1:1", "16:9", "9:16", "4:3", "3:4", "21:9"];
  const qualityOptions = ["高品質", "超高品質", "詳細", "シャープ", "美麗"];
  const moodOptions = ["幻想的", "ダーク", "明るい", "神秘的", "カラフル", "モノクロ", "温かい"];

  // Sample prompts in Japanese
  const samplePrompts = [
    "光るキノコと幻想的な照明がある魔法の森",
    "サイバーパンクの未来都市、ネオンライトが輝く夜景",
    "桜が舞い散る美しい日本庭園、春の午後",
    "ドラゴンが飛ぶ雲海の上の浮遊島",
    "星空の下で踊る妖精たち、月明かりの森",
    "古代の神殿に差し込む神秘的な光",
    "蒸気朋克風の機械仕掛けの鳥、空を飛ぶ",
    "深海の神秘的な生物、光るクラゲの群れ",
    "雪山の頂上に立つ孤独な城、オーロラの夜",
    "時空を歪める魔法使いの研究室、本が宙に浮く",
    "巨大な時計塔のある蒸気都市、歯車が回る",
    "宇宙ステーションから見た地球、星々の輝き"
  ];

  // Rotate sample prompts every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSampleIndex((prev) => (prev + 1) % samplePrompts.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [samplePrompts.length]);

  // Check localStorage and minimize inspiration if user has input
  useEffect(() => {
    const savedPrompt = localStorage.getItem('artfulai_prompt');
    if (savedPrompt && savedPrompt.trim()) {
      setShowInspiration(false);
    }
  }, []);

  const handleSampleClick = () => {
    setPrompt(samplePrompts[currentSampleIndex]);
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadedImage(file);
      toast({
        title: "画像をアップロードしました",
        description: "この画像を基にリミックスが可能です",
      });
    }
  };

  const toggleSelection = (
    current: string, 
    value: string, 
    setter: (value: string) => void
  ) => {
    setter(current === value ? "" : value);
  };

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
    
    try {
      // 実際のimage-generation.service.ts経由で呼び出し
      const res = await ImageGenerationService.generateGeneralImage(
        prompt,
        selectedStyle || "自然",
        selectedQuality || "標準",
        selectedAspectRatio || "1:1"
      );

      if (!res.success) {
        throw new Error(res.error || "生成に失敗しました");
      }

      if (!res.generatedImage) {
        throw new Error("画像データが取得できませんでした");
      }

      const newImage: GeneratedImage = {
        id: Date.now().toString(),
        url: res.generatedImage.startsWith('data:') ? res.generatedImage : `data:image/jpeg;base64,${res.generatedImage}`,
        prompt,
        timestamp: new Date(),
        isLiked: false,
        visibility: "private",
      };

      onImageGenerated(newImage);
      setPrompt("");
      
      toast({
        title: "画像が生成されました！",
        description: "あなたの作品が完成しました",
      });
    } catch (error) {
      console.error('Image generation error:', error);
      toast({
        title: "エラーが発生しました",
        description: error instanceof Error ? error.message : "画像生成に失敗しました",
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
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
        {/* Sample prompt display */}
        {showInspiration ? (
          <div 
            className="text-center p-3 glass-card border-accent/20 rounded-lg cursor-pointer hover:border-accent/40 hover:bg-accent/5 transition-all duration-300 group"
            onClick={handleSampleClick}
          >
            <p className="text-xs text-muted-foreground mb-1">インスピレーション（タップして使用）</p>
            <p className="text-sm text-accent font-medium transition-all duration-500 ease-in-out group-hover:scale-105">
              {samplePrompts[currentSampleIndex]}
            </p>
          </div>
        ) : (
          <div 
            className="flex items-center justify-center p-2 glass-card border-accent/20 rounded-lg cursor-pointer hover:border-accent/40 hover:bg-accent/5 transition-all duration-300"
            onClick={() => setShowInspiration(true)}
          >
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
            <span className="text-xs text-muted-foreground ml-1">インスピレーション</span>
          </div>
        )}

        <div className="space-y-2">
          <Textarea
            placeholder="光るキノコと幻想的な照明がある魔法の森..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="glass-card border-accent/30 min-h-[100px] resize-none"
            maxLength={500}
          />
          <div className="flex items-center justify-between">
            <div className="text-xs text-muted-foreground">
              {prompt.length}/500
            </div>
            
            {/* Image upload button */}
            <div className="flex items-center gap-2">
              <label htmlFor="image-upload" className="cursor-pointer">
                <div className="flex items-center gap-1 px-3 py-1 rounded-lg glass-card border-accent/30 hover:border-accent/50 transition-smooth text-xs text-muted-foreground hover:text-accent">
                  <ImagePlus className="w-4 h-4" />
                  <span>画像</span>
                </div>
              </label>
              <input
                id="image-upload"
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </div>
          </div>
          
          {/* Uploaded image preview */}
          {uploadedImage && (
            <div className="flex items-center gap-2 p-2 glass-card border-accent/30 rounded-lg">
              <ImagePlus className="w-4 h-4 text-accent" />
              <span className="text-xs text-muted-foreground flex-1 truncate">
                {uploadedImage.name}
              </span>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setUploadedImage(null)}
                className="h-6 w-6 p-0 text-muted-foreground hover:text-destructive"
              >
                ×
              </Button>
            </div>
          )}
        </div>
        
        {/* Styles toggle button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowStyles(!showStyles)}
          className="w-full flex items-center justify-center gap-2 text-muted-foreground hover:text-accent transition-smooth"
        >
          <Settings2 className="w-4 h-4" />
          <span className="text-xs">スタイル設定</span>
          <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${showStyles ? 'rotate-180' : ''}`} />
        </Button>

        {/* Collapsible styles area */}
        {showStyles && (
          <div className="space-y-4 p-4 glass-card border-accent/20 rounded-lg animate-in slide-in-from-top-2 duration-200">
            {/* Style Selection */}
            <div className="space-y-2">
              <label className="text-xs font-medium text-muted-foreground">スタイル</label>
              <div className="flex flex-wrap gap-2">
                {styleOptions.map((style) => (
                  <Badge
                    key={style}
                    variant={selectedStyle === style ? "default" : "secondary"}
                    className={`cursor-pointer transition-all hover:scale-105 ${
                      selectedStyle === style 
                        ? "bg-accent text-accent-foreground glow-effect" 
                        : "glass-card hover:border-accent/50"
                    }`}
                    onClick={() => toggleSelection(selectedStyle, style, setSelectedStyle)}
                  >
                    {style}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Aspect Ratio Selection */}
            <div className="space-y-2">
              <label className="text-xs font-medium text-muted-foreground">アスペクト比</label>
              <div className="flex flex-wrap gap-2">
                {aspectRatioOptions.map((ratio) => (
                  <Badge
                    key={ratio}
                    variant={selectedAspectRatio === ratio ? "default" : "secondary"}
                    className={`cursor-pointer transition-all hover:scale-105 ${
                      selectedAspectRatio === ratio 
                        ? "bg-accent text-accent-foreground glow-effect" 
                        : "glass-card hover:border-accent/50"
                    }`}
                    onClick={() => toggleSelection(selectedAspectRatio, ratio, setSelectedAspectRatio)}
                  >
                    {ratio}
                  </Badge>
                ))}
              </div>
            </div>
            
            {/* Quality Selection */}
            <div className="space-y-2">
              <label className="text-xs font-medium text-muted-foreground">品質</label>
              <div className="flex flex-wrap gap-2">
                {qualityOptions.map((quality) => (
                  <Badge
                    key={quality}
                    variant={selectedQuality === quality ? "default" : "secondary"}
                    className={`cursor-pointer transition-all hover:scale-105 ${
                      selectedQuality === quality 
                        ? "bg-accent text-accent-foreground glow-effect" 
                        : "glass-card hover:border-accent/50"
                    }`}
                    onClick={() => toggleSelection(selectedQuality, quality, setSelectedQuality)}
                  >
                    {quality}
                  </Badge>
                ))}
              </div>
            </div>
            
            {/* Mood Selection */}
            <div className="space-y-2">
              <label className="text-xs font-medium text-muted-foreground">ムード</label>
              <div className="flex flex-wrap gap-2">
                {moodOptions.map((mood) => (
                  <Badge
                    key={mood}
                    variant={selectedMood === mood ? "default" : "secondary"}
                    className={`cursor-pointer transition-all hover:scale-105 ${
                      selectedMood === mood 
                        ? "bg-accent text-accent-foreground glow-effect" 
                        : "glass-card hover:border-accent/50"
                    }`}
                    onClick={() => toggleSelection(selectedMood, mood, setSelectedMood)}
                  >
                    {mood}
                  </Badge>
                ))}
              </div>
            </div>
            
            {/* Negative prompt input */}
            <div className="space-y-2">
              <label className="text-xs font-medium text-muted-foreground">除外したい要素</label>
              <Input 
                placeholder="例：ぼやけ、低品質、暗い..." 
                className="glass-card border-accent/30" 
              />
            </div>
          </div>
        )}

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