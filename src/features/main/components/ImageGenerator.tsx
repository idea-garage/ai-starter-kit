import { useState, useEffect } from "react";
import { Button } from "@/features/shared/ui/button";
import { Textarea } from "@/features/shared/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/features/shared/ui/card";
import { Wand2, Sparkles, Palette, Settings } from "lucide-react";
import { useToast } from "@/features/shared/ui/use-toast";
import { ImageGenerationService } from "@/plugins/gemini-images/services/image-generation.service";
import { StyleSettings } from "@/plugins/gemini-images/components/ui/StyleSettings";
import { GeminiImageMain } from "@/plugins/gemini-images/components/GeminiImageMain";
import { getPresetTheme } from "@/plugins/gemini-images/config/theme";
import { GeminiImageTheme } from "@/plugins/gemini-images/types/theme";

// 共通UIスタイル定数をインポート
import { 
  glassCardStyles, 
  paddingStyles, 
  interactiveGlassCardStyles, 
  textSizeStyles, 
  accentTextStyles, 
  groupHoverScaleStyles, 
  mutedTextStyles,
  textareaStyles
} from "@/lib/ui-styles";
import { DarkModeToggle } from "@/plugins/gemini-images/components/ui/DarkModeToggle";
import { GeminiImageThemeProvider } from "@/plugins/gemini-images/components/GeminiImageThemeProvider";
import bgAurora from "@/assets/bg-aurora.jpg";
import bgSea from "@/assets/bg-sea.jpg";
import bgSky from "@/assets/bg-sky.jpg";
import bgWind from "@/assets/bg-wind.jpg";
import heroImage from "@/assets/hero-bg.jpg";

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
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentSampleIndex, setCurrentSampleIndex] = useState(0);
  const [showStyles, setShowStyles] = useState(false);
  const [showInspiration, setShowInspiration] = useState(true);
  const [showThemeComparison, setShowThemeComparison] = useState(false);
  const [selectedTheme, setSelectedTheme] = useState<'default' | 'preset' | 'custom'>('default');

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

  const handleSampleClick = () => {
    setPrompt(samplePrompts[currentSampleIndex]);
  };

  const toggleSelection = (
    current: string, 
    value: string, 
    setter: (value: string) => void
  ) => {
    setter(current === value ? "" : value);
  };

  // assetsフォルダの画像を使用
  const mockImages = [
    bgAurora,
    bgSea,
    bgSky,
    bgWind,
    heroImage,
  ];

  // カスタムテーマ（現在のダークスタイルに合わせる）
  const customTheme: Partial<GeminiImageTheme> = {
    colors: {
      primary: 'purple-500',
      secondary: 'blue-500',
      accent: 'purple-400',
      background: {
        primary: 'bg-slate-900',
        secondary: 'bg-slate-800/80 backdrop-blur-sm',
        tertiary: 'bg-slate-700/60 backdrop-blur-sm',
      },
      text: {
        primary: 'text-white',
        secondary: 'text-slate-300',
        muted: 'text-slate-400',
      },
      border: {
        primary: 'border-slate-700/50',
        secondary: 'border-slate-600/50',
      },
      status: {
        success: 'green-500',
        warning: 'yellow-500',
        error: 'red-500',
        info: 'blue-500',
      },
    },
    branding: {
      name: 'Gemini Image AI',
      description: '現在のダークスタイルに合わせたカスタムテーマ',
    },
    layout: {
      maxWidth: 'max-w-6xl',
      padding: {
        container: 'px-4 py-8',
        section: 'px-4 py-6',
        component: 'px-3 py-2',
      },
      spacing: {
        xs: 'space-y-1',
        sm: 'space-y-2',
        md: 'space-y-4',
        lg: 'space-y-6',
        xl: 'space-y-8',
      },
    },
    typography: {
      fontFamily: {
        sans: 'font-sans',
        mono: 'font-mono',
      },
      fontSize: {
        xs: 'text-xs',
        sm: 'text-sm',
        base: 'text-base',
        lg: 'text-lg',
        xl: 'text-xl',
        '2xl': 'text-2xl',
        '3xl': 'text-3xl',
      },
      fontWeight: {
        normal: 'font-normal',
        medium: 'font-medium',
        semibold: 'font-semibold',
        bold: 'font-bold',
      },
    },
    animation: {
      duration: {
        fast: 'duration-150',
        normal: 'duration-300',
        slow: 'duration-500',
      },
      easing: {
        ease: 'ease',
        easeIn: 'ease-in',
        easeOut: 'ease-out',
        easeInOut: 'ease-in-out',
      },
    },
    components: {
      button: {
        base: 'inline-flex items-center justify-center rounded-lg font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
        primary: 'bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:from-purple-600 hover:to-blue-600 focus:ring-purple-400 active:from-purple-700 active:to-blue-700 shadow-lg',
        secondary: 'bg-slate-700/80 backdrop-blur-sm text-white hover:bg-slate-600/80 focus:ring-slate-500 active:bg-slate-800/80',
        outline: 'border border-slate-600/50 bg-slate-800/50 backdrop-blur-sm text-slate-300 hover:bg-slate-700/50 focus:ring-slate-500',
        ghost: 'text-slate-300 hover:bg-slate-700/30 focus:ring-slate-500',
      },
      card: {
        base: 'bg-slate-800/80 backdrop-blur-sm rounded-lg border border-slate-700/50 shadow-lg',
        elevated: 'bg-slate-800/90 backdrop-blur-sm rounded-lg border border-slate-600/50 shadow-xl',
        outlined: 'bg-slate-800/60 backdrop-blur-sm rounded-lg border-2 border-slate-600/50',
      },
      input: {
        base: 'block w-full rounded-lg border border-slate-600/50 px-3 py-2 text-white placeholder-slate-400 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500 disabled:bg-slate-700/50 disabled:text-slate-500 bg-slate-800/50 backdrop-blur-sm',
        error: 'border-red-500 focus:border-red-500 focus:ring-red-500',
      },
    },
  };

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

  const getCurrentTheme = () => {
    switch (selectedTheme) {
      case 'preset':
        return getPresetTheme('modern');
      case 'custom':
        return customTheme;
      default:
        return undefined;
    }
  };

  return (
    <div className="space-y-6 lg:space-y-8">
      {/* 既存のImageGenerator */}
      <Card className={`${glassCardStyles} border-gray-600/30`}>
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-base sm:text-lg lg:text-xl">
            <Wand2 className="w-4 h-4 sm:w-5 sm:h-5 text-purple-400" />
            <span className="whitespace-nowrap">新しい画像を生成</span>
          </CardTitle>
          <CardDescription className="text-xs sm:text-sm lg:text-base">
            あなたのビジョンを描き、AIが実現します
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Sample prompt display */}
          {showInspiration ? (
            <div 
              className={`text-center ${paddingStyles.md} ${interactiveGlassCardStyles} group`}
              onClick={handleSampleClick}
            >
              <p className={`${textSizeStyles.xs} ${accentTextStyles} ${groupHoverScaleStyles} leading-relaxed`}>
                {samplePrompts[currentSampleIndex]}
              </p>
            </div>
          ) : (
            <div 
              className={`flex items-center justify-center ${paddingStyles.sm} ${interactiveGlassCardStyles}`}
              onClick={() => setShowInspiration(true)}
            >
              <span className={`${textSizeStyles.xs} ${mutedTextStyles}`}>インスピレーション</span>
            </div>
          )}

          <div className="space-y-2">
            <Textarea
              placeholder="光るキノコと幻想的な照明がある魔法の森..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className={`glass-card border-gray-600/50 min-h-[80px] sm:min-h-[100px] resize-none text-sm sm:text-base`}
              maxLength={500}
            />
            <div className="flex items-center justify-between">
              <div className="text-xs text-muted-foreground">
                {prompt.length}/500
              </div>
            </div>
          </div>
          
          {/* 共通スタイル設定コンポーネント */}
          <StyleSettings
            showStyles={showStyles}
            onToggleStyles={() => setShowStyles(!showStyles)}
            selectedStyle={selectedStyle}
            onStyleChange={setSelectedStyle}
            selectedAspectRatio={selectedAspectRatio}
            onAspectRatioChange={setSelectedAspectRatio}
            selectedQuality={selectedQuality}
            onQualityChange={setSelectedQuality}
            selectedMood={selectedMood}
            onMoodChange={setSelectedMood}
            negativePrompt=""
            onNegativePromptChange={() => {}}
          />

          <Button 
            onClick={handleGenerate} 
            disabled={isGenerating || !prompt.trim()}
            className="w-full text-sm sm:text-base"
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
    </div>
  );
};