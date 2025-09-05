import React, { useCallback, useMemo, useState } from "react";
import { Button } from "@/features/shared/ui/button";
import { Textarea } from "@/features/shared/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/features/shared/ui/card";
import { Badge } from "@/features/shared/ui/badge";
import { ImagePlus, Shuffle, Wand2 } from "lucide-react";
import { useToast } from "@/features/shared/ui/use-toast";
import { ImageGenerationService } from "@/plugins/gemini-images/services/image-generation.service";
import { FileConversionService } from "@/plugins/gemini-images/services/file-conversion.service";
import { ImageSelector } from "@/plugins/gemini-images/components/ui/ImageSelector";
import { StyleSettings } from "@/plugins/gemini-images/components/ui/StyleSettings";

interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  timestamp: Date;
  isLiked: boolean;
  visibility: "private" | "community" | "public";
}

interface Props {
  onImageGenerated: (image: GeneratedImage) => void;
  remixImageUrl?: string | null;
  onClearRemixImage?: () => void;
  mode?: "edit" | "mix";
}

type Mode = "edit" | "mix";

const AR_PRESETS = ["1:1", "16:9", "9:16"] as const;
const QUALITY_PRESETS = ["標準", "高品質", "超高品質"] as const;

export const BanananoEditMix = ({ onImageGenerated, remixImageUrl, onClearRemixImage, mode: initialMode }: Props) => {
  const { toast } = useToast();
  const [mode, setMode] = useState<Mode>(initialMode || "edit");

  // 親コンポーネントからのmode変更を反映
  React.useEffect(() => {
    if (initialMode) {
      setMode(initialMode);
    }
  }, [initialMode]);
  const [instruction, setInstruction] = useState("");
  const [aspectRatio, setAspectRatio] = useState<string>("1:1");
  const [quality, setQuality] = useState<string>("標準");
  const [imageFile1, setImageFile1] = useState<File | null>(null);
  const [imageFile2, setImageFile2] = useState<File | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showStyles, setShowStyles] = useState(false);
  const [selectedStyle, setSelectedStyle] = useState<string>("");
  const [selectedQuality, setSelectedQuality] = useState<string>("");
  const [selectedMood, setSelectedMood] = useState<string>("");
  const [negativePrompt, setNegativePrompt] = useState("");

  const canGenerate = useMemo(() => {
    if (!instruction.trim()) return false;
    if (mode === "edit") return !!imageFile1 || !!remixImageUrl;
    // 画像合成の場合：リミックス画像がある場合は2枚目のみ必要、ない場合は1枚目と2枚目が必要
    if (mode === "mix") {
      if (remixImageUrl) {
        return !!imageFile2; // リミックス画像が1枚目、アップロード画像が2枚目
      } else {
        return !!imageFile1 && !!imageFile2; // 両方アップロード
      }
    }
    return false;
  }, [instruction, imageFile1, imageFile2, mode, remixImageUrl]);

  const fileToBase64 = useCallback(async (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error("ファイルの読み込みに失敗しました"));
      reader.readAsDataURL(file);
    });
  }, []);

  const handleGenerate = async () => {
    if (!canGenerate) return;
    setIsGenerating(true);
    try {
      const images: string[] = [];
      
      // リミックス画像を優先、なければアップロードした画像を使用
      if (remixImageUrl) {
        images.push(remixImageUrl);
      } else if (imageFile1) {
        images.push(await fileToBase64(imageFile1));
      }
      
      if (mode === "mix" && imageFile2) {
        images.push(await fileToBase64(imageFile2));
      }

      console.log('Sending request with:', {
        prompt: instruction,
        imagesCount: images.length,
        mode: mode === "edit" ? "image-edit" : "style-transfer",
        aspectRatio,
        quality
      });

      // 画像データの詳細をログ出力
      images.forEach((img, index) => {
        console.log(`Image ${index + 1}:`, {
          isUrl: img.startsWith('http'),
          isBase64: img.startsWith('data:'),
          length: img.length,
          preview: img.substring(0, 100) + '...'
        });
      });

      const res = await ImageGenerationService.generateImage({
        prompt: instruction,
        images,
        mode: mode === "edit" ? "image-edit" : "style-transfer",
        aspectRatio,
        quality,
        generateImage: true,
        enablePromptEnhancement: true,
      });

      if (!res.success) throw new Error(res.error || "生成に失敗しました");
      
      // 実際のSupabase Edge Functionからの応答を処理
      if (res.generatedImage) {
        // Base64画像データの場合
        const url = res.generatedImage;
        onImageGenerated({
          id: Date.now().toString(),
          url: url.startsWith('data:') ? url : `data:image/jpeg;base64,${url}`,
          prompt: instruction,
          timestamp: new Date(),
          isLiked: false,
          visibility: "private",
        });
        toast({ title: "画像が生成されました" });
      } else {
        throw new Error("画像データが取得できませんでした");
      }

      // 連続作業のため入力は保持
      setInstruction("");
    } catch (e) {
      const msg = e instanceof Error ? e.message : "未知のエラー";
      toast({ title: "エラー", description: msg, variant: "destructive" });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <Card className="glass-card border-gray-600/30">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-sm sm:text-md lg:text-lg">
          <Shuffle className="w-3 h-3 sm:w-4 sm:h-4 text-purple-400" />
          <span className="whitespace-nowrap">{mode === "edit" ? "画像編集" : "画像合成"}</span>
        </CardTitle>
        <CardDescription className="text-xs">画像アップロード＋テキスト指示で編集/融合</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">


        {/* リミックス画像表示 */}
        {remixImageUrl && (
          <div className="space-y-2">
            <div className="text-xs text-muted-foreground">リミックス画像</div>
            <div className="relative glass-card border-gray-600/30 rounded-lg p-2">
              <img 
                src={remixImageUrl} 
                alt="リミックス画像" 
                className="w-20 h-20 object-cover rounded-lg"
              />
              <button
                onClick={onClearRemixImage}
                className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full text-xs hover:bg-red-600 transition-colors"
              >
                ×
              </button>
            </div>
          </div>
        )}

        {/* 画像アップロード */}
        <div className="space-y-3">
          {/* 画像選択を横並び（モバイルでは縦並び）に配置 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* 画像1（リミックス画像がない場合のみ表示） */}
            {!remixImageUrl && (
              <ImageSelector
                variant="inline"
                onImageSelect={(imageUrl) => {
                  if (!imageUrl) {
                    setImageFile1(null);
                    return;
                  }
                  // サービスを使用してBase64からFileオブジェクトを作成
                  const file = FileConversionService.imageUrlToFile(imageUrl, 'uploaded-image.png');
                  setImageFile1(file);
                }}
                currentImage={imageFile1 ? URL.createObjectURL(imageFile1) : null}
                placeholder={mode === "mix" ? "1枚目の画像" : "画像を選択"}
                className="w-full"
                containerClassName="glass-card border-gray-600/30 hover:border-gray-600/50"
                buttonClassName="bg-purple-500/10 text-purple-400 hover:bg-purple-500/20 border-gray-600/30"
              />
            )}

            {/* 画像2（画像合成モードのみ表示） */}
            {mode === "mix" && (
              <ImageSelector
                variant="inline"
                onImageSelect={(imageUrl) => {
                  if (!imageUrl) {
                    setImageFile2(null);
                    return;
                  }
                  // サービスを使用してBase64からFileオブジェクトを作成
                  const file = FileConversionService.imageUrlToFile(imageUrl, 'uploaded-image-2.png');
                  setImageFile2(file);
                }}
                currentImage={imageFile2 ? URL.createObjectURL(imageFile2) : null}
                placeholder="2枚目の画像"
                className="w-full"
                containerClassName="glass-card border-gray-600/30 hover:border-gray-600/50"
                buttonClassName="bg-purple-500/10 text-purple-400 hover:bg-purple-500/20 border-gray-600/30"
              />
            )}
          </div>
        </div>

        {/* テキスト指示 */}
        <Textarea
          placeholder={mode === "edit" ? "編集内容の指示を入力..." : "融合の指示（どのように混ぜるか等）を入力..."}
          value={instruction}
          onChange={(e) => setInstruction(e.target.value)}
          className="glass-card border-gray-600/50 min-h-[80px] resize-none"
          maxLength={500}
        />

        {/* 共通スタイル設定コンポーネント */}
        <StyleSettings
          showStyles={showStyles}
          onToggleStyles={() => setShowStyles(!showStyles)}
          selectedStyle={selectedStyle}
          onStyleChange={setSelectedStyle}
          selectedAspectRatio={aspectRatio}
          onAspectRatioChange={setAspectRatio}
          selectedQuality={selectedQuality}
          onQualityChange={setSelectedQuality}
          selectedMood={selectedMood}
          onMoodChange={setSelectedMood}
          negativePrompt={negativePrompt}
          onNegativePromptChange={setNegativePrompt}
        />



        {/* 実行 */}
        <Button onClick={handleGenerate} disabled={!canGenerate || isGenerating} className="w-full" variant="hero" size="lg">
          {isGenerating ? (
            <>
              <Wand2 className="w-4 h-4 animate-spin" />
              実行中...
            </>
          ) : (
            <>
              <Wand2 className="w-4 h-4" />
              画像を処理
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  );
};

export default BanananoEditMix;


