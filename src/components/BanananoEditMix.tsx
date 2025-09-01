import { useCallback, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ImagePlus, Shuffle, Wand2 } from "lucide-react";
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

interface Props {
  onImageGenerated: (image: GeneratedImage) => void;
  remixImageUrl?: string | null;
  onClearRemixImage?: () => void;
}

type Mode = "edit" | "mix";

const AR_PRESETS = ["1:1", "16:9", "9:16"] as const;
const QUALITY_PRESETS = ["標準", "高品質", "超高品質"] as const;

export const BanananoEditMix = ({ onImageGenerated, remixImageUrl, onClearRemixImage }: Props) => {
  const { toast } = useToast();
  const [mode, setMode] = useState<Mode>("edit");
  const [instruction, setInstruction] = useState("");
  const [aspectRatio, setAspectRatio] = useState<string>("1:1");
  const [quality, setQuality] = useState<string>("標準");
  const [imageFile1, setImageFile1] = useState<File | null>(null);
  const [imageFile2, setImageFile2] = useState<File | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const canGenerate = useMemo(() => {
    if (!instruction.trim()) return false;
    if (mode === "edit") return !!imageFile1 || !!remixImageUrl;
    return (!!imageFile1 || !!remixImageUrl) && !!imageFile2;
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
    <Card className="glass-card border-accent/30">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shuffle className="w-5 h-5 text-accent" />
          Bananano 画像編集・融合
        </CardTitle>
        <CardDescription>画像アップロード＋テキスト指示で編集/融合</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* モード切替 */}
        <div className="glass-card border-accent/30 rounded-lg p-1 mb-1 flex w-full max-w-sm">
          <button
            className={`flex-1 px-3 py-2 rounded-md text-sm transition-colors ${
              mode === "edit" ? "bg-accent/10 text-accent" : "text-muted-foreground hover:text-accent"
            }`}
            onClick={() => setMode("edit")}
          >
            画像編集
          </button>
          <button
            className={`flex-1 px-3 py-2 rounded-md text-sm transition-colors ${
              mode === "mix" ? "bg-accent/10 text-accent" : "text-muted-foreground hover:text-accent"
            }`}
            onClick={() => setMode("mix")}
          >
            画像融合
          </button>
        </div>

        {/* リミックス画像表示 */}
        {remixImageUrl && (
          <div className="space-y-2">
            <div className="text-xs text-muted-foreground">リミックス画像</div>
            <div className="relative glass-card border-accent/30 rounded-lg p-2">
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
          <div className="flex items-center gap-2 p-2 glass-card border-accent/30 rounded-lg">
            <ImagePlus className="w-4 h-4 text-accent" />
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImageFile1(e.target.files?.[0] || null)}
              className="text-xs"
            />
            {imageFile1 && <span className="text-xs text-muted-foreground">{imageFile1.name}</span>}
          </div>

          {mode === "mix" && (
            <div className="flex items-center gap-2 p-2 glass-card border-accent/30 rounded-lg">
              <ImagePlus className="w-4 h-4 text-accent" />
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImageFile2(e.target.files?.[0] || null)}
                className="text-xs"
              />
              {imageFile2 && <span className="text-xs text-muted-foreground">{imageFile2.name}</span>}
            </div>
          )}
        </div>

        {/* テキスト指示 */}
        <Textarea
          placeholder={mode === "edit" ? "編集内容の指示を入力..." : "融合の指示（どのように混ぜるか等）を入力..."}
          value={instruction}
          onChange={(e) => setInstruction(e.target.value)}
          className="glass-card border-accent/30 min-h-[80px] resize-none"
          maxLength={500}
        />

        {/* オプション */}
        <div className="space-y-3 p-3 glass-card border-accent/20 rounded-lg">
          <div className="space-y-2">
            <div className="text-xs text-muted-foreground">アスペクト比</div>
            <div className="flex flex-wrap gap-2">
              {AR_PRESETS.map((a) => (
                <Badge
                  key={a}
                  onClick={() => setAspectRatio(a)}
                  variant={aspectRatio === a ? "default" : "secondary"}
                  className={`cursor-pointer ${aspectRatio === a ? "bg-accent text-accent-foreground" : "glass-card"}`}
                >
                  {a}
                </Badge>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-xs text-muted-foreground">品質</div>
            <div className="flex flex-wrap gap-2">
              <Badge
                key={quality}
                onClick={() => setQuality(quality)}
                variant="default"
                className="cursor-pointer bg-accent text-accent-foreground"
              >
                {quality}
              </Badge>
            </div>
          </div>
        </div>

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


