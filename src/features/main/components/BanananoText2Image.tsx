import { useState } from "react";
import { Button } from "@/features/shared/ui/button";
import { Textarea } from "@/features/shared/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/features/shared/ui/card";
import { Badge } from "@/features/shared/ui/badge";
import { Wand2, Sparkles } from "lucide-react";
import { useToast } from "@/features/shared/ui/use-toast";
import { ImageGenerationService } from "@/plugins/gemini-images/services/image-generation.service";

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
}

// Banananoの設定プリセット（UIは既存テイストに合わせてバッジ選択のみ）
const STYLE_PRESETS = ["アニメ風", "リアル", "油絵", "水彩画", "3Dレンダー"];
const AR_PRESETS = ["1:1", "16:9", "9:16"];
const QUALITY_PRESETS = ["標準", "高品質", "超高品質"];

export const BanananoText2Image = ({ onImageGenerated }: Props) => {
  const { toast } = useToast();
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState<string>("");
  const [aspectRatio, setAspectRatio] = useState<string>("1:1");
  const [quality, setQuality] = useState<string>("標準");
  const [isGenerating, setIsGenerating] = useState(false);
  const [lastUrl, setLastUrl] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast({ title: "プロンプトを入力してください", variant: "destructive" });
      return;
    }
    setIsGenerating(true);

    try {
      // image-generation.service.ts を経由
      const res = await ImageGenerationService.generateGeneralImage(
        prompt,
        style || "自然",
        quality || "標準",
        aspectRatio || "1:1"
      );

      if (!res.success) {
        throw new Error(res.error || "生成に失敗しました");
      }

      const url = res.generatedImage || "";
      if (!url) {
        throw new Error("画像URLが取得できませんでした");
      }

      setLastUrl(url);
      onImageGenerated({
        id: Date.now().toString(),
        url,
        prompt,
        timestamp: new Date(),
        isLiked: false,
        visibility: "private",
      });

      toast({ title: "画像が生成されました" });
      setPrompt("");
    } catch (e) {
      const msg = e instanceof Error ? e.message : "未知のエラー";
      toast({ title: "エラー", description: msg, variant: "destructive" });
    } finally {
      setIsGenerating(false);
    }
  };

  const ToggleBadge = ({
    value,
    selected,
    onClick,
  }: {
    value: string;
    selected: boolean;
    onClick: () => void;
  }) => (
    <Badge
      onClick={onClick}
      variant={selected ? "default" : "secondary"}
      className={`cursor-pointer ${selected ? "bg-accent text-accent-foreground" : "glass-card"}`}
    >
      {value}
    </Badge>
  );

  return (
    <Card className="glass-card border-accent/30">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wand2 className="w-5 h-5 text-accent" />
          Bananano テキスト→画像
        </CardTitle>
        <CardDescription>サービス経由で画像を生成します</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea
          placeholder="生成したい画像の詳細を入力..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="glass-card border-accent/30 min-h-[100px] resize-none"
          maxLength={500}
        />

        <div className="space-y-3 p-3 glass-card border-accent/20 rounded-lg">
          <div className="space-y-2">
            <div className="text-xs text-muted-foreground">スタイル</div>
            <div className="flex flex-wrap gap-2">
              {STYLE_PRESETS.map((s) => (
                <ToggleBadge key={s} value={s} selected={style === s} onClick={() => setStyle(style === s ? "" : s)} />
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-xs text-muted-foreground">アスペクト比</div>
            <div className="flex flex-wrap gap-2">
              {AR_PRESETS.map((a) => (
                <ToggleBadge key={a} value={a} selected={aspectRatio === a} onClick={() => setAspectRatio(a)} />
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-xs text-muted-foreground">品質</div>
            <div className="flex flex-wrap gap-2">
              {QUALITY_PRESETS.map((q) => (
                <ToggleBadge key={q} value={q} selected={quality === q} onClick={() => setQuality(q)} />
              ))}
            </div>
          </div>
        </div>

        <Button onClick={handleGenerate} disabled={isGenerating || !prompt.trim()} className="w-full" variant="hero" size="lg">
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

        {lastUrl && (
          <div className="text-xs text-muted-foreground break-all">最後の生成: {lastUrl}</div>
        )}
      </CardContent>
    </Card>
  );
};

export default BanananoText2Image;


